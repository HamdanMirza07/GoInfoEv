import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo, useRef, useCallback } from 'react';
import { EV_MODELS, EVModel } from '../data/evModels';
import { exportModelsToCSV, getSampleCSVTemplate, normalizeBrandName } from '../utils/csvParser';
import { clearAdminToken, getAdminAuthHeaders, setAdminToken } from '../utils/authHeaders';

const STORAGE_KEY = 'pakev_custom_catalog_v5';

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
  } catch (e) {
    console.warn('Failed to cache models in localStorage:', e);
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
      if (Date.now() - lastMutationAtRef.current < 4000) return;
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
          const hydrated = hydrateCatalogImages(data.models);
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

    // Background auto-refresh polling (every 15 seconds) so external sync or admin uploads appear everywhere
    const pollInterval = setInterval(() => {
      void refreshCatalog(false);
    }, 15000);

    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('storage', handleStorage);
      clearInterval(pollInterval);
    };
  }, [refreshCatalog]);

  // Save models to both localStorage and backend, strictly verifying persistence
  const persistModels = async (
    updatedList: EVModel[],
    previousList: EVModel[]
  ): Promise<{ success: boolean; error?: string }> => {
    setModels(updatedList);
    saveCatalogToLocalStorage(updatedList);

    try {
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

      // If static hosting without backend API (HTML 404), keep localStorage copy
      if (res.status === 404 && !contentType.includes('application/json')) {
        return { success: true };
      }

      const errorMsg = await extractBackendError(res, 'Failed to save catalog to server');
      setModels(previousList);
      saveCatalogToLocalStorage(previousList);
      return { success: false, error: errorMsg };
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

    if (mode === 'replace') {
      const brandToReplace = normalizeBrandName(targetBrand || newModels[0]?.brand || '').toLowerCase().trim();
      if (brandToReplace && brandToReplace !== 'custom ev') {
        // Filter out all models belonging to this brand (normalized for variants like Crown vs Crown Electric)
        const remaining = previousList.filter(
          m => normalizeBrandName(m?.brand || '').toLowerCase().trim() !== brandToReplace
        );
        updatedList = [...remaining, ...newModels];
      } else {
        updatedList = [...previousList, ...newModels];
      }
    } else {
      // Append mode: update if matching id exists, otherwise append
      const existingIds = new Set(newModels.map(m => m?.id).filter(Boolean));
      const remaining = previousList.filter(m => m && !existingIds.has(m.id));
      updatedList = [...remaining, ...newModels];
    }

    beginMutation();
    try {
      const result = await persistModels(updatedList, previousList);
      if (!result.success) {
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

      // Update local state and localStorage immediately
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
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUrl = e.target?.result as string;
        if (!dataUrl) {
          resolve({ success: false, error: 'Failed to read image file' });
          return;
        }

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
              resolve({ success: true, url: data.url });
              return;
            }
          }
          // Server returned non-ok or no url, use dataUrl fallback
          resolve({ success: true, url: dataUrl });
        } catch {
          // Fallback to dataUrl in offline/local situations
          resolve({ success: true, url: dataUrl });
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
      return fallback.success;
    } catch (err) {
      console.warn('Backend DELETE route failed, falling back to full save:', err);
      const fallback = await persistModels(updated, previousList);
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
    const updated = previousList.filter(m => {
      const b = (m?.brand || '').toLowerCase().trim();
      return b !== cleanBrand && normalizeBrandName(b).toLowerCase().trim() !== cleanNorm;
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
      return fallback.success;
    } catch (err) {
      console.warn('Backend DELETE brand route failed, falling back to full save:', err);
      const fallback = await persistModels(updated, previousList);
      return fallback.success;
    } finally {
      endMutation();
    }
  };

  // Delete ALL brand fleets / clear catalog
  const deleteAllBrands = async (): Promise<boolean> => {
    const previousList = modelsRef.current || [];
    beginMutation();
    setModels([]);
    saveCatalogToLocalStorage([]);

    try {
      const res = await adminFetch('/api/catalog/clear', {
        method: 'DELETE',
      });
      if (res.ok) {
        return true;
      }
      const fallback = await persistModels([], previousList);
      return fallback.success;
    } catch (err) {
      console.warn('Backend clear route failed, falling back to full save:', err);
      const fallback = await persistModels([], previousList);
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
      brands: ['Crown', 'Jinpeng', 'Metro', 'Yadea'],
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
