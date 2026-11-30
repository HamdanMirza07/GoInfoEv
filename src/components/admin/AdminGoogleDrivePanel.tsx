import React, { useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Activity,
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  CloudUpload,
  Download,
  ExternalLink,
  FileArchive,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderPlus,
  FolderSearch,
  HardDrive,
  Image as ImageIcon,
  LogOut,
  Pencil,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldAlert,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { exportModelsToCSV, parseEVModelsCSV } from '../../utils/csvParser';
import { convertArbitraryCSVToEVModels } from '../../utils/csvConverter';
import { EVModel } from '../../data/evModels';
import type { BlogPost } from '../BlogsPage';
import { BLOG_CATEGORIES } from '../../data/allBlogPosts';
import { extractBlogsFromZipData } from '../../utils/blogParsers';
import { getAdminAuthHeaders } from '../../utils/authHeaders';
import {
  mergeBlogsList,
  notifyContentUpdated,
  readLocalBlogsState,
  saveLocalBlogsState,
  StoredBlogsState,
} from '../../utils/contentStore';
import {
  createDriveFolder,
  deleteDriveFilePermanently,
  downloadDriveFileBlob,
  downloadDriveFileText,
  DriveActivityEntry,
  DriveAuthExpiredError,
  DriveFileFilter,
  DriveFileItem,
  findDriveFoldersByName,
  getDriveAccessToken,
  googleDriveSignIn,
  googleDriveSignOut,
  initDriveAuth,
  listDriveFiles,
  queryDriveActivity,
  renameDriveFile,
  setDriveFileTrashed,
  uploadFileToDrive,
} from '../../utils/googleDriveClient';

interface BreadcrumbItem {
  id: string;
  name: string;
}

type ConfirmModalState =
  | { type: 'trash'; file: DriveFileItem }
  | { type: 'restore'; file: DriveFileItem }
  | { type: 'delete'; file: DriveFileItem }
  | { type: 'rename'; file: DriveFileItem; nextName: string }
  | {
      type: 'import-fleet';
      file: DriveFileItem;
      models: EVModel[];
      detectedBrand?: string;
      importMode: 'replace' | 'append';
    }
  | {
      type: 'import-blogs-zip';
      file: DriveFileItem;
      posts: BlogPost[];
      matchedImagesCount: number;
      tablesCount: number;
      skippedCount: number;
    }
  | null;

function formatFileSize(sizeStr?: string): string {
  const bytes = Number(sizeStr);
  if (!bytes || Number.isNaN(bytes)) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileIcon(mimeType: string, name: string) {
  const lower = name.toLowerCase();
  if (mimeType === 'application/vnd.google-apps.folder') {
    return <Folder className="w-5 h-5 text-amber-500 fill-amber-100 shrink-0" />;
  }
  if (
    mimeType === 'application/zip' ||
    mimeType === 'application/x-zip-compressed' ||
    lower.endsWith('.zip')
  ) {
    return <FileArchive className="w-5 h-5 text-purple-600 shrink-0" />;
  }
  if (
    mimeType === 'text/csv' ||
    mimeType === 'application/vnd.google-apps.spreadsheet' ||
    lower.endsWith('.csv')
  ) {
    return <FileSpreadsheet className="w-5 h-5 text-emerald-600 shrink-0" />;
  }
  if (mimeType === 'application/json' || lower.endsWith('.json')) {
    return <FileCode2 className="w-5 h-5 text-indigo-600 shrink-0" />;
  }
  if (mimeType.startsWith('image/')) {
    return <ImageIcon className="w-5 h-5 text-sky-600 shrink-0" />;
  }
  return <FileText className="w-5 h-5 text-slate-500 shrink-0" />;
}

function isFleetImportable(file: DriveFileItem): boolean {
  const lower = file.name.toLowerCase();
  return (
    file.mimeType === 'text/csv' ||
    file.mimeType === 'application/vnd.google-apps.spreadsheet' ||
    file.mimeType === 'application/json' ||
    lower.endsWith('.csv') ||
    lower.endsWith('.json')
  );
}

function isZipArchive(file: DriveFileItem): boolean {
  const lower = file.name.toLowerCase();
  return (
    file.mimeType === 'application/zip' ||
    file.mimeType === 'application/x-zip-compressed' ||
    lower.endsWith('.zip')
  );
}

const GoogleSignInButton: React.FC<{
  onClick: () => void;
  disabled?: boolean;
  label?: string;
}> = ({ onClick, disabled, label = 'Sign in with Google' }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="gsi-material-button group relative inline-flex items-center justify-center h-11 px-4 rounded-full bg-white border border-[#747775]/40 hover:border-[#4285F4]/60 hover:bg-[#f8fafe] active:bg-[#eef4fd] text-[#1f1f1f] text-sm font-semibold tracking-[0.25px] shadow-xs hover:shadow-sm transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
  >
    <span className="gsi-material-button-state" />
    <span className="gsi-material-button-content-wrapper flex items-center gap-3">
      <span className="gsi-material-button-icon w-5 h-5 shrink-0 block">
        <svg
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          className="block w-full h-full"
        >
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
          />
          <path fill="none" d="M0 0h48v48H0z" />
        </svg>
      </span>
      <span className="gsi-material-button-contents">{label}</span>
    </span>
  </button>
);

export const AdminGoogleDrivePanel: React.FC = () => {
  const { models, importModels } = useCatalog();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [needsAuth, setNeedsAuth] = useState(true);
  const [driveUser, setDriveUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([
    { id: 'root', name: 'My Drive' },
  ]);
  const currentFolder = breadcrumbs[breadcrumbs.length - 1];

  const [filter, setFilter] = useState<DriveFileFilter>('all');
  const [viewMode, setViewMode] = useState<'files' | 'activity'>('files');
  const [searchQuery, setSearchQuery] = useState('');
  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [activities, setActivities] = useState<DriveActivityEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [zipFallbackCategory, setZipFallbackCategory] = useState<string>(BLOG_CATEGORIES[4] || '🛵 Buyer Guides');
  const [newFolderOpen, setNewFolderOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [confirmModal, setConfirmModal] = useState<ConfirmModalState>(null);

  const requireTokenOrPrompt = async (): Promise<string | null> => {
    const token = await getDriveAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return null;
    }
    return token;
  };

  const loadFiles = async (
    targetFolderId = currentFolder.id,
    targetFilter = filter,
    targetQuery = searchQuery
  ) => {
    const token = await requireTokenOrPrompt();
    if (!token) return;
    setLoading(true);
    try {
      const items = await listDriveFiles(token, {
        folderId: targetFolderId,
        filter: targetFilter,
        query: targetQuery,
      });
      setFiles(items);
    } catch (err: any) {
      if (err instanceof DriveAuthExpiredError) {
        setNeedsAuth(true);
        setStatusMessage({ type: 'error', text: err.message });
      } else {
        setStatusMessage({
          type: 'error',
          text: err?.message || 'Failed to load files from Google Drive.',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const loadActivity = async () => {
    const token = await requireTokenOrPrompt();
    if (!token) return;
    setLoading(true);
    try {
      const items = await queryDriveActivity(token, 20);
      setActivities(items);
    } catch (err: any) {
      if (err instanceof DriveAuthExpiredError) {
        setNeedsAuth(true);
        setStatusMessage({ type: 'error', text: err.message });
      } else {
        setStatusMessage({
          type: 'error',
          text: err?.message || 'Could not load Drive Activity log.',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsub = initDriveAuth(
      (user) => {
        setDriveUser(user);
        setNeedsAuth(false);
      },
      () => {
        setDriveUser(null);
        setNeedsAuth(true);
      }
    );
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!needsAuth) {
      if (viewMode === 'activity') {
        loadActivity();
      } else {
        loadFiles(currentFolder.id, filter, searchQuery);
      }
    }
  }, [needsAuth, currentFolder.id, filter, viewMode]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setStatusMessage(null);
    try {
      const result = await googleDriveSignIn();
      if (result) {
        setDriveUser(result.user);
        setNeedsAuth(false);
        setStatusMessage({
          type: 'success',
          text: `Connected to Google Drive as ${result.user.email || result.user.displayName || 'Google User'}.`,
        });
      }
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Google Sign-In was cancelled or failed.',
      });
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await googleDriveSignOut();
    setDriveUser(null);
    setFiles([]);
    setActivities([]);
    setNeedsAuth(true);
    setStatusMessage({ type: 'success', text: 'Signed out of Google Drive.' });
  };

  const handleOpenGoInfoEVFolder = async () => {
    const token = await requireTokenOrPrompt();
    if (!token) return;
    setBusyAction('find-goinfoev');
    setStatusMessage(null);
    try {
      const folders = await findDriveFoldersByName(token, 'GoInfoEV');
      if (folders.length === 0) {
        setStatusMessage({
          type: 'error',
          text: 'No folder named "GoInfoEV" was found in your Google Drive.',
        });
        return;
      }
      const exactMatch =
        folders.find((f) => f.name.trim().toLowerCase() === 'goinfoev') || folders[0];
      setViewMode('files');
      setFilter('all');
      setSearchQuery('');
      setBreadcrumbs([
        { id: 'root', name: 'My Drive' },
        { id: exactMatch.id, name: exactMatch.name },
      ]);
      setStatusMessage({
        type: 'success',
        text: `Opened "${exactMatch.name}" folder in Google Drive. Click "Import Blogs ZIP" on any .zip file to publish formatted blogs.`,
      });
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Could not search for "GoInfoEV" folder in Google Drive.',
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleBackupCatalogCSV = async () => {
    const token = await requireTokenOrPrompt();
    if (!token) return;
    setBusyAction('backup-csv');
    setStatusMessage(null);
    try {
      const csvText = exportModelsToCSV(models);
      const fileName = `goinfoev-fleet-backup-${new Date().toISOString().slice(0, 10)}.csv`;
      const created = await uploadFileToDrive(token, {
        name: fileName,
        mimeType: 'text/csv',
        content: csvText,
        parentId: currentFolder.id,
      });
      setStatusMessage({
        type: 'success',
        text: `Uploaded '${created.name}' (${models.length} EV models) to ${currentFolder.name}.`,
      });
      await loadFiles();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to upload EV Catalog CSV to Google Drive.',
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleBackupCatalogJSON = async () => {
    const token = await requireTokenOrPrompt();
    if (!token) return;
    setBusyAction('backup-json');
    setStatusMessage(null);
    try {
      const jsonText = JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          count: models.length,
          models,
        },
        null,
        2
      );
      const fileName = `goinfoev-fleet-backup-${new Date().toISOString().slice(0, 10)}.json`;
      const created = await uploadFileToDrive(token, {
        name: fileName,
        mimeType: 'application/json',
        content: jsonText,
        parentId: currentFolder.id,
      });
      setStatusMessage({
        type: 'success',
        text: `Uploaded '${created.name}' (${models.length} models JSON) to ${currentFolder.name}.`,
      });
      await loadFiles();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to upload EV Catalog JSON to Google Drive.',
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleBackupBlogsJSON = async () => {
    const token = await requireTokenOrPrompt();
    if (!token) return;
    setBusyAction('backup-blogs');
    setStatusMessage(null);
    try {
      const blogs = mergeBlogsList(readLocalBlogsState());
      const jsonText = JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          count: blogs.length,
          blogs,
        },
        null,
        2
      );
      const fileName = `goinfoev-blogs-backup-${new Date().toISOString().slice(0, 10)}.json`;
      const created = await uploadFileToDrive(token, {
        name: fileName,
        mimeType: 'application/json',
        content: jsonText,
        parentId: currentFolder.id,
      });
      setStatusMessage({
        type: 'success',
        text: `Uploaded '${created.name}' (${blogs.length} blog guides) to ${currentFolder.name}.`,
      });
      await loadFiles();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to upload Blogs backup to Google Drive.',
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleLocalFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const token = await requireTokenOrPrompt();
    if (!token) return;

    setBusyAction('upload-file');
    setStatusMessage(null);
    try {
      const created = await uploadFileToDrive(token, {
        name: file.name,
        mimeType: file.type || 'application/octet-stream',
        content: file,
        parentId: currentFolder.id,
      });
      setStatusMessage({
        type: 'success',
        text: `Uploaded '${created.name}' to Google Drive (${currentFolder.name}).`,
      });
      await loadFiles();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || `Failed to upload '${file.name}' to Google Drive.`,
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await requireTokenOrPrompt();
    if (!token || !newFolderName.trim()) return;
    setBusyAction('create-folder');
    setStatusMessage(null);
    try {
      const folder = await createDriveFolder(token, newFolderName.trim(), currentFolder.id);
      setNewFolderName('');
      setNewFolderOpen(false);
      setStatusMessage({
        type: 'success',
        text: `Created folder '${folder.name}' in ${currentFolder.name}.`,
      });
      await loadFiles();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to create Google Drive folder.',
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleDownloadFile = async (file: DriveFileItem) => {
    const token = await requireTokenOrPrompt();
    if (!token) return;
    setBusyAction(`download-${file.id}`);
    setStatusMessage(null);
    try {
      const { blob, downloadName } = await downloadDriveFileBlob(token, file);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', downloadName);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setStatusMessage({
        type: 'success',
        text: `Downloaded '${downloadName}' from Google Drive.`,
      });
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || `Failed to download '${file.name}'.`,
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handlePrepareImportBlogsZip = async (file: DriveFileItem) => {
    const token = await requireTokenOrPrompt();
    if (!token) return;
    setBusyAction(`prepare-zip-${file.id}`);
    setStatusMessage(null);
    try {
      const { blob } = await downloadDriveFileBlob(token, file);
      const buffer = await blob.arrayBuffer();
      const extracted = await extractBlogsFromZipData(new Uint8Array(buffer), {
        defaultCategory: zipFallbackCategory,
        author: 'goinfoEV Editorial Team',
      });

      if (extracted.error && extracted.items.length === 0) {
        throw new Error(extracted.error);
      }
      if (extracted.items.length === 0) {
        throw new Error(`No readable blog articles (.md, .txt, .html, .csv, .json) were found inside "${file.name}".`);
      }

      const tablesCount = extracted.items.reduce(
        (sum, post) =>
          sum + post.content.sections.filter((sec) => Boolean(sec.table)).length,
        0
      );

      setConfirmModal({
        type: 'import-blogs-zip',
        file,
        posts: extracted.items,
        matchedImagesCount: extracted.matchedImagesCount || 0,
        tablesCount,
        skippedCount: extracted.skippedFiles.length,
      });
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || `Failed to extract blogs from '${file.name}'.`,
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handlePrepareImportToFleet = async (file: DriveFileItem) => {
    const token = await requireTokenOrPrompt();
    if (!token) return;
    setBusyAction(`prepare-import-${file.id}`);
    setStatusMessage(null);
    try {
      const text = await downloadDriveFileText(token, file);
      const lower = file.name.toLowerCase();

      if (file.mimeType === 'application/json' || lower.endsWith('.json')) {
        const parsed = JSON.parse(text);
        const rawList = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.models)
          ? parsed.models
          : [];
        if (rawList.length === 0) {
          throw new Error('JSON file does not contain a non-empty EV models list.');
        }
        const uniqueBrands = Array.from(
          new Set<string>(rawList.map((m: any) => String(m?.brand || '').trim()).filter(Boolean))
        );
        setConfirmModal({
          type: 'import-fleet',
          file,
          models: rawList,
          detectedBrand: uniqueBrands.length === 1 ? uniqueBrands[0] : undefined,
          importMode: 'replace',
        });
      } else {
        const parsed = parseEVModelsCSV(text);
        const isQuality =
          parsed.success &&
          parsed.models.length > 0 &&
          parsed.models.some((m) => m.model && !m.model.startsWith('Model '));
        const finalResult = isQuality
          ? parsed
          : (() => {
              const smart = convertArbitraryCSVToEVModels(text);
              const uniqueBrands = Array.from(
                new Set<string>(smart.models.map((m) => String(m.brand || '').trim()).filter(Boolean))
              );
              return {
                success: smart.success,
                models: smart.models,
                detectedBrand: uniqueBrands.length === 1 ? uniqueBrands[0] : undefined,
                error: smart.error,
              };
            })();

        if (!finalResult.success || finalResult.models.length === 0) {
          throw new Error(finalResult.error || 'No valid EV models found inside this CSV file.');
        }

        setConfirmModal({
          type: 'import-fleet',
          file,
          models: finalResult.models,
          detectedBrand: finalResult.detectedBrand,
          importMode: 'replace',
        });
      }
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || `Failed to parse '${file.name}' for EV Fleet import.`,
      });
    } finally {
      setBusyAction(null);
    }
  };

  const publishBlogsInBatches = async (posts: BlogPost[]): Promise<StoredBlogsState> => {
    const batches: BlogPost[][] = [];
    let currentBatch: BlogPost[] = [];
    let currentBytes = 0;

    for (const post of posts) {
      const approxBytes = JSON.stringify(post).length;
      if (currentBatch.length > 0 && (currentBytes + approxBytes > 2_000_000 || currentBatch.length >= 20)) {
        batches.push(currentBatch);
        currentBatch = [];
        currentBytes = 0;
      }
      currentBatch.push(post);
      currentBytes += approxBytes;
    }
    if (currentBatch.length > 0) batches.push(currentBatch);

    let latestState = readLocalBlogsState();
    let syncedToServer = false;

    for (const batch of batches) {
      try {
        const res = await fetch('/api/admin/blogs/bulk', {
          method: 'POST',
          headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
          credentials: 'include',
          body: JSON.stringify({ blogs: batch }),
        });
        const isJson = res.headers.get('content-type')?.includes('application/json');
        if (res.ok && isJson) {
          const data = await res.json();
          latestState = {
            customBlogs: data.customBlogs || [],
            deletedIds: data.deletedIds || [],
          };
          syncedToServer = true;
        }
      } catch {
        // Fallback below persists locally if offline/static host
      }
    }

    if (!syncedToServer) {
      const incomingIds = new Set(posts.map((p) => p.id));
      latestState = {
        customBlogs: [...posts, ...latestState.customBlogs.filter((b) => !incomingIds.has(b.id))],
        deletedIds: latestState.deletedIds.filter((id) => !incomingIds.has(id)),
      };
    }

    saveLocalBlogsState(latestState);
    notifyContentUpdated();
    return latestState;
  };

  const executeConfirmedAction = async () => {
    if (!confirmModal) return;
    const token = await requireTokenOrPrompt();
    if (!token && confirmModal.type !== 'import-blogs-zip') {
      setConfirmModal(null);
      return;
    }

    setBusyAction('confirm-modal');
    setStatusMessage(null);
    try {
      if (confirmModal.type === 'trash' && token) {
        await setDriveFileTrashed(token, confirmModal.file.id, true);
        setStatusMessage({
          type: 'success',
          text: `Moved '${confirmModal.file.name}' to Google Drive Trash.`,
        });
        setConfirmModal(null);
        await loadFiles();
      } else if (confirmModal.type === 'restore' && token) {
        await setDriveFileTrashed(token, confirmModal.file.id, false);
        setStatusMessage({
          type: 'success',
          text: `Restored '${confirmModal.file.name}' from Trash.`,
        });
        setConfirmModal(null);
        await loadFiles();
      } else if (confirmModal.type === 'delete' && token) {
        await deleteDriveFilePermanently(token, confirmModal.file.id);
        setStatusMessage({
          type: 'success',
          text: `Permanently deleted '${confirmModal.file.name}' from Google Drive.`,
        });
        setConfirmModal(null);
        await loadFiles();
      } else if (confirmModal.type === 'rename' && token) {
        const updated = await renameDriveFile(
          token,
          confirmModal.file.id,
          confirmModal.nextName
        );
        setStatusMessage({
          type: 'success',
          text: `Renamed '${confirmModal.file.name}' to '${updated.name}'.`,
        });
        setConfirmModal(null);
        await loadFiles();
      } else if (confirmModal.type === 'import-fleet') {
        const res = await importModels(
          confirmModal.models,
          confirmModal.importMode,
          confirmModal.detectedBrand
        );
        if (!res.success) {
          throw new Error(res.error || 'Failed to publish imported models to live catalog.');
        }
        setStatusMessage({
          type: 'success',
          text: `Imported ${confirmModal.models.length} models from '${confirmModal.file.name}'! Live catalog now has ${res.count} total models.`,
        });
        setConfirmModal(null);
      } else if (confirmModal.type === 'import-blogs-zip') {
        const nextState = await publishBlogsInBatches(confirmModal.posts);
        const totalLive = mergeBlogsList(nextState).length;
        setStatusMessage({
          type: 'success',
          text: `Published ${confirmModal.posts.length} formatted blog guides (${confirmModal.matchedImagesCount} cover/infographic images, ${confirmModal.tablesCount} data tables) from '${confirmModal.file.name}'! Total live blogs: ${totalLive}.`,
        });
        setConfirmModal(null);
      }
    } catch (err: any) {
      if (err instanceof DriveAuthExpiredError) {
        setNeedsAuth(true);
      }
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Google Drive operation failed.',
      });
    } finally {
      setBusyAction(null);
    }
  };

  if (needsAuth) {
    return (
      <div className="space-y-5">
        {statusMessage && (
          <div
            className={`p-4 rounded-2xl border flex items-center gap-3 text-xs sm:text-sm ${
              statusMessage.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            )}
            <span className="font-semibold">{statusMessage.text}</span>
          </div>
        )}

        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 text-center space-y-6 shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-500/20">
            <HardDrive className="w-8 h-8" />
          </div>

          <div className="max-w-lg mx-auto space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Connect Google Drive Workspace
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Sign in with your Google account to open your <strong>GoInfoEV</strong> Drive folder,
              publish blog `.zip` packages with infographic tables and HD covers, back up EV
              catalogs, or import CSV/JSON fleet files.
            </p>
          </div>

          <div className="flex justify-center pt-1">
            <GoogleSignInButton
              onClick={handleLogin}
              disabled={isLoggingIn}
              label={isLoggingIn ? 'Connecting Google Drive...' : 'Sign in with Google'}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto pt-4 border-t border-slate-100 text-left">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
              <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                <FileArchive className="w-4 h-4 text-purple-600" />
                <span>Direct Blog ZIP Import</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Open your GoInfoEV Drive folder and publish blog ZIP packages with infographics.
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
              <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>Direct CSV / Sheet Import</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Import Google Sheets or CSV files from Drive directly into your EV fleet.
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
              <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-600" />
                <span>Protected Mutations</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Every rename, trash, delete, or import requires explicit confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Status Banner */}
      {statusMessage && (
        <div
          className={`p-4 rounded-2xl border flex items-center gap-3 text-xs sm:text-sm ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
          )}
          <span className="font-semibold">{statusMessage.text}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="ml-auto text-xs font-bold underline opacity-75 hover:opacity-100 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Connected Google Account & Quick Cloud Backup Toolbar */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            {driveUser?.photoURL ? (
              <img
                src={driveUser.photoURL}
                alt={driveUser.displayName || 'Google User'}
                className="w-10 h-10 rounded-full border border-slate-200"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-black flex items-center justify-center">
                {(driveUser?.displayName || driveUser?.email || 'G')[0].toUpperCase()}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-slate-900">
                  {driveUser?.displayName || 'Google Drive Connected'}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">
                  Connected
                </span>
              </div>
              <div className="text-xs text-slate-500">{driveUser?.email}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleOpenGoInfoEVFolder}
              disabled={busyAction === 'find-goinfoev'}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-black flex items-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-60"
            >
              <FolderSearch className="w-3.5 h-3.5" />
              <span>
                {busyAction === 'find-goinfoev' ? 'Finding...' : 'Open GoInfoEV Folder'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => (viewMode === 'activity' ? loadActivity() : loadFiles())}
              disabled={loading}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Disconnect Drive</span>
            </button>
          </div>
        </div>

        {/* Cloud Backup & Upload Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleLocalFileUpload}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={Boolean(busyAction)}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <Upload className="w-3.5 h-3.5 text-emerald-400" />
            <span>{busyAction === 'upload-file' ? 'Uploading...' : 'Upload File'}</span>
          </button>

          <button
            type="button"
            onClick={() => setNewFolderOpen((prev) => !prev)}
            disabled={Boolean(busyAction)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <FolderPlus className="w-3.5 h-3.5 text-amber-500" />
            <span>New Folder</span>
          </button>

          <button
            type="button"
            onClick={handleBackupCatalogCSV}
            disabled={Boolean(busyAction)}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>
              {busyAction === 'backup-csv'
                ? 'Saving CSV...'
                : `Backup Fleet CSV (${models.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={handleBackupCatalogJSON}
            disabled={Boolean(busyAction)}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>{busyAction === 'backup-json' ? 'Saving JSON...' : 'Backup Fleet JSON'}</span>
          </button>

          <button
            type="button"
            onClick={handleBackupBlogsJSON}
            disabled={Boolean(busyAction)}
            className="px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <CloudUpload className="w-3.5 h-3.5" />
            <span>{busyAction === 'backup-blogs' ? 'Saving Blogs...' : 'Backup Blogs JSON'}</span>
          </button>
        </div>

        {/* Inline New Folder Form */}
        {newFolderOpen && (
          <form
            onSubmit={handleCreateFolder}
            className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
          >
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Enter new folder name (e.g. GoInfoEV Backups)..."
              required
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={busyAction === 'create-folder'}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
              >
                {busyAction === 'create-folder' ? 'Creating...' : 'Create Folder'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setNewFolderOpen(false);
                  setNewFolderName('');
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* File Browser & Activity Workspace */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
        {/* Top Filter + Breadcrumbs Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/80 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Filter Pills & Activity Toggle */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'All Files' },
                  { id: 'folders', label: 'Folders' },
                  { id: 'zip', label: 'Blog ZIPs' },
                  { id: 'csv', label: 'CSV & Sheets' },
                  { id: 'json', label: 'JSON' },
                  { id: 'images', label: 'Images' },
                  { id: 'trash', label: 'Trash' },
                ] as { id: DriveFileFilter; label: string }[]
              ).map((tab) => {
                const active = viewMode === 'files' && filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setViewMode('files');
                      setFilter(tab.id);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setViewMode('activity')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                  viewMode === 'activity'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Activity</span>
              </button>
            </div>

            {/* Drive Search */}
            {viewMode === 'files' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  loadFiles(currentFolder.id, filter, searchQuery);
                }}
                className="flex items-center gap-2 w-full lg:w-80"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search files in Google Drive..."
                    className="w-full pl-9 pr-8 py-1.5 rounded-xl border border-slate-300 bg-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        loadFiles(currentFolder.id, filter, '');
                      }}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
                >
                  Search
                </button>
              </form>
            )}
          </div>

          {/* Folder Breadcrumbs */}
          {viewMode === 'files' && filter !== 'trash' && (
            <div className="flex flex-wrap items-center gap-1 text-xs text-slate-600">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.id}>
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
                  <button
                    type="button"
                    onClick={() => setBreadcrumbs((prev) => prev.slice(0, idx + 1))}
                    className={`px-2 py-0.5 rounded-lg font-bold cursor-pointer ${
                      idx === breadcrumbs.length - 1
                        ? 'bg-blue-50 text-blue-700'
                        : 'hover:bg-slate-200/70 text-slate-600'
                    }`}
                  >
                    {crumb.name}
                  </button>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {/* Content Area */}
        {viewMode === 'activity' ? (
          <div className="divide-y divide-slate-100">
            {loading ? (
              <div className="p-10 text-center text-xs text-slate-500">Loading recent Drive activity...</div>
            ) : activities.length === 0 ? (
              <div className="p-10 text-center text-xs text-slate-500">
                No recent Google Drive activity entries returned.
              </div>
            ) : (
              activities.map((act, idx) => (
                <div key={idx} className="p-4 flex items-center justify-between gap-4 text-xs">
                  <div>
                    <div className="font-bold text-slate-900">
                      {act.actorName} • <span className="text-blue-700">{act.actionSummary}</span>
                    </div>
                    <div className="text-slate-500 mt-0.5">{act.targetName}</div>
                  </div>
                  <div className="text-[11px] text-slate-400 shrink-0">
                    {act.timestamp ? new Date(act.timestamp).toLocaleString() : '—'}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : loading ? (
          <div className="p-12 text-center text-xs text-slate-500">
            Loading files from Google Drive...
          </div>
        ) : files.length === 0 ? (
          <div className="p-12 text-center space-y-2 text-xs text-slate-500">
            <HardDrive className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="font-bold text-slate-700 text-sm">No files found in this view</p>
            <p>Try clicking &quot;Open GoInfoEV Folder&quot;, uploading a file, or clearing filters.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {files.map((file) => {
              const isFolder = file.mimeType === 'application/vnd.google-apps.folder';
              const importableFleet = !isFolder && !file.trashed && isFleetImportable(file);
              const importableBlogZip = !isFolder && !file.trashed && isZipArchive(file);
              return (
                <div
                  key={file.id}
                  className="p-4 hover:bg-slate-50/70 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    {getFileIcon(file.mimeType, file.name)}
                    <div className="min-w-0">
                      {isFolder && !file.trashed ? (
                        <button
                          type="button"
                          onClick={() =>
                            setBreadcrumbs((prev) => [...prev, { id: file.id, name: file.name }])
                          }
                          className="font-bold text-sm text-slate-900 hover:text-blue-700 truncate block text-left cursor-pointer"
                        >
                          {file.name}
                        </button>
                      ) : (
                        <div className="font-bold text-sm text-slate-900 truncate">{file.name}</div>
                      )}
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                        <span>{formatFileSize(file.size)}</span>
                        <span>•</span>
                        <span>
                          {file.modifiedTime
                            ? new Date(file.modifiedTime).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })
                            : '—'}
                        </span>
                        {file.owners?.[0]?.displayName && (
                          <>
                            <span>•</span>
                            <span>{file.owners[0].displayName}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Row Actions */}
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {importableBlogZip && (
                      <button
                        type="button"
                        onClick={() => handlePrepareImportBlogsZip(file)}
                        disabled={busyAction === `prepare-zip-${file.id}`}
                        className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>
                          {busyAction === `prepare-zip-${file.id}`
                            ? 'Extracting ZIP...'
                            : 'Import Blogs ZIP'}
                        </span>
                      </button>
                    )}

                    {importableFleet && (
                      <button
                        type="button"
                        onClick={() => handlePrepareImportToFleet(file)}
                        disabled={busyAction === `prepare-import-${file.id}`}
                        className="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer disabled:opacity-60"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        <span>
                          {busyAction === `prepare-import-${file.id}`
                            ? 'Parsing...'
                            : 'Import to Fleet'}
                        </span>
                      </button>
                    )}

                    {!isFolder && (
                      <button
                        type="button"
                        onClick={() => handleDownloadFile(file)}
                        disabled={busyAction === `download-${file.id}`}
                        className="px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                        title="Download file"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    )}

                    {file.webViewLink && (
                      <a
                        href={file.webViewLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold inline-flex items-center gap-1"
                        title="Open in Google Drive"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Open</span>
                      </a>
                    )}

                    {!file.trashed ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmModal({ type: 'rename', file, nextName: file.name })
                          }
                          className="px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                          title="Rename file"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Rename</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmModal({ type: 'trash', file })}
                          className="px-2.5 py-1.5 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
                          title="Move to Trash"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Trash</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setConfirmModal({ type: 'restore', file })}
                          className="px-2.5 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Restore</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmModal({ type: 'delete', file })}
                          className="px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete Forever</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Explicit Confirmation Dialog for Mutating & Destructive Drive/Fleet/Blogs Actions */}
      {confirmModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                    confirmModal.type === 'delete' || confirmModal.type === 'trash'
                      ? 'bg-rose-100 text-rose-600'
                      : confirmModal.type === 'import-blogs-zip'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-base text-slate-900">
                    {confirmModal.type === 'trash'
                      ? 'Move File to Trash?'
                      : confirmModal.type === 'restore'
                      ? 'Restore File from Trash?'
                      : confirmModal.type === 'delete'
                      ? 'Permanently Delete File?'
                      : confirmModal.type === 'rename'
                      ? 'Rename Google Drive Item'
                      : confirmModal.type === 'import-blogs-zip'
                      ? 'Publish Formatted Blogs from ZIP?'
                      : 'Import File into EV Fleet?'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 truncate max-w-[300px]">
                    {confirmModal.file.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmModal.type === 'trash' && (
              <p className="text-xs text-slate-600 leading-relaxed">
                Are you sure you want to move <strong>{confirmModal.file.name}</strong> to Google
                Drive Trash?
              </p>
            )}

            {confirmModal.type === 'restore' && (
              <p className="text-xs text-slate-600 leading-relaxed">
                Confirm restoring <strong>{confirmModal.file.name}</strong> back to your Google
                Drive.
              </p>
            )}

            {confirmModal.type === 'delete' && (
              <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-2xl p-3 leading-relaxed font-medium">
                Warning: Permanently deleting <strong>{confirmModal.file.name}</strong> cannot be
                undone. The file will be removed immediately from Google Drive.
              </p>
            )}

            {confirmModal.type === 'rename' && (
              <div className="space-y-1.5 text-xs">
                <label className="font-bold text-slate-700 block">New File Name</label>
                <input
                  type="text"
                  value={confirmModal.nextName}
                  onChange={(e) =>
                    setConfirmModal({ ...confirmModal, nextName: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            )}

            {confirmModal.type === 'import-fleet' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                  Detected <strong>{confirmModal.models.length} EV models</strong>
                  {confirmModal.detectedBrand
                    ? ` for brand "${confirmModal.detectedBrand}"`
                    : ' across multiple brands'}
                  .
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 block">Catalog Update Mode</label>
                  <select
                    value={confirmModal.importMode}
                    onChange={(e) =>
                      setConfirmModal({
                        ...confirmModal,
                        importMode: e.target.value === 'append' ? 'append' : 'replace',
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
                  >
                    <option value="replace">
                      Replace matching brand fleets (Recommended)
                    </option>
                    <option value="append">Append / Update alongside existing models</option>
                  </select>
                </div>
              </div>
            )}

            {confirmModal.type === 'import-blogs-zip' && (
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-center">
                    <div className="font-black text-base text-purple-900">
                      {confirmModal.posts.length}
                    </div>
                    <div className="text-[10px] font-bold text-purple-700">Blog Guides</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                    <div className="font-black text-base text-emerald-900">
                      {confirmModal.matchedImagesCount}
                    </div>
                    <div className="text-[10px] font-bold text-emerald-700">Images Attached</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-center">
                    <div className="font-black text-base text-blue-900">
                      {confirmModal.tablesCount}
                    </div>
                    <div className="text-[10px] font-bold text-blue-700">Data Tables</div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">Default Fallback Category</label>
                  <select
                    value={zipFallbackCategory}
                    onChange={(e) => setZipFallbackCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
                  >
                    {BLOG_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="max-h-44 overflow-y-auto rounded-2xl border border-slate-200 divide-y divide-slate-100 bg-slate-50">
                  {confirmModal.posts.slice(0, 12).map((post) => (
                    <div key={post.id} className="px-3 py-2 flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-800 truncate">{post.title}</span>
                      <span className="text-[10px] text-slate-500 shrink-0">{post.readTime}</span>
                    </div>
                  ))}
                  {confirmModal.posts.length > 12 && (
                    <div className="px-3 py-2 text-[11px] font-bold text-slate-500">
                      +{confirmModal.posts.length - 12} more articles...
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={executeConfirmedAction}
                disabled={busyAction === 'confirm-modal'}
                className={`px-4 py-2 rounded-xl text-white text-xs font-black cursor-pointer disabled:opacity-60 ${
                  confirmModal.type === 'delete' || confirmModal.type === 'trash'
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : confirmModal.type === 'import-blogs-zip'
                    ? 'bg-purple-600 hover:bg-purple-700'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {busyAction === 'confirm-modal'
                  ? 'Processing...'
                  : confirmModal.type === 'delete'
                  ? 'Confirm Delete'
                  : confirmModal.type === 'trash'
                  ? 'Confirm Move to Trash'
                  : confirmModal.type === 'restore'
                  ? 'Confirm Restore'
                  : confirmModal.type === 'rename'
                  ? 'Confirm Rename'
                  : confirmModal.type === 'import-blogs-zip'
                  ? `Publish ${confirmModal.posts.length} Blogs`
                  : `Confirm Import (${confirmModal.models.length})`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
