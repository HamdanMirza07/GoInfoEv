import JSZip from 'jszip';
import type { BlogPost } from '../components/BlogsPage';
import type { TabType } from '../components/Navbar';

const VALID_TOOLS = new Set<TabType>([
  'savings',
  'range',
  'charging',
  'battery',
  'solar',
  'rider',
  'products',
  'comparison',
  'charging-stations',
]);

export function slugifyBlogId(input: string, fallbackPrefix = 'blog'): string {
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

export function mapBlogCategory(hint?: string): string {
  const s = String(hint || '').toLowerCase().trim();
  if (!s) return '🛵 Buyer Guides';
  if (s.includes('battery') || s.includes('lfp') || s.includes('lithium') || s.includes('chemistry')) {
    return '🔋 Battery & Chemistry';
  }
  if (s.includes('maint') || s.includes('repair') || s.includes('fault') || s.includes('brake')) {
    return '🔧 Maintenance & Repairs';
  }
  if (s.includes('tariff') || s.includes('charg') || s.includes('wapda') || s.includes('bill')) {
    return '⚡ Tariffs & Charging';
  }
  if (s.includes('gig') || s.includes('rider') || s.includes('delivery') || s.includes('bykea')) {
    return '📦 Gig Economy';
  }
  if (s.includes('solar') || s.includes('green') || s.includes('panel')) {
    return '☀️ Solar & Green';
  }
  if (s.includes('buyer') || s.includes('guide') || s.includes('review')) {
    return '🛵 Buyer Guides';
  }
  return '🛵 Buyer Guides';
}

export function inferToolFromCategory(category: string, fallback: TabType = 'savings'): TabType {
  if (category.includes('Battery')) return 'battery';
  if (category.includes('Tariffs')) return 'charging';
  if (category.includes('Solar')) return 'solar';
  if (category.includes('Gig')) return 'rider';
  if (category.includes('Buyer')) return 'products';
  return fallback;
}

export function stripHtmlTags(raw: string): string {
  return String(raw || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export interface SeoTextParseOptions {
  filename?: string;
  defaultCategory?: string;
  author?: string;
  relatedTool?: TabType;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
}

function parseSingleSeoTextBlock(block: string, opts: SeoTextParseOptions = {}): BlogPost | null {
  const normalized = block.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim();
  if (!normalized) return null;

  // Extract optional YAML-style frontmatter: --- ... ---
  const meta: Record<string, string> = {};
  let bodyContent = normalized;
  const fmMatch = normalized.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (fmMatch) {
    const fmLines = fmMatch[1].split('\n');
    for (const line of fmLines) {
      const colonIdx = line.indexOf(':');
      if (colonIdx > 0) {
        const key = line.slice(0, colonIdx).trim().toLowerCase();
        let val = line.slice(colonIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        meta[key] = val;
      }
    }
    bodyContent = fmMatch[2].trim();
  }

  const lines = bodyContent.split('\n');
  let title = meta.title || '';
  const introParagraphs: string[] = [];
  const sections: BlogPost['content']['sections'] = [];
  const takeaways: string[] = [];

  let currentSection: {
    heading: string;
    body: string[];
    callout?: string;
    table?: { headers: string[]; rows: string[][] };
    image?: string;
    imageCaption?: string;
  } | null = null;
  let inTakeaways = false;
  let paragraphBuffer: string[] = [];

  const splitMdTableRow = (rowLine: string): string[] =>
    rowLine
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => cell.trim());

  const isMdTableSeparator = (rowLine: string): boolean => {
    const trimmed = rowLine.trim();
    if (!trimmed.includes('|')) return false;
    const cells = splitMdTableRow(trimmed);
    return cells.length >= 2 && cells.every((c) => /^:?-{2,}:?$/.test(c));
  };

  const flushParagraph = () => {
    if (paragraphBuffer.length === 0) return;
    const joined = paragraphBuffer.join(' ').replace(/\s+/g, ' ').trim();
    paragraphBuffer = [];
    if (!joined) return;
    if (inTakeaways) {
      takeaways.push(joined);
    } else if (currentSection) {
      currentSection.body.push(joined);
    } else {
      introParagraphs.push(joined);
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) {
      flushParagraph();
      continue;
    }

    // Markdown pipe table detection: header line + separator line (|---|---|)
    if (
      line.includes('|') &&
      i + 1 < lines.length &&
      isMdTableSeparator(lines[i + 1])
    ) {
      flushParagraph();
      const headers = splitMdTableRow(line);
      const rows: string[][] = [];
      let j = i + 2;
      while (j < lines.length && lines[j].trim().includes('|')) {
        const parsedRow = splitMdTableRow(lines[j]);
        if (parsedRow.some((cell) => cell.length > 0)) {
          rows.push(parsedRow);
        }
        j += 1;
      }
      if (headers.length > 0 && rows.length > 0) {
        if (!currentSection) {
          currentSection = { heading: 'Comparison & Data Breakdown', body: [] };
        }
        if (!currentSection.table) {
          currentSection.table = { headers, rows };
        } else {
          sections.push({ ...currentSection });
          currentSection = {
            heading: `${currentSection.heading} — Data Table`,
            body: [],
            table: { headers, rows },
          };
        }
      }
      i = j - 1;
      continue;
    }

    // Inline key-value header lines at top before sections (e.g., "Keywords: ...", "Meta Description: ...")
    if (!currentSection && introParagraphs.length === 0 && /^(seo\s*title|meta\s*title|meta\s*description|keywords|focus\s*keyword|category|author|slug|image|cover\s*image|thumbnail)\s*:/i.test(line)) {
      const idx = line.indexOf(':');
      const k = line.slice(0, idx).trim().toLowerCase().replace(/[\s_]+/g, '');
      const v = line.slice(idx + 1).trim();
      if (k === 'seotitle' || k === 'metatitle') meta.seotitle = v;
      else if (k === 'metadescription') meta.seodescription = v;
      else if (k === 'keywords' || k === 'focuskeyword') meta.keywords = v;
      else if (k === 'category') meta.category = v;
      else if (k === 'author') meta.author = v;
      else if (k === 'slug') meta.slug = v;
      else if (k === 'image' || k === 'coverimage' || k === 'thumbnail') meta.image = v;
      continue;
    }

    // Markdown image line: ![alt](url)
    const mdImgMatch = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/);
    if (mdImgMatch) {
      const altText = mdImgMatch[1]?.trim();
      const imgSrc = mdImgMatch[2]?.trim();
      if (!meta.image && !currentSection) {
        meta.image = imgSrc;
      } else if (currentSection && !currentSection.image) {
        currentSection.image = imgSrc;
        if (altText) currentSection.imageCaption = altText;
      } else if (!meta.image) {
        meta.image = imgSrc;
      }
      continue;
    }

    // H1 heading
    if (/^#\s+/.test(line)) {
      flushParagraph();
      if (!title) {
        title = line.replace(/^#\s+/, '').trim();
      } else {
        if (currentSection && (currentSection.body.length > 0 || currentSection.table || currentSection.image)) {
          sections.push(currentSection);
        }
        currentSection = { heading: line.replace(/^#\s+/, '').trim(), body: [] };
        inTakeaways = false;
      }
      continue;
    }

    // H2 or H3 heading
    if (/^#{2,3}\s+/.test(line)) {
      flushParagraph();
      const headingText = line.replace(/^#{2,3}\s+/, '').trim();
      if (/^(key\s+takeaways|takeaways|summary\s+points)/i.test(headingText)) {
        if (currentSection && (currentSection.body.length > 0 || currentSection.callout || currentSection.table || currentSection.image)) {
          sections.push(currentSection);
        }
        currentSection = null;
        inTakeaways = true;
      } else {
        inTakeaways = false;
        if (currentSection && (currentSection.body.length > 0 || currentSection.callout || currentSection.table || currentSection.image)) {
          sections.push(currentSection);
        }
        currentSection = { heading: headingText, body: [] };
      }
      continue;
    }

    // Plain-text Takeaways marker (e.g. "Key Takeaways:")
    if (/^(key\s+takeaways|takeaways)\s*:?$/i.test(line)) {
      flushParagraph();
      if (currentSection && (currentSection.body.length > 0 || currentSection.callout || currentSection.table || currentSection.image)) {
        sections.push(currentSection);
      }
      currentSection = null;
      inTakeaways = true;
      continue;
    }

    // Plain-text Tip / Callout line
    if (/^(tip|callout|pro\s*tip|note)\s*:/i.test(line)) {
      flushParagraph();
      const calloutText = line.replace(/^(tip|callout|pro\s*tip|note)\s*:/i, '').trim();
      if (currentSection) {
        currentSection.callout = calloutText;
      } else {
        sections.push({
          heading: 'Key Note',
          body: [calloutText],
          callout: calloutText,
        });
      }
      continue;
    }

    // Bullet item
    if (/^[-*•]\s+/.test(line)) {
      flushParagraph();
      const bullet = line.replace(/^[-*•]\s+/, '').trim();
      if (inTakeaways) {
        takeaways.push(bullet);
      } else if (currentSection) {
        currentSection.body.push(`• ${bullet}`);
      } else {
        introParagraphs.push(`• ${bullet}`);
      }
      continue;
    }

    // Plain numbered heading line (short line like "1. Battery Heat Resistance" without trailing period sentence)
    if (
      /^\d+[.)]\s+[A-Z0-9][^.!?]{3,75}$/.test(line) &&
      line.split(/\s+/).length <= 10
    ) {
      flushParagraph();
      inTakeaways = false;
      if (currentSection && (currentSection.body.length > 0 || currentSection.callout || currentSection.table || currentSection.image)) {
        sections.push(currentSection);
      }
      currentSection = { heading: line, body: [] };
      continue;
    }

    // If title is still empty and line is short enough to be an unformatted plain title
    if (!title && introParagraphs.length === 0 && !currentSection && line.length <= 130) {
      title = line;
      continue;
    }

    paragraphBuffer.push(line);
  }

  flushParagraph();
  if (currentSection && (currentSection.body.length > 0 || currentSection.callout || currentSection.table || currentSection.image)) {
    sections.push(currentSection);
  }

  if (!title && opts.filename) {
    title = opts.filename
      .replace(/\.[^.]+$/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim();
  }

  if (!title) return null;

  const baseName = opts.filename ? opts.filename.replace(/\.[^.]+$/, '') : '';
  const id = slugifyBlogId(meta.slug || meta.id || baseName || title, 'blog');
  const category = mapBlogCategory(meta.category || opts.defaultCategory || `${title} ${bodyContent.slice(0, 250)}`);
  const wordCount = bodyContent.split(/\s+/).filter(Boolean).length;
  const computedReadTime = `${Math.max(2, Math.ceil(wordCount / 200))} min read`;
  const readTime = meta.readtime || meta['read_time'] || computedReadTime;

  const introText =
    introParagraphs.join(' ').trim() ||
    sections[0]?.body[0] ||
    meta.description ||
    meta.excerpt ||
    title;

  const excerptRaw = meta.excerpt || meta.description || opts.seoDescription || introText;
  const excerpt =
    excerptRaw.length > 260 ? `${excerptRaw.slice(0, 257).trimEnd()}...` : excerptRaw;

  const finalSections =
    sections.length > 0
      ? sections.map((sec) => ({
          heading: sec.heading,
          body: sec.body.length > 0 ? sec.body : sec.table || sec.image ? [] : [introText],
          ...(sec.callout ? { callout: sec.callout } : {}),
          ...(sec.table ? { table: sec.table } : {}),
          ...(sec.image ? { image: sec.image } : {}),
          ...(sec.image && sec.imageCaption ? { imageCaption: sec.imageCaption } : {}),
        }))
      : [
          {
            heading: 'Detailed Overview',
            body: introParagraphs.length > 0 ? introParagraphs : [excerpt],
          },
        ];

  const metaTakeaways = meta.takeaways
    ? meta.takeaways.split('|').map((t) => t.trim()).filter(Boolean)
    : [];
  const finalTakeaways =
    takeaways.length > 0
      ? takeaways
      : metaTakeaways.length > 0
      ? metaTakeaways
      : [excerpt];

  const candidateTool = (meta.relatedtool || meta.tool || opts.relatedTool || inferToolFromCategory(category)) as TabType;
  const relatedTool: TabType = VALID_TOOLS.has(candidateTool) ? candidateTool : 'savings';

  const seoTitle = (opts.seoTitle || meta.seotitle || meta['seo_title'] || title).trim();
  const seoDescription = (opts.seoDescription || meta.seodescription || meta['seo_description'] || meta.description || excerpt).trim();
  const seoKeywords = (opts.seoKeywords || meta.keywords || meta.seokeywords || '').trim();
  const coverImage = (meta.coverimage || meta['cover_image'] || meta.image || meta.thumbnail || '').trim() || undefined;

  return {
    id,
    title,
    excerpt,
    category,
    readTime,
    date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    author: opts.author || meta.author || 'goinfoEV Editorial Team',
    relatedTool,
    relatedToolLabel: meta.relatedtoollabel || 'Open Related EV Tool',
    featured: meta.featured === 'true' || meta.featured === '1',
    ...(seoTitle ? { seoTitle } : {}),
    ...(seoDescription ? { seoDescription } : {}),
    ...(seoKeywords ? { seoKeywords } : {}),
    ...(coverImage ? { coverImage } : {}),
    content: {
      introduction: introText,
      sections: finalSections,
      takeaways: finalTakeaways,
    },
  };
}

export function parseSeoTextToBlogs(rawText: string, opts: SeoTextParseOptions = {}): BlogPost[] {
  const chunks = rawText
    .split(/^\s*(?:===ARTICLE===|---ARTICLE---)\s*$/gim)
    .map((c) => c.trim())
    .filter(Boolean);

  return chunks
    .map((chunk, idx) =>
      parseSingleSeoTextBlock(chunk, {
        ...opts,
        filename: chunks.length > 1 ? undefined : opts.filename,
        ...(chunks.length > 1 && idx > 0 ? { seoTitle: undefined, seoDescription: undefined } : {}),
      })
    )
    .filter((b): b is BlogPost => Boolean(b));
}

export function parseHtmlFileToBlog(rawHtml: string, opts: SeoTextParseOptions = {}): BlogPost | null {
  const cleaned = String(rawHtml || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ');

  const titleMatch = cleaned.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const metaDescMatch =
    cleaned.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ||
    cleaned.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  const metaKeyMatch =
    cleaned.match(/<meta[^>]+name=["']keywords["'][^>]+content=["']([^"']+)["']/i) ||
    cleaned.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']keywords["']/i);

  const ogImageMatch =
    cleaned.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
    cleaned.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) ||
    cleaned.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i);
  const firstImgMatch = cleaned.match(/<img[^>]+src=["']([^"']+)["']/i);

  // Convert HTML tables & images into structured Markdown before stripping remaining tags
  const withTablesAndImages = cleaned
    .replace(/<table[^>]*>([\s\S]*?)<\/table>/gi, (_, tableInner) => {
      const trMatches = Array.from(tableInner.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi));
      if (trMatches.length === 0) return '\n';
      const parsedRows = trMatches
        .map((m) => {
          const cells = Array.from(m[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)).map((c) =>
            stripHtmlTags(c[1]).replace(/\|/g, '/')
          );
          return cells;
        })
        .filter((r) => r.length > 0);
      if (parsedRows.length < 2) return '\n';
      const colCount = Math.max(...parsedRows.map((r) => r.length));
      const padRow = (r: string[]) => Array.from({ length: colCount }, (_, i) => r[i] || '');
      const headerLine = `| ${padRow(parsedRows[0]).join(' | ')} |`;
      const sepLine = `| ${Array.from({ length: colCount }, () => '---').join(' | ')} |`;
      const bodyLines = parsedRows.slice(1).map((r) => `| ${padRow(r).join(' | ')} |`);
      return `\n\n${headerLine}\n${sepLine}\n${bodyLines.join('\n')}\n\n`;
    })
    .replace(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi, (fullTag, src) => {
      const altMatch = fullTag.match(/alt=["']([^"']*)["']/i);
      const alt = altMatch ? stripHtmlTags(altMatch[1]) : 'EV Infographic';
      return `\n![${alt}](${src})\n`;
    });

  // Convert structural tags to safe Markdown-like lines before stripping tags
  const pseudoMd = withTablesAndImages
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, inner) => `\n# ${stripHtmlTags(inner)}\n\n`)
    .replace(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi, (_, inner) => `\n## ${stripHtmlTags(inner)}\n\n`)
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => `\n- ${stripHtmlTags(inner)}\n`)
    .replace(/<\/?(p|div|section|article|br)[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\n{3,}/g, '\n\n');

  const safeTitle = titleMatch ? stripHtmlTags(titleMatch[1]) : undefined;
  const safeDesc = metaDescMatch ? stripHtmlTags(metaDescMatch[1]) : undefined;
  const safeKeywords = metaKeyMatch ? stripHtmlTags(metaKeyMatch[1]) : undefined;
  const extractedCover = (firstImgMatch?.[1] || ogImageMatch?.[1] || '').trim() || undefined;

  const parsed = parseSingleSeoTextBlock(pseudoMd, {
    ...opts,
    seoTitle: opts.seoTitle || safeTitle,
    seoDescription: opts.seoDescription || safeDesc,
    seoKeywords: opts.seoKeywords || safeKeywords,
  });

  if (parsed && extractedCover && !parsed.coverImage) {
    parsed.coverImage = extractedCover;
  }

  return parsed;
}

export function parseSimpleCsvRecords(text: string): Record<string, string>[] {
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
    const rec: Record<string, string> = {};
    headers.forEach((h, idx) => {
      if (h) rec[h] = values[idx] ?? '';
    });
    out.push(rec);
  }
  return out;
}

function splitPipeOrLines(val: unknown): string[] {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val !== 'string') return [];
  if (val.includes('|')) {
    return val.split('|').map((s) => s.trim()).filter(Boolean);
  }
  return val.split(/\n+/).map((s) => s.trim()).filter(Boolean);
}

export function normalizeBlogObject(raw: Record<string, any>, fallbackCategory?: string): BlogPost | null {
  const title = String(raw.title || raw.Title || '').trim();
  if (!title) return null;

  const id = slugifyBlogId(String(raw.id || raw.slug || title), 'blog');
  const excerpt = String(raw.excerpt || raw.summary || raw.Excerpt || title).trim();
  const category = String(raw.category || raw.Category || fallbackCategory || '🛵 Buyer Guides').trim();
  const readTime = String(raw.readTime || raw.read_time || '5 min read').trim();
  const author = String(raw.author || raw.Author || 'goinfoEV Editorial Team').trim();
  const date =
    String(raw.date || '').trim() ||
    new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  const rawTool = String(raw.relatedTool || raw.related_tool || 'savings').trim() as TabType;
  const relatedTool: TabType = VALID_TOOLS.has(rawTool) ? rawTool : 'savings';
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
      ...(s.image ? { image: String(s.image).trim() } : {}),
      ...(s.imageCaption ? { imageCaption: String(s.imageCaption).trim() } : {}),
    }));
  } else if (Array.isArray(raw.sections) && raw.sections.length > 0) {
    sections = raw.sections.map((s: any) => ({
      heading: String(s.heading || 'Key Details').trim(),
      body: Array.isArray(s.body)
        ? s.body.map((p: any) => String(p).trim()).filter(Boolean)
        : [String(s.body || s.content || intro).trim()],
      ...(s.callout ? { callout: String(s.callout).trim() } : {}),
      ...(s.table ? { table: s.table } : {}),
      ...(s.image ? { image: String(s.image).trim() } : {}),
      ...(s.imageCaption ? { imageCaption: String(s.imageCaption).trim() } : {}),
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
  const seoTitle = String(raw.seoTitle || raw.seo_title || '').trim() || undefined;
  const seoDescription = String(raw.seoDescription || raw.seo_description || '').trim() || undefined;
  const seoKeywords = String(raw.seoKeywords || raw.seo_keywords || raw.keywords || '').trim() || undefined;
  const coverImage = String(raw.coverImage || raw.cover_image || raw.image || raw.thumbnail || '').trim() || undefined;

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
    ...(seoTitle ? { seoTitle } : {}),
    ...(seoDescription ? { seoDescription } : {}),
    ...(seoKeywords ? { seoKeywords } : {}),
    ...(coverImage ? { coverImage } : {}),
    content: {
      introduction: intro,
      sections,
      takeaways: takeaways.length > 0 ? takeaways : [excerpt],
    },
  };
}

export interface ZipBlogExtractionResult {
  items: BlogPost[];
  processedFiles: string[];
  skippedFiles: { name: string; reason: string }[];
  matchedImagesCount?: number;
  error?: string;
}

const MAX_ZIP_FILES = 1000;
const MAX_ENTRY_BYTES = 50 * 1024 * 1024; // 50 MB per text file
const MAX_IMAGE_ENTRY_BYTES = 50 * 1024 * 1024; // 50 MB per image file
const MAX_TOTAL_UNCOMPRESSED_BYTES = 150 * 1024 * 1024; // 150 MB total
const ALLOWED_ZIP_EXTENSIONS = new Set(['.txt', '.md', '.markdown', '.json', '.csv', '.html', '.htm']);
const ALLOWED_ZIP_IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);

function uint8ToBase64(bytes: Uint8Array): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes).toString('base64');
  }
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

function extToImageMime(ext: string): string {
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.gif') return 'image/gif';
  return 'image/jpeg';
}

function normalizeZipRelPath(raw: string): string {
  return raw
    .replace(/^\.\//, '')
    .replace(/^\/+/, '')
    .replace(/\\/g, '/')
    .split('?')[0]
    .split('#')[0]
    .trim()
    .toLowerCase();
}

export async function extractBlogsFromZipData(
  data: ArrayBuffer | Uint8Array,
  opts: { defaultCategory?: string; author?: string; relatedTool?: TabType } = {}
): Promise<ZipBlogExtractionResult> {
  const items: BlogPost[] = [];
  const processedFiles: string[] = [];
  const skippedFiles: { name: string; reason: string }[] = [];

  let zip: JSZip;
  try {
    zip = await JSZip.loadAsync(data);
  } catch {
    return {
      items: [],
      processedFiles: [],
      skippedFiles: [],
      matchedImagesCount: 0,
      error: 'Invalid or corrupted .ZIP archive.',
    };
  }

  const entries = Object.values(zip.files);
  let totalBytes = 0;

  const hasUnsafePath = (name: string) =>
    name.includes('..') ||
    name.startsWith('/') ||
    name.includes('\\') ||
    name.includes('\0');

  // Pass 1: Extract image assets inside ZIP so blog posts can reference them
  const imagesByPath = new Map<string, string>();
  const imagesByFilename = new Map<string, string>();
  const imagesByStem = new Map<string, string>();
  const articleEntries: { entry: JSZip.JSZipObject; entryName: string; baseName: string; ext: string }[] = [];

  for (const entry of entries) {
    if (entry.dir) continue;
    const entryName = entry.name || '';
    const origName = (entry as { unsafeOriginalName?: string }).unsafeOriginalName || entryName;
    const baseName = entryName.split('/').pop() || '';

    // Skip macOS metadata & hidden dotfiles
    if (entryName.startsWith('__MACOSX/') || baseName.startsWith('.')) {
      continue;
    }

    if (hasUnsafePath(entryName) || hasUnsafePath(origName)) {
      skippedFiles.push({ name: origName, reason: 'Unsafe entry path rejected' });
      continue;
    }

    const dotIdx = baseName.lastIndexOf('.');
    const ext = dotIdx >= 0 ? baseName.slice(dotIdx).toLowerCase() : '';

    if (ALLOWED_ZIP_IMAGE_EXTENSIONS.has(ext)) {
      const imgBytes = await entry.async('uint8array');
      if (imgBytes.byteLength > MAX_IMAGE_ENTRY_BYTES) {
        skippedFiles.push({ name: entryName, reason: 'Image exceeds 50 MB limit' });
        continue;
      }
      totalBytes += imgBytes.byteLength;
      if (totalBytes > MAX_TOTAL_UNCOMPRESSED_BYTES) {
        return {
          items,
          processedFiles,
          skippedFiles: [
            ...skippedFiles,
            { name: entryName, reason: 'Archive uncompressed size exceeds 150 MB safety limit' },
          ],
          matchedImagesCount: 0,
          error: 'ZIP archive exceeds 150 MB uncompressed safety limit.',
        };
      }
      const dataUrl = `data:${extToImageMime(ext)};base64,${uint8ToBase64(imgBytes)}`;
      const normPath = normalizeZipRelPath(entryName);
      const normBase = baseName.toLowerCase();
      const stem = slugifyBlogId(baseName.slice(0, dotIdx), 'img');
      imagesByPath.set(normPath, dataUrl);
      imagesByFilename.set(normBase, dataUrl);
      imagesByStem.set(stem, dataUrl);
      continue;
    }

    if (!ALLOWED_ZIP_EXTENSIONS.has(ext)) {
      skippedFiles.push({ name: entryName, reason: `Unsupported file type (${ext || 'none'})` });
      continue;
    }

    articleEntries.push({ entry, entryName, baseName, ext });
  }

  // Skip bundle index.html / index.htm if sibling article files are present
  const nonIndexEntries = articleEntries.filter(
    (item) => !/^index\.html?$/i.test(item.baseName)
  );
  const entriesToProcess = nonIndexEntries.length > 0 ? nonIndexEntries : articleEntries;
  if (nonIndexEntries.length > 0) {
    for (const skippedIdx of articleEntries.filter((item) => /^index\.html?$/i.test(item.baseName))) {
      skippedFiles.push({
        name: skippedIdx.entryName,
        reason: 'Bundle index page skipped (individual blog articles imported)',
      });
    }
  }

  let matchedImagesCount = 0;

  const resolveZipImageRef = (rawRef?: string, fallbackStem?: string): string | undefined => {
    if (rawRef) {
      if (/^https?:\/\//i.test(rawRef) || rawRef.startsWith('data:') || rawRef.startsWith('/uploads/')) {
        return rawRef;
      }
      const normRef = normalizeZipRelPath(rawRef);
      const refBase = normRef.split('/').pop() || normRef;
      const refDot = refBase.lastIndexOf('.');
      const refStem = slugifyBlogId(refDot >= 0 ? refBase.slice(0, refDot) : refBase, 'img');
      const hit = imagesByPath.get(normRef) || imagesByFilename.get(refBase) || imagesByStem.get(refStem);
      if (hit) return hit;
    }
    if (fallbackStem) {
      return imagesByStem.get(slugifyBlogId(fallbackStem, 'img'));
    }
    return undefined;
  };

  const attachZipCoverImage = (post: BlogPost, fileStem?: string): BlogPost => {
    const resolvedCover =
      resolveZipImageRef(post.coverImage, post.id) ||
      (fileStem ? resolveZipImageRef(undefined, fileStem) : undefined);
    if (resolvedCover) {
      matchedImagesCount += 1;
    }

    const updatedSections = post.content.sections.map((sec) => {
      if (!sec.image) return sec;
      const resolvedSec = resolveZipImageRef(sec.image);
      if (resolvedSec) {
        if (resolvedSec !== sec.image) matchedImagesCount += 1;
        return { ...sec, image: resolvedSec };
      }
      const { image: _dropped, imageCaption: _droppedCap, ...restSec } = sec;
      return restSec;
    });

    const nextPost: BlogPost = {
      ...post,
      content: {
        ...post.content,
        sections: updatedSections,
      },
    };

    if (resolvedCover) {
      return { ...nextPost, coverImage: resolvedCover };
    }
    // Strip unresolved relative local file paths like "images/foo.png" that wouldn't resolve on the web server
    if (
      nextPost.coverImage &&
      !/^https?:\/\//i.test(nextPost.coverImage) &&
      !nextPost.coverImage.startsWith('data:') &&
      !nextPost.coverImage.startsWith('/')
    ) {
      const { coverImage: _unused, ...rest } = nextPost;
      return rest;
    }
    return nextPost;
  };

  for (const { entry, entryName, baseName, ext } of entriesToProcess) {
    if (processedFiles.length >= MAX_ZIP_FILES) {
      skippedFiles.push({ name: entryName, reason: `Archive limit (${MAX_ZIP_FILES} files) reached` });
      continue;
    }

    const contentBytes = await entry.async('uint8array');
    if (contentBytes.byteLength > MAX_ENTRY_BYTES) {
      skippedFiles.push({ name: entryName, reason: 'File exceeds 50 MB limit' });
      continue;
    }
    totalBytes += contentBytes.byteLength;
    if (totalBytes > MAX_TOTAL_UNCOMPRESSED_BYTES) {
      return {
        items,
        processedFiles,
        skippedFiles: [
          ...skippedFiles,
          { name: entryName, reason: 'Archive uncompressed size exceeds 150 MB safety limit' },
        ],
        matchedImagesCount,
        error: 'ZIP archive exceeds 150 MB uncompressed safety limit.',
      };
    }

    const text = new TextDecoder('utf-8', { fatal: false }).decode(contentBytes);
    const folderParts = entryName.split('/');
    const folderHint = folderParts.length > 1 ? folderParts.slice(0, -1).join(' ') : undefined;
    const resolvedCategory = folderHint
      ? mapBlogCategory(folderHint)
      : opts.defaultCategory;
    const dotIdx = baseName.lastIndexOf('.');
    const fileStem = dotIdx >= 0 ? baseName.slice(0, dotIdx) : baseName;

    if (ext === '.json') {
      try {
        const parsed = JSON.parse(text);
        const arr = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.blogs)
          ? parsed.blogs
          : Array.isArray(parsed?.posts)
          ? parsed.posts
          : Array.isArray(parsed?.articles)
          ? parsed.articles
          : [parsed];
        let added = 0;
        for (const row of arr) {
          const norm = normalizeBlogObject(row, resolvedCategory);
          if (norm) {
            items.push(attachZipCoverImage(norm, fileStem));
            added += 1;
          }
        }
        if (added > 0) processedFiles.push(entryName);
        else skippedFiles.push({ name: entryName, reason: 'No valid JSON blog objects' });
      } catch {
        skippedFiles.push({ name: entryName, reason: 'Invalid JSON syntax' });
      }
    } else if (ext === '.csv') {
      const rows = parseSimpleCsvRecords(text);
      let added = 0;
      for (const row of rows) {
        const norm = normalizeBlogObject(row, resolvedCategory);
        if (norm) {
          items.push(attachZipCoverImage(norm, fileStem));
          added += 1;
        }
      }
      if (added > 0) processedFiles.push(entryName);
      else skippedFiles.push({ name: entryName, reason: 'No valid CSV blog rows' });
    } else if (ext === '.html' || ext === '.htm') {
      const blog = parseHtmlFileToBlog(text, {
        filename: baseName,
        defaultCategory: resolvedCategory,
        author: opts.author,
        relatedTool: opts.relatedTool,
      });
      if (blog) {
        items.push(attachZipCoverImage(blog, fileStem));
        processedFiles.push(entryName);
      } else {
        skippedFiles.push({ name: entryName, reason: 'Empty or unreadable HTML content' });
      }
    } else {
      // .md, .markdown, .txt -> SEO text parser
      const blogs = parseSeoTextToBlogs(text, {
        filename: baseName,
        defaultCategory: resolvedCategory,
        author: opts.author,
        relatedTool: opts.relatedTool,
      });
      if (blogs.length > 0) {
        items.push(...blogs.map((b) => attachZipCoverImage(b, fileStem)));
        processedFiles.push(entryName);
      } else {
        skippedFiles.push({ name: entryName, reason: 'No readable article content found' });
      }
    }
  }

  return { items, processedFiles, skippedFiles, matchedImagesCount };
}

export const SAMPLE_SEO_TEXT = `---
title: Best Electric Scooters for Summer Heat in Lahore & Multan (2026)
slug: best-ev-scooters-summer-heat-pakistan
category: 🔋 Battery & Chemistry
seoTitle: Best EV Scooters for 45C Summer Heat in Pakistan
seoDescription: Compare LFP vs Graphene electric bikes in Lahore and Multan heat. See battery lifespan, charging tips, and real-world summer range.
keywords: LFP electric bike Pakistan, summer EV battery care, Lahore electric scooter heat
author: goinfoEV Research
relatedTool: battery
---

In cities like Lahore, Multan, and Karachi where summer road temperatures climb past 45°C, choosing the right battery chemistry decides whether your electric scooter lasts 18 months or 6 years.

## Why LiFePO4 (LFP) Beats Graphene in Pakistani Summers
Graphene dry-gel batteries lose capacity quickly when charged immediately after riding in hot afternoons. Lithium Iron Phosphate (LiFePO4) cells tolerate higher ambient temperatures and retain over 80% health past 2,000 cycles.

Tip: Wait 25 to 30 minutes after parking in shade before plugging in your charger.

## Daily Summer Charging Rules
- Never park your EV scooter under direct midday sun for hours.
- Charge during cooler off-peak night hours (11 PM to 6 AM) for lower WAPDA tariffs.
- Keep tire pressure checked weekly at 32-36 PSI to reduce motor heat.

## Key Takeaways
- Pick LiFePO4 batteries for daily commutes above 35 km in hot cities.
- Avoid fast-charging hot batteries right after long highway rides.
- Shade parking extends BMS and LCD cluster life by years.
`;

export async function createSampleBlogZipBlob(): Promise<Blob> {
  const zip = new JSZip();
  zip.file('battery/best-ev-scooters-summer-heat.md', SAMPLE_SEO_TEXT);
  zip.file(
    'tariffs/wapda-night-charging-guide.txt',
    `# Save 35% on WAPDA Bills Using Nighttime EV Charging\n\nSwitching to overnight off-peak charging cuts monthly electricity bills for 72V 30Ah EV scooters.\n\n## Peak vs Off-Peak Hours\nAvoid charging between 6 PM and 10 PM when WAPDA ToU peak slabs apply.\n\n## Key Takeaways\n- Schedule charging after 11 PM.\n- Use a dedicated 16A copper socket.`
  );
  zip.file(
    'bulk/sample-blogs.csv',
    `id,title,category,readTime,author,excerpt,introduction,section1Heading,section1Body,takeaways,relatedTool\nkarachi-monsoon-ev-tips,"Monsoon Rain Riding Safety for Electric Bikes in Karachi","🔧 Maintenance & Repairs","4 min read","goinfoEV Team","Protect your hub motor and controller during Karachi monsoon showers.","Flooded streets require careful riding speeds and post-rain connector checks.","Hub Motor Depth Limits","Keep standing water below the rear wheel hub axle centerline and dry connectors with a microfiber cloth.","Avoid deep standing water | Never pressure-wash under the seat tray",battery\n`
  );
  return zip.generateAsync({ type: 'blob' });
}
