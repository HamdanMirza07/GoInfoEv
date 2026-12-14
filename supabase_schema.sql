-- goinfoEV Complete Supabase PostgreSQL Schema
-- Run this once in your Supabase Dashboard -> SQL Editor -> New Query

-- 1. EV Catalog Models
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

-- 2. Custom & Edited Blogs
CREATE TABLE IF NOT EXISTS public.custom_blogs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Buyer Guides',
  is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Custom & Edited Technical Guides
CREATE TABLE IF NOT EXISTS public.custom_guides (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'battery',
  is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Contact Inquiries, Call Requests & Visitor WhatsApp Leads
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

-- 5. User Accounts & VIP Subscriptions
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

-- 6. App Settings & Deletion Tracking (payment_config, sync_config, admin_auth, deleted_blogs, deleted_guides, catalog_meta)
CREATE TABLE IF NOT EXISTS public.app_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (server uses SUPABASE_SERVICE_ROLE_KEY which bypasses RLS securely)
ALTER TABLE public.ev_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_guides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;

-- Optional public read-only policies for public catalog/blogs/guides (private tables stay locked)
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
END $$;
