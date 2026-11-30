import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const SCOPES = [
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/drive.activity',
  'https://www.googleapis.com/auth/drive.activity.readonly',
  'https://www.googleapis.com/auth/drive.appdata',
  'https://www.googleapis.com/auth/drive.apps.readonly',
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/drive.install',
  'https://www.googleapis.com/auth/drive.meet.readonly',
  'https://www.googleapis.com/auth/drive.metadata',
  'https://www.googleapis.com/auth/drive.metadata.readonly',
  'https://www.googleapis.com/auth/drive.photos.readonly',
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/drive.scripts',
] as const;

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
SCOPES.forEach((scope) => {
  provider.addScope(scope);
});
provider.setCustomParameters({
  prompt: 'consent',
  include_granted_scopes: 'true',
});

// Strict in-memory token caching (never persisted in localStorage/sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export const initDriveAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess?.(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthFailure?.();
      }
    } else {
      cachedAccessToken = null;
      onAuthFailure?.();
    }
  });
};

export const googleDriveSignIn = async (): Promise<{
  user: User;
  accessToken: string;
} | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to get Google Drive access token from Firebase Auth.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getDriveAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

export const googleDriveSignOut = async (): Promise<void> => {
  cachedAccessToken = null;
  await auth.signOut();
};

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  webViewLink?: string;
  iconLink?: string;
  trashed?: boolean;
  parents?: string[];
  owners?: { displayName?: string; emailAddress?: string }[];
}

export interface DriveActivityEntry {
  timestamp?: string;
  actionSummary: string;
  targetName: string;
  actorName: string;
}

const DRIVE_FIELDS =
  'nextPageToken, files(id, name, mimeType, size, modifiedTime, webViewLink, iconLink, trashed, parents, owners(displayName, emailAddress))';

export class DriveAuthExpiredError extends Error {
  constructor(message = 'Your Google Drive session has expired. Please sign in again.') {
    super(message);
    this.name = 'DriveAuthExpiredError';
  }
}

async function handleDriveResponse(res: Response) {
  if (res.status === 401) {
    cachedAccessToken = null;
    throw new DriveAuthExpiredError();
  }
  if (!res.ok) {
    let errMsg = `Google Drive request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.error?.message) {
        errMsg = data.error.message;
      }
    } catch {
      // ignore JSON parse errors
    }
    throw new Error(errMsg);
  }
  if (res.status === 204) return null;
  const ct = res.headers.get('content-type') || '';
  if (ct.includes('application/json')) {
    return res.json();
  }
  return res.text();
}

export type DriveFileFilter = 'all' | 'folders' | 'zip' | 'csv' | 'json' | 'images' | 'trash';

export async function findDriveFoldersByName(
  accessToken: string,
  folderName: string
): Promise<DriveFileItem[]> {
  const escaped = folderName.trim().replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const q = `trashed = false and mimeType = 'application/vnd.google-apps.folder' and name contains '${escaped}'`;
  const params = new URLSearchParams({
    q,
    pageSize: '20',
    fields: DRIVE_FIELDS,
    orderBy: 'modifiedTime desc',
    supportsAllDrives: 'true',
    includeItemsFromAllDrives: 'true',
  });
  const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const data = await handleDriveResponse(res);
  return Array.isArray(data?.files) ? data.files : [];
}

export async function listDriveFiles(
  accessToken: string,
  options: {
    folderId?: string;
    query?: string;
    filter?: DriveFileFilter;
    pageSize?: number;
  } = {}
): Promise<DriveFileItem[]> {
  const { folderId = 'root', query = '', filter = 'all', pageSize = 50 } = options;

  const qParts: string[] = [];
  if (filter === 'trash') {
    qParts.push('trashed = true');
  } else {
    qParts.push('trashed = false');
  }

  if (query.trim()) {
    const escaped = query.trim().replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    qParts.push(`name contains '${escaped}'`);
  } else if (filter !== 'trash') {
    qParts.push(`'${folderId}' in parents`);
  }

  if (filter === 'folders') {
    qParts.push("mimeType = 'application/vnd.google-apps.folder'");
  } else if (filter === 'zip') {
    qParts.push(
      "(mimeType = 'application/zip' or mimeType = 'application/x-zip-compressed' or name contains '.zip')"
    );
  } else if (filter === 'csv') {
    qParts.push(
      "(mimeType = 'text/csv' or mimeType = 'application/vnd.google-apps.spreadsheet' or name contains '.csv')"
    );
  } else if (filter === 'json') {
    qParts.push("(mimeType = 'application/json' or name contains '.json')");
  } else if (filter === 'images') {
    qParts.push("mimeType contains 'image/'");
  }

  const params = new URLSearchParams({
    q: qParts.join(' and '),
    pageSize: String(pageSize),
    fields: DRIVE_FIELDS,
    orderBy: 'folder,modifiedTime desc',
    supportsAllDrives: 'true',
    includeItemsFromAllDrives: 'true',
  });

  const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const data = await handleDriveResponse(res);
  return Array.isArray(data?.files) ? data.files : [];
}

export async function createDriveFolder(
  accessToken: string,
  name: string,
  parentId = 'root'
): Promise<DriveFileItem> {
  const cleanName = name.trim();
  if (!cleanName) throw new Error('Folder name is required.');

  const res = await fetch('https://www.googleapis.com/drive/v3/files?fields=id,name,mimeType,modifiedTime,webViewLink', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: cleanName,
      mimeType: 'application/vnd.google-apps.folder',
      parents: [parentId],
    }),
  });
  return handleDriveResponse(res);
}

export async function uploadFileToDrive(
  accessToken: string,
  options: {
    name: string;
    mimeType: string;
    content: Blob | string;
    parentId?: string;
  }
): Promise<DriveFileItem> {
  const { name, mimeType, content, parentId = 'root' } = options;
  const metadata = {
    name,
    mimeType,
    parents: [parentId],
  };

  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append(
    'file',
    typeof content === 'string' ? new Blob([content], { type: mimeType }) : content
  );

  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,size,modifiedTime,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: form,
    }
  );
  return handleDriveResponse(res);
}

export async function downloadDriveFileText(
  accessToken: string,
  file: DriveFileItem
): Promise<string> {
  const isGoogleSheet = file.mimeType === 'application/vnd.google-apps.spreadsheet';
  const isGoogleDoc = file.mimeType === 'application/vnd.google-apps.document';
  const endpoint = isGoogleSheet
    ? `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}/export?mimeType=${encodeURIComponent('text/csv')}`
    : isGoogleDoc
    ? `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}/export?mimeType=${encodeURIComponent('text/plain')}`
    : `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}?alt=media`;

  const res = await fetch(endpoint, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (res.status === 401) {
    cachedAccessToken = null;
    throw new DriveAuthExpiredError();
  }
  if (!res.ok) {
    throw new Error(`Could not download '${file.name}' from Google Drive (${res.status}).`);
  }
  return res.text();
}

export async function downloadDriveFileBlob(
  accessToken: string,
  file: DriveFileItem
): Promise<{ blob: Blob; downloadName: string }> {
  const isGoogleSheet = file.mimeType === 'application/vnd.google-apps.spreadsheet';
  const isGoogleDoc = file.mimeType === 'application/vnd.google-apps.document';
  const endpoint = isGoogleSheet
    ? `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}/export?mimeType=${encodeURIComponent('text/csv')}`
    : isGoogleDoc
    ? `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}/export?mimeType=${encodeURIComponent('application/pdf')}`
    : `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}?alt=media`;

  const res = await fetch(endpoint, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (res.status === 401) {
    cachedAccessToken = null;
    throw new DriveAuthExpiredError();
  }
  if (!res.ok) {
    throw new Error(`Could not download '${file.name}' from Google Drive (${res.status}).`);
  }

  const blob = await res.blob();
  const downloadName = isGoogleSheet
    ? `${file.name}.csv`
    : isGoogleDoc
    ? `${file.name}.pdf`
    : file.name;
  return { blob, downloadName };
}

export async function renameDriveFile(
  accessToken: string,
  fileId: string,
  newName: string
): Promise<DriveFileItem> {
  const cleanName = newName.trim();
  if (!cleanName) throw new Error('File name cannot be empty.');
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?fields=id,name,mimeType,size,modifiedTime,webViewLink`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: cleanName }),
    }
  );
  return handleDriveResponse(res);
}

export async function setDriveFileTrashed(
  accessToken: string,
  fileId: string,
  trashed: boolean
): Promise<DriveFileItem> {
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?fields=id,name,trashed`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ trashed }),
    }
  );
  return handleDriveResponse(res);
}

export async function deleteDriveFilePermanently(
  accessToken: string,
  fileId: string
): Promise<void> {
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`,
    {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  await handleDriveResponse(res);
}

export async function queryDriveActivity(
  accessToken: string,
  pageSize = 15
): Promise<DriveActivityEntry[]> {
  const res = await fetch('https://driveactivity.googleapis.com/v2/activity:query', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ pageSize }),
  });
  const data = await handleDriveResponse(res);
  const activities = Array.isArray(data?.activities) ? data.activities : [];
  return activities.map((act: any) => {
    const detail = act?.primaryActionDetail || {};
    const actionKey = Object.keys(detail)[0] || 'activity';
    const targetObj = act?.targets?.[0]?.driveItem;
    const targetName = targetObj?.title || 'Google Drive item';
    const actorObj = act?.actors?.[0]?.user?.knownUser;
    const actorName = actorObj?.isCurrentUser ? 'You' : actorObj?.personName || 'Collaborator';
    return {
      timestamp: act?.timestamp || act?.timeRange?.endTime,
      actionSummary: actionKey.charAt(0).toUpperCase() + actionKey.slice(1),
      targetName,
      actorName,
    };
  });
}
