import crypto from "crypto";
import dns from "dns";
import fs from "fs";
import net from "net";
import path from "path";
import type { EVModel } from "../data/evModels";
import { parseEVModelsCSV } from "../utils/csvParser";
import {
  hashPassword,
  sanitizeText,
  validateSafeImageBuffer,
  validateSafeImageUpload,
  verifyPassword,
} from "./security";
import { mimeTypeFromExt, saveMediaUploadToMysql } from "./mysqlSync";

const SYNC_CONFIG_FILE = process.env.VERCEL
  ? path.join("/tmp", "goinfoev_sync_config.json")
  : path.join(process.cwd(), "sync_config.json");

export interface SyncConfigStore {
  apiKeyHash?: string;
  apiKeyMasked?: string;
  apiKeyCreatedAt?: string;
  sourceUrl?: string;
  sourceToken?: string;
  lastSyncAt?: string;
  lastSyncSummary?: string;
}

export interface SyncPublicStatus {
  hasApiKey: boolean;
  apiKeySource: "env" | "generated" | "none";
  apiKeyMasked: string;
  apiKeyCreatedAt?: string;
  sourceUrl: string;
  hasSourceToken: boolean;
  lastSyncAt?: string;
  lastSyncSummary?: string;
}

let memorySyncConfig: SyncConfigStore | null = {
  apiKeyHash: "scrypt:17442eae1bbd3ad6ca9f60309699e86d:7beae8f8ab301443da467231b68c1fa763c3869f45a508f3b0a0930705ff979475288dec59f017922ac27b579ee1d3449b888d6182bdacbd726f0ab28e6f93e6",
  apiKeyMasked: "goinfo_ev_fb...9a25",
  apiKeyCreatedAt: "2026-11-28T19:45:04.000Z",
  sourceUrl: "",
};

function readSyncConfig(): SyncConfigStore {
  try {
    if (fs.existsSync(SYNC_CONFIG_FILE)) {
      const raw = fs.readFileSync(SYNC_CONFIG_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        memorySyncConfig = parsed as SyncConfigStore;
        return { ...memorySyncConfig };
      }
    }
  } catch (err) {
    console.warn("[FleetSync] Could not read sync_config.json:", err);
  }
  return memorySyncConfig ? { ...memorySyncConfig } : {};
}

function writeSyncConfig(config: SyncConfigStore): void {
  memorySyncConfig = { ...config };
  try {
    fs.writeFileSync(SYNC_CONFIG_FILE, JSON.stringify(config, null, 2), { encoding: "utf-8", mode: 0o600 });
  } catch (err) {
    console.warn("[FleetSync] Could not persist sync_config.json to disk (using in-memory cache):", err);
  }
}

function maskSecret(secret: string): string {
  const s = secret.trim();
  if (!s) return "";
  if (s.length <= 10) return `${s.slice(0, 3)}***${s.slice(-2)}`;
  return `${s.slice(0, 12)}...${s.slice(-4)}`;
}

export function getSyncConfigPublicStatus(): SyncPublicStatus {
  const store = readSyncConfig();
  const envKey = process.env.FLEET_SYNC_API_KEY?.trim();

  let hasApiKey = false;
  let apiKeySource: "env" | "generated" | "none" = "none";
  let apiKeyMasked = "";

  if (envKey && envKey.length >= 12) {
    hasApiKey = true;
    apiKeySource = "env";
    apiKeyMasked = maskSecret(envKey);
  } else if (store.apiKeyHash && store.apiKeyMasked) {
    hasApiKey = true;
    apiKeySource = "generated";
    apiKeyMasked = store.apiKeyMasked;
  }

  return {
    hasApiKey,
    apiKeySource,
    apiKeyMasked,
    apiKeyCreatedAt: store.apiKeyCreatedAt,
    sourceUrl: store.sourceUrl || "",
    hasSourceToken: Boolean(store.sourceToken && store.sourceToken.trim().length > 0),
    lastSyncAt: store.lastSyncAt,
    lastSyncSummary: store.lastSyncSummary,
  };
}

export function generateInboundSyncApiKey(): {
  apiKey: string;
  masked: string;
  createdAt: string;
} {
  const rawKey = `goinfo_ev_${crypto.randomBytes(20).toString("hex")}`;
  const masked = maskSecret(rawKey);
  const createdAt = new Date().toISOString();

  const store = readSyncConfig();
  store.apiKeyHash = hashPassword(rawKey);
  store.apiKeyMasked = masked;
  store.apiKeyCreatedAt = createdAt;
  writeSyncConfig(store);

  return { apiKey: rawKey, masked, createdAt };
}

export function revokeInboundSyncApiKey(): void {
  const store = readSyncConfig();
  delete store.apiKeyHash;
  delete store.apiKeyMasked;
  delete store.apiKeyCreatedAt;
  writeSyncConfig(store);
}

export function verifyInboundSyncApiKey(providedKey: string): boolean {
  const candidate = typeof providedKey === "string" ? providedKey.trim() : "";
  if (!candidate || candidate.length < 12 || candidate.length > 256) {
    return false;
  }

  const envKey = process.env.FLEET_SYNC_API_KEY?.trim();
  if (envKey && envKey.length >= 12) {
    const a = crypto.createHash("sha256").update(candidate).digest();
    const b = crypto.createHash("sha256").update(envKey).digest();
    if (crypto.timingSafeEqual(a, b)) {
      return true;
    }
  }

  const store = readSyncConfig();
  if (store.apiKeyHash && store.apiKeyHash.startsWith("scrypt:")) {
    return verifyPassword(candidate, store.apiKeyHash);
  }

  return false;
}

export function saveExternalSourceConfig(input: {
  sourceUrl?: string;
  sourceToken?: string;
  clearToken?: boolean;
}): SyncPublicStatus {
  const store = readSyncConfig();
  if (typeof input.sourceUrl === "string") {
    const cleanUrl = sanitizeText(input.sourceUrl, 1000);
    if (cleanUrl && !/^https?:\/\//i.test(cleanUrl)) {
      throw new Error("Source URL must begin with http:// or https://");
    }
    store.sourceUrl = cleanUrl;
  }
  if (input.clearToken) {
    delete store.sourceToken;
  } else if (typeof input.sourceToken === "string" && input.sourceToken.trim()) {
    store.sourceToken = sanitizeText(input.sourceToken, 1000);
  }
  writeSyncConfig(store);
  return getSyncConfigPublicStatus();
}

export function getSavedSourceCredentials(): { sourceUrl: string; sourceToken: string } {
  const store = readSyncConfig();
  return {
    sourceUrl: store.sourceUrl || "",
    sourceToken: store.sourceToken || "",
  };
}

export function recordSyncHistory(summary: string): void {
  const store = readSyncConfig();
  store.lastSyncAt = new Date().toISOString();
  store.lastSyncSummary = sanitizeText(summary, 300);
  writeSyncConfig(store);
}

// ==========================================
// SSRF PROTECTION & SAFE EXTERNAL FETCHING
// ==========================================

function isPrivateOrReservedIpv4(ip: string): boolean {
  const parts = ip.split(".").map((n) => Number(n));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8
  if (a === 127) return true; // 127.0.0.0/8
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local / cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
  if (a === 192 && b === 168) return true; // 192.168.0.0/16
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
  if (a >= 224) return true; // multicast & reserved
  return false;
}

function isPrivateOrReservedIp(ipRaw: string): boolean {
  const ip = ipRaw.trim().toLowerCase();
  if (!ip) return true;

  if (ip.startsWith("::ffff:")) {
    return isPrivateOrReservedIpv4(ip.slice(7));
  }

  const version = net.isIP(ip);
  if (version === 4) {
    return isPrivateOrReservedIpv4(ip);
  }
  if (version === 6) {
    if (ip === "::" || ip === "::1") return true;
    if (ip.startsWith("fc") || ip.startsWith("fd")) return true; // ULA fc00::/7
    if (ip.startsWith("fe8") || ip.startsWith("fe9") || ip.startsWith("fea") || ip.startsWith("feb")) {
      return true; // fe80::/10 link-local
    }
    return false;
  }
  return true;
}

export async function assertSafeExternalUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error("Invalid external URL format.");
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only http:// or https:// external URLs are permitted.");
  }

  if (parsed.username || parsed.password) {
    throw new Error("Embedded credentials in URL are not allowed.");
  }

  const rawHost = parsed.hostname.toLowerCase();
  const hostname = rawHost.startsWith("[") && rawHost.endsWith("]") ? rawHost.slice(1, -1) : rawHost;
  if (
    !hostname ||
    hostname.includes("%") ||
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal") ||
    hostname === "metadata.google.internal"
  ) {
    throw new Error("Internal or local hostnames are blocked.");
  }

  if (net.isIP(hostname) !== 0) {
    if (isPrivateOrReservedIp(hostname)) {
      throw new Error("Private or loopback IP addresses are blocked.");
    }
    return parsed;
  }

  const resolved = await dns.promises.lookup(hostname, { all: true });
  if (!resolved || resolved.length === 0) {
    throw new Error("Could not resolve external hostname.");
  }
  for (const entry of resolved) {
    if (isPrivateOrReservedIp(entry.address)) {
      throw new Error("Resolved IP address points to a restricted private network.");
    }
  }

  return parsed;
}

async function readResponseWithLimit(response: Response, maxBytes: number): Promise<Buffer> {
  const reader = response.body?.getReader();
  if (!reader) {
    const ab = await response.arrayBuffer();
    if (ab.byteLength > maxBytes) {
      throw new Error("External response exceeded maximum allowed size.");
    }
    return Buffer.from(ab);
  }

  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new Error("External response exceeded maximum allowed size.");
      }
      chunks.push(value);
    }
  }
  return Buffer.concat(chunks.map((c) => Buffer.from(c)));
}

export async function safeFetchExternal(
  rawUrl: string,
  options: {
    headers?: Record<string, string>;
    timeoutMs?: number;
    maxBytes?: number;
  } = {}
): Promise<{ buffer: Buffer; contentType: string; finalUrl: string }> {
  const timeoutMs = options.timeoutMs ?? 15000;
  const maxBytes = options.maxBytes ?? 15 * 1024 * 1024;
  const initialParsed = await assertSafeExternalUrl(rawUrl);
  const initialOrigin = initialParsed.origin;
  let currentUrl = initialParsed.toString();

  for (let hop = 0; hop <= 3; hop += 1) {
    const currentOrigin = new URL(currentUrl).origin;
    const headersToSend: Record<string, string> = {};
    if (options.headers) {
      for (const [k, v] of Object.entries(options.headers)) {
        const lowerKey = k.toLowerCase();
        if (currentOrigin !== initialOrigin && (lowerKey === "authorization" || lowerKey === "x-api-key")) {
          continue;
        }
        headersToSend[k] = v;
      }
    }

    const resp = await fetch(currentUrl, {
      method: "GET",
      headers: headersToSend,
      redirect: "manual",
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (resp.status >= 300 && resp.status < 400) {
      const location = resp.headers.get("location");
      if (!location) {
        throw new Error("Redirect missing target location.");
      }
      const nextUrl = new URL(location, currentUrl).toString();
      currentUrl = (await assertSafeExternalUrl(nextUrl)).toString();
      continue;
    }

    if (!resp.ok) {
      throw new Error(`External platform responded with HTTP ${resp.status} ${resp.statusText}`);
    }

    const buffer = await readResponseWithLimit(resp, maxBytes);
    const contentType = (resp.headers.get("content-type") || "").toLowerCase();
    return { buffer, contentType, finalUrl: currentUrl };
  }

  throw new Error("Too many redirects while fetching external platform.");
}

// ==========================================
// IMAGE MIRRORING INTO /public/uploads/
// ==========================================

export async function mirrorImageToLocalUploads(
  rawImage: string,
  nameHint: string,
  uploadsDir: string,
  cache: Map<string, string>
): Promise<{ url: string; mirrored: boolean }> {
  const trimmed = sanitizeText(rawImage, 2000);
  if (!trimmed) return { url: "", mirrored: false };

  if (trimmed.startsWith("/uploads/") || trimmed.startsWith("/assets/")) {
    return { url: trimmed, mirrored: false };
  }

  if (cache.has(trimmed)) {
    return { url: cache.get(trimmed)!, mirrored: true };
  }

  const basePrefix =
    nameHint
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .toLowerCase()
      .slice(0, 32) || "ev-sync";

  const resolvedUploadsDir = path.resolve(uploadsDir);

  if (trimmed.startsWith("data:image/")) {
    const check = validateSafeImageUpload(trimmed);
    if (!check.valid || !check.buffer || !check.ext) {
      return { url: "", mirrored: false };
    }
    const filename = `${basePrefix}-${Date.now()}-${crypto.randomBytes(3).toString("hex")}.${check.ext}`;
    const destPath = path.resolve(resolvedUploadsDir, filename);
    if (!destPath.startsWith(resolvedUploadsDir + path.sep)) {
      return { url: "", mirrored: false };
    }
    fs.writeFileSync(destPath, check.buffer);
    void saveMediaUploadToMysql(filename, mimeTypeFromExt(check.ext), check.buffer);
    const publicUrl = `/uploads/${filename}`;
    cache.set(trimmed, publicUrl);
    return { url: publicUrl, mirrored: true };
  }

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const { buffer } = await safeFetchExternal(trimmed, {
        headers: { Accept: "image/webp,image/png,image/jpeg,image/gif,*/*;q=0.8" },
        timeoutMs: 12000,
        maxBytes: 5 * 1024 * 1024,
      });
      const check = validateSafeImageBuffer(buffer);
      if (!check.valid || !check.ext) {
        return { url: trimmed, mirrored: false };
      }
      const filename = `${basePrefix}-${Date.now()}-${crypto.randomBytes(3).toString("hex")}.${check.ext}`;
      const destPath = path.resolve(resolvedUploadsDir, filename);
      if (!destPath.startsWith(resolvedUploadsDir + path.sep)) {
        return { url: trimmed, mirrored: false };
      }
      fs.writeFileSync(destPath, buffer);
      void saveMediaUploadToMysql(filename, mimeTypeFromExt(check.ext), buffer);
      const publicUrl = `/uploads/${filename}`;
      cache.set(trimmed, publicUrl);
      return { url: publicUrl, mirrored: true };
    } catch (err) {
      console.warn(`[FleetSync] Could not mirror image "${trimmed}":`, (err as Error)?.message);
      return { url: trimmed, mirrored: false };
    }
  }

  return { url: "", mirrored: false };
}

// ==========================================
// DATA NORMALIZATION (JSON & CSV PAYLOADS)
// ==========================================

function normalizeBrandDisplay(rawBrand: string): string {
  const b = sanitizeText(rawBrand, 80);
  if (!b) return "Custom EV";
  const lower = b.toLowerCase();
  if (lower.includes("crown")) return "Crown Electric";
  if (lower.includes("yadea")) return "Yadea";
  if (lower.includes("evee")) return "Evee";
  if (lower.includes("metro")) return "Metro";
  if (lower.includes("jinpeng")) return "Jinpeng";
  if (lower.includes("united")) return "United";
  if (lower.includes("jaguar")) return "MS Jaguar";
  if (lower.includes("revoo")) return "REVOO";
  if (lower.includes("vlektra")) return "Vlektra";
  if (lower.includes("jolta")) return "Jolta";
  if (lower.includes("okla")) return "Okla";
  if (lower.includes("yj") || lower.includes("future")) return "YJ Future";
  return b;
}

export function normalizeBrandMatchKey(brand: string): string {
  const canonical = normalizeBrandDisplay(brand);
  return canonical.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function parsePriceNumber(val: unknown): number | null {
  if (typeof val === "number" && Number.isFinite(val) && val > 0) {
    return val < 1000 ? Math.round(val * 100000) : Math.round(val);
  }
  const s = String(val ?? "").trim();
  if (!s) return null;
  const lacMatch = s.match(/(\d+(?:\.\d+)?)\s*(?:lac|lakh)/i);
  if (lacMatch) {
    return Math.round(parseFloat(lacMatch[1]) * 100000);
  }
  const cleaned = s.replace(/[^0-9.]/g, "");
  if (!cleaned) return null;
  const num = parseFloat(cleaned);
  if (!Number.isFinite(num) || num <= 0) return null;
  return num < 1000 ? Math.round(num * 100000) : Math.round(num);
}

function parseRangeBounds(rawRange: unknown, minField?: unknown, maxField?: unknown): { min: number; max: number } {
  const nMin = Number(minField);
  const nMax = Number(maxField);
  if (Number.isFinite(nMin) && nMin > 0) {
    return { min: Math.round(nMin), max: Number.isFinite(nMax) && nMax >= nMin ? Math.round(nMax) : Math.round(nMin + 15) };
  }
  const text = String(rawRange ?? "");
  const nums = text.match(/\d+/g)?.map((n) => parseInt(n, 10)).filter((n) => n >= 15 && n <= 400) || [];
  if (nums.length >= 2) {
    return { min: Math.min(nums[0], nums[1]), max: Math.max(nums[0], nums[1]) };
  }
  if (nums.length === 1) {
    return { min: nums[0], max: nums[0] + 15 };
  }
  return { min: 65, max: 85 };
}

function parseVoltageAndAh(rawBattery: unknown, rawV?: unknown, rawAh?: unknown): {
  voltage: number;
  ampHours: number;
  batteryWh: number;
} {
  const text = String(rawBattery ?? "");
  const vNum = Number(rawV);
  const ahNum = Number(rawAh);

  let voltage = Number.isFinite(vNum) && vNum >= 24 && vNum <= 150 ? vNum : 72;
  let ampHours = Number.isFinite(ahNum) && ahNum >= 8 && ahNum <= 200 ? ahNum : 30;

  if (!(Number.isFinite(vNum) && vNum >= 24)) {
    const vMatch = text.match(/(\d+(?:\.\d+)?)\s*v/i);
    if (vMatch) voltage = Math.round(parseFloat(vMatch[1]));
  }
  if (!(Number.isFinite(ahNum) && ahNum >= 8)) {
    const ahMatch = text.match(/(\d+(?:\.\d+)?)\s*ah/i);
    if (ahMatch) ampHours = Math.round(parseFloat(ahMatch[1]));
  }

  return {
    voltage,
    ampHours,
    batteryWh: Math.round(voltage * ampHours),
  };
}

function detectChemistry(rawText: string): EVModel["chemistry"] {
  const lower = rawText.toLowerCase();
  if (lower.includes("nmc") || lower.includes("ternary")) return "nmc";
  if (lower.includes("graphene") || lower.includes("ttfar") || lower.includes("dry gel")) return "graphene";
  if (lower.includes("lead") || lower.includes("acid") || lower.includes("tubular")) return "lead-acid";
  return "lfp";
}

function extractImageFromRaw(raw: Record<string, any>): string {
  const candidates = [
    raw.image,
    raw.image_source_url,
    raw.imageUrl,
    raw.image_url,
    raw.img,
    raw.photo,
    raw.thumbnail,
    raw.featured_image,
    Array.isArray(raw.images) ? (typeof raw.images[0] === "string" ? raw.images[0] : raw.images[0]?.src || raw.images[0]?.url) : undefined,
  ];
  for (const c of candidates) {
    if (typeof c === "string" && c.trim()) {
      const s = c.trim();
      if (
        s.startsWith("/uploads/") ||
        s.startsWith("/assets/") ||
        /^https?:\/\//i.test(s) ||
        /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(s)
      ) {
        return s;
      }
    }
  }
  return "";
}

export function normalizeExternalEVRecord(
  rawInput: unknown,
  index: number,
  brandOverride?: string
): EVModel | null {
  if (!rawInput || typeof rawInput !== "object") return null;
  const raw = rawInput as Record<string, any>;

  const rawModelName = sanitizeText(
    raw.model ?? raw.name ?? raw.title ?? raw.product_name ?? raw.model_name,
    120
  );
  if (!rawModelName) return null;

  const rawBrand =
    brandOverride && brandOverride.toLowerCase() !== "all"
      ? brandOverride
      : sanitizeText(raw.brand ?? raw.company ?? raw.manufacturer ?? raw.make, 80) || "Custom EV";
  const brand = normalizeBrandDisplay(rawBrand);

  // Strip redundant brand prefix if name already starts with brand
  const cleanModel =
    rawModelName.toLowerCase().startsWith(brand.toLowerCase() + " ")
      ? rawModelName.slice(brand.length).trim() || rawModelName
      : rawModelName;

  const variant = sanitizeText(raw.variant ?? raw.edition ?? raw.trim, 60);
  const category = sanitizeText(raw.category ?? raw.type, 60) || "Electric Scooter";

  const price =
    parsePriceNumber(raw.price_numeric_pkr) ??
    parsePriceNumber(raw.price) ??
    parsePriceNumber(raw.price_pkr) ??
    parsePriceNumber(raw.selling_price) ??
    parsePriceNumber(raw.amount);

  const batteryText = sanitizeText(
    raw.batteryLabel ?? raw.battery_label ?? raw.battery ?? raw.battery_spec,
    120
  );
  const { voltage, ampHours, batteryWh } = parseVoltageAndAh(
    batteryText,
    raw.voltage,
    raw.ampHours ?? raw.amp_hours ?? raw.ah
  );
  const chemistry =
    raw.chemistry && ["lfp", "graphene", "nmc", "lead-acid"].includes(String(raw.chemistry).toLowerCase())
      ? (String(raw.chemistry).toLowerCase() as EVModel["chemistry"])
      : detectChemistry(`${batteryText} ${raw.batteryType || ""} ${raw.description || ""}`);

  const batteryType =
    sanitizeText(raw.batteryType ?? raw.battery_type, 60) ||
    (chemistry === "graphene"
      ? "Graphene"
      : chemistry === "nmc"
      ? "Ternary Lithium (NMC)"
      : chemistry === "lead-acid"
      ? "Lead-Acid"
      : "Lithium LFP");

  const batteryLabel = batteryText || `${batteryType} ${voltage}V ${ampHours}Ah`;

  const motor = sanitizeText(raw.motor ?? raw.motor_power ?? raw.power, 100) || "1500W BLDC Motor";
  const { min: rangeMin, max: rangeMax } = parseRangeBounds(
    raw.range ?? raw.mileage,
    raw.rangeMin ?? raw.range_min,
    raw.rangeMax ?? raw.range_max
  );
  const topSpeed = sanitizeText(raw.topSpeed ?? raw.top_speed ?? raw.max_speed, 60) || "55 km/h";
  const chargeTime = sanitizeText(raw.chargeTime ?? raw.charging_time ?? raw.charge_time, 60) || "4 - 6 Hours";

  const slugBase = `${brand}-${cleanModel}${variant ? `-${variant}` : ""}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const id = sanitizeText(raw.id, 80) || `${slugBase || "ev-model"}-${index + 1}`;

  const image = extractImageFromRaw(raw);

  const rawColors = raw.colors ?? raw.colours;
  const colors = Array.isArray(rawColors)
    ? rawColors.map((c: unknown) => sanitizeText(c, 40)).filter(Boolean)
    : typeof rawColors === "string"
    ? rawColors.split(/[,|]/).map((c) => sanitizeText(c, 40)).filter(Boolean)
    : undefined;

  const extraFeaturesText = sanitizeText(raw.extraFeatures ?? raw.extra_features, 400);
  const keyFeatures = Array.isArray(raw.keyFeatures)
    ? raw.keyFeatures.map((f: unknown) => sanitizeText(f, 120)).filter(Boolean)
    : extraFeaturesText
    ? extraFeaturesText.split(/[,|;]/).map((f) => sanitizeText(f, 120)).filter(Boolean)
    : undefined;

  return {
    id,
    brand,
    model: cleanModel,
    variant,
    category,
    price,
    currency: sanitizeText(raw.currency, 16) || "PKR",
    status: sanitizeText(raw.status, 40) || "Available",
    voltage,
    ampHours,
    batteryWh: Number(raw.batteryWh) > 0 ? Number(raw.batteryWh) : batteryWh,
    batteryLabel,
    batteryType,
    chemistry,
    motor,
    rangeMin,
    rangeMax,
    topSpeed,
    chargeTime,
    image,
    imageKey: sanitizeText(raw.imageKey ?? raw.image_key, 80) || undefined,
    imageFileWhiteBgWebp: sanitizeText(raw.imageFileWhiteBgWebp ?? raw.image_file_white_bg_webp, 140) || undefined,
    source: sanitizeText(raw.source ?? raw.product_url, 300),
    sourceName: sanitizeText(raw.sourceName, 80) || "Platform API Sync",
    note: sanitizeText(raw.note ?? raw.description ?? raw.notes, 600),
    loadingCapacity: sanitizeText(raw.loadingCapacity ?? raw.loadCapacity ?? raw.load_capacity, 60) || undefined,
    weight: sanitizeText(raw.weight, 40) || undefined,
    security: sanitizeText(raw.security, 160) || undefined,
    brakes: sanitizeText(raw.brakes, 120) || undefined,
    colors,
    keyFeatures,
  };
}

export function extractModelsFromExternalPayload(
  rawTextOrJson: string,
  companyFilter?: string
): EVModel[] {
  const trimmed = rawTextOrJson.trim();
  if (!trimmed) return [];

  const targetCompany =
    companyFilter && companyFilter.toLowerCase() !== "all" ? companyFilter.trim() : undefined;
  const targetKey = targetCompany ? normalizeBrandMatchKey(targetCompany) : undefined;

  // 1. Try JSON payload first
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    let parsed: any;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      parsed = null;
    }

    if (parsed !== null) {
      let rawArray: unknown[] = [];
      if (Array.isArray(parsed)) {
        rawArray = parsed;
      } else if (parsed && typeof parsed === "object") {
        const candidates = [
          parsed.models,
          parsed.data,
          parsed.products,
          parsed.items,
          parsed.vehicles,
          parsed.results,
          parsed.fleet,
        ];
        const found = candidates.find((c) => Array.isArray(c));
        if (found) {
          rawArray = found as unknown[];
        } else if (parsed.companies && typeof parsed.companies === "object") {
          // Support { companies: { "Crown Electric": [...], "Yadea": [...] } }
          for (const [compName, compList] of Object.entries(parsed.companies)) {
            if (Array.isArray(compList)) {
              for (const item of compList) {
                if (item && typeof item === "object") {
                  rawArray.push({ brand: compName, ...(item as Record<string, unknown>) });
                }
              }
            }
          }
        }
      }

      const normalized = rawArray
        .map((item, idx) => normalizeExternalEVRecord(item, idx))
        .filter((m): m is EVModel => Boolean(m));

      if (!targetKey) return normalized;

      const matched = normalized.filter((m) => normalizeBrandMatchKey(m.brand) === targetKey);
      // If external endpoint already filtered by ?company=... and returned models without brand field set, re-tag them
      if (matched.length === 0 && normalized.length > 0 && normalized.every((m) => m.brand === "Custom EV")) {
        return normalized.map((m) => ({ ...m, brand: normalizeBrandDisplay(targetCompany!) }));
      }
      return matched;
    }
  }

  // 2. Fallback: External URL returned CSV feed
  const csvRes = parseEVModelsCSV(trimmed, targetCompany);
  if (csvRes.success && Array.isArray(csvRes.models)) {
    if (!targetKey) return csvRes.models;
    return csvRes.models.filter((m) => normalizeBrandMatchKey(m.brand) === targetKey);
  }

  return [];
}

export function mergeCatalogCompanyWise(
  existingCatalog: EVModel[],
  incomingModels: EVModel[],
  mode: "replace" | "append",
  targetCompany?: string
): EVModel[] {
  if (incomingModels.length === 0) return existingCatalog;

  const targetKeys = new Set<string>();
  if (targetCompany && targetCompany.toLowerCase() !== "all") {
    targetKeys.add(normalizeBrandMatchKey(targetCompany));
  } else {
    for (const m of incomingModels) {
      targetKeys.add(normalizeBrandMatchKey(m.brand));
    }
  }

  if (mode === "replace") {
    const remaining = existingCatalog.filter(
      (m) => !targetKeys.has(normalizeBrandMatchKey(m.brand))
    );
    return [...incomingModels, ...remaining];
  }

  // Append / Merge mode (update existing ID if matched, otherwise prepend new)
  const map = new Map<string, EVModel>();
  for (const m of existingCatalog) {
    map.set(m.id, m);
  }
  for (const m of incomingModels) {
    map.set(m.id, m);
  }
  return Array.from(map.values());
}

// ==========================================
// DEDICATED SLUG-BASED PRODUCT SYNC HELPERS
// ==========================================

export function sanitizeSlug(rawSlug: unknown): string {
  const s = sanitizeText(rawSlug, 120)
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
  return s;
}

export function findCatalogIndexBySlug(catalog: EVModel[], slug: string): number {
  const clean = sanitizeSlug(slug);
  if (!clean) return -1;
  return catalog.findIndex(
    (m) =>
      sanitizeSlug(m.slug) === clean ||
      sanitizeSlug(m.id) === clean
  );
}

function formatMeasurement(val: unknown, suffix: string): string | undefined {
  if (val === null || val === undefined || val === "") return undefined;
  if (typeof val === "number" && Number.isFinite(val)) {
    return `${val} ${suffix}`;
  }
  const str = sanitizeText(val, 60);
  if (!str) return undefined;
  return /\d$/.test(str) ? `${str} ${suffix}` : str;
}

export function normalizeProductSyncItem(
  rawInput: unknown
): { ok: true; slug: string; model: EVModel } | { ok: false; slug: string; error: string } {
  if (!rawInput || typeof rawInput !== "object" || Array.isArray(rawInput)) {
    return { ok: false, slug: "", error: "Product item must be a JSON object." };
  }

  const raw = rawInput as Record<string, any>;
  const slug = sanitizeSlug(raw.slug);
  if (!slug) {
    return { ok: false, slug: "", error: "Missing or invalid 'slug' (must be non-empty alphanumeric slug)." };
  }

  const rawName = sanitizeText(raw.name ?? raw.model ?? raw.title, 120);
  if (!rawName) {
    return { ok: false, slug, error: `Missing 'name' for product '${slug}'.` };
  }

  const brand = normalizeBrandDisplay(sanitizeText(raw.brand ?? raw.company, 80) || "Custom EV");
  const cleanModel =
    rawName.toLowerCase().startsWith(brand.toLowerCase() + " ")
      ? rawName.slice(brand.length).trim() || rawName
      : rawName;

  const category = sanitizeText(raw.category ?? raw.type, 60) || "Electric Scooter";

  let price: number | null = null;
  if (typeof raw.price_pkr === "number" && Number.isFinite(raw.price_pkr)) {
    price = raw.price_pkr > 0 ? Math.round(raw.price_pkr) : null;
  } else {
    price =
      parsePriceNumber(raw.price_pkr) ??
      parsePriceNumber(raw.price);
  }

  const batteryText = sanitizeText(raw.battery ?? raw.battery_spec ?? raw.batteryLabel, 120);
  const { voltage, ampHours, batteryWh } = parseVoltageAndAh(
    batteryText,
    raw.voltage,
    raw.ampHours ?? raw.amp_hours
  );
  const chemistry =
    raw.chemistry && ["lfp", "graphene", "nmc", "lead-acid"].includes(String(raw.chemistry).toLowerCase())
      ? (String(raw.chemistry).toLowerCase() as EVModel["chemistry"])
      : detectChemistry(`${batteryText} ${raw.extra_features || ""}`);
  const batteryType =
    chemistry === "graphene"
      ? "Graphene"
      : chemistry === "nmc"
      ? "Ternary Lithium (NMC)"
      : chemistry === "lead-acid"
      ? "Lead-Acid"
      : "Lithium LFP";
  const batteryLabel = batteryText || `${batteryType} ${voltage}V ${ampHours}Ah`;

  const rangeBounds = parseRangeBounds(raw.range_km ?? raw.range, raw.range_min, raw.range_max);
  const rangeText =
    typeof raw.range_km === "number"
      ? `${raw.range_km} km`
      : sanitizeText(raw.range_km ?? raw.rangeText, 40) || `${rangeBounds.min}-${rangeBounds.max} km`;

  const motor = sanitizeText(raw.motor, 100) || "1500W BLDC Motor";
  const topSpeed = formatMeasurement(raw.top_speed ?? raw.topSpeed, "km/h") || "55 km/h";
  const chargeTime = sanitizeText(raw.charging_time ?? raw.chargeTime, 60) || "4 - 6 Hours";
  const loadingCapacity = formatMeasurement(raw.load_capacity_kg ?? raw.load_capacity ?? raw.loadingCapacity, "kg");
  const weight = formatMeasurement(raw.weight_kg ?? raw.weight, "kg");
  const security = sanitizeText(raw.security, 160) || undefined;
  const brakes = sanitizeText(raw.brakes, 120) || undefined;
  const status = sanitizeText(raw.status, 40) || "Available";
  const closestCurrentModel = sanitizeText(raw.closest_current_model ?? raw.closestCurrentModel, 120) || undefined;

  const rawColors = raw.colours ?? raw.colors;
  const colors = Array.isArray(rawColors)
    ? rawColors.map((c: unknown) => sanitizeText(c, 40)).filter(Boolean)
    : typeof rawColors === "string"
    ? rawColors.split(/[,|]/).map((c) => sanitizeText(c, 40)).filter(Boolean)
    : undefined;

  let extraFeaturesStr: string | undefined;
  let keyFeatures: string[] | undefined;
  if (Array.isArray(raw.extra_features)) {
    keyFeatures = raw.extra_features.map((f: unknown) => sanitizeText(f, 120)).filter(Boolean);
    extraFeaturesStr = keyFeatures.join(", ");
  } else {
    const text = sanitizeText(raw.extra_features ?? raw.extraFeatures, 500);
    if (text) {
      extraFeaturesStr = text;
      keyFeatures = text.split(/[,|;]/).map((f) => sanitizeText(f, 120)).filter(Boolean);
    }
  }

  const image = extractImageFromRaw(raw);

  const model: EVModel = {
    id: slug,
    slug,
    brand,
    model: cleanModel,
    variant: sanitizeText(raw.variant, 60) || undefined,
    category,
    status,
    price,
    currency: "PKR",
    voltage,
    ampHours,
    batteryWh,
    batteryLabel,
    batteryType,
    chemistry,
    motor,
    rangeMin: rangeBounds.min,
    rangeMax: rangeBounds.max,
    rangeText,
    topSpeed,
    chargeTime,
    weight,
    loadingCapacity,
    brakes,
    security,
    colors,
    closestCurrentModel,
    keyFeatures,
    extraFeatures: extraFeaturesStr,
    image,
    source: sanitizeText(raw.source ?? raw.product_url, 300),
    sourceName: "GoInfoEV Product Sync API",
    note: extraFeaturesStr || sanitizeText(raw.note ?? raw.description, 400) || "",
  };

  return { ok: true, slug, model };
}

export function upsertProductsBySlug(
  existingCatalog: EVModel[],
  incoming: Array<{ slug: string; model: EVModel }>
): {
  nextCatalog: EVModel[];
  results: Array<{ slug: string; status: "created" | "updated" }>;
  createdCount: number;
  updatedCount: number;
} {
  const nextCatalog = [...existingCatalog];
  const results: Array<{ slug: string; status: "created" | "updated" }> = [];
  let createdCount = 0;
  let updatedCount = 0;

  for (const item of incoming) {
    const { slug, model } = item;
    const existingIdx = findCatalogIndexBySlug(nextCatalog, slug);

    if (existingIdx !== -1) {
      const existing = nextCatalog[existingIdx];
      nextCatalog[existingIdx] = {
        ...existing,
        ...model,
        id: existing.id || slug,
        slug,
        image: model.image || existing.image,
      };
      updatedCount += 1;
      results.push({ slug, status: "updated" });
    } else {
      nextCatalog.unshift({
        ...model,
        id: slug,
        slug,
      });
      createdCount += 1;
      results.push({ slug, status: "created" });
    }
  }

  return { nextCatalog, results, createdCount, updatedCount };
}
