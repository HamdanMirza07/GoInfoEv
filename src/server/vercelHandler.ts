import crypto from 'crypto';
import fs from 'fs';
import multer from 'multer';
import nodemailer from 'nodemailer';
import path from 'path';
import { EV_MODELS, EVModel } from '../data/evModels';
import { ALL_BLOG_POSTS } from '../data/allBlogPosts';
import { extractBlogsFromZipData } from '../utils/blogParsers';
import { CANONICAL_ORIGIN, resolveSeoForPath } from '../seo/seoConfig';
import {
  generateRobotsTxt,
  generateSitemapXml,
  injectSeoIntoHtml,
  renderSsrRootContent,
} from '../seo/ssrHtml';
import {
  ADMIN_COOKIE_NAME,
  escapeHtml,
  extractAuthToken,
  hasStoredAdminPasscode,
  isValidEmail,
  requireAdminAuth,
  sanitizeText,
  setAuthCookie,
  signAuthToken,
  updateAdminPasscode,
  updateAdminRecoveryEmail,
  validateSafeImageBuffer,
  validateSafeImageUpload,
  verifyAdminPasscode,
  verifyAuthToken,
} from './security';
import {
  extractModelsFromExternalPayload,
  findCatalogIndexBySlug,
  generateInboundSyncApiKey,
  getSavedSourceCredentials,
  getSyncConfigPublicStatus,
  mergeCatalogCompanyWise,
  normalizeBrandMatchKey,
  normalizeExternalEVRecord,
  normalizeProductSyncItem,
  recordSyncHistory,
  revokeInboundSyncApiKey,
  safeFetchExternal,
  sanitizeSlug,
  saveExternalSourceConfig,
  upsertProductsBySlug,
  verifyInboundSyncApiKey,
} from './fleetSync';
import {
  SUPABASE_SCHEMA_SQL,
  isSupabaseConfigured,
  syncCatalogToSupabase,
  upsertSingleModelToSupabase,
  deleteSingleModelFromSupabase,
  syncBlogsStateToSupabase,
  syncGuidesStateToSupabase,
  upsertInquiryToSupabase,
  deleteInquiryFromSupabase,
  upsertSubscriptionToSupabase,
  deleteSubscriptionFromSupabase,
  savePaymentConfigToSupabase,
  fetchAllFromSupabase,
  pushAllToSupabase,
  getSupabaseStatusSummary,
  recordSupabaseSyncMeta,
} from './supabaseSync';

// In-memory + /tmp + Supabase state for serverless instances on Vercel
const CWD_SUBSCRIPTIONS_FILE = path.join(process.cwd(), 'subscriptions.json');
const TMP_SUBSCRIPTIONS_FILE = '/tmp/subscriptions.json';
const CWD_PAYMENT_CONFIG_FILE = path.join(process.cwd(), 'payment-config.json');
const TMP_PAYMENT_CONFIG_FILE = '/tmp/payment-config.json';

function readSubscriptionsFromDisk(): any[] {
  for (const filePath of [TMP_SUBSCRIPTIONS_FILE, CWD_SUBSCRIPTIONS_FILE]) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
  }
  return [];
}

function writeSubscriptionsToDisk(list: any[]): void {
  const json = JSON.stringify(list, null, 2);
  try {
    fs.writeFileSync(CWD_SUBSCRIPTIONS_FILE, json, 'utf-8');
  } catch {}
  try {
    fs.writeFileSync(TMP_SUBSCRIPTIONS_FILE, json, 'utf-8');
  } catch {}
}

let memorySubscriptions: any[] = readSubscriptionsFromDisk();

const CWD_CATALOG_FILE = path.join(process.cwd(), 'custom_catalog.json');
const TMP_CATALOG_FILE = '/tmp/custom_catalog.json';

function readCatalogFromDisk(): { models: EVModel[]; persisted: boolean; updatedAt: number } {
  try {
    if (fs.existsSync(TMP_CATALOG_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(TMP_CATALOG_FILE, 'utf-8'));
      if (Array.isArray(parsed)) {
        return { models: parsed, persisted: true, updatedAt: Date.now() };
      }
      if (parsed && Array.isArray(parsed.models)) {
        return {
          models: parsed.models,
          persisted: true,
          updatedAt: Number(parsed.updatedAt) || Date.now(),
        };
      }
    }
  } catch {}
  try {
    if (fs.existsSync(CWD_CATALOG_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(CWD_CATALOG_FILE, 'utf-8'));
      if (Array.isArray(parsed)) {
        return { models: parsed, persisted: !process.env.VERCEL, updatedAt: 0 };
      }
    }
  } catch {}
  return { models: [...EV_MODELS], persisted: false, updatedAt: 0 };
}

let catalogUpdatedAt = 0;
let catalogPersisted = false;

function writeCatalogToDisk(catalog: EVModel[]): void {
  catalogUpdatedAt = Date.now();
  catalogPersisted = true;
  const json = JSON.stringify(catalog, null, 2);
  try {
    fs.writeFileSync(CWD_CATALOG_FILE, json, 'utf-8');
  } catch {
    // Fallback to writable /tmp on read-only serverless environments
  }
  try {
    fs.writeFileSync(
      TMP_CATALOG_FILE,
      JSON.stringify({ models: catalog, updatedAt: catalogUpdatedAt }),
      'utf-8'
    );
  } catch {}
}

const initialCatalogState = readCatalogFromDisk();
let memoryCatalog: EVModel[] = initialCatalogState.models;
catalogPersisted = initialCatalogState.persisted;
catalogUpdatedAt = initialCatalogState.updatedAt;
let customAdminPassHash: string | null = null;
let recoveryEmail = process.env.ADMIN_RECOVERY_EMAIL || 'Hamdan7394@gmail.com';

const CWD_BLOGS_FILE = path.join(process.cwd(), 'custom_blogs.json');
const TMP_BLOGS_FILE = '/tmp/custom_blogs.json';
const CWD_GUIDES_FILE = path.join(process.cwd(), 'custom_guides.json');
const TMP_GUIDES_FILE = '/tmp/custom_guides.json';

interface StoredBlogsState {
  customBlogs: any[];
  deletedIds: string[];
}
interface StoredGuidesState {
  customGuides: any[];
  deletedIds: string[];
}

function readBlogsFromDisk(): StoredBlogsState {
  for (const filePath of [TMP_BLOGS_FILE, CWD_BLOGS_FILE]) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        if (parsed && typeof parsed === 'object') {
          return {
            customBlogs: Array.isArray(parsed.customBlogs) ? parsed.customBlogs : [],
            deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
          };
        }
      }
    } catch {}
  }
  return { customBlogs: [], deletedIds: [] };
}

function writeBlogsToDisk(state: StoredBlogsState): void {
  const json = JSON.stringify(state, null, 2);
  try {
    fs.writeFileSync(CWD_BLOGS_FILE, json, 'utf-8');
  } catch {}
  try {
    fs.writeFileSync(TMP_BLOGS_FILE, json, 'utf-8');
  } catch {}
}

function readGuidesFromDisk(): StoredGuidesState {
  for (const filePath of [TMP_GUIDES_FILE, CWD_GUIDES_FILE]) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        if (parsed && typeof parsed === 'object') {
          return {
            customGuides: Array.isArray(parsed.customGuides) ? parsed.customGuides : [],
            deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
          };
        }
      }
    } catch {}
  }
  return { customGuides: [], deletedIds: [] };
}

function writeGuidesToDisk(state: StoredGuidesState): void {
  const json = JSON.stringify(state, null, 2);
  try {
    fs.writeFileSync(CWD_GUIDES_FILE, json, 'utf-8');
  } catch {}
  try {
    fs.writeFileSync(TMP_GUIDES_FILE, json, 'utf-8');
  } catch {}
}

let memoryBlogs: StoredBlogsState = readBlogsFromDisk();
let memoryGuides: StoredGuidesState = readGuidesFromDisk();

const CWD_INQUIRIES_FILE = path.join(process.cwd(), 'inquiries.json');
const TMP_INQUIRIES_FILE = '/tmp/inquiries.json';

interface VercelContactInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  receivedAt: string;
  deliveredTo: string[];
  status: 'dispatched' | 'logged' | 'called' | 'resolved';
  adminNote?: string;
  updatedAt?: string;
  source?: 'website' | 'admin-manual';
}

function readInquiriesFromDisk(): VercelContactInquiry[] {
  for (const filePath of [TMP_INQUIRIES_FILE, CWD_INQUIRIES_FILE]) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {}
  }
  return [];
}

function writeInquiriesToDisk(list: VercelContactInquiry[]): void {
  const json = JSON.stringify(list.slice(0, 500), null, 2);
  try {
    fs.writeFileSync(CWD_INQUIRIES_FILE, json, 'utf-8');
  } catch {}
  try {
    fs.writeFileSync(TMP_INQUIRIES_FILE, json, 'utf-8');
  } catch {}
}

let memoryInquiries: VercelContactInquiry[] = readInquiriesFromDisk();

function getVercelMailTransport(): {
  configured: boolean;
  fromUser: string;
  transporter: nodemailer.Transporter | null;
} {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPass = process.env.GMAIL_APP_PASSWORD?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    return {
      configured: true,
      fromUser: smtpUser,
      transporter: nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: { user: smtpUser, pass: smtpPass },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
      }),
    };
  }

  const user = gmailUser || smtpUser || '';
  const rawPass = gmailAppPass || smtpPass || '';
  const pass = gmailAppPass ? rawPass.replace(/\s+/g, '') : rawPass;
  if (user && pass) {
    return {
      configured: true,
      fromUser: user,
      transporter: nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: { user, pass },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
      }),
    };
  }

  return { configured: false, fromUser: '', transporter: null };
}

const VALID_BLOG_TOOLS = new Set([
  'home',
  'products',
  'comparison',
  'savings',
  'range',
  'charging',
  'solar',
  'battery',
  'rider',
  'charging-stations',
  'blogs',
  'content',
]);

function sanitizeBlogRecord(raw: any): any | null {
  if (!raw || typeof raw !== 'object') return null;
  const title = sanitizeText(raw.title, 220);
  if (!title) return null;

  const rawId = sanitizeSlug(raw.id || title) || `blog-${Date.now()}`;
  const excerpt = sanitizeText(raw.excerpt, 600) || title;
  const category = sanitizeText(raw.category, 80) || '🛵 Buyer Guides';
  const readTime = sanitizeText(raw.readTime, 40) || '5 min read';
  const date =
    sanitizeText(raw.date, 40) ||
    new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  const author = sanitizeText(raw.author, 100) || 'goinfoEV Editorial Team';
  const relatedTool = VALID_BLOG_TOOLS.has(String(raw.relatedTool))
    ? String(raw.relatedTool)
    : 'savings';
  const relatedToolLabel =
    sanitizeText(raw.relatedToolLabel, 100) || 'Launch Savings Calculator';

  const rawContent = raw.content && typeof raw.content === 'object' ? raw.content : {};
  const introduction =
    sanitizeText(rawContent.introduction ?? raw.introduction, 3000) || excerpt;

  const rawSections = Array.isArray(rawContent.sections)
    ? rawContent.sections
    : Array.isArray(raw.sections)
    ? raw.sections
    : [];

  const sections = rawSections
    .slice(0, 20)
    .map((sec: any) => {
      if (!sec || typeof sec !== 'object') return null;
      const heading = sanitizeText(sec.heading, 200);
      const bodyRaw = Array.isArray(sec.body)
        ? sec.body
        : typeof sec.body === 'string'
        ? sec.body.split(/\n{2,}/)
        : typeof sec.content === 'string'
        ? sec.content.split(/\n{2,}/)
        : [];
      const body = bodyRaw
        .map((p: unknown) => sanitizeText(p, 4000))
        .filter(Boolean)
        .slice(0, 20);
      const callout = sanitizeText(sec.callout, 1000) || undefined;
      let table: { headers: string[]; rows: string[][] } | undefined;
      if (sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows)) {
        table = {
          headers: sec.table.headers.map((h: unknown) => sanitizeText(h, 120)).slice(0, 10),
          rows: sec.table.rows
            .slice(0, 30)
            .map((r: unknown[]) =>
              Array.isArray(r) ? r.map((c) => sanitizeText(c, 250)).slice(0, 10) : []
            ),
        };
      }
        let secImage: string | undefined;
        const rawSecImg = typeof sec.image === 'string' ? sec.image.trim() : '';
        if (rawSecImg) {
          if (rawSecImg.startsWith('data:image/')) {
            const check = validateSafeImageUpload(rawSecImg);
            if (check.valid) secImage = rawSecImg;
          } else if (/^(\/uploads\/|\/assets\/|https?:\/\/)/i.test(rawSecImg)) {
            secImage = rawSecImg.slice(0, 500);
          }
        }
        const secImageCaption = sanitizeText(sec.imageCaption, 180) || undefined;
        if (!heading && body.length === 0 && !table && !secImage) return null;
        return {
          heading: heading || 'Detailed Breakdown',
          body: body.length > 0 ? body : [introduction],
          ...(callout ? { callout } : {}),
          ...(table ? { table } : {}),
          ...(secImage ? { image: secImage } : {}),
          ...(secImage && secImageCaption ? { imageCaption: secImageCaption } : {}),
        };
      })
      .filter(Boolean);

  if (sections.length === 0) {
    sections.push({
      heading: 'Key Insights',
      body: [introduction],
    });
  }

  const rawTakeaways = Array.isArray(rawContent.takeaways)
    ? rawContent.takeaways
    : Array.isArray(raw.takeaways)
    ? raw.takeaways
    : [];
  const takeaways = rawTakeaways
    .map((t: unknown) => sanitizeText(t, 400))
    .filter(Boolean)
    .slice(0, 15);

  const seoTitle = sanitizeText(raw.seoTitle, 140) || undefined;
  const seoDescription = sanitizeText(raw.seoDescription, 320) || undefined;
  const seoKeywords = sanitizeText(raw.seoKeywords || raw.keywords, 300) || undefined;

  let coverImage: string | undefined;
  const rawCover = typeof raw.coverImage === 'string'
    ? raw.coverImage.trim()
    : typeof raw.image === 'string'
    ? raw.image.trim()
    : '';
  if (rawCover) {
    if (rawCover.startsWith('data:image/')) {
      const check = validateSafeImageUpload(rawCover);
      if (check.valid) coverImage = rawCover;
    } else if (/^(\/uploads\/|\/assets\/|https?:\/\/)/i.test(rawCover)) {
      coverImage = rawCover.slice(0, 500);
    }
  }

  return {
    id: rawId,
    title,
    excerpt,
    category,
    readTime,
    date,
    author,
    relatedTool,
    relatedToolLabel,
    featured: Boolean(raw.featured),
    ...(seoTitle ? { seoTitle } : {}),
    ...(seoDescription ? { seoDescription } : {}),
    ...(seoKeywords ? { seoKeywords } : {}),
    ...(coverImage ? { coverImage } : {}),
    content: {
      introduction,
      sections,
      takeaways: takeaways.length > 0 ? takeaways : [excerpt],
    },
  };
}

function sanitizeGuideRecord(raw: any): any | null {
  if (!raw || typeof raw !== 'object') return null;
  const title = sanitizeText(raw.title, 220);
  if (!title) return null;

  const rawId = sanitizeSlug(raw.id || title) || `guide-${Date.now()}`;
  const catStr = String(raw.category || '').toLowerCase();
  const category: 'battery' | 'maintenance' = catStr.includes('maint') ? 'maintenance' : 'battery';
  const readTime = sanitizeText(raw.readTime, 40) || '5 min read';
  const summary = sanitizeText(raw.summary, 1000) || title;

  const highlights = (Array.isArray(raw.highlights) ? raw.highlights : [])
    .map((h: unknown) => sanitizeText(h, 400))
    .filter(Boolean)
    .slice(0, 15);

  const sections = (Array.isArray(raw.sections) ? raw.sections : [])
    .slice(0, 20)
    .map((sec: any) => {
      if (!sec || typeof sec !== 'object') return null;
      const heading = sanitizeText(sec.heading, 200);
      const content = sanitizeText(sec.content, 4000) || undefined;
      const bullets = Array.isArray(sec.bullets)
        ? sec.bullets.map((b: unknown) => sanitizeText(b, 500)).filter(Boolean).slice(0, 20)
        : undefined;
      if (!heading && !content && (!bullets || bullets.length === 0)) return null;
      return {
        heading: heading || 'Guide Details',
        ...(content ? { content } : {}),
        ...(bullets && bullets.length > 0 ? { bullets } : {}),
      };
    })
    .filter(Boolean);

  if (sections.length === 0) {
    sections.push({
      heading: 'Overview',
      content: summary,
    });
  }

  const quickTip = sanitizeText(raw.quickTip, 600) || undefined;
  const specsTable = Array.isArray(raw.specsTable)
    ? raw.specsTable
        .slice(0, 20)
        .map((row: any) => {
          if (!row || typeof row !== 'object') return null;
          const label = sanitizeText(row.label, 120);
          const value = sanitizeText(row.value, 240);
          return label && value ? { label, value } : null;
        })
        .filter(Boolean)
    : undefined;

  return {
    id: rawId,
    title,
    category,
    readTime,
    summary,
    highlights: highlights.length > 0 ? highlights : [summary],
    sections,
    ...(quickTip ? { quickTip } : {}),
    ...(specsTable && specsTable.length > 0 ? { specsTable } : {}),
  };
}

const DEFAULT_PASSCODES = new Set(['123456']);

const defaultPaymentConfig = {
  easypaisa: {
    title: 'goinfoEV / Hamdan Mirza',
    number: '0300-7394000',
    instructions: 'Send exact amount via EasyPaisa app and copy the TRX ID from SMS or receipt.',
    enabled: false,
  },
  jazzcash: {
    title: 'goinfoEV / Hamdan Mirza',
    number: '0300-7394000',
    instructions: 'Scan the QR code in JazzCash app or send to mobile account, then copy the 12-digit TID.',
    enabled: true,
    qrCodeUrl: '/assets/aistudio/jazzcash_qr.jpeg',
  },
  bank: {
    bankName: 'Meezan Bank Ltd. (Raast Supported)',
    title: 'goinfoEV Pakistan',
    accountNumber: '0102-0109283741',
    iban: 'PK36MEZN0001020109283741',
    instructions: 'Transfer via Raast or IBFT and enter Reference / STAN number.',
    enabled: false,
  },
  pricing: {
    monthlyPKR: 499,
    annualPKR: 2499,
    maxFreeUses: 7,
  },
  supportPhone: '0300-7394000',
  supportWhatsApp: '923007394000',
};

function readPaymentConfigFromDisk(): any {
  for (const filePath of [TMP_PAYMENT_CONFIG_FILE, CWD_PAYMENT_CONFIG_FILE]) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        if (parsed && typeof parsed === 'object') {
          return {
            ...defaultPaymentConfig,
            ...parsed,
            pricing: {
              ...defaultPaymentConfig.pricing,
              ...(parsed.pricing || {}),
            },
          };
        }
      }
    } catch {}
  }
  return { ...defaultPaymentConfig };
}

function writePaymentConfigToDisk(cfg: any): void {
  const json = JSON.stringify(cfg, null, 2);
  try {
    fs.writeFileSync(CWD_PAYMENT_CONFIG_FILE, json, 'utf-8');
  } catch {}
  try {
    fs.writeFileSync(TMP_PAYMENT_CONFIG_FILE, json, 'utf-8');
  } catch {}
}

let memoryPaymentConfig: any = readPaymentConfigFromDisk();

let lastSupabaseHydrateAt = 0;

function applyPulledToVercelMemory(pulled: Awaited<ReturnType<typeof fetchAllFromSupabase>>): string[] {
  const applied: string[] = [];
  if (pulled.hasCatalogData) {
    memoryCatalog = pulled.catalogCleared ? [] : pulled.models;
    catalogPersisted = true;
    catalogUpdatedAt = pulled.catalogUpdatedAt || Date.now();
    writeCatalogToDisk(memoryCatalog);
    applied.push(`${memoryCatalog.length} EV models`);
  }
  if (pulled.hasBlogsData) {
    memoryBlogs = pulled.blogsState;
    writeBlogsToDisk(memoryBlogs);
    applied.push(`${memoryBlogs.customBlogs.length} blogs`);
  }
  if (pulled.hasGuidesData) {
    memoryGuides = pulled.guidesState;
    writeGuidesToDisk(memoryGuides);
    applied.push(`${memoryGuides.customGuides.length} guides`);
  }
  if (pulled.hasInquiriesData) {
    memoryInquiries = pulled.inquiries;
    writeInquiriesToDisk(memoryInquiries);
    applied.push(`${memoryInquiries.length} inquiries`);
  }
  if (pulled.hasSubscriptionsData) {
    memorySubscriptions = pulled.subscriptions;
    writeSubscriptionsToDisk(memorySubscriptions);
    applied.push(`${memorySubscriptions.length} users`);
  }
  if (pulled.paymentConfig && typeof pulled.paymentConfig === 'object') {
    memoryPaymentConfig = {
      ...defaultPaymentConfig,
      ...pulled.paymentConfig,
      pricing: {
        ...defaultPaymentConfig.pricing,
        ...(pulled.paymentConfig.pricing || {}),
      },
    };
    writePaymentConfigToDisk(memoryPaymentConfig);
    applied.push('payment settings');
  }
  return applied;
}

async function ensureHydratedFromSupabase(force = false): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const now = Date.now();
  if (!force && now - lastSupabaseHydrateAt < 15_000) return;
  try {
    const pulled = await fetchAllFromSupabase();
    lastSupabaseHydrateAt = Date.now();
    if (pulled.ok && pulled.schemaReady) {
      applyPulledToVercelMemory(pulled);
    }
  } catch {
    // gracefully fall back to local /tmp cache
  }
}

function getOrigin(req: any): string {
  if (process.env.APP_URL && process.env.APP_URL.trim()) {
    return process.env.APP_URL.trim().replace(/\/+$/, '');
  }
  const protoHeader = (req.headers?.['x-forwarded-proto'] as string | undefined)?.split(',')[0]?.trim();
  const hostHeader =
    (req.headers?.['x-forwarded-host'] as string | undefined)?.split(',')[0]?.trim() ||
    req.headers?.host;
  const protocol = protoHeader || 'https';
  return hostHeader ? `${protocol}://${hostHeader}` : 'https://goinfoev.com';
}

function sha256(str: string): string {
  return crypto.createHash('sha256').update(str.trim()).digest('hex');
}

function normalizePhone(raw: string): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.startsWith('92') && digits.length === 12) {
    return '0' + digits.slice(2);
  }
  return digits;
}

function getBearerOrApiKey(req: any): string {
  const xApiKey = req.headers?.['x-api-key'];
  if (typeof xApiKey === 'string' && xApiKey.trim()) return xApiKey.trim();
  const auth = req.headers?.authorization;
  if (typeof auth === 'string' && auth.toLowerCase().startsWith('bearer ')) {
    return auth.slice(7).trim();
  }
  return '';
}

function checkAdminAuthorized(req: any): boolean {
  let authorized = false;
  requireAdminAuth(req, {
    status: () => ({ json: () => {} }),
  } as any, () => {
    authorized = true;
  });
  return authorized;
}

async function readJsonBody(req: any): Promise<any> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return {};
      }
    }
    return req.body;
  }
  if (req.method === 'GET' || req.method === 'HEAD' || typeof req.on !== 'function') {
    return {};
  }
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(Buffer.from(chunk)));
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

const multipartUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024,
    files: 1,
  },
});

function parseMultipartImage(req: any, res: any): Promise<Express.Multer.File | null> {
  return new Promise((resolve, reject) => {
    multipartUpload.fields([
      { name: 'image', maxCount: 1 },
      { name: 'file', maxCount: 1 },
    ])(req, res, (err: any) => {
      if (err) return reject(err);
      const filesObj = (req.files || {}) as Record<string, Express.Multer.File[]>;
      const uploaded = filesObj.image?.[0] || filesObj.file?.[0] || null;
      resolve(uploaded);
    });
  });
}

const blogZipMultipartUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024,
    files: 1,
  },
});

function parseMultipartZip(req: any, res: any): Promise<Express.Multer.File | null> {
  return new Promise((resolve, reject) => {
    blogZipMultipartUpload.single('file')(req, res, (err: any) => {
      if (err) return reject(err);
      resolve((req.file as Express.Multer.File | undefined) || null);
    });
  });
}

function getMergedVercelBlogs(): any[] {
  const blogsState = readBlogsFromDisk();
  const deletedSet = new Set(blogsState.deletedIds || []);
  const customMap = new Map<string, any>();
  for (const b of blogsState.customBlogs || []) {
    if (b && b.id && !deletedSet.has(b.id)) {
      customMap.set(b.id, b);
    }
  }
  const baseFiltered = ALL_BLOG_POSTS.filter((b) => !deletedSet.has(b.id) && !customMap.has(b.id));
  return [...Array.from(customMap.values()), ...baseFiltered];
}

export default async function handler(req: any, res: any) {
  const rawUrl = String(req.url || '');
  const rawQuery = rawUrl.includes('?') ? rawUrl.split('?')[1] : '';
  const queryParams = new URLSearchParams(rawQuery);
  const rawSsrPath = req.query?.__ssrPath ?? queryParams.get('__ssrPath');
  const ssrPathParam = Array.isArray(rawSsrPath) ? rawSsrPath[0] : rawSsrPath;
  const rawRouteParam = req.query?.__route ?? queryParams.get('__route');
  const routeParam = Array.isArray(rawRouteParam) ? rawRouteParam[0] : rawRouteParam;
  const urlPath = rawUrl.split('?')[0].replace(/\/+$/, '') || '/';

  if (routeParam === 'robots.txt' || urlPath === '/robots.txt') {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(200).send(generateRobotsTxt(CANONICAL_ORIGIN));
  }

  // Hydrate live data from Supabase (if configured) before SSR, sitemap, or API handlers
  if (urlPath !== '/api/health' && urlPath !== '/api/admin/supabase/pull' && urlPath !== '/api/admin/supabase/push') {
    await ensureHydratedFromSupabase();
  }

  if (routeParam === 'sitemap.xml' || urlPath === '/sitemap.xml') {
    const catalogModels = catalogPersisted ? memoryCatalog : readCatalogFromDisk().models;
    const xml = generateSitemapXml(catalogModels, getMergedVercelBlogs(), CANONICAL_ORIGIN);
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    return res.status(200).send(xml);
  }

  if (typeof ssrPathParam === 'string' && req.method === 'GET') {
    const targetPath = ('/' + ssrPathParam.replace(/^\/+/, '')).replace(/\/+$/, '') || '/';
    const catalogModels = catalogPersisted ? memoryCatalog : readCatalogFromDisk().models;
    const mergedBlogs = getMergedVercelBlogs();
    const distHtmlPath = path.join(process.cwd(), 'dist', 'index.html');
    const rootHtmlPath = path.join(process.cwd(), 'index.html');
    const htmlSource = fs.existsSync(distHtmlPath)
      ? fs.readFileSync(distHtmlPath, 'utf-8')
      : fs.existsSync(rootHtmlPath)
      ? fs.readFileSync(rootHtmlPath, 'utf-8')
      : '<!doctype html><html lang="en"><head><title>GoInfoEV</title><meta name="description" content="" /><meta name="keywords" content="" /><meta name="robots" content="index, follow" /><link rel="canonical" href="https://goinfoev.orinexai.com/" /><meta property="og:type" content="website" /><meta property="og:title" content="" /><meta property="og:description" content="" /><meta property="og:url" content="" /><meta property="og:image" content="" /><meta name="twitter:title" content="" /><meta name="twitter:description" content="" /><meta name="twitter:image" content="" /></head><body><div id="root"></div></body></html>';

    const cleanParams = new URLSearchParams(rawQuery);
    cleanParams.delete('__ssrPath');
    const searchStr = cleanParams.toString();
    const resolvedSeo = resolveSeoForPath(targetPath, searchStr, CANONICAL_ORIGIN, catalogModels, mergedBlogs);
    const ssrBodyHtml = renderSsrRootContent(targetPath, searchStr, resolvedSeo, catalogModels, mergedBlogs);
    const outHtml = injectSeoIntoHtml(htmlSource, resolvedSeo, ssrBodyHtml);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).send(outHtml);
  }

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method === 'OPTIONS') {
    return res.status(200).json({ ok: true });
  }

  const url = urlPath;
  const origin = getOrigin(req);
  const contentType = String(req.headers?.['content-type'] || '').toLowerCase();
  const isMultipart = contentType.includes('multipart/form-data');
  const body = isMultipart ? {} : await readJsonBody(req);

  const syncMemoryCatalogFromTmp = () => {
    try {
      if (fs.existsSync(TMP_CATALOG_FILE)) {
        const tmpParsed = JSON.parse(fs.readFileSync(TMP_CATALOG_FILE, 'utf-8'));
        if (Array.isArray(tmpParsed)) {
          memoryCatalog = tmpParsed;
          catalogPersisted = true;
        } else if (tmpParsed && Array.isArray(tmpParsed.models)) {
          memoryCatalog = tmpParsed.models;
          catalogPersisted = true;
          catalogUpdatedAt = Number(tmpParsed.updatedAt) || catalogUpdatedAt;
        }
      }
    } catch {}
  };

  // 0. Health check
  if (url.endsWith('/api/health')) {
    return res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
  }

  // 1. Payment Config (Get & Admin Update)
  if (url === '/api/payment-config' && req.method === 'GET') {
    return res.status(200).json(memoryPaymentConfig);
  }

  if (url === '/api/admin/payment-config' && req.method === 'PUT') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    if (!body || typeof body !== 'object') {
      return res.status(400).json({ error: 'Invalid payment config payload' });
    }
    memoryPaymentConfig = {
      ...memoryPaymentConfig,
      ...body,
      pricing: {
        ...memoryPaymentConfig.pricing,
        ...(body.pricing || {}),
      },
    };
    writePaymentConfigToDisk(memoryPaymentConfig);
    if (isSupabaseConfigured()) {
      try {
        await savePaymentConfigToSupabase(memoryPaymentConfig);
      } catch {}
    }
    return res.status(200).json({
      success: true,
      message: 'Payment settings updated successfully',
      paymentConfig: memoryPaymentConfig,
    });
  }

  // 2. Catalog Read & Manage
  if ((url === '/api/catalog/models' || url === '/api/catalog') && req.method === 'GET') {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    if (!isSupabaseConfigured()) {
      syncMemoryCatalogFromTmp();
    }
    return res.status(200).json({
      success: true,
      count: memoryCatalog.length,
      models: memoryCatalog,
      persisted: catalogPersisted,
      updatedAt: catalogUpdatedAt,
    });
  }

  if (url === '/api/catalog/clear' && req.method === 'DELETE') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    memoryCatalog = [];
    writeCatalogToDisk(memoryCatalog);
    if (isSupabaseConfigured()) {
      try {
        await syncCatalogToSupabase(memoryCatalog, { cleared: true, direction: 'auto' });
      } catch {}
    }
    return res.status(200).json({ success: true, count: 0, models: [], persisted: true, updatedAt: catalogUpdatedAt });
  }

  if (url.startsWith('/api/catalog/brands/') && req.method === 'DELETE') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const rawBrand = url.replace('/api/catalog/brands/', '').trim();
    const targetBrand = decodeURIComponent(rawBrand).toLowerCase().trim();
    memoryCatalog = memoryCatalog.filter(m => {
      const b = (m?.brand || '').toLowerCase().trim();
      return b !== targetBrand && normalizeBrandMatchKey(b) !== normalizeBrandMatchKey(targetBrand);
    });
    writeCatalogToDisk(memoryCatalog);
    if (isSupabaseConfigured()) {
      try {
        await syncCatalogToSupabase(memoryCatalog, { cleared: memoryCatalog.length === 0, direction: 'auto' });
      } catch {}
    }
    return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog, updatedAt: catalogUpdatedAt });
  }

  if (url.startsWith('/api/catalog/models/') && req.method === 'PUT') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const targetId = decodeURIComponent(url.replace('/api/catalog/models/', '').trim());
    if (!body || typeof body !== 'object') {
      return res.status(400).json({ error: 'Invalid model payload' });
    }
    const idx = memoryCatalog.findIndex(m => String(m?.id || '').trim() === targetId);
    let savedModel: EVModel;
    if (idx === -1) {
      savedModel = { ...body, id: targetId } as EVModel;
      memoryCatalog = [savedModel, ...memoryCatalog];
    } else {
      savedModel = { ...memoryCatalog[idx], ...body, id: targetId };
      memoryCatalog[idx] = savedModel;
    }
    writeCatalogToDisk(memoryCatalog);
    if (isSupabaseConfigured()) {
      try {
        await upsertSingleModelToSupabase(savedModel, idx === -1 ? 0 : idx);
      } catch {}
    }
    return res.status(200).json({ success: true, model: savedModel, count: memoryCatalog.length, updatedAt: catalogUpdatedAt });
  }

  if (url.startsWith('/api/catalog/models/') && req.method === 'DELETE') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const targetId = decodeURIComponent(url.replace('/api/catalog/models/', '').trim());
    memoryCatalog = memoryCatalog.filter(m => String(m?.id || '').trim() !== targetId);
    writeCatalogToDisk(memoryCatalog);
    if (isSupabaseConfigured()) {
      try {
        await deleteSingleModelFromSupabase(targetId);
      } catch {}
    }
    return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog, updatedAt: catalogUpdatedAt });
  }

  if (url === '/api/admin/catalog/save' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const { models: savedModels, chunkMode } = body || {};
    if (!Array.isArray(savedModels)) {
      return res.status(400).json({ error: 'models must be an array' });
    }
    if (chunkMode === 'append') {
      syncMemoryCatalogFromTmp();
      const incomingIds = new Set(savedModels.map((m: any) => m?.id).filter(Boolean));
      memoryCatalog = [...memoryCatalog.filter((m: any) => !incomingIds.has(m?.id)), ...savedModels];
    } else {
      memoryCatalog = savedModels;
    }
    writeCatalogToDisk(memoryCatalog);
    if (chunkMode !== 'start' && isSupabaseConfigured()) {
      try {
        await syncCatalogToSupabase(memoryCatalog, { cleared: memoryCatalog.length === 0, direction: 'auto' });
      } catch {}
    }
    return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog, persisted: true, updatedAt: catalogUpdatedAt });
  }

  if (url === '/api/admin/catalog/reset' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    memoryCatalog = [...EV_MODELS];
    catalogPersisted = false;
    catalogUpdatedAt = Date.now();
    try {
      if (fs.existsSync(TMP_CATALOG_FILE)) fs.unlinkSync(TMP_CATALOG_FILE);
    } catch {}
    if (isSupabaseConfigured()) {
      try {
        await syncCatalogToSupabase(memoryCatalog, { cleared: false, direction: 'auto' });
      } catch {}
    }
    return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog, updatedAt: catalogUpdatedAt });
  }

  if (url === '/api/catalog/import' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const { models: imported, mode, targetBrand } = body || {};
    if (!Array.isArray(imported)) {
      return res.status(400).json({ error: 'models must be an array' });
    }
    memoryCatalog = mergeCatalogCompanyWise(
      memoryCatalog,
      imported,
      mode === 'append' ? 'append' : 'replace',
      targetBrand
    );
    writeCatalogToDisk(memoryCatalog);
    if (isSupabaseConfigured()) {
      try {
        await syncCatalogToSupabase(memoryCatalog, { cleared: memoryCatalog.length === 0, direction: 'auto' });
      } catch {}
    }
    return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog, updatedAt: catalogUpdatedAt });
  }

  if (url === '/api/catalog/upload-image' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const { dataUrl } = body || {};
    if (!dataUrl || typeof dataUrl !== 'string') {
      return res.status(400).json({ error: 'dataUrl is required' });
    }
    const validation = validateSafeImageUpload(dataUrl);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error || 'Invalid image file.' });
    }
    return res.status(200).json({ success: true, url: dataUrl });
  }

  // 3. Phone-Only User Sign-in
  if (url.endsWith('/api/subscriptions/auth') && req.method === 'POST') {
    const rawPhone = String(body.identifier || '').trim();
    const providedName = String(body.name || '').trim();
    const cleanPassword = String(body.password || '').trim();

    if (!rawPhone || rawPhone.includes('@')) {
      return res.status(400).json({ error: 'Please enter a valid Pakistani mobile phone number.' });
    }
    const cleanIdentifier = normalizePhone(rawPhone);
    if (cleanIdentifier.length < 10 || cleanIdentifier.length > 15) {
      return res.status(400).json({ error: 'Please enter a valid mobile phone number (e.g. 03001234567).' });
    }
    if (!cleanPassword || cleanPassword.length < 4) {
      return res.status(400).json({ error: 'Password is required (at least 4 characters).' });
    }
    const cleanName = providedName.length >= 2 ? providedName : `EV Member (${cleanIdentifier.slice(-4)})`;

    const passHash = sha256(cleanPassword);
    let existing = memorySubscriptions.find((s) => normalizePhone(s.identifier) === cleanIdentifier);

    if (existing) {
      if (existing.passwordHash && existing.passwordHash !== passHash) {
        return res.status(401).json({ error: 'Incorrect password for this phone number.' });
      }
      if (providedName.length >= 2) {
        existing.name = providedName;
      }
      existing.passwordHash = passHash;
      existing.updatedAt = new Date().toISOString();
      writeSubscriptionsToDisk(memorySubscriptions);
      if (isSupabaseConfigured()) {
        try {
          await upsertSubscriptionToSupabase(existing);
        } catch {}
      }
      const { passwordHash: _unused, ...safeUser } = existing;
      const userToken = signAuthToken({
        role: 'user',
        sub: cleanIdentifier,
        exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
      });
      return res.status(200).json({
        message: 'Signed in successfully',
        isNew: false,
        token: userToken,
        user: safeUser,
      });
    }

    const nowIso = new Date().toISOString();
    const newUser = {
      id: 'sub-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      name: cleanName,
      identifier: cleanIdentifier,
      authType: 'phone',
      passwordHash: passHash,
      status: 'free',
      freeUsesCount: 0,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    memorySubscriptions.unshift(newUser);
    writeSubscriptionsToDisk(memorySubscriptions);
    if (isSupabaseConfigured()) {
      try {
        await upsertSubscriptionToSupabase(newUser);
      } catch {}
    }
    const { passwordHash: _unused, ...safeUser } = newUser;
    const userToken = signAuthToken({
      role: 'user',
      sub: cleanIdentifier,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      message: 'Account created successfully',
      isNew: true,
      token: userToken,
      user: safeUser,
    });
  }

  // 4. Submit Subscription Request
  if (url.endsWith('/api/subscriptions/request') && req.method === 'POST') {
    const cleanIdentifier = normalizePhone(body.identifier || '');
    const cleanTrxId = String(body.trxId || '').trim();
    const cleanName = String(body.name || 'EV User').trim();
    const cleanNotes = String(body.notes || '').trim();
    const planType = body.plan === 'annual' ? 'annual' : 'monthly';
    const amount = planType === 'annual' ? 2499 : 499;
    const planName = planType === 'annual' ? 'Annual Full Suite Pro' : 'Monthly Unlimited Pro';
    const safeMethod =
      body.paymentMethod === 'jazzcash' || body.paymentMethod === 'bank'
        ? body.paymentMethod
        : 'easypaisa';

    if (!cleanIdentifier || !cleanTrxId) {
      return res.status(400).json({ error: 'Phone number and Transaction ID are required.' });
    }

    let user = memorySubscriptions.find((s) => normalizePhone(s.identifier) === cleanIdentifier);
    const nowIso = new Date().toISOString();
    if (!user) {
      user = {
        id: 'sub-' + Date.now(),
        name: cleanName,
        identifier: cleanIdentifier,
        authType: 'phone',
        status: 'pending',
        plan: planType,
        planName,
        amount,
        paymentMethod: safeMethod,
        trxId: cleanTrxId,
        notes: cleanNotes || undefined,
        freeUsesCount: 7,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      memorySubscriptions.unshift(user);
    } else {
      user.name = cleanName || user.name;
      user.status = 'pending';
      user.plan = planType;
      user.planName = planName;
      user.amount = amount;
      user.paymentMethod = safeMethod;
      user.trxId = cleanTrxId;
      user.notes = cleanNotes || user.notes;
      user.updatedAt = nowIso;
    }

    writeSubscriptionsToDisk(memorySubscriptions);
    if (isSupabaseConfigured()) {
      try {
        await upsertSubscriptionToSupabase(user);
      } catch {}
    }

    const { passwordHash: _unused, ...safeUser } = user;
    const userToken = signAuthToken({
      role: 'user',
      sub: cleanIdentifier,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    });
    return res.status(200).json({
      message: 'Subscription request submitted for admin approval',
      token: userToken,
      user: safeUser,
    });
  }

  // 4b. Track Calculator Usage
  if (url === '/api/subscriptions/usage' && req.method === 'POST') {
    const MAX_FREE = memoryPaymentConfig.pricing?.maxFreeUses || 7;
    const rawId = String(body?.identifier || '').trim();
    if (!rawId) {
      return res.status(200).json({ freeUsesCount: 1, remaining: Math.max(0, MAX_FREE - 1), isLocked: false, status: 'free' });
    }
    const cleanId = normalizePhone(rawId);
    const user = memorySubscriptions.find(
      (s) => normalizePhone(s.identifier) === cleanId || String(s.identifier).toLowerCase().trim() === rawId.toLowerCase()
    );
    if (!user) {
      return res.status(200).json({ status: 'free', freeUsesCount: 1, remaining: Math.max(0, MAX_FREE - 1), isLocked: false });
    }
    if (!Array.isArray(user.usageLogs)) user.usageLogs = [];
    if (body?.toolName) {
      user.usageLogs.unshift({
        toolName: sanitizeText(body.toolName, 100),
        timestamp: new Date().toISOString(),
      });
      if (user.usageLogs.length > 50) user.usageLogs = user.usageLogs.slice(0, 50);
    }
    if (user.status === 'approved') {
      user.updatedAt = new Date().toISOString();
      writeSubscriptionsToDisk(memorySubscriptions);
      if (isSupabaseConfigured()) {
        try {
          await upsertSubscriptionToSupabase(user);
        } catch {}
      }
      const { passwordHash: _unused, ...safeUser } = user;
      return res.status(200).json({
        status: 'approved',
        isLocked: false,
        freeUsesCount: user.freeUsesCount || 0,
        remaining: 9999,
        hasUnlimited: true,
        user: safeUser,
      });
    }
    if ((user.freeUsesCount || 0) < MAX_FREE) {
      user.freeUsesCount = (user.freeUsesCount || 0) + 1;
      user.updatedAt = new Date().toISOString();
      writeSubscriptionsToDisk(memorySubscriptions);
      if (isSupabaseConfigured()) {
        try {
          await upsertSubscriptionToSupabase(user);
        } catch {}
      }
    }
    const isLocked = (user.freeUsesCount || 0) >= MAX_FREE;
    const { passwordHash: _unused, ...safeUser } = user;
    return res.status(200).json({
      status: user.status,
      freeUsesCount: user.freeUsesCount || 0,
      remaining: Math.max(0, MAX_FREE - (user.freeUsesCount || 0)),
      isLocked,
      hasUnlimited: false,
      user: safeUser,
    });
  }

  // 5. User Status Sync
  if (url.includes('/api/subscriptions/user/')) {
    const rawId = decodeURIComponent(url.split('/api/subscriptions/user/')[1] || '');
    const cleanIdentifier = normalizePhone(rawId);
    const user = memorySubscriptions.find((s) => normalizePhone(s.identifier) === cleanIdentifier);
    if (!user) {
      return res.status(200).json({
        identifier: cleanIdentifier,
        authType: 'phone',
        status: 'free',
        freeUsesCount: 0,
      });
    }
    const { passwordHash: _unused, ...safeUser } = user;
    return res.status(200).json(safeUser);
  }

  // 6. Admin Session & Login
  if (url.endsWith('/api/admin/session')) {
    const token = extractAuthToken(req, ADMIN_COOKIE_NAME) || getBearerOrApiKey(req);
    const verified = verifyAuthToken(token);
    if (verified && verified.role === 'admin') {
      return res.status(200).json({ authenticated: true, passcodeConfigured: true });
    }
    return res.status(200).json({ authenticated: false, passcodeConfigured: true });
  }

  if (url.endsWith('/api/admin/login') && req.method === 'POST') {
    const passcode = String(body.passcode || '').trim();
    const isValid = customAdminPassHash
      ? sha256(passcode) === customAdminPassHash
      : verifyAdminPasscode(passcode) || DEFAULT_PASSCODES.has(passcode);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid admin passcode.' });
    }
    const maxAgeMs = 12 * 60 * 60 * 1000;
    const expiresAt = Date.now() + maxAgeMs;
    const token = signAuthToken({ role: 'admin', sub: 'admin', exp: expiresAt });
    setAuthCookie(res, req, ADMIN_COOKIE_NAME, token, maxAgeMs);
    return res.status(200).json({
      success: true,
      token,
      expiresAt,
      hasCustomPasscode: true,
    });
  }

  if (url.endsWith('/api/admin/change-passcode') && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const currentPasscode = typeof body.currentPasscode === 'string' ? body.currentPasscode.trim() : '';
    const currentValid = customAdminPassHash
      ? sha256(currentPasscode) === customAdminPassHash
      : verifyAdminPasscode(currentPasscode) || DEFAULT_PASSCODES.has(currentPasscode);
    if (!currentValid) {
      return res.status(401).json({ error: 'Current Admin Passcode is incorrect.' });
    }
    if (body.newPasscode && String(body.newPasscode).trim().length >= 4) {
      customAdminPassHash = sha256(String(body.newPasscode));
      try {
        updateAdminPasscode(String(body.newPasscode));
      } catch {
        // fallback to in-memory hash on read-only fs
      }
    }
    if (body.recoveryEmail) {
      recoveryEmail = String(body.recoveryEmail).trim();
      try {
        updateAdminRecoveryEmail(recoveryEmail);
      } catch {
        // ignore
      }
    }
    return res.status(200).json({
      success: true,
      hasCustomPasscode: true,
      message: 'Admin Passcode saved!',
    });
  }

  if (url.endsWith('/api/admin/security-settings')) {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    return res.status(200).json({
      recoveryEmail,
      smtpConfigured: false,
      hasCustomPasscode: true,
    });
  }

  if (url.endsWith('/api/admin/subscriptions') && req.method === 'GET') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const safeList = memorySubscriptions.map(({ passwordHash: _u, ...rest }) => rest);
    return res.status(200).json({
      subscriptions: safeList,
      stats: {
        totalUsers: safeList.length,
        totalRequests: safeList.filter((s) => s.status !== 'free').length,
        pendingCount: safeList.filter((s) => s.status === 'pending').length,
        approvedCount: safeList.filter((s) => s.status === 'approved').length,
        disallowedCount: safeList.filter((s) => s.status === 'disallowed').length,
        totalRevenuePKR: safeList
          .filter((s) => s.status === 'approved')
          .reduce((sum, s) => sum + (s.amount || 499), 0),
      },
    });
  }

  const subStatusMatch = url.match(/^\/api\/admin\/subscriptions\/([^/]+)\/status$/);
  if (subStatusMatch && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const targetId = decodeURIComponent(subStatusMatch[1] || '');
    const { status, reason } = body || {};
    if (!['approved', 'disallowed', 'pending', 'free'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const item = memorySubscriptions.find((s) => s.id === targetId);
    if (!item) {
      return res.status(404).json({ error: 'Subscription record not found' });
    }
    item.status = status;
    item.updatedAt = new Date().toISOString();
    if (status === 'approved') {
      item.approvedAt = new Date().toISOString();
      item.disallowedReason = undefined;
    } else if (status === 'disallowed') {
      item.disallowedAt = new Date().toISOString();
      item.disallowedReason = sanitizeText(reason, 250) || 'Subscription disallowed by Admin';
    }
    writeSubscriptionsToDisk(memorySubscriptions);
    if (isSupabaseConfigured()) {
      try {
        await upsertSubscriptionToSupabase(item);
      } catch {}
    }
    const { passwordHash: _u, ...safeItem } = item;
    return res.status(200).json({ success: true, message: `User status changed to ${status}`, user: safeItem });
  }

  const subResetMatch = url.match(/^\/api\/admin\/subscriptions\/([^/]+)\/reset-free$/);
  if (subResetMatch && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const targetId = decodeURIComponent(subResetMatch[1] || '');
    const user = memorySubscriptions.find((s) => s.id === targetId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    user.freeUsesCount = 0;
    user.updatedAt = new Date().toISOString();
    writeSubscriptionsToDisk(memorySubscriptions);
    if (isSupabaseConfigured()) {
      try {
        await upsertSubscriptionToSupabase(user);
      } catch {}
    }
    const { passwordHash: _u, ...safeUser } = user;
    return res.status(200).json({ success: true, message: 'Free calculator uses reset to 7', user: safeUser });
  }

  if (url === '/api/admin/subscriptions/manual' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const cleanId = sanitizeText(body?.identifier, 160);
    if (!cleanId) {
      return res.status(400).json({ error: 'Phone number or email is required.' });
    }
    const planType = body?.plan === 'annual' ? 'annual' : 'monthly';
    const amount = planType === 'annual' ? 2499 : 499;
    const status = body?.status || 'approved';
    const newSub = {
      id: 'sub-' + Date.now(),
      name: sanitizeText(body?.name, 80) || 'Direct Subscriber',
      identifier: cleanId,
      authType: cleanId.includes('@') ? 'email' : 'phone',
      status,
      plan: planType,
      planName: planType === 'annual' ? 'Annual Full Suite Pro' : 'Monthly Unlimited Pro',
      amount,
      paymentMethod: body?.paymentMethod || 'bank',
      trxId: sanitizeText(body?.trxId, 80) || `ADMIN-${Math.floor(100000 + Math.random() * 900000)}`,
      notes: sanitizeText(body?.notes, 300) || 'Added directly via Admin Dashboard',
      freeUsesCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      approvedAt: status === 'approved' ? new Date().toISOString() : undefined,
    };
    memorySubscriptions.unshift(newSub);
    writeSubscriptionsToDisk(memorySubscriptions);
    if (isSupabaseConfigured()) {
      try {
        await upsertSubscriptionToSupabase(newSub);
      } catch {}
    }
    return res.status(201).json({ success: true, user: newSub });
  }

  const subDeleteMatch = url.match(/^\/api\/admin\/subscriptions\/([^/]+)$/);
  if (subDeleteMatch && req.method === 'DELETE') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const targetId = decodeURIComponent(subDeleteMatch[1] || '');
    memorySubscriptions = memorySubscriptions.filter((s) => s.id !== targetId);
    writeSubscriptionsToDisk(memorySubscriptions);
    if (isSupabaseConfigured()) {
      try {
        await deleteSubscriptionFromSupabase(targetId);
      } catch {}
    }
    return res.status(200).json({ success: true, message: 'Subscription deleted successfully' });
  }

  // 7. Admin Sync Configuration & API Key Management
  if (url === '/api/admin/sync/config' && req.method === 'GET') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const status = getSyncConfigPublicStatus();
    return res.status(200).json({
      success: true,
      ...status,
      apiBaseUrl: `${origin}/api`,
      productsSyncEndpoint: `${origin}/api/products/sync`,
      productImageEndpointTemplate: `${origin}/api/products/:slug/image`,
      inboundEndpoint: `${origin}/api/v1/fleet/sync`,
      inboundReadEndpoint: `${origin}/api/v1/fleet/models`,
    });
  }

  if (url === '/api/admin/sync/config' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    try {
      const { sourceUrl, sourceToken, clearToken } = body || {};
      const status = saveExternalSourceConfig({ sourceUrl, sourceToken, clearToken: Boolean(clearToken) });
      return res.status(200).json({ success: true, ...status });
    } catch (err: any) {
      return res.status(400).json({ error: err?.message || 'Failed to save sync configuration.' });
    }
  }

  if (url === '/api/admin/sync/api-key/generate' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const created = generateInboundSyncApiKey();
    return res.status(200).json({
      success: true,
      apiKey: created.apiKey,
      apiKeyMasked: created.masked,
      apiKeyCreatedAt: created.createdAt,
      apiBaseUrl: `${origin}/api`,
      productsSyncEndpoint: `${origin}/api/products/sync`,
      productImageEndpointTemplate: `${origin}/api/products/:slug/image`,
      inboundEndpoint: `${origin}/api/v1/fleet/sync`,
    });
  }

  if (url === '/api/admin/sync/api-key/revoke' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    revokeInboundSyncApiKey();
    return res.status(200).json({ success: true, ...getSyncConfigPublicStatus() });
  }

  if (url === '/api/admin/sync/pull' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    try {
      const saved = getSavedSourceCredentials();
      const rawUrlInput = sanitizeText(body?.sourceUrl || saved.sourceUrl, 1000);
      const tokenInput = sanitizeText(body?.sourceToken || saved.sourceToken, 1000);
      const company = sanitizeText(body?.company || 'all', 80) || 'all';
      const mode: 'replace' | 'append' = body?.mode === 'append' ? 'append' : 'replace';
      const autoPublish = body?.autoPublish !== false;

      if (!rawUrlInput) {
        return res.status(400).json({ error: 'Please enter your Source Platform API / JSON URL first.' });
      }

      saveExternalSourceConfig({
        sourceUrl: rawUrlInput,
        ...(typeof body?.sourceToken === 'string' && body.sourceToken.trim()
          ? { sourceToken: body.sourceToken }
          : {}),
      });

      let targetUrl = rawUrlInput;
      if (/\{(company|brand)\}/i.test(targetUrl)) {
        const replacement = company.toLowerCase() === 'all' ? '' : encodeURIComponent(company);
        targetUrl = targetUrl.replace(/\{(company|brand)\}/gi, replacement);
      }

      const fetchHeaders: Record<string, string> = {
        Accept: 'application/json, text/csv;q=0.9, */*;q=0.8',
      };
      if (tokenInput) {
        fetchHeaders['Authorization'] = tokenInput.toLowerCase().startsWith('bearer ')
          ? tokenInput
          : `Bearer ${tokenInput}`;
        fetchHeaders['x-api-key'] = tokenInput;
      }

      const { buffer } = await safeFetchExternal(targetUrl, {
        headers: fetchHeaders,
        timeoutMs: 18000,
        maxBytes: 15 * 1024 * 1024,
      });

      const extracted = extractModelsFromExternalPayload(buffer.toString('utf-8'), company).slice(0, 500);
      if (extracted.length === 0) {
        return res.status(404).json({
          error:
            company.toLowerCase() === 'all'
              ? 'External platform returned 0 valid EV models.'
              : `No EV models matched company "${company}".`,
        });
      }

      if (autoPublish) {
        memoryCatalog = mergeCatalogCompanyWise(
          memoryCatalog,
          extracted,
          mode,
          company.toLowerCase() === 'all' ? undefined : company
        );
        writeCatalogToDisk(memoryCatalog);
        if (isSupabaseConfigured()) {
          try {
            await syncCatalogToSupabase(memoryCatalog, { cleared: memoryCatalog.length === 0, direction: 'auto' });
          } catch {}
        }
        recordSyncHistory(`Pulled ${extracted.length} ${company} models`);
      }

      return res.status(200).json({
        success: true,
        published: autoPublish,
        company,
        mode,
        count: extracted.length,
        mirroredImagesCount: 0,
        totalCatalogCount: memoryCatalog.length,
        models: extracted,
      });
    } catch (err: any) {
      return res.status(400).json({ error: err?.message || 'Failed to pull from external platform.' });
    }
  }

  // 8. GoInfoEV Product Sync API: POST /api/products/sync
  if (url === '/api/products/sync' && req.method === 'POST') {
    const apiKey = getBearerOrApiKey(req);
    if (!verifyInboundSyncApiKey(apiKey)) {
      return res.status(401).json({
        error: "Invalid or missing API Key. Pass 'Authorization: Bearer <API_KEY>'.",
      });
    }

    const items: unknown[] | null = Array.isArray(body)
      ? body
      : Array.isArray(body?.products)
      ? body.products
      : Array.isArray(body?.models)
      ? body.models
      : null;

    if (!items || items.length === 0) {
      return res.status(400).json({
        error: 'Request body must be a non-empty JSON array of product objects.',
      });
    }
    if (items.length > 5000) {
      return res.status(400).json({ error: 'Maximum 5000 products allowed per sync request.' });
    }

    const validItems: Array<{ slug: string; model: EVModel }> = [];
    const errors: Array<{ index: number; slug: string; error: string }> = [];

    for (let i = 0; i < items.length; i += 1) {
      const normalized = normalizeProductSyncItem(items[i]);
      if (normalized.ok === false) {
        errors.push({ index: i, slug: normalized.slug, error: normalized.error });
      } else {
        validItems.push({ slug: normalized.slug, model: normalized.model });
      }
    }

    if (validItems.length === 0) {
      return res.status(400).json({
        error: errors[0]?.error || "No valid products found (each item requires 'slug' and 'name').",
        errors,
      });
    }

    const { nextCatalog, results, createdCount, updatedCount } = upsertProductsBySlug(
      memoryCatalog,
      validItems
    );
    memoryCatalog = nextCatalog;
    writeCatalogToDisk(memoryCatalog);
    if (isSupabaseConfigured()) {
      try {
        await syncCatalogToSupabase(memoryCatalog, { cleared: memoryCatalog.length === 0, direction: 'auto' });
      } catch {}
    }
    recordSyncHistory(`Product Sync API: ${createdCount} created, ${updatedCount} updated`);

    return res.status(200).json({
      success: true,
      created: createdCount,
      updated: updatedCount,
      totalCatalogCount: memoryCatalog.length,
      results,
      ...(errors.length > 0 ? { errors } : {}),
    });
  }

  // 9. GoInfoEV Image Upload API: POST /api/products/:slug/image
  const productImageMatch = url.match(/^\/api\/products\/([^/]+)\/image$/);
  if (productImageMatch && req.method === 'POST') {
    const apiKey = getBearerOrApiKey(req);
    if (!verifyInboundSyncApiKey(apiKey)) {
      return res.status(401).json({
        error: "Invalid or missing API Key. Pass 'Authorization: Bearer <API_KEY>'.",
      });
    }

    const cleanSlug = sanitizeSlug(decodeURIComponent(productImageMatch[1] || ''));
    if (!cleanSlug) {
      return res.status(400).json({ error: 'Invalid product slug.' });
    }

    const existingIdx = findCatalogIndexBySlug(memoryCatalog, cleanSlug);
    if (existingIdx === -1) {
      return res.status(404).json({
        error: `Product with slug '${cleanSlug}' not found. Sync the product first via POST /api/products/sync.`,
      });
    }

    let uploaded: Express.Multer.File | null = null;
    try {
      uploaded = await parseMultipartImage(req, res);
    } catch (err: any) {
      return res.status(400).json({ error: err?.message || 'Invalid multipart image upload.' });
    }

    if (!uploaded || !uploaded.buffer) {
      return res.status(400).json({
        error: "Multipart form field 'image' (transparent PNG) is required.",
      });
    }

    const check = validateSafeImageBuffer(uploaded.buffer);
    if (!check.valid || !check.ext) {
      return res.status(400).json({
        error: check.error || 'Invalid image file. Only PNG, WEBP, JPG, or GIF allowed.',
      });
    }

    let imageUrl = `data:image/${check.ext === 'jpg' ? 'jpeg' : check.ext};base64,${uploaded.buffer.toString('base64')}`;
    if (!process.env.VERCEL) {
      try {
        const publicUploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
        if (!fs.existsSync(publicUploadsDir)) {
          fs.mkdirSync(publicUploadsDir, { recursive: true });
        }
        const safePrefix = cleanSlug.replace(/[^a-z0-9_-]/g, '_').slice(0, 60) || 'ev-product';
        const filename = `${safePrefix}-${Date.now()}.${check.ext}`;
        const destPath = path.resolve(publicUploadsDir, filename);
        if (destPath.startsWith(publicUploadsDir + path.sep)) {
          fs.writeFileSync(destPath, uploaded.buffer);
          imageUrl = `/uploads/${filename}`;
        }
      } catch {
        // keep base64 data URI if local filesystem is unavailable
      }
    }

    memoryCatalog[existingIdx] = {
      ...memoryCatalog[existingIdx],
      slug: cleanSlug,
      image: imageUrl,
    };
    writeCatalogToDisk(memoryCatalog);
    if (isSupabaseConfigured()) {
      try {
        await upsertSingleModelToSupabase(memoryCatalog[existingIdx], existingIdx);
      } catch {}
    }

    return res.status(200).json({
      success: true,
      slug: cleanSlug,
      status: 'updated',
      format: check.ext,
      imageUrl: imageUrl.startsWith('/') ? `${origin}${imageUrl}` : imageUrl,
    });
  }

  // 10. Legacy Fleet Sync APIs (/api/v1/fleet/models & /api/v1/fleet/sync)
  if (url === '/api/v1/fleet/models' && req.method === 'GET') {
    const apiKey = getBearerOrApiKey(req);
    if (!verifyInboundSyncApiKey(apiKey)) {
      return res.status(401).json({ error: 'Invalid or missing Sync API Key.' });
    }
    const brandParam = sanitizeText(req.query?.brand || req.query?.company, 80);
    if (!brandParam || brandParam.toLowerCase() === 'all') {
      return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog });
    }
    const targetKey = normalizeBrandMatchKey(brandParam);
    const filtered = memoryCatalog.filter((m) => normalizeBrandMatchKey(m.brand) === targetKey);
    return res.status(200).json({ success: true, brand: brandParam, count: filtered.length, models: filtered });
  }

  if (url === '/api/v1/fleet/sync' && req.method === 'POST') {
    const apiKey = getBearerOrApiKey(req);
    if (!verifyInboundSyncApiKey(apiKey)) {
      return res.status(401).json({ error: 'Invalid or missing Sync API Key.' });
    }
    const rawArray: unknown[] = Array.isArray(body)
      ? body
      : Array.isArray(body?.models)
      ? body.models
      : Array.isArray(body?.data)
      ? body.data
      : Array.isArray(body?.products)
      ? body.products
      : [];

    if (rawArray.length === 0 || rawArray.length > 500) {
      return res.status(400).json({ error: 'Payload must contain 1 to 500 EV model records.' });
    }
    const targetCompany = sanitizeText(body?.brand || body?.company, 80) || undefined;
    const mode: 'replace' | 'append' = body?.mode === 'append' ? 'append' : 'replace';
    const normalized = rawArray
      .map((item, idx) => normalizeExternalEVRecord(item, idx, targetCompany))
      .filter((m): m is EVModel => Boolean(m));
    memoryCatalog = mergeCatalogCompanyWise(memoryCatalog, normalized, mode, targetCompany);
    writeCatalogToDisk(memoryCatalog);
    if (isSupabaseConfigured()) {
      try {
        await syncCatalogToSupabase(memoryCatalog, { cleared: memoryCatalog.length === 0, direction: 'auto' });
      } catch {}
    }
    return res.status(200).json({
      success: true,
      brand: targetCompany || normalized[0]?.brand || 'Mixed',
      mode,
      count: normalized.length,
      totalCatalogCount: memoryCatalog.length,
    });
  }

  // 11. Blogs & Guides Management APIs
  if (url === '/api/blogs' && req.method === 'GET') {
    if (!isSupabaseConfigured()) {
      memoryBlogs = readBlogsFromDisk();
    }
    return res.status(200).json({
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds,
    });
  }

  if (url === '/api/admin/blogs' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const blog = sanitizeBlogRecord(body);
    if (!blog) {
      return res.status(400).json({ error: 'Blog title and content are required.' });
    }
    if (!isSupabaseConfigured()) memoryBlogs = readBlogsFromDisk();
    memoryBlogs.customBlogs = [
      blog,
      ...memoryBlogs.customBlogs.filter((b) => b.id !== blog.id),
    ];
    memoryBlogs.deletedIds = memoryBlogs.deletedIds.filter((id) => id !== blog.id);
    writeBlogsToDisk(memoryBlogs);
    if (isSupabaseConfigured()) {
      try {
        await syncBlogsStateToSupabase(memoryBlogs);
      } catch {}
    }
    return res.status(200).json({
      success: true,
      blog,
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds,
    });
  }

  if (url === '/api/admin/blogs/bulk' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const rawList = Array.isArray(body)
      ? body
      : Array.isArray(body?.blogs)
      ? body.blogs
      : [];
    if (rawList.length === 0) {
      return res.status(400).json({ error: 'Provide a non-empty array of blog articles.' });
    }
    if (rawList.length > 200) {
      return res.status(400).json({ error: 'Maximum 200 blog posts allowed per bulk upload.' });
    }

    const sanitized = rawList
      .map((item: unknown) => sanitizeBlogRecord(item))
      .filter((b: any): b is any => Boolean(b));

    if (sanitized.length === 0) {
      return res.status(400).json({ error: 'No valid blog articles found in upload.' });
    }

    if (!isSupabaseConfigured()) memoryBlogs = readBlogsFromDisk();
    const incomingIds = new Set(sanitized.map((b) => b.id));
    memoryBlogs.customBlogs = [
      ...sanitized,
      ...memoryBlogs.customBlogs.filter((b) => !incomingIds.has(b.id)),
    ];
    memoryBlogs.deletedIds = memoryBlogs.deletedIds.filter((id) => !incomingIds.has(id));
    writeBlogsToDisk(memoryBlogs);
    if (isSupabaseConfigured()) {
      try {
        await syncBlogsStateToSupabase(memoryBlogs);
      } catch {}
    }

    return res.status(200).json({
      success: true,
      importedCount: sanitized.length,
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds,
    });
  }

  if (url === '/api/admin/blogs/upload-zip' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    let uploaded: Express.Multer.File | null = null;
    try {
      uploaded = await parseMultipartZip(req, res);
    } catch (err: any) {
      return res.status(400).json({ error: err?.message || 'Invalid ZIP archive upload.' });
    }
    if (!uploaded || !uploaded.buffer) {
      return res.status(400).json({ error: "ZIP file upload ('file') is required." });
    }
    const buf = uploaded.buffer;
    const isZipSig =
      buf.length >= 4 &&
      buf[0] === 0x50 &&
      buf[1] === 0x4b &&
      ((buf[2] === 0x03 && buf[3] === 0x04) || (buf[2] === 0x05 && buf[3] === 0x06));
    if (!isZipSig) {
      return res.status(400).json({ error: 'Uploaded file is not a valid .zip archive.' });
    }

    const formFields = (req.body || {}) as Record<string, any>;
    const defaultCategory = sanitizeText(formFields.defaultCategory, 80) || undefined;
    const author = sanitizeText(formFields.author, 100) || undefined;
    const rawTool = sanitizeText(formFields.relatedTool, 40);
    const relatedTool = VALID_BLOG_TOOLS.has(rawTool) ? (rawTool as any) : undefined;

    const extraction = await extractBlogsFromZipData(new Uint8Array(buf), {
      defaultCategory,
      author,
      relatedTool,
    });

    if (extraction.error && extraction.items.length === 0) {
      return res.status(400).json({ error: extraction.error });
    }

    const sanitized = extraction.items
      .slice(0, 200)
      .map((item) => sanitizeBlogRecord(item))
      .filter((b: any): b is any => Boolean(b));

    if (sanitized.length === 0) {
      return res.status(400).json({
        error: 'No valid blog articles found inside the ZIP archive.',
        skippedFiles: extraction.skippedFiles,
      });
    }

    if (!isSupabaseConfigured()) memoryBlogs = readBlogsFromDisk();
    const incomingIds = new Set(sanitized.map((b) => b.id));
    memoryBlogs.customBlogs = [
      ...sanitized,
      ...memoryBlogs.customBlogs.filter((b) => !incomingIds.has(b.id)),
    ];
    memoryBlogs.deletedIds = memoryBlogs.deletedIds.filter((id) => !incomingIds.has(id));
    writeBlogsToDisk(memoryBlogs);
    if (isSupabaseConfigured()) {
      try {
        await syncBlogsStateToSupabase(memoryBlogs);
      } catch {}
    }

    return res.status(200).json({
      success: true,
      importedCount: sanitized.length,
      matchedImagesCount: extraction.matchedImagesCount || 0,
      processedFiles: extraction.processedFiles,
      skippedFiles: extraction.skippedFiles,
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds,
    });
  }

  const blogRestoreMatch = url.match(/^\/api\/admin\/blogs\/([^/]+)\/restore$/);
  if (blogRestoreMatch && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const targetId = sanitizeSlug(decodeURIComponent(blogRestoreMatch[1] || ''));
    if (!isSupabaseConfigured()) memoryBlogs = readBlogsFromDisk();
    memoryBlogs.deletedIds = memoryBlogs.deletedIds.filter((id) => id !== targetId);
    writeBlogsToDisk(memoryBlogs);
    if (isSupabaseConfigured()) {
      try {
        await syncBlogsStateToSupabase(memoryBlogs);
      } catch {}
    }
    return res.status(200).json({
      success: true,
      id: targetId,
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds,
    });
  }

  const blogDeleteMatch = url.match(/^\/api\/admin\/blogs\/([^/]+)$/);
  if (blogDeleteMatch && req.method === 'DELETE') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const targetId = sanitizeSlug(decodeURIComponent(blogDeleteMatch[1] || ''));
    if (!targetId) {
      return res.status(400).json({ error: 'Invalid blog ID.' });
    }
    if (!isSupabaseConfigured()) memoryBlogs = readBlogsFromDisk();
    memoryBlogs.customBlogs = memoryBlogs.customBlogs.filter((b) => b.id !== targetId);
    const isDefault = ALL_BLOG_POSTS.some((b) => b.id === targetId);
    if (isDefault && !memoryBlogs.deletedIds.includes(targetId)) {
      memoryBlogs.deletedIds.push(targetId);
    }
    writeBlogsToDisk(memoryBlogs);
    if (isSupabaseConfigured()) {
      try {
        await syncBlogsStateToSupabase(memoryBlogs);
      } catch {}
    }
    return res.status(200).json({
      success: true,
      id: targetId,
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds,
    });
  }

  // Guides endpoints
  if (url === '/api/guides' && req.method === 'GET') {
    if (!isSupabaseConfigured()) {
      memoryGuides = readGuidesFromDisk();
    }
    return res.status(200).json({
      customGuides: memoryGuides.customGuides,
      deletedIds: memoryGuides.deletedIds,
    });
  }

  if (url === '/api/admin/guides' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const guide = sanitizeGuideRecord(body);
    if (!guide) {
      return res.status(400).json({ error: 'Guide title and summary are required.' });
    }
    if (!isSupabaseConfigured()) memoryGuides = readGuidesFromDisk();
    memoryGuides.customGuides = [
      guide,
      ...memoryGuides.customGuides.filter((g) => g.id !== guide.id),
    ];
    memoryGuides.deletedIds = memoryGuides.deletedIds.filter((id) => id !== guide.id);
    writeGuidesToDisk(memoryGuides);
    if (isSupabaseConfigured()) {
      try {
        await syncGuidesStateToSupabase(memoryGuides);
      } catch {}
    }
    return res.status(200).json({
      success: true,
      guide,
      customGuides: memoryGuides.customGuides,
      deletedIds: memoryGuides.deletedIds,
    });
  }

  if (url === '/api/admin/guides/bulk' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const rawList = Array.isArray(body)
      ? body
      : Array.isArray(body?.guides)
      ? body.guides
      : [];
    if (rawList.length === 0) {
      return res.status(400).json({ error: 'Provide a non-empty array of guides.' });
    }
    const sanitized = rawList
      .slice(0, 200)
      .map((item: unknown) => sanitizeGuideRecord(item))
      .filter((g: any): g is any => Boolean(g));
    if (sanitized.length === 0) {
      return res.status(400).json({ error: 'No valid guides found in upload.' });
    }
    if (!isSupabaseConfigured()) memoryGuides = readGuidesFromDisk();
    const incomingIds = new Set(sanitized.map((g) => g.id));
    memoryGuides.customGuides = [
      ...sanitized,
      ...memoryGuides.customGuides.filter((g) => !incomingIds.has(g.id)),
    ];
    memoryGuides.deletedIds = memoryGuides.deletedIds.filter((id) => !incomingIds.has(id));
    writeGuidesToDisk(memoryGuides);
    if (isSupabaseConfigured()) {
      try {
        await syncGuidesStateToSupabase(memoryGuides);
      } catch {}
    }
    return res.status(200).json({
      success: true,
      importedCount: sanitized.length,
      customGuides: memoryGuides.customGuides,
      deletedIds: memoryGuides.deletedIds,
    });
  }

  const guideRestoreMatch = url.match(/^\/api\/admin\/guides\/([^/]+)\/restore$/);
  if (guideRestoreMatch && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const targetId = sanitizeSlug(decodeURIComponent(guideRestoreMatch[1] || ''));
    if (!isSupabaseConfigured()) memoryGuides = readGuidesFromDisk();
    memoryGuides.deletedIds = memoryGuides.deletedIds.filter((id) => id !== targetId);
    writeGuidesToDisk(memoryGuides);
    if (isSupabaseConfigured()) {
      try {
        await syncGuidesStateToSupabase(memoryGuides);
      } catch {}
    }
    return res.status(200).json({
      success: true,
      id: targetId,
      customGuides: memoryGuides.customGuides,
      deletedIds: memoryGuides.deletedIds,
    });
  }

  const guideDeleteMatch = url.match(/^\/api\/admin\/guides\/([^/]+)$/);
  if (guideDeleteMatch && req.method === 'DELETE') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const targetId = sanitizeSlug(decodeURIComponent(guideDeleteMatch[1] || ''));
    if (!targetId) {
      return res.status(400).json({ error: 'Invalid guide ID.' });
    }
    if (!isSupabaseConfigured()) memoryGuides = readGuidesFromDisk();
    memoryGuides.customGuides = memoryGuides.customGuides.filter((g) => g.id !== targetId);
    if (!memoryGuides.deletedIds.includes(targetId)) {
      memoryGuides.deletedIds.push(targetId);
    }
    writeGuidesToDisk(memoryGuides);
    if (isSupabaseConfigured()) {
      try {
        await syncGuidesStateToSupabase(memoryGuides);
      } catch {}
    }
    return res.status(200).json({
      success: true,
      id: targetId,
      customGuides: memoryGuides.customGuides,
      deletedIds: memoryGuides.deletedIds,
    });
  }

  // Visitor Lead Capture & Contact Inquiries endpoints
  if (url === '/api/leads/visitor' && req.method === 'POST') {
    const cleanName = sanitizeText(body?.name, 120);
    const rawWhatsapp = sanitizeText(body?.whatsapp ?? body?.phone, 40);
    const cleanPageUrl = sanitizeText(body?.pageUrl, 240);

    if (!cleanName || cleanName.length < 2) {
      return res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
    }

    const digitsOnly = rawWhatsapp.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return res.status(400).json({ error: 'Please provide a valid WhatsApp number (e.g. 0300-1234567).' });
    }

    const formattedWhatsapp = rawWhatsapp.startsWith('+')
      ? `+${digitsOnly}`
      : digitsOnly.startsWith('92') && digitsOnly.length === 12
      ? `0${digitsOnly.slice(2)}`
      : digitsOnly.startsWith('3') && digitsOnly.length === 10
      ? `0${digitsOnly}`
      : rawWhatsapp;

    const primaryEmail = process.env.CONTACT_PRIMARY_EMAIL || 'Hamdan7394@gmail.com';
    const secondaryEmail = process.env.CONTACT_SECONDARY_EMAIL || 'info@orinexai.com';
    const recipients = [primaryEmail, secondaryEmail];

    const leadId = `EV-WA-${Math.floor(100000 + Math.random() * 900000)}`;
    const inquiry: VercelContactInquiry = {
      id: leadId,
      name: cleanName,
      email: 'visitor-whatsapp@goinfoev.local',
      phone: formattedWhatsapp,
      subject: 'Visitor WhatsApp Lead',
      message: cleanPageUrl
        ? `Submitted Name & WhatsApp from website form (${cleanPageUrl}).`
        : 'Submitted Name & WhatsApp from website entry form.',
      receivedAt: new Date().toISOString(),
      deliveredTo: recipients,
      status: 'logged',
      source: 'website',
    };

    memoryInquiries = isSupabaseConfigured()
      ? [inquiry, ...memoryInquiries.filter((i) => i.id !== inquiry.id)]
      : [inquiry, ...readInquiriesFromDisk()];
    writeInquiriesToDisk(memoryInquiries);

    const mailCfg = getVercelMailTransport();
    if (mailCfg.configured && mailCfg.transporter) {
      try {
        await mailCfg.transporter.sendMail({
          from: `"goinfoEV Visitor Alert" <${mailCfg.fromUser}>`,
          to: primaryEmail,
          cc: secondaryEmail,
          subject: `[goinfoEV WhatsApp Lead #${leadId}] ${cleanName} (${formattedWhatsapp})`,
          text: `New Website Visitor WhatsApp Lead:\n\nLead ID: #${leadId}\nName: ${cleanName}\nWhatsApp: ${formattedWhatsapp}\nPage: ${cleanPageUrl || '/'}\nTime: ${inquiry.receivedAt}`,
        });
        inquiry.status = 'dispatched';
        writeInquiriesToDisk(memoryInquiries);
      } catch {}
    }

    if (isSupabaseConfigured()) {
      try {
        await upsertInquiryToSupabase(inquiry);
      } catch {}
    }

    return res.status(201).json({
      success: true,
      leadId,
      inquiry: {
        id: inquiry.id,
        name: inquiry.name,
        phone: inquiry.phone,
        receivedAt: inquiry.receivedAt,
      },
    });
  }

  if (url === '/api/contact' && req.method === 'POST') {
    const cleanName = sanitizeText(body?.name, 100);
    const cleanEmail = sanitizeText(body?.email, 254);
    const cleanPhone = sanitizeText(body?.phone, 40);
    const cleanSubject = sanitizeText(body?.subject, 140) || 'General EV Inquiry';
    const cleanMessage = sanitizeText(body?.message, 3000);

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return res.status(400).json({ error: 'Name, email and message are required fields.' });
    }
    if (!isValidEmail(cleanEmail)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const primaryEmail = process.env.CONTACT_PRIMARY_EMAIL || 'Hamdan7394@gmail.com';
    const secondaryEmail = process.env.CONTACT_SECONDARY_EMAIL || 'info@orinexai.com';
    const recipients = [primaryEmail, secondaryEmail];
    const ticketId = `EV-PK-${Math.floor(100000 + Math.random() * 900000)}`;

    const inquiry: VercelContactInquiry = {
      id: ticketId,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone || 'Not provided',
      subject: cleanSubject,
      message: cleanMessage,
      receivedAt: new Date().toISOString(),
      deliveredTo: recipients,
      status: 'logged',
      source: 'website',
    };

    memoryInquiries = isSupabaseConfigured()
      ? [inquiry, ...memoryInquiries.filter((i) => i.id !== inquiry.id)]
      : [inquiry, ...readInquiriesFromDisk()];
    writeInquiriesToDisk(memoryInquiries);

    let emailDispatched = false;
    let dispatchMessage = `Inquiry recorded for dispatch to ${primaryEmail} & ${secondaryEmail}.`;
    const mailCfg = getVercelMailTransport();
    if (mailCfg.configured && mailCfg.transporter) {
      try {
        await mailCfg.transporter.sendMail({
          from: `"goinfoEV Contact" <${mailCfg.fromUser}>`,
          to: primaryEmail,
          cc: secondaryEmail,
          replyTo: cleanEmail,
          subject: `[goinfoEV Inquiry #${ticketId}] ${cleanSubject}`,
          html: `<p><strong>#${escapeHtml(ticketId)}</strong> — ${escapeHtml(cleanName)} (${escapeHtml(cleanEmail)}, ${escapeHtml(cleanPhone || 'N/A')})</p><p>${escapeHtml(cleanMessage).replace(/\n/g, '<br/>')}</p>`,
        });
        emailDispatched = true;
        inquiry.status = 'dispatched';
        dispatchMessage = `Email successfully dispatched via SMTP to both ${primaryEmail} and ${secondaryEmail}.`;
        writeInquiriesToDisk(memoryInquiries);
      } catch {}
    }

    if (isSupabaseConfigured()) {
      try {
        await upsertInquiryToSupabase(inquiry);
      } catch {}
    }

    const mailtoUrl = `mailto:${primaryEmail}?cc=${secondaryEmail}&subject=${encodeURIComponent(
      `[goinfoEV Inquiry #${ticketId}] ${cleanSubject}`
    )}&body=${encodeURIComponent(
      `Hi Hamdan & Team,\n\nName: ${cleanName}\nPhone: ${cleanPhone || 'Not provided'}\nEmail: ${cleanEmail}\nReference: #${ticketId}\n\nMessage:\n${cleanMessage}`
    )}`;

    return res.status(200).json({
      success: true,
      ticketId,
      recipients,
      emailDispatched,
      message: dispatchMessage,
      mailtoUrl,
      inquiry,
    });
  }

  if (url === '/api/contact/inquiries' && req.method === 'GET') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    if (!isSupabaseConfigured()) memoryInquiries = readInquiriesFromDisk();
    const pendingCount = memoryInquiries.filter((i) => i.status === 'logged' || i.status === 'dispatched').length;
    const calledCount = memoryInquiries.filter((i) => i.status === 'called').length;
    const resolvedCount = memoryInquiries.filter((i) => i.status === 'resolved').length;
    return res.status(200).json({
      count: memoryInquiries.length,
      inquiries: memoryInquiries,
      stats: {
        total: memoryInquiries.length,
        pending: pendingCount,
        called: calledCount,
        resolved: resolvedCount,
      },
    });
  }

  if (url === '/api/contact/inquiries/manual' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const cleanName = sanitizeText(body?.name, 120);
    const cleanPhone = sanitizeText(body?.phone, 40);
    const cleanEmail = sanitizeText(body?.email, 160) || 'phone-inquiry@goinfoev.local';
    const cleanSubject = sanitizeText(body?.subject, 180) || 'Phone Call Request';
    const cleanMessage = sanitizeText(body?.message, 4000) || 'Logged manually by admin';
    const cleanNote = sanitizeText(body?.adminNote, 1000);
    const rawStatus = String(body?.status || 'logged');
    const status: VercelContactInquiry['status'] =
      rawStatus === 'called' || rawStatus === 'resolved' || rawStatus === 'dispatched' ? rawStatus : 'logged';

    if (!cleanName || !cleanPhone) {
      return res.status(400).json({ error: 'Caller name and phone number are required.' });
    }

    const inquiry: VercelContactInquiry = {
      id: 'EV-CALL-' + Math.floor(100000 + Math.random() * 900000),
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      subject: cleanSubject,
      message: cleanMessage,
      receivedAt: new Date().toISOString(),
      deliveredTo: ['Admin Manual Log'],
      status,
      ...(cleanNote ? { adminNote: cleanNote } : {}),
      updatedAt: new Date().toISOString(),
      source: 'admin-manual',
    };

    memoryInquiries = isSupabaseConfigured()
      ? [inquiry, ...memoryInquiries.filter((i) => i.id !== inquiry.id)]
      : [inquiry, ...readInquiriesFromDisk()];
    writeInquiriesToDisk(memoryInquiries);
    if (isSupabaseConfigured()) {
      try {
        await upsertInquiryToSupabase(inquiry);
      } catch {}
    }
    return res.status(201).json({ success: true, inquiry });
  }

  const inquiryItemMatch = url.match(/^\/api\/contact\/inquiries\/([^/]+)$/);
  if (inquiryItemMatch && req.method === 'PATCH') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const targetId = sanitizeText(decodeURIComponent(inquiryItemMatch[1] || ''), 64);
    if (!isSupabaseConfigured()) memoryInquiries = readInquiriesFromDisk();
    const idx = memoryInquiries.findIndex((item) => item.id === targetId);
    if (idx === -1) {
      return res.status(404).json({ error: 'Call request / inquiry not found.' });
    }
    const existing = memoryInquiries[idx];
    const allowedStatuses = new Set(['logged', 'dispatched', 'called', 'resolved']);
    const nextStatus =
      typeof body?.status === 'string' && allowedStatuses.has(body.status)
        ? (body.status as VercelContactInquiry['status'])
        : existing.status;
    const nextNote =
      body?.adminNote !== undefined ? sanitizeText(body.adminNote, 1500) : existing.adminNote;

    memoryInquiries[idx] = {
      ...existing,
      status: nextStatus,
      adminNote: nextNote,
      updatedAt: new Date().toISOString(),
    };
    writeInquiriesToDisk(memoryInquiries);
    if (isSupabaseConfigured()) {
      try {
        await upsertInquiryToSupabase(memoryInquiries[idx]);
      } catch {}
    }
    return res.status(200).json({ success: true, inquiry: memoryInquiries[idx] });
  }

  if (inquiryItemMatch && req.method === 'DELETE') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const targetId = sanitizeText(decodeURIComponent(inquiryItemMatch[1] || ''), 64);
    if (!isSupabaseConfigured()) memoryInquiries = readInquiriesFromDisk();
    const before = memoryInquiries.length;
    memoryInquiries = memoryInquiries.filter((item) => item.id !== targetId);
    if (memoryInquiries.length === before) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    writeInquiriesToDisk(memoryInquiries);
    if (isSupabaseConfigured()) {
      try {
        await deleteInquiryFromSupabase(targetId);
      } catch {}
    }
    return res.status(200).json({ success: true, id: targetId });
  }

  // 12. Admin Supabase Persistent Cloud Sync Endpoints
  const getVercelCounts = () => ({
    evModels: memoryCatalog.length,
    customBlogs: memoryBlogs.customBlogs.length,
    customGuides: memoryGuides.customGuides.length,
    inquiries: memoryInquiries.length,
    subscriptions: memorySubscriptions.length,
  });

  if (url === '/api/admin/supabase/status' && req.method === 'GET') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const summary = await getSupabaseStatusSummary(getVercelCounts());
    return res.status(200).json({ success: true, ...summary });
  }

  if (url === '/api/admin/supabase/push' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const result = await pushAllToSupabase(
      {
        models: memoryCatalog,
        catalogCleared: memoryCatalog.length === 0,
        blogsState: memoryBlogs,
        guidesState: memoryGuides,
        inquiries: memoryInquiries,
        subscriptions: memorySubscriptions,
        paymentConfig: memoryPaymentConfig,
      },
      'push'
    );
    if (!result.ok) {
      return res.status(400).json({
        error: result.error || 'Failed to push data to Supabase.',
        schemaSql: SUPABASE_SCHEMA_SQL,
      });
    }
    lastSupabaseHydrateAt = Date.now();
    const status = await getSupabaseStatusSummary(getVercelCounts());
    return res.status(200).json({
      success: true,
      summary: result.summary,
      counts: result.counts,
      status,
    });
  }

  if (url === '/api/admin/supabase/pull' && req.method === 'POST') {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    const pulled = await fetchAllFromSupabase();
    if (!pulled.ok) {
      return res.status(400).json({
        error: pulled.error || 'Failed to pull data from Supabase.',
        schemaSql: SUPABASE_SCHEMA_SQL,
      });
    }
    const applied = applyPulledToVercelMemory(pulled);
    if (applied.length === 0) {
      return res.status(400).json({
        error: "Supabase tables are connected, but empty. Click 'Push All Data to Supabase' first to upload your website database.",
      });
    }
    lastSupabaseHydrateAt = Date.now();
    const summary = `Pulled ${applied.join(', ')} from Supabase`;
    await recordSupabaseSyncMeta({
      at: new Date().toISOString(),
      summary,
      direction: 'pull',
    });
    const status = await getSupabaseStatusSummary(getVercelCounts());
    return res.status(200).json({
      success: true,
      summary,
      counts: getVercelCounts(),
      paymentConfig: memoryPaymentConfig,
      status,
    });
  }

  return res.status(404).json({ error: 'API endpoint not found.' });
}
