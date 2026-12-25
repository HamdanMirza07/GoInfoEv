export interface SortableBlogRecord {
  id?: string;
  date?: string;
  datePublished?: string;
  dateModified?: string;
  updatedAt?: string;
  createdAt?: string;
  [key: string]: any;
}

const MONTH_INDEX: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

function parseDateValue(raw: unknown): number {
  if (typeof raw === 'number' && Number.isFinite(raw) && raw > 0) {
    return raw;
  }
  const s = String(raw || '').trim();
  if (!s) return 0;

  // ISO-like YYYY-MM-DD or full ISO timestamp
  const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s].*)?$/);
  if (iso) {
    const t = Date.parse(s);
    if (!Number.isNaN(t)) return t;
    return Date.UTC(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
  }

  // "26 Dec 2026" or "26 December 2026"
  const dmy = s.match(/^(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})$/);
  if (dmy) {
    const m = MONTH_INDEX[dmy[2].toLowerCase()];
    if (m !== undefined) {
      return Date.UTC(Number(dmy[3]), m, Number(dmy[1]));
    }
  }

  // "Dec 26, 2026" or "December 26 2026"
  const mdy = s.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (mdy) {
    const m = MONTH_INDEX[mdy[1].toLowerCase()];
    if (m !== undefined) {
      return Date.UTC(Number(mdy[3]), m, Number(mdy[2]));
    }
  }

  // "Dec 2026" or "November 2026"
  const my = s.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (my) {
    const m = MONTH_INDEX[my[1].toLowerCase()];
    if (m !== undefined) {
      return Date.UTC(Number(my[2]), m, 1);
    }
  }

  // Fallback to native Date.parse if valid
  const fallback = Date.parse(s);
  return Number.isNaN(fallback) ? 0 : fallback;
}

export function getBlogSortTimestamp(post: SortableBlogRecord): number {
  const published = parseDateValue(post?.datePublished);
  if (published > 0) return published;

  const displayDate = parseDateValue(post?.date);
  if (displayDate > 0) return displayDate;

  const updated = parseDateValue(post?.updatedAt || post?.dateModified || post?.createdAt);
  if (updated > 0) return updated;

  return 0;
}

/**
 * Stable descending sort placing the latest published/updated blogs first.
 * Tie-breaks using updatedAt/createdAt, then preserves original array order.
 */
export function sortBlogsLatestFirst<T extends SortableBlogRecord>(posts: T[]): T[] {
  return posts
    .map((post, idx) => ({
      post,
      idx,
      primaryTs: getBlogSortTimestamp(post),
      secondaryTs: parseDateValue(post?.updatedAt || post?.dateModified || post?.createdAt),
    }))
    .sort((a, b) => {
      if (b.primaryTs !== a.primaryTs) return b.primaryTs - a.primaryTs;
      if (b.secondaryTs !== a.secondaryTs) return b.secondaryTs - a.secondaryTs;
      return a.idx - b.idx;
    })
    .map((entry) => entry.post);
}
