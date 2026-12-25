import fs from "fs";
import path from "path";
import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";
import type { EVModel } from "../data/evModels";

export const MYSQL_SCHEMA_STATEMENTS: string[] = [
  `CREATE TABLE IF NOT EXISTS ev_models (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    brand VARCHAR(191) NOT NULL DEFAULT '',
    model VARCHAR(191) NOT NULL DEFAULT '',
    variant VARCHAR(191) NULL,
    price BIGINT NOT NULL DEFAULT 0,
    sort_order INT NOT NULL DEFAULT 0,
    data LONGTEXT NOT NULL,
    updated_at DATETIME(3) NOT NULL,
    INDEX idx_ev_models_sort (sort_order)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS custom_blogs (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    category VARCHAR(191) NOT NULL DEFAULT 'Buyer Guides',
    is_deleted TINYINT(1) NOT NULL DEFAULT 0,
    data LONGTEXT NOT NULL,
    updated_at DATETIME(3) NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS custom_guides (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    category VARCHAR(191) NOT NULL DEFAULT 'battery',
    is_deleted TINYINT(1) NOT NULL DEFAULT 0,
    data LONGTEXT NOT NULL,
    updated_at DATETIME(3) NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS contact_inquiries (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(80) NULL,
    subject VARCHAR(500) NOT NULL DEFAULT 'General EV Inquiry',
    message LONGTEXT NOT NULL,
    status VARCHAR(64) NOT NULL DEFAULT 'logged',
    source VARCHAR(64) NULL DEFAULT 'website',
    admin_note LONGTEXT NULL,
    delivered_to LONGTEXT NOT NULL,
    received_at DATETIME(3) NOT NULL,
    updated_at DATETIME(3) NOT NULL,
    INDEX idx_contact_inquiries_received (received_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS subscriptions (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    identifier VARCHAR(191) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL DEFAULT 'EV User',
    status VARCHAR(64) NOT NULL DEFAULT 'free',
    plan VARCHAR(64) NULL,
    amount INT NULL,
    data LONGTEXT NOT NULL,
    created_at DATETIME(3) NOT NULL,
    updated_at DATETIME(3) NOT NULL,
    INDEX idx_subscriptions_created (created_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS app_settings (
    setting_key VARCHAR(191) NOT NULL PRIMARY KEY,
    setting_value LONGTEXT NOT NULL,
    updated_at DATETIME(3) NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS media_uploads (
    filename VARCHAR(255) NOT NULL PRIMARY KEY,
    mime_type VARCHAR(120) NOT NULL DEFAULT 'application/octet-stream',
    size_bytes INT NOT NULL DEFAULT 0,
    data LONGBLOB NOT NULL,
    created_at DATETIME(3) NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
];

export const HOSTINGER_MYSQL_SCHEMA_SQL = `${MYSQL_SCHEMA_STATEMENTS.join(";\n\n")};`;

export interface MysqlSyncMeta {
  at: string;
  summary: string;
  direction: "push" | "pull" | "auto";
}

export interface MysqlWebsiteSnapshot {
  models: EVModel[];
  catalogCleared?: boolean;
  blogsState: { customBlogs: any[]; deletedIds: string[] };
  guidesState: { customGuides: any[]; deletedIds: string[] };
  inquiries: any[];
  subscriptions: any[];
  paymentConfig: any;
  adminAuth?: { passcodeHash?: string; recoveryEmail?: string; updatedAt?: string } | null;
}

export interface MysqlPullResult {
  ok: boolean;
  configured: boolean;
  schemaReady: boolean;
  error?: string;
  hasCatalogData: boolean;
  catalogCleared: boolean;
  catalogUpdatedAt: number;
  models: EVModel[];
  hasBlogsData: boolean;
  blogsState: { customBlogs: any[]; deletedIds: string[] };
  hasGuidesData: boolean;
  guidesState: { customGuides: any[]; deletedIds: string[] };
  hasInquiriesData: boolean;
  inquiries: any[];
  hasSubscriptionsData: boolean;
  subscriptions: any[];
  paymentConfig: any | null;
  adminAuth: { passcodeHash?: string; recoveryEmail?: string; updatedAt?: string } | null;
  lastSync: MysqlSyncMeta | null;
}

interface MysqlConnConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  ssl: boolean;
}

function getMysqlEnvConfig(): MysqlConnConfig | null {
  const rawUrl = (process.env.MYSQL_URL || process.env.DATABASE_URL || "").trim();
  if (rawUrl && /^mysql2?:\/\//i.test(rawUrl)) {
    try {
      const parsed = new URL(rawUrl);
      const dbName = parsed.pathname.replace(/^\/+/, "");
      if (parsed.hostname && parsed.username && dbName) {
        return {
          host: parsed.hostname,
          port: Number(parsed.port) || 3306,
          user: decodeURIComponent(parsed.username),
          password: decodeURIComponent(parsed.password || ""),
          database: dbName,
          ssl: process.env.MYSQL_SSL === "true" || parsed.searchParams.get("ssl") === "true",
        };
      }
    } catch {
      // fall through to individual vars
    }
  }

  const host = (process.env.MYSQL_HOST || process.env.DB_HOST || "").trim() || "localhost";
  const port = Number(process.env.MYSQL_PORT || process.env.DB_PORT || 3306) || 3306;
  const user = (process.env.MYSQL_USER || process.env.DB_USER || "").trim();
  const password = process.env.MYSQL_PASSWORD ?? process.env.DB_PASSWORD ?? "";
  const database = (process.env.MYSQL_DATABASE || process.env.DB_NAME || "").trim();
  const ssl = process.env.MYSQL_SSL === "true" || process.env.DB_SSL === "true";

  if (!user || !database) {
    return null;
  }

  return { host, port, user, password, database, ssl };
}

let cachedPool: Pool | null = null;
let cachedSignature = "";
let schemaEnsuredForSig = "";

export function isMysqlConfigured(): boolean {
  return getMysqlEnvConfig() !== null;
}

export function getMysqlTargetLabel(): string {
  const cfg = getMysqlEnvConfig();
  if (!cfg) return "";
  return `${cfg.database}@${cfg.host}:${cfg.port}`;
}

export function getMysqlPool(): Pool | null {
  const cfg = getMysqlEnvConfig();
  if (!cfg) return null;

  const sig = `${cfg.host}:${cfg.port}/${cfg.database}:${cfg.user}:${cfg.ssl ? "1" : "0"}`;
  if (!cachedPool || cachedSignature !== sig) {
    if (cachedPool) {
      void cachedPool.end().catch(() => undefined);
    }
    cachedPool = mysql.createPool({
      host: cfg.host,
      port: cfg.port,
      user: cfg.user,
      password: cfg.password,
      database: cfg.database,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
      enableKeepAlive: true,
      connectTimeout: 15000,
      charset: "utf8mb4",
      ...(cfg.ssl ? { ssl: { rejectUnauthorized: false } } : {}),
    });
    cachedSignature = sig;
    schemaEnsuredForSig = "";
  }
  return cachedPool;
}

function toMysqlDateTime(isoOrDate?: string | Date): string {
  const d = isoOrDate ? new Date(isoOrDate) : new Date();
  const valid = Number.isNaN(d.getTime()) ? new Date() : d;
  return valid.toISOString().slice(0, 23).replace("T", " ");
}

function safeJsonParse<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== "string") {
    return (raw as T) ?? fallback;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function ensureMysqlSchema(): Promise<{ ok: boolean; error?: string }> {
  const pool = getMysqlPool();
  if (!pool) {
    return {
      ok: false,
      error: "MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE are not set.",
    };
  }
  if (schemaEnsuredForSig === cachedSignature) {
    return { ok: true };
  }

  try {
    for (const stmt of MYSQL_SCHEMA_STATEMENTS) {
      await pool.query(stmt);
    }
    schemaEnsuredForSig = cachedSignature;
    return { ok: true };
  } catch (err: any) {
    return {
      ok: false,
      error: err?.message || "Failed to connect or create tables in Hostinger MySQL.",
    };
  }
}

async function upsertSetting(pool: Pool, key: string, value: unknown): Promise<void> {
  const nowDt = toMysqlDateTime();
  await pool.execute(
    `INSERT INTO app_settings (setting_key, setting_value, updated_at)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE
       setting_value = VALUES(setting_value),
       updated_at = VALUES(updated_at)`,
    [key, JSON.stringify(value), nowDt]
  );
}

async function deleteMissingRows(pool: Pool, table: "ev_models" | "custom_blogs" | "custom_guides" | "contact_inquiries" | "subscriptions", keepIds: Set<string>): Promise<void> {
  const [rows] = await pool.query<RowDataPacket[]>(`SELECT id FROM ${table}`);
  const staleIds = rows.map((r) => String(r.id)).filter((id) => id && !keepIds.has(id));
  if (staleIds.length === 0) return;

  for (let i = 0; i < staleIds.length; i += 100) {
    const chunk = staleIds.slice(i, i + 100);
    const placeholders = chunk.map(() => "?").join(",");
    await pool.execute(`DELETE FROM ${table} WHERE id IN (${placeholders})`, chunk);
  }
}

export async function recordMysqlSyncMeta(meta: MysqlSyncMeta): Promise<void> {
  const pool = getMysqlPool();
  if (!pool) return;
  const schema = await ensureMysqlSchema();
  if (!schema.ok) return;
  await upsertSetting(pool, "last_mysql_sync", meta);
}

export async function saveAdminAuthToMysql(auth: {
  passcodeHash?: string;
  recoveryEmail?: string;
  updatedAt?: string;
}): Promise<void> {
  const pool = getMysqlPool();
  if (!pool) return;
  const schema = await ensureMysqlSchema();
  if (!schema.ok) return;
  await upsertSetting(pool, "admin_auth", auth);
}

export async function syncCatalogToMysql(
  models: EVModel[],
  opts?: { cleared?: boolean; direction?: "push" | "auto" }
): Promise<{ ok: boolean; error?: string }> {
  const pool = getMysqlPool();
  if (!pool) return { ok: false, error: "MySQL not configured" };

  const schema = await ensureMysqlSchema();
  if (!schema.ok) return { ok: false, error: schema.error };

  try {
    const safeList = Array.isArray(models) ? models.filter((m) => m && m.id) : [];
    const nowDt = toMysqlDateTime();

    for (let idx = 0; idx < safeList.length; idx += 1) {
      const m = safeList[idx];
      await pool.execute(
        `INSERT INTO ev_models (id, brand, model, variant, price, sort_order, data, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           brand = VALUES(brand),
           model = VALUES(model),
           variant = VALUES(variant),
           price = VALUES(price),
           sort_order = VALUES(sort_order),
           data = VALUES(data),
           updated_at = VALUES(updated_at)`,
        [
          String(m.id).slice(0, 191),
          String(m.brand || "").slice(0, 191),
          String(m.model || "").slice(0, 191),
          m.variant ? String(m.variant).slice(0, 191) : null,
          Number(m.price) || 0,
          idx,
          JSON.stringify(m),
          nowDt,
        ]
      );
    }

    const keepIds = new Set(safeList.map((m) => String(m.id).slice(0, 191)));
    await deleteMissingRows(pool, "ev_models", keepIds);

    await upsertSetting(pool, "catalog_meta", {
      initialized: true,
      cleared: Boolean(opts?.cleared || safeList.length === 0),
      count: safeList.length,
      updatedAt: Date.now(),
    });

    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || "Failed to sync catalog to MySQL." };
  }
}

export async function upsertSingleModelToMysql(model: EVModel, sortOrder = 0): Promise<void> {
  const pool = getMysqlPool();
  if (!pool || !model?.id) return;
  const schema = await ensureMysqlSchema();
  if (!schema.ok) return;

  const nowDt = toMysqlDateTime();
  await pool.execute(
    `INSERT INTO ev_models (id, brand, model, variant, price, sort_order, data, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       brand = VALUES(brand),
       model = VALUES(model),
       variant = VALUES(variant),
       price = VALUES(price),
       sort_order = VALUES(sort_order),
       data = VALUES(data),
       updated_at = VALUES(updated_at)`,
    [
      String(model.id).slice(0, 191),
      String(model.brand || "").slice(0, 191),
      String(model.model || "").slice(0, 191),
      model.variant ? String(model.variant).slice(0, 191) : null,
      Number(model.price) || 0,
      sortOrder,
      JSON.stringify(model),
      nowDt,
    ]
  );

  await upsertSetting(pool, "catalog_meta", {
    initialized: true,
    cleared: false,
    updatedAt: Date.now(),
  });
}

export async function deleteSingleModelFromMysql(id: string): Promise<void> {
  const pool = getMysqlPool();
  if (!pool || !id) return;
  const schema = await ensureMysqlSchema();
  if (!schema.ok) return;

  await pool.execute(`DELETE FROM ev_models WHERE id = ?`, [String(id).trim()]);
  await upsertSetting(pool, "catalog_meta", {
    initialized: true,
    cleared: false,
    updatedAt: Date.now(),
  });
}

export async function syncBlogsStateToMysql(state: {
  customBlogs: any[];
  deletedIds: string[];
}): Promise<{ ok: boolean; error?: string }> {
  const pool = getMysqlPool();
  if (!pool) return { ok: false, error: "MySQL not configured" };

  const schema = await ensureMysqlSchema();
  if (!schema.ok) return { ok: false, error: schema.error };

  try {
    const nowDt = toMysqlDateTime();
    const safeBlogs = (state.customBlogs || []).filter((b) => b && b.id);

    for (const b of safeBlogs) {
      await pool.execute(
        `INSERT INTO custom_blogs (id, title, category, is_deleted, data, updated_at)
         VALUES (?, ?, ?, 0, ?, ?)
         ON DUPLICATE KEY UPDATE
           title = VALUES(title),
           category = VALUES(category),
           is_deleted = VALUES(is_deleted),
           data = VALUES(data),
           updated_at = VALUES(updated_at)`,
        [
          String(b.id).slice(0, 191),
          String(b.title || "Untitled Blog").slice(0, 500),
          String(b.category || "Buyer Guides").slice(0, 191),
          JSON.stringify(b),
          nowDt,
        ]
      );
    }

    const keepIds = new Set(safeBlogs.map((b) => String(b.id).slice(0, 191)));
    await deleteMissingRows(pool, "custom_blogs", keepIds);

    await upsertSetting(pool, "blogs_meta", {
      initialized: true,
      deletedIds: Array.isArray(state.deletedIds) ? state.deletedIds : [],
      updatedAt: Date.now(),
    });

    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || "Failed to sync blogs to MySQL." };
  }
}

export async function syncGuidesStateToMysql(state: {
  customGuides: any[];
  deletedIds: string[];
}): Promise<{ ok: boolean; error?: string }> {
  const pool = getMysqlPool();
  if (!pool) return { ok: false, error: "MySQL not configured" };

  const schema = await ensureMysqlSchema();
  if (!schema.ok) return { ok: false, error: schema.error };

  try {
    const nowDt = toMysqlDateTime();
    const safeGuides = (state.customGuides || []).filter((g) => g && g.id);

    for (const g of safeGuides) {
      await pool.execute(
        `INSERT INTO custom_guides (id, title, category, is_deleted, data, updated_at)
         VALUES (?, ?, ?, 0, ?, ?)
         ON DUPLICATE KEY UPDATE
           title = VALUES(title),
           category = VALUES(category),
           is_deleted = VALUES(is_deleted),
           data = VALUES(data),
           updated_at = VALUES(updated_at)`,
        [
          String(g.id).slice(0, 191),
          String(g.title || "Untitled Guide").slice(0, 500),
          String(g.category || "battery").slice(0, 191),
          JSON.stringify(g),
          nowDt,
        ]
      );
    }

    const keepIds = new Set(safeGuides.map((g) => String(g.id).slice(0, 191)));
    await deleteMissingRows(pool, "custom_guides", keepIds);

    await upsertSetting(pool, "guides_meta", {
      initialized: true,
      deletedIds: Array.isArray(state.deletedIds) ? state.deletedIds : [],
      updatedAt: Date.now(),
    });

    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || "Failed to sync guides to MySQL." };
  }
}

export async function upsertInquiryToMysql(inquiry: any): Promise<void> {
  const pool = getMysqlPool();
  if (!pool || !inquiry?.id) return;
  const schema = await ensureMysqlSchema();
  if (!schema.ok) return;

  await pool.execute(
    `INSERT INTO contact_inquiries (id, name, email, phone, subject, message, status, source, admin_note, delivered_to, received_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       name = VALUES(name),
       email = VALUES(email),
       phone = VALUES(phone),
       subject = VALUES(subject),
       message = VALUES(message),
       status = VALUES(status),
       source = VALUES(source),
       admin_note = VALUES(admin_note),
       delivered_to = VALUES(delivered_to),
       updated_at = VALUES(updated_at)`,
    [
      String(inquiry.id).slice(0, 191),
      String(inquiry.name || "Visitor").slice(0, 255),
      String(inquiry.email || "visitor@goinfoev.local").slice(0, 255),
      inquiry.phone ? String(inquiry.phone).slice(0, 80) : null,
      String(inquiry.subject || "General EV Inquiry").slice(0, 500),
      String(inquiry.message || ""),
      String(inquiry.status || "logged").slice(0, 64),
      inquiry.source ? String(inquiry.source).slice(0, 64) : "website",
      inquiry.adminNote ? String(inquiry.adminNote) : null,
      JSON.stringify(Array.isArray(inquiry.deliveredTo) ? inquiry.deliveredTo : []),
      toMysqlDateTime(inquiry.receivedAt),
      toMysqlDateTime(inquiry.updatedAt),
    ]
  );

  await upsertSetting(pool, "inquiries_meta", { initialized: true, updatedAt: Date.now() });
}

export async function deleteInquiryFromMysql(id: string): Promise<void> {
  const pool = getMysqlPool();
  if (!pool || !id) return;
  const schema = await ensureMysqlSchema();
  if (!schema.ok) return;
  await pool.execute(`DELETE FROM contact_inquiries WHERE id = ?`, [String(id)]);
}

export async function syncInquiriesToMysql(list: any[]): Promise<{ ok: boolean; error?: string }> {
  const pool = getMysqlPool();
  if (!pool) return { ok: false, error: "MySQL not configured" };

  const schema = await ensureMysqlSchema();
  if (!schema.ok) return { ok: false, error: schema.error };

  try {
    const safeList = (list || []).filter((i) => i && i.id);
    for (const inquiry of safeList) {
      await pool.execute(
        `INSERT INTO contact_inquiries (id, name, email, phone, subject, message, status, source, admin_note, delivered_to, received_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           name = VALUES(name),
           email = VALUES(email),
           phone = VALUES(phone),
           subject = VALUES(subject),
           message = VALUES(message),
           status = VALUES(status),
           source = VALUES(source),
           admin_note = VALUES(admin_note),
           delivered_to = VALUES(delivered_to),
           updated_at = VALUES(updated_at)`,
        [
          String(inquiry.id).slice(0, 191),
          String(inquiry.name || "Visitor").slice(0, 255),
          String(inquiry.email || "visitor@goinfoev.local").slice(0, 255),
          inquiry.phone ? String(inquiry.phone).slice(0, 80) : null,
          String(inquiry.subject || "General EV Inquiry").slice(0, 500),
          String(inquiry.message || ""),
          String(inquiry.status || "logged").slice(0, 64),
          inquiry.source ? String(inquiry.source).slice(0, 64) : "website",
          inquiry.adminNote ? String(inquiry.adminNote) : null,
          JSON.stringify(Array.isArray(inquiry.deliveredTo) ? inquiry.deliveredTo : []),
          toMysqlDateTime(inquiry.receivedAt),
          toMysqlDateTime(inquiry.updatedAt),
        ]
      );
    }

    const keepIds = new Set(safeList.map((i) => String(i.id).slice(0, 191)));
    await deleteMissingRows(pool, "contact_inquiries", keepIds);
    await upsertSetting(pool, "inquiries_meta", { initialized: true, updatedAt: Date.now() });
    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || "Failed to sync inquiries to MySQL." };
  }
}

export async function upsertSubscriptionToMysql(sub: any): Promise<void> {
  const pool = getMysqlPool();
  if (!pool || !sub?.id) return;
  const schema = await ensureMysqlSchema();
  if (!schema.ok) return;

  await pool.execute(
    `INSERT INTO subscriptions (id, identifier, name, status, plan, amount, data, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       identifier = VALUES(identifier),
       name = VALUES(name),
       status = VALUES(status),
       plan = VALUES(plan),
       amount = VALUES(amount),
       data = VALUES(data),
       updated_at = VALUES(updated_at)`,
    [
      String(sub.id).slice(0, 191),
      String(sub.identifier || sub.id).slice(0, 191),
      String(sub.name || "EV User").slice(0, 255),
      String(sub.status || "free").slice(0, 64),
      sub.plan ? String(sub.plan).slice(0, 64) : null,
      typeof sub.amount === "number" ? sub.amount : null,
      JSON.stringify(sub),
      toMysqlDateTime(sub.createdAt),
      toMysqlDateTime(sub.updatedAt),
    ]
  );

  await upsertSetting(pool, "subscriptions_meta", { initialized: true, updatedAt: Date.now() });
}

export async function deleteSubscriptionFromMysql(id: string): Promise<void> {
  const pool = getMysqlPool();
  if (!pool || !id) return;
  const schema = await ensureMysqlSchema();
  if (!schema.ok) return;
  await pool.execute(`DELETE FROM subscriptions WHERE id = ?`, [String(id)]);
}

export async function syncSubscriptionsToMysql(list: any[]): Promise<{ ok: boolean; error?: string }> {
  const pool = getMysqlPool();
  if (!pool) return { ok: false, error: "MySQL not configured" };

  const schema = await ensureMysqlSchema();
  if (!schema.ok) return { ok: false, error: schema.error };

  try {
    const safeList = (list || []).filter((s) => s && s.id);
    for (const sub of safeList) {
      await pool.execute(
        `INSERT INTO subscriptions (id, identifier, name, status, plan, amount, data, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           identifier = VALUES(identifier),
           name = VALUES(name),
           status = VALUES(status),
           plan = VALUES(plan),
           amount = VALUES(amount),
           data = VALUES(data),
           updated_at = VALUES(updated_at)`,
        [
          String(sub.id).slice(0, 191),
          String(sub.identifier || sub.id).slice(0, 191),
          String(sub.name || "EV User").slice(0, 255),
          String(sub.status || "free").slice(0, 64),
          sub.plan ? String(sub.plan).slice(0, 64) : null,
          typeof sub.amount === "number" ? sub.amount : null,
          JSON.stringify(sub),
          toMysqlDateTime(sub.createdAt),
          toMysqlDateTime(sub.updatedAt),
        ]
      );
    }

    const keepIds = new Set(safeList.map((s) => String(s.id).slice(0, 191)));
    await deleteMissingRows(pool, "subscriptions", keepIds);
    await upsertSetting(pool, "subscriptions_meta", { initialized: true, updatedAt: Date.now() });
    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || "Failed to sync subscriptions to MySQL." };
  }
}

export async function savePaymentConfigToMysql(config: any): Promise<{ ok: boolean; error?: string }> {
  const pool = getMysqlPool();
  if (!pool) return { ok: false, error: "MySQL not configured" };

  const schema = await ensureMysqlSchema();
  if (!schema.ok) return { ok: false, error: schema.error };

  try {
    await upsertSetting(pool, "payment_config", config);
    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || "Failed to save payment config to MySQL." };
  }
}

export async function fetchAllFromMysql(): Promise<MysqlPullResult> {
  const pool = getMysqlPool();
  if (!pool) {
    return {
      ok: false,
      configured: false,
      schemaReady: false,
      error: "Hostinger MySQL environment variables (MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE) are not configured.",
      hasCatalogData: false,
      catalogCleared: false,
      catalogUpdatedAt: 0,
      models: [],
      hasBlogsData: false,
      blogsState: { customBlogs: [], deletedIds: [] },
      hasGuidesData: false,
      guidesState: { customGuides: [], deletedIds: [] },
      hasInquiriesData: false,
      inquiries: [],
      hasSubscriptionsData: false,
      subscriptions: [],
      paymentConfig: null,
      adminAuth: null,
      lastSync: null,
    };
  }

  const schema = await ensureMysqlSchema();
  if (!schema.ok) {
    return {
      ok: false,
      configured: true,
      schemaReady: false,
      error: schema.error,
      hasCatalogData: false,
      catalogCleared: false,
      catalogUpdatedAt: 0,
      models: [],
      hasBlogsData: false,
      blogsState: { customBlogs: [], deletedIds: [] },
      hasGuidesData: false,
      guidesState: { customGuides: [], deletedIds: [] },
      hasInquiriesData: false,
      inquiries: [],
      hasSubscriptionsData: false,
      subscriptions: [],
      paymentConfig: null,
      adminAuth: null,
      lastSync: null,
    };
  }

  try {
    const [
      [modelsRows],
      [blogsRows],
      [guidesRows],
      [inquiriesRows],
      [subsRows],
      [settingsRows],
    ] = await Promise.all([
      pool.query<RowDataPacket[]>(`SELECT id, data, sort_order FROM ev_models ORDER BY sort_order ASC`),
      pool.query<RowDataPacket[]>(`SELECT id, data, updated_at FROM custom_blogs WHERE is_deleted = 0 OR is_deleted IS NULL ORDER BY updated_at DESC`),
      pool.query<RowDataPacket[]>(`SELECT id, data FROM custom_guides`),
      pool.query<RowDataPacket[]>(`SELECT * FROM contact_inquiries ORDER BY received_at DESC`),
      pool.query<RowDataPacket[]>(`SELECT id, data FROM subscriptions ORDER BY created_at DESC`),
      pool.query<RowDataPacket[]>(`SELECT setting_key, setting_value FROM app_settings`),
    ]);

    const settingsMap = new Map<string, any>();
    for (const row of settingsRows) {
      if (row?.setting_key) {
        settingsMap.set(String(row.setting_key), safeJsonParse(row.setting_value, null));
      }
    }

    const catalogMeta = settingsMap.get("catalog_meta") || null;
    const blogsMeta = settingsMap.get("blogs_meta") || null;
    const guidesMeta = settingsMap.get("guides_meta") || null;
    const inquiriesMeta = settingsMap.get("inquiries_meta") || null;
    const subscriptionsMeta = settingsMap.get("subscriptions_meta") || null;
    const paymentConfig = settingsMap.get("payment_config") || null;
    const adminAuth = settingsMap.get("admin_auth") || null;
    const lastSync = settingsMap.get("last_mysql_sync") || null;

    const models = modelsRows
      .map((r) => safeJsonParse<EVModel | null>(r.data, null))
      .filter((m): m is EVModel => Boolean(m && m.id));
    const catalogCleared = Boolean(catalogMeta?.cleared) && models.length === 0;
    const hasCatalogData = Boolean(models.length > 0 || catalogMeta?.initialized);

    const customBlogs = blogsRows
      .map((r) => {
        const parsed = safeJsonParse<any>(r.data, null);
        if (!parsed || typeof parsed !== "object") return null;
        const id = parsed.id || (r.id ? String(r.id) : "");
        if (!id) return null;
        const updatedAt =
          parsed.updatedAt ||
          (r.updated_at && !Number.isNaN(new Date(r.updated_at).getTime())
            ? new Date(r.updated_at).toISOString()
            : undefined);
        return { ...parsed, id, ...(updatedAt ? { updatedAt } : {}) };
      })
      .filter((b) => Boolean(b && b.id));
    const deletedBlogIds = Array.isArray(blogsMeta?.deletedIds) ? blogsMeta.deletedIds.map(String) : [];
    const hasBlogsData = Boolean(customBlogs.length > 0 || deletedBlogIds.length > 0 || blogsMeta?.initialized);

    const customGuides = guidesRows
      .map((r) => safeJsonParse<any>(r.data, null))
      .filter((g) => Boolean(g && g.id));
    const deletedGuideIds = Array.isArray(guidesMeta?.deletedIds) ? guidesMeta.deletedIds.map(String) : [];
    const hasGuidesData = Boolean(customGuides.length > 0 || deletedGuideIds.length > 0 || guidesMeta?.initialized);

    const inquiries = inquiriesRows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone || undefined,
      subject: row.subject,
      message: row.message,
      receivedAt: row.received_at ? new Date(row.received_at).toISOString() : new Date().toISOString(),
      deliveredTo: safeJsonParse<string[]>(row.delivered_to, []),
      status: row.status || "logged",
      ...(row.admin_note ? { adminNote: row.admin_note } : {}),
      updatedAt: row.updated_at ? new Date(row.updated_at).toISOString() : undefined,
      ...(row.source ? { source: row.source } : {}),
    }));
    const hasInquiriesData = Boolean(inquiries.length > 0 || inquiriesMeta?.initialized);

    const subscriptions = subsRows
      .map((r) => safeJsonParse<any>(r.data, null))
      .filter((s) => Boolean(s && s.id));
    const hasSubscriptionsData = Boolean(subscriptions.length > 0 || subscriptionsMeta?.initialized);

    return {
      ok: true,
      configured: true,
      schemaReady: true,
      hasCatalogData,
      catalogCleared,
      catalogUpdatedAt: Number(catalogMeta?.updatedAt) || Date.now(),
      models,
      hasBlogsData,
      blogsState: { customBlogs, deletedIds: deletedBlogIds },
      hasGuidesData,
      guidesState: { customGuides, deletedIds: deletedGuideIds },
      hasInquiriesData,
      inquiries,
      hasSubscriptionsData,
      subscriptions,
      paymentConfig,
      adminAuth,
      lastSync,
    };
  } catch (err: any) {
    return {
      ok: false,
      configured: true,
      schemaReady: false,
      error: err?.message || "Unexpected error communicating with Hostinger MySQL.",
      hasCatalogData: false,
      catalogCleared: false,
      catalogUpdatedAt: 0,
      models: [],
      hasBlogsData: false,
      blogsState: { customBlogs: [], deletedIds: [] },
      hasGuidesData: false,
      guidesState: { customGuides: [], deletedIds: [] },
      hasInquiriesData: false,
      inquiries: [],
      hasSubscriptionsData: false,
      subscriptions: [],
      paymentConfig: null,
      adminAuth: null,
      lastSync: null,
    };
  }
}

export async function fetchSitemapDataFromMysql(): Promise<{
  ok: boolean;
  hasCatalogData: boolean;
  catalogCleared: boolean;
  models: EVModel[];
  hasBlogsData: boolean;
  blogsState: { customBlogs: any[]; deletedIds: string[] };
}> {
  const pool = getMysqlPool();
  if (!pool) {
    return {
      ok: false,
      hasCatalogData: false,
      catalogCleared: false,
      models: [],
      hasBlogsData: false,
      blogsState: { customBlogs: [], deletedIds: [] },
    };
  }

  const schema = await ensureMysqlSchema();
  if (!schema.ok) {
    return {
      ok: false,
      hasCatalogData: false,
      catalogCleared: false,
      models: [],
      hasBlogsData: false,
      blogsState: { customBlogs: [], deletedIds: [] },
    };
  }

  try {
    const [[modelsRows], [blogsRows], [settingsRows]] = await Promise.all([
      pool.query<RowDataPacket[]>(`SELECT id, data, sort_order FROM ev_models ORDER BY sort_order ASC`),
      pool.query<RowDataPacket[]>(`SELECT id, data, updated_at FROM custom_blogs WHERE is_deleted = 0 OR is_deleted IS NULL ORDER BY updated_at DESC`),
      pool.query<RowDataPacket[]>(
        `SELECT setting_key, setting_value FROM app_settings WHERE setting_key IN ('catalog_meta', 'blogs_meta')`
      ),
    ]);

    const settingsMap = new Map<string, any>();
    for (const row of settingsRows) {
      if (row?.setting_key) {
        settingsMap.set(String(row.setting_key), safeJsonParse(row.setting_value, null));
      }
    }

    const catalogMeta = settingsMap.get("catalog_meta") || null;
    const blogsMeta = settingsMap.get("blogs_meta") || null;

    const models = modelsRows
      .map((r) => safeJsonParse<EVModel | null>(r.data, null))
      .filter((m): m is EVModel => Boolean(m && m.id));
    const catalogCleared = Boolean(catalogMeta?.cleared) && models.length === 0;
    const hasCatalogData = Boolean(models.length > 0 || catalogMeta?.initialized);

    const customBlogs = blogsRows
      .map((r) => {
        const parsed = safeJsonParse<any>(r.data, null);
        if (!parsed || typeof parsed !== "object") return null;
        const id = parsed.id || (r.id ? String(r.id) : "");
        if (!id) return null;
        const updatedAt =
          parsed.updatedAt ||
          (r.updated_at && !Number.isNaN(new Date(r.updated_at).getTime())
            ? new Date(r.updated_at).toISOString()
            : undefined);
        return { ...parsed, id, ...(updatedAt ? { updatedAt } : {}) };
      })
      .filter((b) => Boolean(b && b.id));
    const deletedBlogIds = Array.isArray(blogsMeta?.deletedIds) ? blogsMeta.deletedIds.map(String) : [];
    const hasBlogsData = Boolean(customBlogs.length > 0 || deletedBlogIds.length > 0 || blogsMeta?.initialized);

    return {
      ok: true,
      hasCatalogData,
      catalogCleared,
      models,
      hasBlogsData,
      blogsState: { customBlogs, deletedIds: deletedBlogIds },
    };
  } catch {
    return {
      ok: false,
      hasCatalogData: false,
      catalogCleared: false,
      models: [],
      hasBlogsData: false,
      blogsState: { customBlogs: [], deletedIds: [] },
    };
  }
}

export async function pushAllToMysql(
  snapshot: MysqlWebsiteSnapshot,
  direction: "push" | "auto" = "push"
): Promise<{ ok: boolean; error?: string; summary?: string; counts?: Record<string, number> }> {
  if (!isMysqlConfigured()) {
    return {
      ok: false,
      error: "MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE are not set in server environment variables.",
    };
  }

  const schema = await ensureMysqlSchema();
  if (!schema.ok) return { ok: false, error: schema.error };

  const catRes = await syncCatalogToMysql(snapshot.models, {
    cleared: snapshot.catalogCleared,
    direction,
  });
  if (!catRes.ok) return { ok: false, error: catRes.error };

  const blogRes = await syncBlogsStateToMysql(snapshot.blogsState);
  if (!blogRes.ok) return { ok: false, error: blogRes.error };

  const guideRes = await syncGuidesStateToMysql(snapshot.guidesState);
  if (!guideRes.ok) return { ok: false, error: guideRes.error };

  const inqRes = await syncInquiriesToMysql(snapshot.inquiries);
  if (!inqRes.ok) return { ok: false, error: inqRes.error };

  const subRes = await syncSubscriptionsToMysql(snapshot.subscriptions);
  if (!subRes.ok) return { ok: false, error: subRes.error };

  if (snapshot.paymentConfig) {
    const payRes = await savePaymentConfigToMysql(snapshot.paymentConfig);
    if (!payRes.ok) return { ok: false, error: payRes.error };
  }

  if (snapshot.adminAuth && (snapshot.adminAuth.passcodeHash || snapshot.adminAuth.recoveryEmail)) {
    await saveAdminAuthToMysql(snapshot.adminAuth);
  }

  const counts = {
    evModels: snapshot.models.length,
    customBlogs: snapshot.blogsState.customBlogs.length,
    customGuides: snapshot.guidesState.customGuides.length,
    inquiries: snapshot.inquiries.length,
    subscriptions: snapshot.subscriptions.length,
  };
  const summary = `${counts.evModels} EV models, ${counts.customBlogs} custom blogs, ${counts.customGuides} guides, ${counts.inquiries} inquiries, ${counts.subscriptions} users synced`;

  await recordMysqlSyncMeta({
    at: new Date().toISOString(),
    summary,
    direction,
  });

  return { ok: true, summary, counts };
}

export async function getMysqlStatusSummary(localCounts: {
  evModels: number;
  customBlogs: number;
  customGuides: number;
  inquiries: number;
  subscriptions: number;
}) {
  const startedAt = Date.now();
  const configured = isMysqlConfigured();
  const targetLabel = getMysqlTargetLabel();
  const checkedAt = new Date().toISOString();
  const baseResponse = {
    configured,
    connected: false,
    schemaReady: false,
    targetLabel,
    latencyMs: null as number | null,
    checkedAt,
    localCounts,
    remoteCounts: {
      evModels: 0,
      customBlogs: 0,
      customGuides: 0,
      inquiries: 0,
      subscriptions: 0,
    },
    lastSync: null as MysqlSyncMeta | null,
    error: "",
    schemaSql: HOSTINGER_MYSQL_SCHEMA_SQL,
  };

  if (!configured) {
    baseResponse.error =
      "Add MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE in Hostinger Environment Variables to enable automatic MySQL tables & persistence.";
    return baseResponse;
  }

  const pool = getMysqlPool();
  if (!pool) return baseResponse;

  const schema = await ensureMysqlSchema();
  if (!schema.ok) {
    return {
      ...baseResponse,
      checkedAt: new Date().toISOString(),
      error: schema.error || "Could not connect to Hostinger MySQL.",
    };
  }

  try {
    const [
      [mCnt],
      [bCnt],
      [gCnt],
      [iCnt],
      [sCnt],
      [syncSetting],
    ] = await Promise.all([
      pool.query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM ev_models`),
      pool.query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM custom_blogs`),
      pool.query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM custom_guides`),
      pool.query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM contact_inquiries`),
      pool.query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM subscriptions`),
      pool.query<RowDataPacket[]>(`SELECT setting_value FROM app_settings WHERE setting_key = ? LIMIT 1`, ["last_mysql_sync"]),
    ]);

    const lastSync = syncSetting?.[0]?.setting_value
      ? safeJsonParse<MysqlSyncMeta | null>(syncSetting[0].setting_value, null)
      : null;

    return {
      ...baseResponse,
      connected: true,
      schemaReady: true,
      latencyMs: Math.max(1, Date.now() - startedAt),
      checkedAt: new Date().toISOString(),
      remoteCounts: {
        evModels: Number(mCnt?.[0]?.cnt ?? 0),
        customBlogs: Number(bCnt?.[0]?.cnt ?? 0),
        customGuides: Number(gCnt?.[0]?.cnt ?? 0),
        inquiries: Number(iCnt?.[0]?.cnt ?? 0),
        subscriptions: Number(sCnt?.[0]?.cnt ?? 0),
      },
      lastSync,
    };
  } catch (err: any) {
    return {
      ...baseResponse,
      checkedAt: new Date().toISOString(),
      error: err?.message || "Could not query Hostinger MySQL tables.",
    };
  }
}

export function mimeTypeFromExt(extOrFilename: string): string {
  const lower = String(extOrFilename || "").toLowerCase();
  const ext = lower.includes(".") ? lower.split(".").pop() || "" : lower;
  if (ext === "png") return "image/png";
  if (ext === "webp") return "image/webp";
  if (ext === "gif") return "image/gif";
  if (ext === "jpg" || ext === "jpeg") return "image/jpeg";
  return "application/octet-stream";
}

function sanitizeSafeMediaFilename(filename: string): string | null {
  const base = path.basename(String(filename || "").trim());
  if (!base || base.length > 220) return null;
  if (!/^[a-zA-Z0-9._-]+$/.test(base) || base.includes("..")) return null;
  const ext = path.extname(base).toLowerCase();
  if (![".png", ".jpg", ".jpeg", ".webp", ".gif"].includes(ext)) return null;
  return base;
}

export async function saveMediaUploadToMysql(
  filename: string,
  mimeType: string,
  buffer: Buffer
): Promise<boolean> {
  const safeName = sanitizeSafeMediaFilename(filename);
  if (!safeName || !Buffer.isBuffer(buffer) || buffer.length === 0) return false;
  if (!isMysqlConfigured()) return false;

  const pool = getMysqlPool();
  if (!pool) return false;

  const schema = await ensureMysqlSchema();
  if (!schema.ok) return false;

  try {
    const nowDt = toMysqlDateTime();
    await pool.execute(
      `INSERT INTO media_uploads (filename, mime_type, size_bytes, data, created_at)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         mime_type = VALUES(mime_type),
         size_bytes = VALUES(size_bytes),
         data = VALUES(data),
         created_at = VALUES(created_at)`,
      [safeName, mimeType || mimeTypeFromExt(safeName), buffer.length, buffer, nowDt]
    );
    return true;
  } catch (err: any) {
    console.warn(`[MySQL] Failed to store media "${safeName}":`, err?.message || err);
    return false;
  }
}

export async function loadMediaUploadFromMysql(
  filename: string
): Promise<{ buffer: Buffer; mimeType: string } | null> {
  const safeName = sanitizeSafeMediaFilename(filename);
  if (!safeName || !isMysqlConfigured()) return null;

  const pool = getMysqlPool();
  if (!pool) return null;

  const schema = await ensureMysqlSchema();
  if (!schema.ok) return null;

  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT mime_type, data FROM media_uploads WHERE filename = ? LIMIT 1`,
      [safeName]
    );
    const row = rows?.[0];
    if (!row || !row.data) return null;
    const buffer = Buffer.isBuffer(row.data) ? row.data : Buffer.from(row.data);
    if (buffer.length === 0) return null;
    return {
      buffer,
      mimeType: String(row.mime_type || mimeTypeFromExt(safeName)),
    };
  } catch (err: any) {
    console.warn(`[MySQL] Failed to load media "${safeName}":`, err?.message || err);
    return null;
  }
}

export async function syncMediaUploadsWithMysql(
  uploadsDir: string
): Promise<{ restored: number; backedUp: number }> {
  if (!isMysqlConfigured()) return { restored: 0, backedUp: 0 };

  const pool = getMysqlPool();
  if (!pool) return { restored: 0, backedUp: 0 };

  const schema = await ensureMysqlSchema();
  if (!schema.ok) return { restored: 0, backedUp: 0 };

  let restored = 0;
  let backedUp = 0;

  try {
    const resolvedDir = path.resolve(uploadsDir);
    if (!fs.existsSync(resolvedDir)) {
      fs.mkdirSync(resolvedDir, { recursive: true });
    }

    const [remoteRows] = await pool.query<RowDataPacket[]>(
      `SELECT filename FROM media_uploads`
    );
    const remoteSet = new Set(remoteRows.map((r) => String(r.filename)));

    // 1. Back up any local files not yet in MySQL
    const localFiles = fs.readdirSync(resolvedDir);
    for (const entry of localFiles) {
      const safeName = sanitizeSafeMediaFilename(entry);
      if (!safeName || remoteSet.has(safeName)) continue;
      try {
        const filePath = path.resolve(resolvedDir, safeName);
        if (!filePath.startsWith(resolvedDir + path.sep)) continue;
        const stat = fs.statSync(filePath);
        if (!stat.isFile() || stat.size <= 0 || stat.size > 12 * 1024 * 1024) continue;
        const buf = fs.readFileSync(filePath);
        const saved = await saveMediaUploadToMysql(safeName, mimeTypeFromExt(safeName), buf);
        if (saved) {
          backedUp += 1;
          remoteSet.add(safeName);
        }
      } catch {
        // skip unreadable file
      }
    }

    // 2. Restore any remote MySQL images missing from local disk (critical after fresh GitHub deploy)
    const localSet = new Set(localFiles);
    for (const remoteName of remoteSet) {
      const safeName = sanitizeSafeMediaFilename(remoteName);
      if (!safeName || localSet.has(safeName)) continue;
      try {
        const loaded = await loadMediaUploadFromMysql(safeName);
        if (!loaded) continue;
        const destPath = path.resolve(resolvedDir, safeName);
        if (!destPath.startsWith(resolvedDir + path.sep)) continue;
        fs.writeFileSync(destPath, loaded.buffer);
        restored += 1;
      } catch {
        // skip write failure; GET /uploads/:filename still serves directly from MySQL
      }
    }
  } catch (err: any) {
    console.warn("[MySQL] Media uploads sync notice:", err?.message || err);
  }

  return { restored, backedUp };
}

