import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo, useRef, useCallback } from 'react';
import { EV_MODELS, EVModel } from '../data/evModels';
import { exportModelsToCSV, getSampleCSVTemplate, normalizeBrandName } from '../utils/csvParser';
import { clearAdminToken, getAdminAuthHeaders, setAdminToken } from '../utils/authHeaders';

const STORAGE_KEY = 'pakev_custom_catalog_v7';
const META_STORAGE_KEY = 'pakev_catalog_meta_v3';
const LEGACY_STORAGE_KEYS = [
  'pakev_custom_catalog_v5',
  'pakev_custom_catalog_v6',
  'pakev_catalog_meta_v1',
  'pakev_catalog_meta_v2',
];

interface CatalogLocalMeta {
  hasCustomEdits: boolean;
  clearedAllAt: number;
  deletedIds: string[];
  deletedBrands: string[];
  lastMutationAt: number;
}

const DEFAULT_META: CatalogLocalMeta = {
  hasCustomEdits: false,
  clearedAllAt: 0,
  deletedIds: [],
  deletedBrands: [],
  lastMutationAt: 0,
};

function loadCatalogMeta(): CatalogLocalMeta {
  try {
    const raw = localStorage.getItem(META_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_META };
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return {
        hasCustomEdits: Boolean(parsed.hasCustomEdits),
        clearedAllAt: Number(parsed.clearedAllAt) || 0,
        deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds.map(String) : [],
        deletedBrands: Array.isArray(parsed.deletedBrands) ? parsed.deletedBrands.map(String) : [],
        lastMutationAt: Number(parsed.lastMutationAt) || 0,
      };
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_META };
}

function saveCatalogMeta(meta: CatalogLocalMeta): void {
  try {
    localStorage.setItem(META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // ignore
  }
}

function clearCatalogMeta(): void {
  try {
    localStorage.removeItem(META_STORAGE_KEY);
  } catch {
    // ignore
  }
}

function hasCachedCatalog(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

function applyCatalogMetaToList(
  serverModels: EVModel[],
  meta: CatalogLocalMeta,
  serverUpdatedAt: number
): EVModel[] {
  if (!meta.hasCustomEdits) return serverModels;
  if (meta.clearedAllAt > 0 && serverUpdatedAt <= meta.clearedAllAt) {
    return [];
  }
  if (serverUpdatedAt > 0 && serverUpdatedAt >= meta.lastMutationAt) {
    return serverModels;
  }
  const deletedIdSet = new Set(meta.deletedIds);
  const deletedBrandSet = new Set(meta.deletedBrands.map((b) => normalizeBrandName(b).toLowerCase().trim()));
  return serverModels.filter((m) => {
    if (!m) return false;
    const id = String(m.id || '').trim();
    if (id && deletedIdSet.has(id)) return false;
    const bNorm = normalizeBrandName(m.brand || '').toLowerCase().trim();
    if (bNorm && deletedBrandSet.has(bNorm)) return false;
    return true;
  });
}

const STALE_IMAGE_PATTERNS = [
  'crownelectricmobility.com/_next/image',
  'yadea.com.pk/wp-content/uploads',
  'DSC06551.webp',
  'OKT-Graphene.webp',
  'okg-para-new.jpg',
  'OMAX.jpg.webp',
  'ova-animatecard1.png',
  'OVEGA.jpg.webp',
];

function hydrateCatalogImages(list: EVModel[]): EVModel[] {
  const defaultById = new Map(EV_MODELS.map((m) => [m.id, m]));
  return list.map((m) => {
    if (!m || !m.id) return m;
    const def = defaultById.get(m.id);
    if (!def) return m;
    const img = m.image || '';
    const isBroken = !img || STALE_IMAGE_PATTERNS.some((pat) => img.includes(pat));
    const hasStaleFeature = Array.isArray(m.featureHighlights) &&
      m.featureHighlights.some((f) => f.image && STALE_IMAGE_PATTERNS.some((pat) => f.image!.includes(pat)));
    if (isBroken || hasStaleFeature) {
      return {
        ...m,
        image: isBroken ? def.image : m.image,
        featureHighlights: hasStaleFeature ? def.featureHighlights : m.featureHighlights,
      };
    }
    return m;
  });
}

function saveCatalogToLocalStorage(list: EVModel[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    try {
      // If inline base64 images exceed ~5MB localStorage quota, keep full text/specs without oversized data URLs
      const compact = list.map((m) =>
        m && typeof m.image === 'string' && m.image.startsWith('data:') && m.image.length > 40_000
          ? { ...m, image: '' }
          : m
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch (e) {
      console.warn('Failed to cache models in localStorage:', e);
    }
  }
}

async function adminFetch(url: string, init: RequestInit = {}): Promise<Response> {
  const baseHeaders = (init.headers as Record<string, string>) || {};
  let res = await fetch(url, {
    ...init,
    headers: getAdminAuthHeaders(baseHeaders),
    credentials: 'include',
  });

  if (res.status === 401) {
    try {
      const sessionRes = await fetch('/api/admin/session', {
        cache: 'no-store',
        credentials: 'include',
      });
      const isJson = sessionRes.headers.get('content-type')?.includes('application/json');
      if (sessionRes.ok && isJson) {
        const sessionData = await sessionRes.json().catch(() => null);
        if (sessionData?.authenticated && sessionData?.token) {
          setAdminToken(sessionData.token);
          res = await fetch(url, {
            ...init,
            headers: getAdminAuthHeaders(baseHeaders),
            credentials: 'include',
          });
        }
      }
    } catch {
      // ignore session refresh errors and let original 401 propagate
    }

    if (res.status === 401 && typeof window !== 'undefined') {
      clearAdminToken();
      window.dispatchEvent(new Event('goinfoev-admin-unauthorized'));
    }
  }

  return res;
}

async function extractBackendError(res: Response, fallback: string): Promise<string> {
  try {
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (data?.error && typeof data.error === 'string') {
        return data.error;
      }
    }
  } catch {
    // ignore parse failure
  }
  if (res.status === 401) {
    return 'Admin authentication expired or required. Please sign in to the Admin Portal and try again.';
  }
  if (res.status === 413) {
    return 'Catalog payload is too large for the server. Try uploading smaller images or batches.';
  }
  return `${fallback} (HTTP ${res.status})`;
}

export interface CatalogContextType {
  models: EVModel[];
  loading: boolean;
  refreshCatalog: (force?: boolean) => Promise<void>;
  totalCount: number;
  brands: string[];
  brandCounts: Record<string, number>;
  importModels: (
    newModels: EVModel[],
    mode: 'replace' | 'append',
    targetBrand?: string
  ) => Promise<{ success: boolean; count: number; error?: string }>;
  updateModel: (updatedModel: EVModel) => Promise<{ success: boolean; error?: string }>;
  uploadImageFile: (file: File) => Promise<{ success: boolean; url?: string; error?: string }>;
  deleteModel: (id: string) => Promise<boolean>;
  deleteBrand: (brandName: string) => Promise<boolean>;
  deleteAllBrands: () => Promise<boolean>;
  resetToDefault: () => Promise<boolean>;
  exportToCSV: () => void;
  downloadTemplate: () => void;
}

const CatalogContext = createContext<CatalogContextType | undefined>(undefined);

export const CatalogProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize with localStorage cached catalog if available, or factory default EV_MODELS
  const [models, setModels] = useState<EVModel[]>(() => {
    try {
      LEGACY_STORAGE_KEYS.forEach((k) => localStorage.removeItem(k));
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached !== null) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed)) {
          return hydrateCatalogImages(parsed);
        }
      }
    } catch (e) {
      console.warn('Could not read cached catalog from localStorage:', e);
    }
    return EV_MODELS;
  });

  const [loading, setLoading] = useState<boolean>(false);

  // Guard against stale GET responses or background polls overwriting recent/in-flight mutations
  const mutationInFlightRef = useRef<number>(0);
  const lastMutationAtRef = useRef<number>(0);
  const catalogVersionRef = useRef<number>(0);
  const modelsRef = useRef<EVModel[]>(models);
  modelsRef.current = models;

  const beginMutation = () => {
    mutationInFlightRef.current += 1;
    catalogVersionRef.current += 1;
    lastMutationAtRef.current = Date.now();
  };

  const endMutation = () => {
    mutationInFlightRef.current = Math.max(0, mutationInFlightRef.current - 1);
    lastMutationAtRef.current = Date.now();
  };

  // Sync with backend API on mount / polling / explicit refresh
  const refreshCatalog = useCallback(async (force = false) => {
    if (!force) {
      if (mutationInFlightRef.current > 0) return;
      if (Date.now() - lastMutationAtRef.current < 60000) return;
    }

    const versionAtStart = catalogVersionRef.current;
    setLoading(true);
    try {
      const res = await fetch('/api/catalog/models', {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          Pragma: 'no-cache',
        },
      });
      if (res.ok) {
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) return;
        const data = await res.json();
        if (data && Array.isArray(data.models)) {
          // Ignore stale GET if a local mutation ran while this fetch was in flight
          if (!force && (mutationInFlightRef.current > 0 || catalogVersionRef.current !== versionAtStart)) {
            return;
          }
          const meta = loadCatalogMeta();
          const serverPersisted = data.persisted !== false;
          const serverUpdatedAt = Number(data.updatedAt || 0);

          // On serverless cold starts where the server only has unpersisted factory defaults,
          // NEVER overwrite the user's locally deleted or customized catalog.
          if (!serverPersisted && (meta.hasCustomEdits || hasCachedCatalog())) {
            return;
          }

          const reconciled = applyCatalogMetaToList(data.models, meta, serverUpdatedAt);
          const hydrated = hydrateCatalogImages(reconciled);
          setModels(hydrated);
          saveCatalogToLocalStorage(hydrated);
        }
      }
    } catch (err) {
      console.warn('Catalog backend sync failed, using client storage:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCatalog(true);

    // Revalidate on window focus
    const handleFocus = () => {
      void refreshCatalog(false);
    };
    window.addEventListener('focus', handleFocus);

    // Cross-tab storage updates
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (Array.isArray(parsed)) {
            setModels(hydrateCatalogImages(parsed));
          }
        } catch (err) {
          console.warn('Storage sync parse failed:', err);
        }
      }
    };
    window.addEventListener('storage', handleStorage);

    // External sync refresh trigger (e.g. after Admin pulls snapshot from Hostinger MySQL)
    const handleExternalRefresh = (event: Event) => {
      const detail = (event as CustomEvent<{ clearMeta?: boolean }>)?.detail;
      if (detail?.clearMeta) {
        clearCatalogMeta();
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
        lastMutationAtRef.current = 0;
        catalogVersionRef.current += 1;
      }
      void refreshCatalog(true);
    };
    window.addEventListener('goinfoev-catalog-refresh', handleExternalRefresh);

    // Background auto-refresh polling (every 15 seconds) so external sync or admin uploads appear everywhere
    const pollInterval = setInterval(() => {
      void refreshCatalog(false);
    }, 15000);

    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('goinfoev-catalog-refresh', handleExternalRefresh);
      clearInterval(pollInterval);
    };
  }, [refreshCatalog]);

  // Save models to both localStorage and backend, automatically chunking large catalogs so 50 MB / multi-batch uploads never hit 413
  const persistModels = async (
    updatedList: EVModel[],
    previousList: EVModel[]
  ): Promise<{ success: boolean; error?: string }> => {
    setModels(updatedList);
    saveCatalogToLocalStorage(updatedList);

    try {
      const approxTotalBytes = JSON.stringify({ models: updatedList }).length;
      const MAX_CHUNK_BYTES = 1_200_000;

      if (approxTotalBytes <= MAX_CHUNK_BYTES || updatedList.length === 0) {
        const res = await adminFetch('/api/admin/catalog/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ models: updatedList }),
        });

        const contentType = res.headers.get('content-type') || '';
        if (res.ok) {
          if (contentType.includes('application/json')) {
            const data = await res.json().catch(() => null);
            if (data && Array.isArray(data.models)) {
              const hydrated = hydrateCatalogImages(data.models);
              setModels(hydrated);
              saveCatalogToLocalStorage(hydrated);
            }
          }
          return { success: true };
        }

        if (res.status === 404 && !contentType.includes('application/json')) {
          return { success: true };
        }

        const errorMsg = await extractBackendError(res, 'Failed to save catalog to server');
        setModels(previousList);
        saveCatalogToLocalStorage(previousList);
        return { success: false, error: errorMsg };
      }

      // Split into <= 1.8 MB JSON chunks
      const chunks: EVModel[][] = [];
      let currentChunk: EVModel[] = [];
      let currentBytes = 0;
      for (const m of updatedList) {
        const itemBytes = JSON.stringify(m).length + 2;
        if (currentChunk.length > 0 && currentBytes + itemBytes > MAX_CHUNK_BYTES) {
          chunks.push(currentChunk);
          currentChunk = [];
          currentBytes = 0;
        }
        currentChunk.push(m);
        currentBytes += itemBytes;
      }
      if (currentChunk.length > 0) chunks.push(currentChunk);

      let finalModels: EVModel[] | null = null;
      for (let idx = 0; idx < chunks.length; idx += 1) {
        const res = await adminFetch('/api/admin/catalog/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            models: chunks[idx],
            chunkMode: idx === 0 ? 'start' : 'append',
          }),
        });
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok) {
          if (res.status === 404 && !contentType.includes('application/json')) {
            return { success: true };
          }
          const errorMsg = await extractBackendError(res, 'Failed to save catalog batch to server');
          setModels(previousList);
          saveCatalogToLocalStorage(previousList);
          return { success: false, error: errorMsg };
        }
        if (idx === chunks.length - 1 && contentType.includes('application/json')) {
          const data = await res.json().catch(() => null);
          if (data && Array.isArray(data.models)) {
            finalModels = data.models;
          }
        }
      }

      if (finalModels) {
        const hydrated = hydrateCatalogImages(finalModels);
        setModels(hydrated);
        saveCatalogToLocalStorage(hydrated);
      }
      return { success: true };
    } catch (e: any) {
      const errorMsg = e?.message || 'Network error while saving catalog to server.';
      setModels(previousList);
      saveCatalogToLocalStorage(previousList);
      return { success: false, error: errorMsg };
    }
  };

  // Import models: mode 'replace' deletes existing models of targetBrand and inserts new ones
  const importModels = async (
    newModels: EVModel[],
    mode: 'replace' | 'append',
    targetBrand?: string
  ): Promise<{ success: boolean; count: number; error?: string }> => {
    if (!newModels || newModels.length === 0) {
      return { success: false, count: 0, error: 'No valid models to import.' };
    }

    const previousList = modelsRef.current || [];
    let updatedList: EVModel[] = [];
    const replacedIds: string[] = [];

    const incomingBrandSet = new Set(
      newModels.map((m) => normalizeBrandName(m?.brand || '').toLowerCase().trim()).filter(Boolean)
    );

    if (mode === 'replace') {
      const normalizedTarget = targetBrand ? normalizeBrandName(targetBrand).toLowerCase().trim() : '';
      const isSingleBrandReplace = Boolean(
        normalizedTarget &&
          normalizedTarget !== 'custom ev' &&
          normalizedTarget !== 'auto' &&
          normalizedTarget !== 'multiple'
      );

      if (isSingleBrandReplace) {
        const remaining: EVModel[] = [];
        for (const m of previousList) {
          if (normalizeBrandName(m?.brand || '').toLowerCase().trim() === normalizedTarget) {
            if (m?.id) replacedIds.push(String(m.id).trim());
          } else {
            remaining.push(m);
          }
        }
        updatedList = [...remaining, ...newModels];
      } else if (incomingBrandSet.size > 0) {
        // Multi-brand CSV replace: replace all existing models belonging to any brand present in the import
        const remaining: EVModel[] = [];
        for (const m of previousList) {
          const bNorm = normalizeBrandName(m?.brand || '').toLowerCase().trim();
          if (bNorm && incomingBrandSet.has(bNorm)) {
            if (m?.id) replacedIds.push(String(m.id).trim());
          } else {
            remaining.push(m);
          }
        }
        updatedList = [...remaining, ...newModels];
      } else {
        updatedList = [...newModels];
      }
    } else {
      // Append mode: update if matching id exists, otherwise append
      const existingIds = new Set(newModels.map(m => m?.id).filter(Boolean));
      const remaining = previousList.filter(m => m && !existingIds.has(m.id));
      updatedList = [...remaining, ...newModels];
    }

    const incomingIdSet = new Set(newModels.map((m) => String(m?.id || '').trim()).filter(Boolean));
    const prevMeta = loadCatalogMeta();
    const nextDeletedIds = Array.from(
      new Set([
        ...prevMeta.deletedIds.filter((id) => !incomingIdSet.has(id)),
        ...replacedIds.filter((id) => !incomingIdSet.has(id)),
      ])
    );
    saveCatalogMeta({
      hasCustomEdits: true,
      clearedAllAt: 0,
      deletedIds: nextDeletedIds,
      deletedBrands: prevMeta.deletedBrands.filter(
        (b) => !incomingBrandSet.has(normalizeBrandName(b).toLowerCase().trim())
      ),
      lastMutationAt: Date.now(),
    });

    beginMutation();
    try {
      const result = await persistModels(updatedList, previousList);
      if (!result.success) {
        saveCatalogMeta(prevMeta);
        return { success: false, count: 0, error: result.error || 'Failed to persist imported models to server.' };
      }
      return { success: true, count: newModels.length };
    } finally {
      endMutation();
    }
  };

  // Update or add individual product model
  const updateModel = async (updatedModel: EVModel): Promise<{ success: boolean; error?: string }> => {
    const previousList = modelsRef.current || [];
    beginMutation();
    try {
      const index = previousList.findIndex(m => m.id === updatedModel.id);
      const updatedList = [...previousList];
      if (index === -1) {
        updatedList.unshift({ ...updatedModel });
      } else {
        updatedList[index] = { ...updatedModel };
      }

      // Update local state, localStorage, and meta tombstones immediately
      const prevMeta = loadCatalogMeta();
      const updatedId = String(updatedModel.id || '').trim();
      const updatedBrand = normalizeBrandName(updatedModel.brand || '').toLowerCase().trim();
      saveCatalogMeta({
        hasCustomEdits: true,
        clearedAllAt: 0,
        deletedIds: prevMeta.deletedIds.filter((id) => id !== updatedId),
        deletedBrands: prevMeta.deletedBrands.filter(
          (b) => normalizeBrandName(b).toLowerCase().trim() !== updatedBrand
        ),
        lastMutationAt: Date.now(),
      });
      setModels(updatedList);
      saveCatalogToLocalStorage(updatedList);

      // Sync with backend API
      try {
        const res = await adminFetch(`/api/catalog/models/${encodeURIComponent(updatedModel.id)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedModel),
        });

        if (res.ok) {
          return { success: true };
        }

        const contentType = res.headers.get('content-type') || '';
        // If static host without backend API, allow local save
        if (res.status === 404 && !contentType.includes('application/json')) {
          return { success: true };
        }

        // Fallback to full catalog save endpoint
        const fallbackRes = await persistModels(updatedList, previousList);
        if (fallbackRes.success) {
          return { success: true };
        }
        return {
          success: false,
          error: fallbackRes.error || (await extractBackendError(res, 'Failed to save product changes')),
        };
      } catch {
        const fallbackRes = await persistModels(updatedList, previousList);
        if (fallbackRes.success) {
          return { success: true };
        }
        return {
          success: false,
          error: fallbackRes.error || 'Failed to reach server to save product update.',
        };
      }
    } catch (err: any) {
      console.error('Update model failed:', err);
      return { success: false, error: err?.message || 'Failed to update model' };
    } finally {
      endMutation();
    }
  };

  // Upload image file to server (or client fallback)
  const uploadImageFile = async (file: File): Promise<{ success: boolean; url?: string; error?: string }> => {
    const compressIfOversized = async (rawDataUrl: string, maxLen = 1_200_000): Promise<string> => {
      if (typeof document === 'undefined' || rawDataUrl.length <= maxLen) return rawDataUrl;
      try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new Image();
          el.onload = () => resolve(el);
          el.onerror = reject;
          el.src = rawDataUrl;
        });
        const maxDim = 1280;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h);
          w = Math.max(1, Math.round(w * ratio));
          h = Math.max(1, Math.round(h * ratio));
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return rawDataUrl;
        ctx.drawImage(img, 0, 0, w, h);
        const webp = canvas.toDataURL('image/webp', 0.84);
        if (webp.startsWith('data:image/webp') && webp.length < rawDataUrl.length) return webp;
        const jpeg = canvas.toDataURL('image/jpeg', 0.84);
        return jpeg.length < rawDataUrl.length ? jpeg : rawDataUrl;
      } catch {
        return rawDataUrl;
      }
    };

    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const rawDataUrl = e.target?.result as string;
        if (!rawDataUrl) {
          resolve({ success: false, error: 'Failed to read image file' });
          return;
        }
        const dataUrl = rawDataUrl.length > 2_500_000 ? await compressIfOversized(rawDataUrl, 1_200_000) : rawDataUrl;

        try {
          const res = await adminFetch('/api/catalog/upload-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              dataUrl,
              filename: file.name,
            }),
          });

          if (res.ok) {
            const data = await res.json();
            if (data.url) {
              const returned = String(data.url);
              const safeUrl = returned.startsWith('data:') && returned.length > 900_000
                ? await compressIfOversized(returned, 800_000)
                : returned;
              resolve({ success: true, url: safeUrl });
              return;
            }
          }
          const safeFallback = await compressIfOversized(dataUrl, 800_000);
          resolve({ success: true, url: safeFallback });
        } catch {
          const safeFallback = await compressIfOversized(dataUrl, 800_000);
          resolve({ success: true, url: safeFallback });
        }
      };

      reader.onerror = () => {
        resolve({ success: false, error: 'Error reading file from disk' });
      };

      reader.readAsDataURL(file);
    });
  };

  // Delete individual model
  const deleteModel = async (id: string): Promise<boolean> => {
    const targetId = String(id).trim();
    const previousList = modelsRef.current || [];
    const updated = previousList.filter(m => String(m?.id || '').trim() !== targetId);

    const prevMeta = loadCatalogMeta();
    saveCatalogMeta({
      ...prevMeta,
      hasCustomEdits: true,
      deletedIds: Array.from(new Set([...prevMeta.deletedIds, targetId])),
      lastMutationAt: Date.now(),
    });

    beginMutation();
    setModels(updated);
    saveCatalogToLocalStorage(updated);

    try {
      const res = await adminFetch(`/api/catalog/models/${encodeURIComponent(targetId)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        return true;
      }
      const fallback = await persistModels(updated, previousList);
      if (!fallback.success) saveCatalogMeta(prevMeta);
      return fallback.success;
    } catch (err) {
      console.warn('Backend DELETE route failed, falling back to full save:', err);
      const fallback = await persistModels(updated, previousList);
      if (!fallback.success) saveCatalogMeta(prevMeta);
      return fallback.success;
    } finally {
      endMutation();
    }
  };

  // Delete entire brand fleet
  const deleteBrand = async (brandName: string): Promise<boolean> => {
    const cleanBrand = String(brandName || '').toLowerCase().trim();
    const cleanNorm = normalizeBrandName(cleanBrand).toLowerCase().trim();
    const previousList = modelsRef.current || [];
    const removedIds: string[] = [];
    const updated = previousList.filter(m => {
      const b = (m?.brand || '').toLowerCase().trim();
      const isTarget = b === cleanBrand || normalizeBrandName(b).toLowerCase().trim() === cleanNorm;
      if (isTarget && m?.id) removedIds.push(String(m.id).trim());
      return !isTarget;
    });

    const prevMeta = loadCatalogMeta();
    saveCatalogMeta({
      ...prevMeta,
      hasCustomEdits: true,
      deletedIds: Array.from(new Set([...prevMeta.deletedIds, ...removedIds])),
      deletedBrands: Array.from(new Set([...prevMeta.deletedBrands, cleanNorm])),
      lastMutationAt: Date.now(),
    });

    beginMutation();
    setModels(updated);
    saveCatalogToLocalStorage(updated);

    try {
      const res = await adminFetch(`/api/catalog/brands/${encodeURIComponent(brandName.trim())}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        return true;
      }
      const fallback = await persistModels(updated, previousList);
      if (!fallback.success) saveCatalogMeta(prevMeta);
      return fallback.success;
    } catch (err) {
      console.warn('Backend DELETE brand route failed, falling back to full save:', err);
      const fallback = await persistModels(updated, previousList);
      if (!fallback.success) saveCatalogMeta(prevMeta);
      return fallback.success;
    } finally {
      endMutation();
    }
  };

  // Delete ALL brand fleets / clear catalog
  const deleteAllBrands = async (): Promise<boolean> => {
    const previousList = modelsRef.current || [];
    const allIds = previousList.map((m) => String(m?.id || '').trim()).filter(Boolean);
    const prevMeta = loadCatalogMeta();
    saveCatalogMeta({
      hasCustomEdits: true,
      clearedAllAt: Date.now(),
      deletedIds: Array.from(new Set([...prevMeta.deletedIds, ...allIds])),
      deletedBrands: prevMeta.deletedBrands,
      lastMutationAt: Date.now(),
    });

    beginMutation();
    setModels([]);
    saveCatalogToLocalStorage([]);

    try {
      const res = await adminFetch('/api/catalog/clear', {
        method: 'DELETE',
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok || (res.status === 404 && !contentType.includes('application/json'))) {
        return true;
      }
      const fallback = await persistModels([], previousList);
      if (!fallback.success) {
        saveCatalogMeta(prevMeta);
        setModels(previousList);
        saveCatalogToLocalStorage(previousList);
      }
      return fallback.success;
    } catch (err) {
      console.warn('Backend clear route failed, falling back to full save:', err);
      const fallback = await persistModels([], previousList);
      if (!fallback.success) {
        saveCatalogMeta(prevMeta);
        setModels(previousList);
        saveCatalogToLocalStorage(previousList);
      }
      return fallback.success;
    } finally {
      endMutation();
    }
  };

  // Reset to default baseline EV_MODELS
  const resetToDefault = async (): Promise<boolean> => {
    const previousList = modelsRef.current || [];
    beginMutation();
    try {
      localStorage.removeItem(STORAGE_KEY);
      clearCatalogMeta();
    } catch (e) {
      console.warn(e);
    }
    setModels(EV_MODELS);
    try {
      const res = await adminFetch('/api/admin/catalog/reset', {
        method: 'POST',
      });
      if (res.ok) {
        return true;
      }
      const contentType = res.headers.get('content-type') || '';
      if (res.status === 404 && !contentType.includes('application/json')) {
        return true;
      }
      setModels(previousList);
      saveCatalogToLocalStorage(previousList);
      return false;
    } catch (e) {
      console.warn('Backend reset failed:', e);
      setModels(previousList);
      saveCatalogToLocalStorage(previousList);
      return false;
    } finally {
      endMutation();
    }
  };

  // Export current catalog to downloadable CSV
  const exportToCSV = () => {
    const csvContent = exportModelsToCSV(models || []);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `pakev_fleet_catalog_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Download template CSV
  const downloadTemplate = () => {
    const templateContent = getSampleCSVTemplate();
    const blob = new Blob([templateContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `pakev_sample_product_import_template.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Computed brand statistics
  const { brands, brandCounts } = useMemo(() => {
    const counts: Record<string, number> = {};
    (models || []).forEach(m => {
      if (!m) return;
      const b = (m.brand && m.brand.trim()) || 'Other';
      counts[b] = (counts[b] || 0) + 1;
    });
    const uniqueBrands = Object.keys(counts).sort((a, b) => a.localeCompare(b));
    return { brands: uniqueBrands, brandCounts: counts };
  }, [models]);

  return (
    <CatalogContext.Provider
      value={{
        models,
        loading,
        refreshCatalog,
        totalCount: models.length,
        brands,
        brandCounts,
        importModels,
        updateModel,
        uploadImageFile,
        deleteModel,
        deleteBrand,
        deleteAllBrands,
        resetToDefault,
        exportToCSV,
        downloadTemplate
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
};

export const useCatalog = (): CatalogContextType => {
  const context = useContext(CatalogContext);
  if (!context) {
    return {
      models: EV_MODELS,
      loading: false,
      refreshCatalog: async () => {},
      totalCount: EV_MODELS.length,
      brands: Array.from(new Set(EV_MODELS.map((m) => m.brand).filter(Boolean))).sort((a, b) => a.localeCompare(b)),
      brandCounts: {},
      importModels: async () => ({ success: false, count: 0 }),
      updateModel: async () => ({ success: false, error: 'Context not found' }),
      uploadImageFile: async () => ({ success: false, error: 'Context not found' }),
      deleteModel: async () => false,
      deleteBrand: async () => false,
      deleteAllBrands: async () => false,
      resetToDefault: async () => false,
      exportToCSV: () => {},
      downloadTemplate: () => {}
    };
  }
  return context;
};
