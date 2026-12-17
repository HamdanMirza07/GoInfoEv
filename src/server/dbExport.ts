import mysql from "mysql2/promise";
import {
  MYSQL_SCHEMA_STATEMENTS,
  fetchAllFromMysql,
  isMysqlConfigured,
  type MysqlWebsiteSnapshot,
} from "./mysqlSync";

export const EXPORTABLE_TABLES = [
  "ev_models",
  "custom_blogs",
  "custom_guides",
  "contact_inquiries",
  "subscriptions",
  "app_settings",
] as const;

export type ExportTableName = (typeof EXPORTABLE_TABLES)[number];

const EXPORTABLE_TABLE_SET = new Set<string>(EXPORTABLE_TABLES);

const TABLE_SCHEMA_MAP: Record<ExportTableName, string> = {
  ev_models: MYSQL_SCHEMA_STATEMENTS[0],
  custom_blogs: MYSQL_SCHEMA_STATEMENTS[1],
  custom_guides: MYSQL_SCHEMA_STATEMENTS[2],
  contact_inquiries: MYSQL_SCHEMA_STATEMENTS[3],
  subscriptions: MYSQL_SCHEMA_STATEMENTS[4],
  app_settings: MYSQL_SCHEMA_STATEMENTS[5],
};

function toMysqlDateTime(isoOrDate?: string | Date): string {
  const d = isoOrDate ? new Date(isoOrDate) : new Date();
  const valid = Number.isNaN(d.getTime()) ? new Date() : d;
  return valid.toISOString().slice(0, 23).replace("T", " ");
}

function sqlEsc(val: unknown): string {
  return (mysql as unknown as { escape: (v: unknown) => string }).escape(val);
}

function sanitizeSubscriptionForExport(sub: any): Record<string, unknown> {
  if (!sub || typeof sub !== "object") return {};
  const { password: _p, passwordHash: _ph, ...safe } = sub;
  return safe;
}

export function parseExportTablesParam(raw?: unknown): {
  ok: true;
  tables: ExportTableName[];
} | {
  ok: false;
  error: string;
} {
  if (raw === undefined || raw === null || String(raw).trim() === "") {
    return { ok: true, tables: [...EXPORTABLE_TABLES] };
  }

  const parts = String(raw)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    return { ok: true, tables: [...EXPORTABLE_TABLES] };
  }

  const unique: ExportTableName[] = [];
  for (const part of parts) {
    if (!EXPORTABLE_TABLE_SET.has(part)) {
      return {
        ok: false,
        error: `Unsupported table requested for export: "${part}".`,
      };
    }
    if (!unique.includes(part as ExportTableName)) {
      unique.push(part as ExportTableName);
    }
  }

  return { ok: true, tables: unique };
}

export interface ExportTablePayload {
  source: "hostinger-mysql" | "live-server";
  exportedAt: string;
  tables: Partial<Record<ExportTableName, Record<string, unknown>[]>>;
  rowCounts: Partial<Record<ExportTableName, number>>;
}

export async function buildExportPayload(
  selectedTables: ExportTableName[],
  liveSnapshot: MysqlWebsiteSnapshot & { catalogUpdatedAt?: number }
): Promise<ExportTablePayload> {
  let source: "hostinger-mysql" | "live-server" = "live-server";
  let effective: MysqlWebsiteSnapshot & { catalogUpdatedAt?: number } = liveSnapshot;

  if (isMysqlConfigured()) {
    const pulled = await fetchAllFromMysql();
    if (pulled.ok && pulled.schemaReady) {
      source = "hostinger-mysql";
      effective = {
        models: pulled.hasCatalogData ? (pulled.catalogCleared ? [] : pulled.models) : liveSnapshot.models,
        catalogCleared: pulled.hasCatalogData ? pulled.catalogCleared : liveSnapshot.catalogCleared,
        catalogUpdatedAt: pulled.catalogUpdatedAt || liveSnapshot.catalogUpdatedAt || Date.now(),
        blogsState: pulled.hasBlogsData ? pulled.blogsState : liveSnapshot.blogsState,
        guidesState: pulled.hasGuidesData ? pulled.guidesState : liveSnapshot.guidesState,
        inquiries: pulled.hasInquiriesData ? pulled.inquiries : liveSnapshot.inquiries,
        subscriptions: pulled.hasSubscriptionsData ? pulled.subscriptions : liveSnapshot.subscriptions,
        paymentConfig: pulled.paymentConfig ?? liveSnapshot.paymentConfig,
      };
    }
  }

  const nowDt = toMysqlDateTime();
  const tableSet = new Set<ExportTableName>(selectedTables);
  const tables: Partial<Record<ExportTableName, Record<string, unknown>[]>> = {};
  const rowCounts: Partial<Record<ExportTableName, number>> = {};

  if (tableSet.has("ev_models")) {
    const rows = (effective.models || [])
      .filter((m) => m && m.id)
      .map((m, idx) => ({
        id: String(m.id).slice(0, 191),
        brand: String(m.brand || "").slice(0, 191),
        model: String(m.model || "").slice(0, 191),
        variant: m.variant ? String(m.variant).slice(0, 191) : null,
        price: Number(m.price) || 0,
        sort_order: idx,
        data: m,
        updated_at: nowDt,
      }));
    tables.ev_models = rows;
    rowCounts.ev_models = rows.length;
  }

  if (tableSet.has("custom_blogs")) {
    const rows = (effective.blogsState?.customBlogs || [])
      .filter((b) => b && b.id)
      .map((b) => ({
        id: String(b.id).slice(0, 191),
        title: String(b.title || "Untitled Blog").slice(0, 500),
        category: String(b.category || "Buyer Guides").slice(0, 191),
        is_deleted: 0,
        data: b,
        updated_at: nowDt,
      }));
    tables.custom_blogs = rows;
    rowCounts.custom_blogs = rows.length;
  }

  if (tableSet.has("custom_guides")) {
    const rows = (effective.guidesState?.customGuides || [])
      .filter((g) => g && g.id)
      .map((g) => ({
        id: String(g.id).slice(0, 191),
        title: String(g.title || "Untitled Guide").slice(0, 500),
        category: String(g.category || "battery").slice(0, 191),
        is_deleted: 0,
        data: g,
        updated_at: nowDt,
      }));
    tables.custom_guides = rows;
    rowCounts.custom_guides = rows.length;
  }

  if (tableSet.has("contact_inquiries")) {
    const rows = (effective.inquiries || [])
      .filter((inq) => inq && inq.id)
      .map((inq) => ({
        id: String(inq.id).slice(0, 191),
        name: String(inq.name || "Visitor").slice(0, 255),
        email: String(inq.email || "visitor@goinfoev.local").slice(0, 255),
        phone: inq.phone ? String(inq.phone).slice(0, 80) : null,
        subject: String(inq.subject || "General EV Inquiry").slice(0, 500),
        message: String(inq.message || ""),
        status: String(inq.status || "logged").slice(0, 64),
        source: inq.source ? String(inq.source).slice(0, 64) : "website",
        admin_note: inq.adminNote ? String(inq.adminNote) : null,
        delivered_to: Array.isArray(inq.deliveredTo) ? inq.deliveredTo : [],
        received_at: toMysqlDateTime(inq.receivedAt),
        updated_at: toMysqlDateTime(inq.updatedAt),
      }));
    tables.contact_inquiries = rows;
    rowCounts.contact_inquiries = rows.length;
  }

  if (tableSet.has("subscriptions")) {
    const rows = (effective.subscriptions || [])
      .filter((sub) => sub && sub.id)
      .map((sub) => {
        const safeSub = sanitizeSubscriptionForExport(sub);
        return {
          id: String(sub.id).slice(0, 191),
          identifier: String(sub.identifier || sub.id).slice(0, 191),
          name: String(sub.name || "EV User").slice(0, 255),
          status: String(sub.status || "free").slice(0, 64),
          plan: sub.plan ? String(sub.plan).slice(0, 64) : null,
          amount: typeof sub.amount === "number" ? sub.amount : null,
          data: safeSub,
          created_at: toMysqlDateTime(sub.createdAt),
          updated_at: toMysqlDateTime(sub.updatedAt),
        };
      });
    tables.subscriptions = rows;
    rowCounts.subscriptions = rows.length;
  }

  if (tableSet.has("app_settings")) {
    const settingsEntries: Array<{ key: string; value: unknown }> = [
      {
        key: "catalog_meta",
        value: {
          initialized: true,
          cleared: Boolean(effective.catalogCleared) && (effective.models || []).length === 0,
          updatedAt: effective.catalogUpdatedAt || Date.now(),
        },
      },
      {
        key: "blogs_meta",
        value: {
          initialized: true,
          deletedIds: Array.isArray(effective.blogsState?.deletedIds) ? effective.blogsState.deletedIds : [],
          updatedAt: Date.now(),
        },
      },
      {
        key: "guides_meta",
        value: {
          initialized: true,
          deletedIds: Array.isArray(effective.guidesState?.deletedIds) ? effective.guidesState.deletedIds : [],
          updatedAt: Date.now(),
        },
      },
      {
        key: "inquiries_meta",
        value: { initialized: true, updatedAt: Date.now() },
      },
      {
        key: "subscriptions_meta",
        value: { initialized: true, updatedAt: Date.now() },
      },
    ];
    if (effective.paymentConfig && typeof effective.paymentConfig === "object") {
      settingsEntries.push({
        key: "payment_config",
        value: effective.paymentConfig,
      });
    }

    const rows = settingsEntries.map((entry) => ({
      setting_key: entry.key,
      setting_value: entry.value,
      updated_at: nowDt,
    }));
    tables.app_settings = rows;
    rowCounts.app_settings = rows.length;
  }

  return {
    source,
    exportedAt: new Date().toISOString(),
    tables,
    rowCounts,
  };
}

export function formatDatabaseJsonDump(payload: ExportTablePayload): string {
  return JSON.stringify(
    {
      application: "GoInfoEV",
      exportedAt: payload.exportedAt,
      source: payload.source,
      note: "User password hashes and admin auth credentials are excluded from exports.",
      rowCounts: payload.rowCounts,
      tables: payload.tables,
    },
    null,
    2
  );
}

export function formatDatabaseSqlDump(
  selectedTables: ExportTableName[],
  payload: ExportTablePayload
): string {
  const lines: string[] = [
    "-- =============================================================================",
    "-- GoInfoEV Database SQL Dump (MySQL 8 / MariaDB / Hostinger phpMyAdmin Ready)",
    `-- Generated At: ${payload.exportedAt}`,
    `-- Data Source:  ${payload.source}`,
    `-- Tables:       ${selectedTables.join(", ")}`,
    "-- Note:         Auth secrets & user password hashes are excluded for safety.",
    "-- =============================================================================",
    "",
    "SET NAMES utf8mb4;",
    "SET FOREIGN_KEY_CHECKS = 0;",
    "",
  ];

  for (const table of selectedTables) {
    lines.push(`-- -----------------------------------------------------------------------------`);
    lines.push(`-- Table structure for \`${table}\``);
    lines.push(`-- -----------------------------------------------------------------------------`);
    lines.push(`${TABLE_SCHEMA_MAP[table]};`);
    lines.push("");

    const rows = payload.tables[table] || [];
    if (rows.length === 0) {
      lines.push(`-- (0 rows in \`${table}\`)`);
      lines.push("");
      continue;
    }

    lines.push(`-- Dumping ${rows.length} row(s) for \`${table}\``);

    if (table === "ev_models") {
      for (const row of rows) {
        lines.push(
          `INSERT INTO \`ev_models\` (\`id\`, \`brand\`, \`model\`, \`variant\`, \`price\`, \`sort_order\`, \`data\`, \`updated_at\`) VALUES (${sqlEsc(row.id)}, ${sqlEsc(row.brand)}, ${sqlEsc(row.model)}, ${sqlEsc(row.variant)}, ${sqlEsc(row.price)}, ${sqlEsc(row.sort_order)}, ${sqlEsc(JSON.stringify(row.data))}, ${sqlEsc(row.updated_at)}) ON DUPLICATE KEY UPDATE \`brand\` = VALUES(\`brand\`), \`model\` = VALUES(\`model\`), \`variant\` = VALUES(\`variant\`), \`price\` = VALUES(\`price\`), \`sort_order\` = VALUES(\`sort_order\`), \`data\` = VALUES(\`data\`), \`updated_at\` = VALUES(\`updated_at\`);`
        );
      }
    } else if (table === "custom_blogs") {
      for (const row of rows) {
        lines.push(
          `INSERT INTO \`custom_blogs\` (\`id\`, \`title\`, \`category\`, \`is_deleted\`, \`data\`, \`updated_at\`) VALUES (${sqlEsc(row.id)}, ${sqlEsc(row.title)}, ${sqlEsc(row.category)}, ${sqlEsc(row.is_deleted)}, ${sqlEsc(JSON.stringify(row.data))}, ${sqlEsc(row.updated_at)}) ON DUPLICATE KEY UPDATE \`title\` = VALUES(\`title\`), \`category\` = VALUES(\`category\`), \`is_deleted\` = VALUES(\`is_deleted\`), \`data\` = VALUES(\`data\`), \`updated_at\` = VALUES(\`updated_at\`);`
        );
      }
    } else if (table === "custom_guides") {
      for (const row of rows) {
        lines.push(
          `INSERT INTO \`custom_guides\` (\`id\`, \`title\`, \`category\`, \`is_deleted\`, \`data\`, \`updated_at\`) VALUES (${sqlEsc(row.id)}, ${sqlEsc(row.title)}, ${sqlEsc(row.category)}, ${sqlEsc(row.is_deleted)}, ${sqlEsc(JSON.stringify(row.data))}, ${sqlEsc(row.updated_at)}) ON DUPLICATE KEY UPDATE \`title\` = VALUES(\`title\`), \`category\` = VALUES(\`category\`), \`is_deleted\` = VALUES(\`is_deleted\`), \`data\` = VALUES(\`data\`), \`updated_at\` = VALUES(\`updated_at\`);`
        );
      }
    } else if (table === "contact_inquiries") {
      for (const row of rows) {
        lines.push(
          `INSERT INTO \`contact_inquiries\` (\`id\`, \`name\`, \`email\`, \`phone\`, \`subject\`, \`message\`, \`status\`, \`source\`, \`admin_note\`, \`delivered_to\`, \`received_at\`, \`updated_at\`) VALUES (${sqlEsc(row.id)}, ${sqlEsc(row.name)}, ${sqlEsc(row.email)}, ${sqlEsc(row.phone)}, ${sqlEsc(row.subject)}, ${sqlEsc(row.message)}, ${sqlEsc(row.status)}, ${sqlEsc(row.source)}, ${sqlEsc(row.admin_note)}, ${sqlEsc(JSON.stringify(row.delivered_to))}, ${sqlEsc(row.received_at)}, ${sqlEsc(row.updated_at)}) ON DUPLICATE KEY UPDATE \`name\` = VALUES(\`name\`), \`email\` = VALUES(\`email\`), \`phone\` = VALUES(\`phone\`), \`subject\` = VALUES(\`subject\`), \`message\` = VALUES(\`message\`), \`status\` = VALUES(\`status\`), \`source\` = VALUES(\`source\`), \`admin_note\` = VALUES(\`admin_note\`), \`delivered_to\` = VALUES(\`delivered_to\`), \`updated_at\` = VALUES(\`updated_at\`);`
        );
      }
    } else if (table === "subscriptions") {
      for (const row of rows) {
        lines.push(
          `INSERT INTO \`subscriptions\` (\`id\`, \`identifier\`, \`name\`, \`status\`, \`plan\`, \`amount\`, \`data\`, \`created_at\`, \`updated_at\`) VALUES (${sqlEsc(row.id)}, ${sqlEsc(row.identifier)}, ${sqlEsc(row.name)}, ${sqlEsc(row.status)}, ${sqlEsc(row.plan)}, ${sqlEsc(row.amount)}, ${sqlEsc(JSON.stringify(row.data))}, ${sqlEsc(row.created_at)}, ${sqlEsc(row.updated_at)}) ON DUPLICATE KEY UPDATE \`identifier\` = VALUES(\`identifier\`), \`name\` = VALUES(\`name\`), \`status\` = VALUES(\`status\`), \`plan\` = VALUES(\`plan\`), \`amount\` = VALUES(\`amount\`), \`data\` = VALUES(\`data\`), \`updated_at\` = VALUES(\`updated_at\`);`
        );
      }
    } else if (table === "app_settings") {
      for (const row of rows) {
        lines.push(
          `INSERT INTO \`app_settings\` (\`setting_key\`, \`setting_value\`, \`updated_at\`) VALUES (${sqlEsc(row.setting_key)}, ${sqlEsc(JSON.stringify(row.setting_value))}, ${sqlEsc(row.updated_at)}) ON DUPLICATE KEY UPDATE \`setting_value\` = VALUES(\`setting_value\`), \`updated_at\` = VALUES(\`updated_at\`);`
        );
      }
    }

    lines.push("");
  }

  lines.push("SET FOREIGN_KEY_CHECKS = 1;");
  lines.push("");
  return lines.join("\n");
}
