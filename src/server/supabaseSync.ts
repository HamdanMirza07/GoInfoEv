import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { EVModel } from '../data/evModels';

export const SUPABASE_SCHEMA_SQL = `-- goinfoEV Complete Supabase PostgreSQL Schema
-- Run this once in your Supabase Dashboard -> SQL Editor -> New Query

CREATE TABLE IF NOT EXISTS public.ev_models (
  id TEXT PRIMARY KEY,
  brand TEXT NOT NULL DEFAULT '',
  model TEXT NOT NULL DEFAULT '',
  variant TEXT,
  price BIGINT NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_ev_models_sort ON public.ev_models (sort_order ASC);

CREATE TABLE IF NOT EXISTS public.custom_blogs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Buyer Guides',
  is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.custom_guides (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'battery',
  is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL DEFAULT 'General EV Inquiry',
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'logged',
  source TEXT DEFAULT 'website',
  admin_note TEXT,
  delivered_to JSONB NOT NULL DEFAULT '[]'::jsonb,
  received_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_received ON public.contact_inquiries (received_at DESC);

CREATE TABLE IF NOT EXISTS public.subscriptions (
  id TEXT PRIMARY KEY,
  identifier TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL DEFAULT 'EV User',
  status TEXT NOT NULL DEFAULT 'free',
  plan TEXT,
  amount INTEGER,
  data JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_subscriptions_created ON public.subscriptions (created_at DESC);

CREATE TABLE IF NOT EXISTS public.app_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.ev_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_guides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'ev_models' AND policyname = 'Public read ev_models') THEN
    CREATE POLICY "Public read ev_models" ON public.ev_models FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'custom_blogs' AND policyname = 'Public read custom_blogs') THEN
    CREATE POLICY "Public read custom_blogs" ON public.custom_blogs FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'custom_guides' AND policyname = 'Public read custom_guides') THEN
    CREATE POLICY "Public read custom_guides" ON public.custom_guides FOR SELECT USING (true);
  END IF;
END $$;`;

let cachedClient: SupabaseClient | null = null;
let cachedEnvSignature = '';

function getEnvCreds(): { url: string; key: string } {
  let rawUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
  rawUrl = rawUrl.replace(/\/+$/, '').replace(/\/rest\/v1\/?$/i, '');
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    ''
  ).trim();
  return { url: rawUrl, key };
}

export function isSupabaseConfigured(): boolean {
  const { url, key } = getEnvCreds();
  return Boolean(url && key && /^https?:\/\//i.test(url));
}

export function getSupabaseProjectHost(): string {
  const { url } = getEnvCreds();
  if (!url) return '';
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

export function getSupabaseClient(): SupabaseClient | null {
  const { url, key } = getEnvCreds();
  if (!url || !key || !/^https?:\/\//i.test(url)) {
    return null;
  }
  const sig = `${url}|${key.slice(0, 12)}`;
  if (!cachedClient || cachedEnvSignature !== sig) {
    cachedClient = createClient(url, key, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
    cachedEnvSignature = sig;
  }
  return cachedClient;
}

function isMissingTableError(error: any): boolean {
  if (!error) return false;
  const code = String(error.code || '');
  const msg = String(error.message || '').toLowerCase();
  return (
    code === '42P01' ||
    code === 'PGRST205' ||
    msg.includes('does not exist') ||
    msg.includes('could not find the table')
  );
}

export interface SupabaseSyncMeta {
  at: string;
  summary: string;
  direction: 'push' | 'pull' | 'auto';
}

export interface WebsiteDataSnapshot {
  models: EVModel[];
  catalogCleared?: boolean;
  blogsState: { customBlogs: any[]; deletedIds: string[] };
  guidesState: { customGuides: any[]; deletedIds: string[] };
  inquiries: any[];
  subscriptions: any[];
  paymentConfig: any;
}

export interface SupabasePullResult {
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
  lastSync: SupabaseSyncMeta | null;
}

async function batchUpsert(
  client: SupabaseClient,
  table: string,
  rows: Record<string, any>[],
  chunkSize = 40
): Promise<{ error?: string; schemaReady?: boolean }> {
  if (rows.length === 0) return {};
  const isHeavyTable = table === 'custom_blogs' || table === 'custom_guides' || table === 'ev_models';
  const effectiveChunkSize = isHeavyTable ? Math.min(chunkSize, 5) : chunkSize;

  for (let i = 0; i < rows.length; i += effectiveChunkSize) {
    const chunk = rows.slice(i, i + effectiveChunkSize);
    let { error } = await client.from(table).upsert(chunk, { onConflict: 'id' });
    if (error) {
      if (isMissingTableError(error)) {
        return {
          schemaReady: false,
          error: `Table "${table}" not found in Supabase. Run supabase_schema.sql in your Supabase SQL Editor first.`,
        };
      }
      const errLower = String(error.message || '').toLowerCase();
      const isTimeout = errLower.includes('timeout') || errLower.includes('canceling statement');
      if (isTimeout && chunk.length > 1) {
        // Retry row by row if chunk timed out
        let subErrorOccurred = false;
        let subErrorMessage = '';
        for (const singleRow of chunk) {
          const singleRes = await client.from(table).upsert([singleRow], { onConflict: 'id' });
          if (singleRes.error) {
            subErrorOccurred = true;
            subErrorMessage = singleRes.error.message;
            break;
          }
        }
        if (!subErrorOccurred) {
          continue;
        }
        return { error: subErrorMessage };
      }
      return { error: error.message };
    }
  }
  return {};
}

async function deleteMissingIds(
  client: SupabaseClient,
  table: string,
  keepIds: Set<string>
): Promise<void> {
  const { data: existingRows, error } = await client.from(table).select('id');
  if (error || !Array.isArray(existingRows)) return;
  const staleIds = existingRows
    .map((r: any) => String(r.id))
    .filter((id) => id && !keepIds.has(id));
  if (staleIds.length === 0) return;
  for (let i = 0; i < staleIds.length; i += 100) {
    const chunk = staleIds.slice(i, i + 100);
    await client.from(table).delete().in('id', chunk);
  }
}

export async function recordSupabaseSyncMeta(meta: SupabaseSyncMeta): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;
  await client.from('app_settings').upsert(
    {
      key: 'last_supabase_sync',
      value: meta,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'key' }
  );
}

export async function syncCatalogToSupabase(
  models: EVModel[],
  opts?: { cleared?: boolean; direction?: 'push' | 'auto' }
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, error: 'Supabase not configured' };

  const safeList = Array.isArray(models) ? models.filter((m) => m && m.id) : [];
  const nowIso = new Date().toISOString();

  const rows = safeList.map((m, idx) => ({
    id: String(m.id),
    brand: String(m.brand || ''),
    model: String(m.model || ''),
    variant: m.variant ? String(m.variant) : null,
    price: Number(m.price) || 0,
    sort_order: idx,
    data: m,
    updated_at: nowIso,
  }));

  const upRes = await batchUpsert(client, 'ev_models', rows, 30);
  if (upRes.error) return { ok: false, error: upRes.error };

  const keepIds = new Set(rows.map((r) => r.id));
  await deleteMissingIds(client, 'ev_models', keepIds);

  await client.from('app_settings').upsert(
    {
      key: 'catalog_meta',
      value: {
        initialized: true,
        cleared: Boolean(opts?.cleared || safeList.length === 0),
        count: safeList.length,
        updatedAt: Date.now(),
      },
      updated_at: nowIso,
    },
    { onConflict: 'key' }
  );

  return { ok: true };
}

export async function upsertSingleModelToSupabase(
  model: EVModel,
  sortOrder = 0
): Promise<void> {
  const client = getSupabaseClient();
  if (!client || !model?.id) return;
  const nowIso = new Date().toISOString();
  await client.from('ev_models').upsert(
    {
      id: String(model.id),
      brand: String(model.brand || ''),
      model: String(model.model || ''),
      variant: model.variant ? String(model.variant) : null,
      price: Number(model.price) || 0,
      sort_order: sortOrder,
      data: model,
      updated_at: nowIso,
    },
    { onConflict: 'id' }
  );
  await client.from('app_settings').upsert(
    {
      key: 'catalog_meta',
      value: { initialized: true, cleared: false, updatedAt: Date.now() },
      updated_at: nowIso,
    },
    { onConflict: 'key' }
  );
}

export async function deleteSingleModelFromSupabase(id: string): Promise<void> {
  const client = getSupabaseClient();
  if (!client || !id) return;
  await client.from('ev_models').delete().eq('id', String(id).trim());
  await client.from('app_settings').upsert(
    {
      key: 'catalog_meta',
      value: { initialized: true, cleared: false, updatedAt: Date.now() },
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'key' }
  );
}

export async function syncBlogsStateToSupabase(state: {
  customBlogs: any[];
  deletedIds: string[];
}): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, error: 'Supabase not configured' };

  const nowIso = new Date().toISOString();
  const safeBlogs = (state.customBlogs || []).filter((b) => b && b.id);
  const rows = safeBlogs.map((b) => ({
    id: String(b.id),
    title: String(b.title || 'Untitled Blog'),
    category: String(b.category || 'Buyer Guides'),
    is_deleted: false,
    data: b,
    updated_at: nowIso,
  }));

  const upRes = await batchUpsert(client, 'custom_blogs', rows, 30);
  if (upRes.error) return { ok: false, error: upRes.error };

  const keepIds = new Set(rows.map((r) => r.id));
  await deleteMissingIds(client, 'custom_blogs', keepIds);

  await client.from('app_settings').upsert(
    {
      key: 'blogs_meta',
      value: {
        initialized: true,
        deletedIds: Array.isArray(state.deletedIds) ? state.deletedIds : [],
        updatedAt: Date.now(),
      },
      updated_at: nowIso,
    },
    { onConflict: 'key' }
  );

  return { ok: true };
}

export async function syncGuidesStateToSupabase(state: {
  customGuides: any[];
  deletedIds: string[];
}): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, error: 'Supabase not configured' };

  const nowIso = new Date().toISOString();
  const safeGuides = (state.customGuides || []).filter((g) => g && g.id);
  const rows = safeGuides.map((g) => ({
    id: String(g.id),
    title: String(g.title || 'Untitled Guide'),
    category: String(g.category || 'battery'),
    is_deleted: false,
    data: g,
    updated_at: nowIso,
  }));

  const upRes = await batchUpsert(client, 'custom_guides', rows, 30);
  if (upRes.error) return { ok: false, error: upRes.error };

  const keepIds = new Set(rows.map((r) => r.id));
  await deleteMissingIds(client, 'custom_guides', keepIds);

  await client.from('app_settings').upsert(
    {
      key: 'guides_meta',
      value: {
        initialized: true,
        deletedIds: Array.isArray(state.deletedIds) ? state.deletedIds : [],
        updatedAt: Date.now(),
      },
      updated_at: nowIso,
    },
    { onConflict: 'key' }
  );

  return { ok: true };
}

export async function upsertInquiryToSupabase(inquiry: any): Promise<void> {
  const client = getSupabaseClient();
  if (!client || !inquiry?.id) return;
  const nowIso = new Date().toISOString();
  await client.from('contact_inquiries').upsert(
    {
      id: String(inquiry.id),
      name: String(inquiry.name || 'Visitor'),
      email: String(inquiry.email || 'visitor@goinfoev.local'),
      phone: inquiry.phone ? String(inquiry.phone) : null,
      subject: String(inquiry.subject || 'General EV Inquiry'),
      message: String(inquiry.message || ''),
      status: String(inquiry.status || 'logged'),
      source: inquiry.source ? String(inquiry.source) : 'website',
      admin_note: inquiry.adminNote ? String(inquiry.adminNote) : null,
      delivered_to: Array.isArray(inquiry.deliveredTo) ? inquiry.deliveredTo : [],
      received_at: inquiry.receivedAt || nowIso,
      updated_at: inquiry.updatedAt || nowIso,
    },
    { onConflict: 'id' }
  );
  await client.from('app_settings').upsert(
    {
      key: 'inquiries_meta',
      value: { initialized: true, updatedAt: Date.now() },
      updated_at: nowIso,
    },
    { onConflict: 'key' }
  );
}

export async function deleteInquiryFromSupabase(id: string): Promise<void> {
  const client = getSupabaseClient();
  if (!client || !id) return;
  await client.from('contact_inquiries').delete().eq('id', String(id));
}

export async function syncInquiriesToSupabase(list: any[]): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, error: 'Supabase not configured' };

  const nowIso = new Date().toISOString();
  const safeList = (list || []).filter((i) => i && i.id);
  const rows = safeList.map((inquiry) => ({
    id: String(inquiry.id),
    name: String(inquiry.name || 'Visitor'),
    email: String(inquiry.email || 'visitor@goinfoev.local'),
    phone: inquiry.phone ? String(inquiry.phone) : null,
    subject: String(inquiry.subject || 'General EV Inquiry'),
    message: String(inquiry.message || ''),
    status: String(inquiry.status || 'logged'),
    source: inquiry.source ? String(inquiry.source) : 'website',
    admin_note: inquiry.adminNote ? String(inquiry.adminNote) : null,
    delivered_to: Array.isArray(inquiry.deliveredTo) ? inquiry.deliveredTo : [],
    received_at: inquiry.receivedAt || nowIso,
    updated_at: inquiry.updatedAt || nowIso,
  }));

  const upRes = await batchUpsert(client, 'contact_inquiries', rows, 50);
  if (upRes.error) return { ok: false, error: upRes.error };

  const keepIds = new Set(rows.map((r) => r.id));
  await deleteMissingIds(client, 'contact_inquiries', keepIds);

  await client.from('app_settings').upsert(
    {
      key: 'inquiries_meta',
      value: { initialized: true, updatedAt: Date.now() },
      updated_at: nowIso,
    },
    { onConflict: 'key' }
  );

  return { ok: true };
}

export async function upsertSubscriptionToSupabase(sub: any): Promise<void> {
  const client = getSupabaseClient();
  if (!client || !sub?.id) return;
  const nowIso = new Date().toISOString();
  await client.from('subscriptions').upsert(
    {
      id: String(sub.id),
      identifier: String(sub.identifier || sub.id),
      name: String(sub.name || 'EV User'),
      status: String(sub.status || 'free'),
      plan: sub.plan ? String(sub.plan) : null,
      amount: typeof sub.amount === 'number' ? sub.amount : null,
      data: sub,
      created_at: sub.createdAt || nowIso,
      updated_at: sub.updatedAt || nowIso,
    },
    { onConflict: 'id' }
  );
  await client.from('app_settings').upsert(
    {
      key: 'subscriptions_meta',
      value: { initialized: true, updatedAt: Date.now() },
      updated_at: nowIso,
    },
    { onConflict: 'key' }
  );
}

export async function deleteSubscriptionFromSupabase(id: string): Promise<void> {
  const client = getSupabaseClient();
  if (!client || !id) return;
  await client.from('subscriptions').delete().eq('id', String(id));
}

export async function syncSubscriptionsToSupabase(list: any[]): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, error: 'Supabase not configured' };

  const nowIso = new Date().toISOString();
  const safeList = (list || []).filter((s) => s && s.id);
  const rows = safeList.map((sub) => ({
    id: String(sub.id),
    identifier: String(sub.identifier || sub.id),
    name: String(sub.name || 'EV User'),
    status: String(sub.status || 'free'),
    plan: sub.plan ? String(sub.plan) : null,
    amount: typeof sub.amount === 'number' ? sub.amount : null,
    data: sub,
    created_at: sub.createdAt || nowIso,
    updated_at: sub.updatedAt || nowIso,
  }));

  const upRes = await batchUpsert(client, 'subscriptions', rows, 50);
  if (upRes.error) return { ok: false, error: upRes.error };

  const keepIds = new Set(rows.map((r) => r.id));
  await deleteMissingIds(client, 'subscriptions', keepIds);

  await client.from('app_settings').upsert(
    {
      key: 'subscriptions_meta',
      value: { initialized: true, updatedAt: Date.now() },
      updated_at: nowIso,
    },
    { onConflict: 'key' }
  );

  return { ok: true };
}

export async function savePaymentConfigToSupabase(config: any): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, error: 'Supabase not configured' };

  const { error } = await client.from('app_settings').upsert(
    {
      key: 'payment_config',
      value: config,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'key' }
  );
  if (error) {
    if (isMissingTableError(error)) {
      return {
        ok: false,
        error: 'Table "app_settings" not found in Supabase. Run supabase_schema.sql first.',
      };
    }
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function fetchAllFromSupabase(): Promise<SupabasePullResult> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      configured: false,
      schemaReady: false,
      error: 'Supabase environment variables (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY) are not configured.',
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
      lastSync: null,
    };
  }

  try {
    const [modelsRes, blogsRes, guidesRes, inquiriesRes, subsRes, settingsRes] = await Promise.all([
      client.from('ev_models').select('id, data, sort_order').order('sort_order', { ascending: true }),
      client.from('custom_blogs').select('id, data'),
      client.from('custom_guides').select('id, data'),
      client.from('contact_inquiries').select('*').order('received_at', { ascending: false }),
      client.from('subscriptions').select('id, data').order('created_at', { ascending: false }),
      client.from('app_settings').select('key, value'),
    ]);

    const firstErr =
      modelsRes.error ||
      blogsRes.error ||
      guidesRes.error ||
      inquiriesRes.error ||
      subsRes.error ||
      settingsRes.error;

    if (firstErr) {
      const missingTable = isMissingTableError(firstErr);
      return {
        ok: false,
        configured: true,
        schemaReady: !missingTable,
        error: missingTable
          ? 'Supabase tables not initialized yet. Copy & run supabase_schema.sql in Supabase SQL Editor.'
          : firstErr.message,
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
        lastSync: null,
      };
    }

    const settingsMap = new Map<string, any>();
    for (const row of settingsRes.data || []) {
      if (row?.key) settingsMap.set(String(row.key), row.value);
    }

    const catalogMeta = settingsMap.get('catalog_meta') || null;
    const blogsMeta = settingsMap.get('blogs_meta') || null;
    const guidesMeta = settingsMap.get('guides_meta') || null;
    const inquiriesMeta = settingsMap.get('inquiries_meta') || null;
    const subscriptionsMeta = settingsMap.get('subscriptions_meta') || null;
    const paymentConfig = settingsMap.get('payment_config') || null;
    const lastSync = settingsMap.get('last_supabase_sync') || null;

    const models = (modelsRes.data || [])
      .map((r: any) => r.data)
      .filter((m: any) => m && m.id);
    const catalogCleared = Boolean(catalogMeta?.cleared) && models.length === 0;
    const hasCatalogData = Boolean(models.length > 0 || catalogMeta?.initialized);

    const customBlogs = (blogsRes.data || [])
      .map((r: any) => r.data)
      .filter((b: any) => b && b.id);
    const deletedBlogIds = Array.isArray(blogsMeta?.deletedIds) ? blogsMeta.deletedIds.map(String) : [];
    const hasBlogsData = Boolean(customBlogs.length > 0 || deletedBlogIds.length > 0 || blogsMeta?.initialized);

    const customGuides = (guidesRes.data || [])
      .map((r: any) => r.data)
      .filter((g: any) => g && g.id);
    const deletedGuideIds = Array.isArray(guidesMeta?.deletedIds) ? guidesMeta.deletedIds.map(String) : [];
    const hasGuidesData = Boolean(customGuides.length > 0 || deletedGuideIds.length > 0 || guidesMeta?.initialized);

    const inquiries = (inquiriesRes.data || []).map((row: any) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone || undefined,
      subject: row.subject,
      message: row.message,
      receivedAt: row.received_at,
      deliveredTo: Array.isArray(row.delivered_to) ? row.delivered_to : [],
      status: row.status || 'logged',
      ...(row.admin_note ? { adminNote: row.admin_note } : {}),
      updatedAt: row.updated_at,
      ...(row.source ? { source: row.source } : {}),
    }));
    const hasInquiriesData = Boolean(inquiries.length > 0 || inquiriesMeta?.initialized);

    const subscriptions = (subsRes.data || [])
      .map((r: any) => r.data)
      .filter((s: any) => s && s.id);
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
      lastSync,
    };
  } catch (err: any) {
    return {
      ok: false,
      configured: true,
      schemaReady: false,
      error: err?.message || 'Unexpected error communicating with Supabase.',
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
      lastSync: null,
    };
  }
}

export async function pushAllToSupabase(
  snapshot: WebsiteDataSnapshot,
  direction: 'push' | 'auto' = 'push'
): Promise<{ ok: boolean; error?: string; summary?: string; counts?: Record<string, number> }> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      error: 'SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are not set in server environment variables.',
    };
  }

  const catRes = await syncCatalogToSupabase(snapshot.models, {
    cleared: snapshot.catalogCleared,
    direction,
  });
  if (!catRes.ok) return { ok: false, error: catRes.error };

  const blogRes = await syncBlogsStateToSupabase(snapshot.blogsState);
  if (!blogRes.ok) return { ok: false, error: blogRes.error };

  const guideRes = await syncGuidesStateToSupabase(snapshot.guidesState);
  if (!guideRes.ok) return { ok: false, error: guideRes.error };

  const inqRes = await syncInquiriesToSupabase(snapshot.inquiries);
  if (!inqRes.ok) return { ok: false, error: inqRes.error };

  const subRes = await syncSubscriptionsToSupabase(snapshot.subscriptions);
  if (!subRes.ok) return { ok: false, error: subRes.error };

  if (snapshot.paymentConfig) {
    const payRes = await savePaymentConfigToSupabase(snapshot.paymentConfig);
    if (!payRes.ok) return { ok: false, error: payRes.error };
  }

  const counts = {
    evModels: snapshot.models.length,
    customBlogs: snapshot.blogsState.customBlogs.length,
    customGuides: snapshot.guidesState.customGuides.length,
    inquiries: snapshot.inquiries.length,
    subscriptions: snapshot.subscriptions.length,
  };
  const summary = `${counts.evModels} EV models, ${counts.customBlogs} custom blogs, ${counts.customGuides} guides, ${counts.inquiries} inquiries, ${counts.subscriptions} users synced`;

  await recordSupabaseSyncMeta({
    at: new Date().toISOString(),
    summary,
    direction,
  });

  return { ok: true, summary, counts };
}

export async function getSupabaseStatusSummary(localCounts: {
  evModels: number;
  customBlogs: number;
  customGuides: number;
  inquiries: number;
  subscriptions: number;
}) {
  const configured = isSupabaseConfigured();
  const projectHost = getSupabaseProjectHost();
  const baseResponse = {
    configured,
    connected: false,
    schemaReady: false,
    projectHost,
    localCounts,
    remoteCounts: {
      evModels: 0,
      customBlogs: 0,
      customGuides: 0,
      inquiries: 0,
      subscriptions: 0,
    },
    lastSync: null as SupabaseSyncMeta | null,
    error: '' as string,
    schemaSql: SUPABASE_SCHEMA_SQL,
  };

  if (!configured) {
    baseResponse.error = 'Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in environment Secrets / Vercel Environment Variables.';
    return baseResponse;
  }

  const client = getSupabaseClient();
  if (!client) return baseResponse;

  try {
    const [mCnt, bCnt, gCnt, iCnt, sCnt, syncSetting] = await Promise.all([
      client.from('ev_models').select('id', { count: 'exact', head: true }),
      client.from('custom_blogs').select('id', { count: 'exact', head: true }),
      client.from('custom_guides').select('id', { count: 'exact', head: true }),
      client.from('contact_inquiries').select('id', { count: 'exact', head: true }),
      client.from('subscriptions').select('id', { count: 'exact', head: true }),
      client.from('app_settings').select('value').eq('key', 'last_supabase_sync').maybeSingle(),
    ]);

    const firstErr = mCnt.error || bCnt.error || gCnt.error || iCnt.error || sCnt.error || syncSetting.error;
    if (firstErr) {
      const missingTable = isMissingTableError(firstErr);
      return {
        ...baseResponse,
        connected: true,
        schemaReady: !missingTable,
        error: missingTable
          ? 'Supabase connected, but tables are not created yet. Run the SQL Schema below in your Supabase SQL Editor.'
          : firstErr.message,
      };
    }

    return {
      ...baseResponse,
      connected: true,
      schemaReady: true,
      remoteCounts: {
        evModels: mCnt.count ?? 0,
        customBlogs: bCnt.count ?? 0,
        customGuides: gCnt.count ?? 0,
        inquiries: iCnt.count ?? 0,
        subscriptions: sCnt.count ?? 0,
      },
      lastSync: (syncSetting.data?.value as SupabaseSyncMeta) || null,
    };
  } catch (err: any) {
    return {
      ...baseResponse,
      error: err?.message || 'Could not reach Supabase project.',
    };
  }
}
