import JSZip from 'jszip';
import { EVModel } from '../data/evModels';
import { parseEVModelsCSV } from './csvParser';
import { convertArbitraryCSVToEVModels } from './csvConverter';
import { getAdminAuthHeaders, setAdminToken } from './authHeaders';

export interface ZipFleetImportResult {
  success: boolean;
  models: EVModel[];
  csvText: string;
  csvFileName?: string;
  detectedBrand?: string;
  totalImagesInZip: number;
  matchedImagesCount: number;
  uploadedImagesCount: number;
  error?: string;
}

const IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'webp', 'gif']);

function normalizeKey(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function getBasename(filepath: string): string {
  const parts = filepath.split('/');
  return parts[parts.length - 1] || filepath;
}

function getStem(filename: string): string {
  const base = getBasename(filename);
  const dotIdx = base.lastIndexOf('.');
  return dotIdx > 0 ? base.slice(0, dotIdx) : base;
}

function getExt(filename: string): string {
  const base = getBasename(filename);
  const dotIdx = base.lastIndexOf('.');
  return dotIdx > 0 ? base.slice(dotIdx + 1).toLowerCase() : '';
}

/**
 * Inspects binary magic bytes to guarantee the DataURL MIME subtype matches actual file bytes.
 */
function detectMimeFromBytes(bytes: Uint8Array, fallbackExt: string): string {
  if (bytes.length >= 4 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return 'image/png';
  }
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg';
  }
  if (bytes.length >= 4 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38) {
    return 'image/gif';
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp';
  }
  if (fallbackExt === 'png') return 'image/png';
  if (fallbackExt === 'gif') return 'image/gif';
  if (fallbackExt === 'webp') return 'image/webp';
  return 'image/jpeg';
}

function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

async function compressImageDataUrlForJson(dataUrl: string, maxBytes = 900_000): Promise<string> {
  if (typeof document === 'undefined' || dataUrl.length <= maxBytes) return dataUrl;
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = dataUrl;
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
    if (!ctx) return dataUrl;
    ctx.drawImage(img, 0, 0, w, h);
    const webp = canvas.toDataURL('image/webp', 0.82);
    if (webp.startsWith('data:image/webp') && webp.length < dataUrl.length) {
      return webp;
    }
    const jpeg = canvas.toDataURL('image/jpeg', 0.82);
    return jpeg.length < dataUrl.length ? jpeg : dataUrl;
  } catch {
    return dataUrl;
  }
}

async function uploadZipImageEntry(
  entry: JSZip.JSZipObject,
  fileName: string
): Promise<string> {
  const bytes = await entry.async('uint8array');
  const ext = getExt(fileName);
  const mime = detectMimeFromBytes(bytes, ext);
  const base64 = uint8ToBase64(bytes);
  let dataUrl = `data:${mime};base64,${base64}`;

  // Keep payload safely under serverless 4.5 MB limit if direct JSON upload is needed
  if (dataUrl.length > 2_500_000) {
    dataUrl = await compressImageDataUrlForJson(dataUrl, 1_200_000);
  }

  try {
    const payload = JSON.stringify({
      dataUrl,
      filename: getBasename(fileName)
    });

    let res = await fetch('/api/catalog/upload-image', {
      method: 'POST',
      headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
      credentials: 'include',
      body: payload
    });

    if (res.status === 401) {
      const sRes = await fetch('/api/admin/session', { credentials: 'include' });
      const sData = await sRes.json().catch(() => null);
      if (sRes.ok && sData?.authenticated && sData?.token) {
        setAdminToken(sData.token);
        res = await fetch('/api/catalog/upload-image', {
          method: 'POST',
          headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
          credentials: 'include',
          body: payload
        });
      }
    }

    if (res.ok) {
      const data = await res.json();
      if (data?.url) {
        const returnedUrl = String(data.url);
        if (returnedUrl.startsWith('data:') && returnedUrl.length > 900_000) {
          return await compressImageDataUrlForJson(returnedUrl, 800_000);
        }
        return returnedUrl;
      }
    }
  } catch {
    // Fallback to embedded dataUrl if backend unavailable
  }

  return dataUrl.length > 900_000 ? await compressImageDataUrlForJson(dataUrl, 800_000) : dataUrl;
}

/**
 * Extracts a CSV and accompanying image assets from a ZIP archive, matches images to CSV rows,
 * uploads matched images to /uploads/, and returns staged EVModel entries.
 */
export async function processFleetZipFile(
  file: File,
  targetBrandOverride?: string
): Promise<ZipFleetImportResult> {
  try {
    const zip = await JSZip.loadAsync(file);

    const csvEntries: { path: string; entry: JSZip.JSZipObject; depth: number }[] = [];
    const imageEntries: { path: string; base: string; normStem: string; entry: JSZip.JSZipObject }[] = [];

    zip.forEach((relativePath, zipEntry) => {
      if (zipEntry.dir) return;
      const lowerPath = relativePath.toLowerCase();
      if (lowerPath.startsWith('__macosx/') || getBasename(relativePath).startsWith('._')) {
        return;
      }
      const ext = getExt(relativePath);
      if (ext === 'csv') {
        csvEntries.push({
          path: relativePath,
          entry: zipEntry,
          depth: relativePath.split('/').length
        });
      } else if (IMAGE_EXTENSIONS.has(ext)) {
        imageEntries.push({
          path: relativePath,
          base: getBasename(relativePath).toLowerCase(),
          normStem: normalizeKey(getStem(relativePath)),
          entry: zipEntry
        });
      }
    });

    if (csvEntries.length === 0) {
      return {
        success: false,
        models: [],
        csvText: '',
        totalImagesInZip: imageEntries.length,
        matchedImagesCount: 0,
        uploadedImagesCount: 0,
        error: 'ZIP archive does not contain any .csv file.'
      };
    }

    // Prefer shallowest CSV file
    csvEntries.sort((a, b) => a.depth - b.depth);
    const chosenCsv = csvEntries[0];
    const csvText = await chosenCsv.entry.async('string');

    if (!csvText || !csvText.trim()) {
      return {
        success: false,
        models: [],
        csvText: '',
        csvFileName: chosenCsv.path,
        totalImagesInZip: imageEntries.length,
        matchedImagesCount: 0,
        uploadedImagesCount: 0,
        error: `CSV file "${chosenCsv.path}" inside the ZIP is empty.`
      };
    }

    // Parse CSV models
    let parsedModels: EVModel[] = [];
    let detectedBrand: string | undefined = targetBrandOverride;

    const standardResult = parseEVModelsCSV(csvText, targetBrandOverride);
    const isQualityStandard =
      standardResult.success &&
      standardResult.models.length > 0 &&
      standardResult.models.some(m => m && m.model && !m.model.startsWith('Model '));

    if (isQualityStandard) {
      parsedModels = standardResult.models;
      detectedBrand = standardResult.detectedBrand || detectedBrand;
    } else {
      const smartResult = convertArbitraryCSVToEVModels(csvText, {}, { defaultBrand: targetBrandOverride });
      if (smartResult.success && smartResult.models.length > 0) {
        parsedModels = smartResult.models;
        detectedBrand = smartResult.models[0]?.brand || detectedBrand;
      } else {
        return {
          success: false,
          models: [],
          csvText,
          csvFileName: chosenCsv.path,
          totalImagesInZip: imageEntries.length,
          matchedImagesCount: 0,
          uploadedImagesCount: 0,
          error: standardResult.error || smartResult.error || 'Could not parse CSV inside ZIP file.'
        };
      }
    }

    // Build image lookup maps
    const byExactPath = new Map<string, (typeof imageEntries)[0]>();
    const byBaseLower = new Map<string, (typeof imageEntries)[0]>();
    const byNormStem = new Map<string, (typeof imageEntries)[0]>();

    for (const img of imageEntries) {
      byExactPath.set(img.path.toLowerCase(), img);
      if (!byBaseLower.has(img.base)) {
        byBaseLower.set(img.base, img);
      }
      if (img.normStem && !byNormStem.has(img.normStem)) {
        byNormStem.set(img.normStem, img);
      }
    }

    const findMatchingZipImage = (m: EVModel): (typeof imageEntries)[0] | undefined => {
      // 1. Check m.image if it looks like a relative path or filename, or basename matches
      if (m.image) {
        const cleanedRef = m.image.replace(/^\.?\//, '').split('?')[0].toLowerCase();
        if (byExactPath.has(cleanedRef)) return byExactPath.get(cleanedRef);
        const refBase = getBasename(cleanedRef);
        if (byBaseLower.has(refBase)) return byBaseLower.get(refBase);
      }

      // 2. Check imageFileWhiteBgWebp (e.g. sparklithium.webp)
      if (m.imageFileWhiteBgWebp) {
        const f = m.imageFileWhiteBgWebp.replace(/^\.?\//, '').toLowerCase();
        if (byExactPath.has(f)) return byExactPath.get(f);
        const fBase = getBasename(f);
        if (byBaseLower.has(fBase)) return byBaseLower.get(fBase);
        const fStem = normalizeKey(getStem(f));
        if (fStem && byNormStem.has(fStem)) return byNormStem.get(fStem);
      }

      // 3. Check imageKey (e.g. sparklithium, knight-rider)
      if (m.imageKey) {
        const kNorm = normalizeKey(m.imageKey);
        if (kNorm && byNormStem.has(kNorm)) return byNormStem.get(kNorm);
      }

      // 4. Match by model + variant or model name
      const candidates = [
        m.variant ? `${m.model} ${m.variant}` : '',
        m.model,
        `${m.brand} ${m.model}`,
        m.id
      ].filter(Boolean);

      for (const c of candidates) {
        const norm = normalizeKey(c);
        if (norm && byNormStem.has(norm)) return byNormStem.get(norm);
      }

      // 5. Fallback partial stem match (at least 4 chars)
      const modelNorm = normalizeKey(m.model);
      if (modelNorm.length >= 4) {
        for (const img of imageEntries) {
          if (img.normStem && (img.normStem === modelNorm || img.normStem.includes(modelNorm))) {
            return img;
          }
        }
      }

      return undefined;
    };

    // Match each model & deduplicate image uploads
    const uploadPromiseCache = new Map<string, Promise<string>>();
    let matchedCount = 0;

    const getUploadedUrl = (imgItem: (typeof imageEntries)[0]): Promise<string> => {
      const existing = uploadPromiseCache.get(imgItem.path);
      if (existing) return existing;
      const promise = uploadZipImageEntry(imgItem.entry, imgItem.path);
      uploadPromiseCache.set(imgItem.path, promise);
      return promise;
    };

    const enrichedModels = await Promise.all(
      parsedModels.map(async (m) => {
        const matchedImg = findMatchingZipImage(m);
        if (!matchedImg) return m;
        matchedCount += 1;
        const uploadedUrl = await getUploadedUrl(matchedImg);
        return {
          ...m,
          image: uploadedUrl
        };
      })
    );

    return {
      success: true,
      models: enrichedModels,
      csvText,
      csvFileName: chosenCsv.path,
      detectedBrand,
      totalImagesInZip: imageEntries.length,
      matchedImagesCount: matchedCount,
      uploadedImagesCount: uploadPromiseCache.size
    };
  } catch (err: any) {
    return {
      success: false,
      models: [],
      csvText: '',
      totalImagesInZip: 0,
      matchedImagesCount: 0,
      uploadedImagesCount: 0,
      error: `Failed to read ZIP file: ${err?.message || 'Corrupted or invalid archive'}`
    };
  }
}
