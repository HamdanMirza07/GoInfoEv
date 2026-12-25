import type { BlogPost } from '../components/BlogsPage';
import type { TabType } from '../components/Navbar';
import { ALL_BLOG_POSTS } from '../data/allBlogPosts';
import { BATTERY_GUIDES, type GuideArticle } from '../data/batteryGuidesData';
import { MAINTENANCE_GUIDES } from '../data/maintenanceGuidesData';
import {
  normalizeBlogObject,
  parseHtmlFileToBlog,
  parseSeoTextToBlogs,
} from './blogParsers';
import { sortBlogsLatestFirst } from './blogSorting';

export {
  SAMPLE_SEO_TEXT,
  createSampleBlogZipBlob,
  extractBlogsFromZipData,
  mapBlogCategory,
  parseHtmlFileToBlog,
  parseSeoTextToBlogs,
} from './blogParsers';
export type { ZipBlogExtractionResult } from './blogParsers';

export interface StoredBlogsState {
  customBlogs: BlogPost[];
  deletedIds: string[];
}

export interface StoredGuidesState {
  customGuides: GuideArticle[];
  deletedIds: string[];
}

const BLOGS_STORAGE_KEY = 'goinfoev_custom_blogs_v1';
const GUIDES_STORAGE_KEY = 'goinfoev_custom_guides_v1';
export const CONTENT_UPDATED_EVENT = 'goinfoev-content-updated';

let inFlightBlogsPromise: Promise<StoredBlogsState> | null = null;
let lastBlogsFetchedAt = 0;
let cachedBlogsState: StoredBlogsState | null = null;

export function notifyContentUpdated() {
  lastBlogsFetchedAt = 0;
  cachedBlogsState = null;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CONTENT_UPDATED_EVENT));
  }
}

export function readLocalBlogsState(): StoredBlogsState {
  try {
    const raw = localStorage.getItem(BLOGS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        customBlogs: Array.isArray(parsed?.customBlogs) ? parsed.customBlogs : [],
        deletedIds: Array.isArray(parsed?.deletedIds) ? parsed.deletedIds : [],
      };
    }
  } catch {
    // ignore storage failures
  }
  return { customBlogs: [], deletedIds: [] };
}

export function saveLocalBlogsState(state: StoredBlogsState) {
  cachedBlogsState = state;
  lastBlogsFetchedAt = Date.now();
  try {
    localStorage.setItem(BLOGS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    try {
      const compactState: StoredBlogsState = {
        ...state,
        customBlogs: (state.customBlogs || []).map((b) => {
          if (b?.coverImage && b.coverImage.startsWith('data:') && b.coverImage.length > 60_000) {
            const { coverImage: _largeImg, ...rest } = b;
            return rest;
          }
          return b;
        }),
      };
      localStorage.setItem(BLOGS_STORAGE_KEY, JSON.stringify(compactState));
    } catch {
      // ignore storage failures
    }
  }
}

export function readLocalGuidesState(): StoredGuidesState {
  try {
    const raw = localStorage.getItem(GUIDES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        customGuides: Array.isArray(parsed?.customGuides) ? parsed.customGuides : [],
        deletedIds: Array.isArray(parsed?.deletedIds) ? parsed.deletedIds : [],
      };
    }
  } catch {
    // ignore storage failures
  }
  return { customGuides: [], deletedIds: [] };
}

export function saveLocalGuidesState(state: StoredGuidesState) {
  try {
    localStorage.setItem(GUIDES_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage failures
  }
}

export async function fetchBlogsStateFromServer(force = false): Promise<StoredBlogsState> {
  if (!force && cachedBlogsState && Date.now() - lastBlogsFetchedAt < 3000) {
    return cachedBlogsState;
  }
  if (!force && inFlightBlogsPromise) {
    return inFlightBlogsPromise;
  }

  const promise = (async () => {
    try {
      const res = await fetch('/api/blogs', { cache: 'no-store' });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.ok && isJson) {
        const data = await res.json();
        const state: StoredBlogsState = {
          customBlogs: Array.isArray(data?.customBlogs) ? data.customBlogs : [],
          deletedIds: Array.isArray(data?.deletedIds) ? data.deletedIds : [],
        };
        saveLocalBlogsState(state);
        return state;
      }
    } catch {
      // fall back to local cache
    }
    return readLocalBlogsState();
  })().finally(() => {
    if (inFlightBlogsPromise === promise) {
      inFlightBlogsPromise = null;
    }
  });

  inFlightBlogsPromise = promise;
  return promise;
}

export async function fetchGuidesStateFromServer(): Promise<StoredGuidesState> {
  try {
    const res = await fetch('/api/guides');
    const isJson = res.headers.get('content-type')?.includes('application/json');
    if (res.ok && isJson) {
      const data = await res.json();
      const state: StoredGuidesState = {
        customGuides: Array.isArray(data?.customGuides) ? data.customGuides : [],
        deletedIds: Array.isArray(data?.deletedIds) ? data.deletedIds : [],
      };
      saveLocalGuidesState(state);
      return state;
    }
  } catch {
    // fall back to local cache
  }
  return readLocalGuidesState();
}

export function mergeBlogsList(state: StoredBlogsState): BlogPost[] {
  const deletedSet = new Set(state.deletedIds || []);
  const customMap = new Map<string, BlogPost>();
  for (const post of state.customBlogs || []) {
    if (post && post.id && !deletedSet.has(post.id)) {
      customMap.set(post.id, post);
    }
  }
  const defaults = ALL_BLOG_POSTS.filter((p) => !deletedSet.has(p.id) && !customMap.has(p.id));
  return sortBlogsLatestFirst([...Array.from(customMap.values()), ...defaults]);
}

export function mergeGuidesList(
  category: 'battery' | 'maintenance' | 'all',
  state: StoredGuidesState
): GuideArticle[] {
  const deletedSet = new Set(state.deletedIds || []);
  const customMap = new Map<string, GuideArticle>();
  for (const guide of state.customGuides || []) {
    if (guide && guide.id && !deletedSet.has(guide.id)) {
      if (category === 'all' || guide.category === category) {
        customMap.set(guide.id, guide);
      }
    }
  }

  const baseList =
    category === 'battery'
      ? BATTERY_GUIDES
      : category === 'maintenance'
      ? MAINTENANCE_GUIDES
      : [...BATTERY_GUIDES, ...MAINTENANCE_GUIDES];

  const defaults = baseList.filter((g) => !deletedSet.has(g.id) && !customMap.has(g.id));
  return [...Array.from(customMap.values()), ...defaults];
}

export function slugifyContentId(input: string, fallbackPrefix = 'item'): string {
  const cleaned = String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
  return cleaned || `${fallbackPrefix}-${Date.now()}`;
}

/** Minimal RFC-4180 CSV parser supporting quoted newlines and escaped quotes */
export function parseCsvRecords(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];
    const next = cleanText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }

  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  const out: Record<string, string>[] = [];

  for (let r = 1; r < rows.length; r++) {
    const values = rows[r];
    const record: Record<string, string> = {};
    headers.forEach((h, idx) => {
      if (h) record[h] = values[idx] ?? '';
    });
    out.push(record);
  }
  return out;
}

const VALID_TOOLS: TabType[] = [
  'savings',
  'range',
  'charging',
  'battery',
  'solar',
  'rider',
  'products',
  'comparison',
  'charging-stations',
];

function splitPipeOrLines(val: unknown): string[] {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val !== 'string') return [];
  if (val.includes('|')) {
    return val.split('|').map((s) => s.trim()).filter(Boolean);
  }
  return val.split(/\n+/).map((s) => s.trim()).filter(Boolean);
}

export function normalizeUploadedBlogItem(raw: Record<string, any>): BlogPost | null {
  const title = String(raw.title || raw.Title || '').trim();
  if (!title) return null;

  const id = slugifyContentId(String(raw.id || raw.slug || title), 'blog');
  const excerpt = String(raw.excerpt || raw.summary || raw.Excerpt || title).trim();
  const category = String(raw.category || raw.Category || '🛵 Buyer Guides').trim();
  const readTime = String(raw.readTime || raw.read_time || '5 min read').trim();
  const author = String(raw.author || raw.Author || 'goinfoEV Editorial Team').trim();
  const date =
    String(raw.date || '').trim() ||
    new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  const rawTool = String(raw.relatedTool || raw.related_tool || 'savings').trim() as TabType;
  const relatedTool: TabType = VALID_TOOLS.includes(rawTool) ? rawTool : 'savings';
  const relatedToolLabel =
    String(raw.relatedToolLabel || raw.related_tool_label || 'Open EV Calculator').trim();

  const intro = String(
    raw.content?.introduction || raw.introduction || raw.intro || excerpt
  ).trim();

  let sections: BlogPost['content']['sections'] = [];
  if (Array.isArray(raw.content?.sections) && raw.content.sections.length > 0) {
    sections = raw.content.sections.map((s: any) => ({
      heading: String(s.heading || 'Key Details').trim(),
      body: Array.isArray(s.body)
        ? s.body.map((p: any) => String(p).trim()).filter(Boolean)
        : [String(s.body || s.content || intro).trim()],
      ...(s.callout ? { callout: String(s.callout).trim() } : {}),
      ...(s.table ? { table: s.table } : {}),
    }));
  } else if (Array.isArray(raw.sections) && raw.sections.length > 0) {
    sections = raw.sections.map((s: any) => ({
      heading: String(s.heading || 'Key Details').trim(),
      body: Array.isArray(s.body)
        ? s.body.map((p: any) => String(p).trim()).filter(Boolean)
        : [String(s.body || s.content || intro).trim()],
      ...(s.callout ? { callout: String(s.callout).trim() } : {}),
    }));
  } else {
    const h1 = String(raw.section1Heading || raw.sectionHeading || 'Detailed Breakdown').trim();
    const b1 = String(raw.section1Body || raw.body || raw.content_body || intro).trim();
    const callout = String(raw.callout || '').trim();
    sections.push({
      heading: h1,
      body: b1.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean),
      ...(callout ? { callout } : {}),
    });
    const h2 = String(raw.section2Heading || '').trim();
    const b2 = String(raw.section2Body || '').trim();
    if (h2 || b2) {
      sections.push({
        heading: h2 || 'Additional Recommendations',
        body: (b2 || intro).split(/\n{2,}/).map((p) => p.trim()).filter(Boolean),
      });
    }
  }

  const takeaways = splitPipeOrLines(raw.content?.takeaways || raw.takeaways);

  return {
    id,
    title,
    excerpt,
    category,
    readTime,
    date,
    author,
    relatedTool,
    relatedToolLabel,
    featured: Boolean(raw.featured === true || raw.featured === 'true' || raw.featured === '1'),
    content: {
      introduction: intro,
      sections,
      takeaways: takeaways.length > 0 ? takeaways : [excerpt],
    },
  };
}

export function normalizeUploadedGuideItem(raw: Record<string, any>): GuideArticle | null {
  const title = String(raw.title || raw.Title || '').trim();
  if (!title) return null;

  const id = slugifyContentId(String(raw.id || raw.slug || title), 'guide');
  const catRaw = String(raw.category || raw.Category || 'battery').toLowerCase();
  const category: 'battery' | 'maintenance' = catRaw.includes('maint') ? 'maintenance' : 'battery';
  const readTime = String(raw.readTime || raw.read_time || '5 min read').trim();
  const summary = String(raw.summary || raw.excerpt || raw.Summary || title).trim();
  const highlights = splitPipeOrLines(raw.highlights || raw.Highlights);
  const quickTip = String(raw.quickTip || raw.quick_tip || '').trim() || undefined;

  let sections: GuideArticle['sections'] = [];
  if (Array.isArray(raw.sections) && raw.sections.length > 0) {
    sections = raw.sections.map((s: any) => ({
      heading: String(s.heading || 'Guide Section').trim(),
      ...(s.content ? { content: String(s.content).trim() } : {}),
      ...(Array.isArray(s.bullets) && s.bullets.length > 0
        ? { bullets: s.bullets.map((b: any) => String(b).trim()).filter(Boolean) }
        : {}),
    }));
  } else {
    const heading = String(raw.sectionHeading || raw.section1Heading || 'Step-by-Step Overview').trim();
    const content = String(raw.sectionContent || raw.section1Content || raw.content || summary).trim();
    const bullets = splitPipeOrLines(raw.bullets || raw.sectionBullets);
    sections.push({
      heading,
      ...(content ? { content } : {}),
      ...(bullets.length > 0 ? { bullets } : {}),
    });
  }

  let specsTable: { label: string; value: string }[] | undefined;
  if (Array.isArray(raw.specsTable) && raw.specsTable.length > 0) {
    specsTable = raw.specsTable
      .map((row: any) => ({
        label: String(row.label || '').trim(),
        value: String(row.value || '').trim(),
      }))
      .filter((r) => r.label && r.value);
  }

  return {
    id,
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

export function parseBulkBlogsInput(rawText: string, filename = ''): { items: BlogPost[]; error?: string } {
  const trimmed = rawText.trim();
  if (!trimmed) return { items: [], error: 'File or input is empty.' };

  const lower = filename.toLowerCase();
  if (lower.endsWith('.md') || lower.endsWith('.markdown') || lower.endsWith('.txt')) {
    const items = parseSeoTextToBlogs(trimmed, { filename });
    if (items.length === 0) return { items: [], error: 'Could not extract any blog content from text file.' };
    return { items };
  }
  if (lower.endsWith('.html') || lower.endsWith('.htm')) {
    const single = parseHtmlFileToBlog(trimmed, { filename });
    if (!single) return { items: [], error: 'Could not extract readable text from HTML file.' };
    return { items: [single] };
  }

  const looksJson = lower.endsWith('.json') || trimmed.startsWith('[') || trimmed.startsWith('{');
  if (looksJson) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.blogs)
        ? parsed.blogs
        : Array.isArray(parsed?.posts)
        ? parsed.posts
        : Array.isArray(parsed?.articles)
        ? parsed.articles
        : [parsed];
      const items = arr.map((item) => normalizeBlogObject(item)).filter((x): x is BlogPost => Boolean(x));
      if (items.length === 0) return { items: [], error: 'No valid blog objects found (title required).' };
      return { items };
    } catch (err: any) {
      return { items: [], error: `Invalid JSON: ${err?.message || 'Parse error'}` };
    }
  }

  const rows = parseCsvRecords(trimmed);
  if (rows.length > 0) {
    const items = rows.map((row) => normalizeBlogObject(row)).filter((x): x is BlogPost => Boolean(x));
    if (items.length > 0) return { items };
  }

  // Fallback to SEO plain text parser if CSV didn't match
  const textFallback = parseSeoTextToBlogs(trimmed, { filename });
  if (textFallback.length > 0) return { items: textFallback };

  return { items: [], error: 'No valid blog entries found. Try CSV, JSON, or SEO Text format.' };
}

export function parseBulkGuidesInput(rawText: string, filename = ''): { items: GuideArticle[]; error?: string } {
  const trimmed = rawText.trim();
  if (!trimmed) return { items: [], error: 'File or input is empty.' };

  const looksJson = filename.toLowerCase().endsWith('.json') || trimmed.startsWith('[') || trimmed.startsWith('{');
  if (looksJson) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.guides)
        ? parsed.guides
        : Array.isArray(parsed?.articles)
        ? parsed.articles
        : [parsed];
      const items = arr.map((item) => normalizeUploadedGuideItem(item)).filter((x): x is GuideArticle => Boolean(x));
      if (items.length === 0) return { items: [], error: 'No valid guide objects found (title required).' };
      return { items };
    } catch (err: any) {
      return { items: [], error: `Invalid JSON: ${err?.message || 'Parse error'}` };
    }
  }

  const rows = parseCsvRecords(trimmed);
  if (rows.length === 0) return { items: [], error: 'CSV needs a header row and at least one data row.' };
  const items = rows.map((row) => normalizeUploadedGuideItem(row)).filter((x): x is GuideArticle => Boolean(x));
  if (items.length === 0) return { items: [], error: 'No valid guide rows found (check "title" column).' };
  return { items };
}

export const SAMPLE_BLOGS_CSV = `id,title,category,readTime,author,excerpt,introduction,section1Heading,section1Body,takeaways,relatedTool,callout
wapda-offpeak-ev-charging-2026,"Best WAPDA Off-Peak Hours for EV Scooter Charging","⚡ Tariffs & Charging","5 min read","goinfoEV Research","Charge your electric bike after 11 PM to cut monthly WAPDA costs by up to 35% on ToU meters.","Time-of-Use (ToU) smart meters in Lahore and Islamabad charge steep rates between 6 PM and 10 PM.","Understanding ToU Peak Windows","Avoid plugging in heavy 1kW chargers during evening peak load hours. Schedule overnight charging from 11 PM to 6 AM for lowest tariff slabs.","Save 35% monthly by charging after 11 PM | Use smart timer plugs for automatic cutoff","charging","Tip: Pair off-peak charging with a 16A dedicated breaker."`;

export const SAMPLE_GUIDES_CSV = `id,title,category,readTime,summary,highlights,sectionHeading,sectionContent,bullets,quickTip
monsoon-bms-waterproofing,"Monsoon Battery & BMS Waterproofing Guide",battery,"5 min read","Keep your lithium battery tray and BMS dry during heavy monsoon rain in Lahore and Karachi.","Inspect silicone seal gaskets quarterly | Never pressure-wash under the seat tray","Checklist Before Rainy Rides","Standing water above axle level can stress hub seals and lower cable glands.","Check battery box drain plug clearance | Wrap main Anderson plug with dielectric grease","Carry a microfiber cloth under your seat to dry charging ports before plugging in."`;

export function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
