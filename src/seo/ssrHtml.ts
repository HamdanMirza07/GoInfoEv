import type { EVModel } from '../data/evModels';
import {
  CANONICAL_ORIGIN,
  getDistinctBlogHeading,
  PAGE_H1_HEADINGS,
  STATIC_ROUTE_SEO,
  type ResolvedSeo,
  type SeoBlogInput,
  type SeoTabKey,
} from './seoConfig';

export const PUBLIC_SITEMAP_TABS: SeoTabKey[] = [
  'home',
  'ev',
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
  'about',
  'contact',
];

export function escapeHtmlAttr(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function escapeHtmlText(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const INTERNAL_HOST_RE = /^(?:https?:\/\/)?(?:www\.)?goinfoev\.orinexai\.com(\/[^\s<>"')\]]*)?$/i;
const INLINE_LINK_TOKEN_RE =
  /\[([^\]\n]+)\]\(([^)\s]+)\)|<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>|(https?:\/\/[^\s<>"')\]`]+)|((?:^|[\s(>])\/(?:ev|blogs|products|comparison|savings|range|charging|solar|battery|rider|charging-stations|content|about|contact)(?:\/[a-zA-Z0-9._~:/?#[\]@!$&'()*+,;=%-]+)?)/gi;

function sanitizeHrefForHtml(rawHref: string): { href: string; isInternal: boolean } | null {
  const trimmed = String(rawHref || '').trim();
  if (!trimmed || /^(javascript|data|vbscript|blob|file):/i.test(trimmed) || trimmed.startsWith('//')) {
    return null;
  }
  const internalMatch = trimmed.match(INTERNAL_HOST_RE);
  if (internalMatch) {
    const pathPart = internalMatch[1] || '/';
    return { href: pathPart.startsWith('/') ? pathPart : `/${pathPart}`, isInternal: true };
  }
  if (trimmed.startsWith('/')) {
    return { href: trimmed, isInternal: true };
  }
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed)) {
    return { href: trimmed, isInternal: false };
  }
  return null;
}

export function renderInlineLinksHtml(text: string): string {
  const input = String(text ?? '');
  if (!input) return '';
  if (!input.includes('http') && !input.includes('](') && !input.includes('<a') && !input.includes('/')) {
    return escapeHtmlText(input);
  }

  let out = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  INLINE_LINK_TOKEN_RE.lastIndex = 0;

  while ((match = INLINE_LINK_TOKEN_RE.exec(input)) !== null) {
    const full = match[0];
    let start = match.index;

    if (match[1] !== undefined && match[2] !== undefined) {
      out += escapeHtmlText(input.slice(lastIndex, start));
      const safe = sanitizeHrefForHtml(match[2]);
      out += safe
        ? `<a href="${escapeHtmlAttr(safe.href)}"${safe.isInternal ? '' : ' target="_blank" rel="noopener noreferrer"'}>${escapeHtmlText(match[1])}</a>`
        : escapeHtmlText(full);
      lastIndex = start + full.length;
      continue;
    }

    if (match[3] !== undefined && match[4] !== undefined) {
      out += escapeHtmlText(input.slice(lastIndex, start));
      const label = match[4].replace(/<[^>]+>/g, '').trim() || match[3];
      const safe = sanitizeHrefForHtml(match[3]);
      out += safe
        ? `<a href="${escapeHtmlAttr(safe.href)}"${safe.isInternal ? '' : ' target="_blank" rel="noopener noreferrer"'}>${escapeHtmlText(label)}</a>`
        : escapeHtmlText(label);
      lastIndex = start + full.length;
      continue;
    }

    if (match[5] !== undefined) {
      out += escapeHtmlText(input.slice(lastIndex, start));
      let url = match[5];
      let trailing = '';
      const punct = url.match(/[.,;:!?]+$/);
      if (punct) {
        trailing = punct[0];
        url = url.slice(0, -trailing.length);
      }
      const safe = sanitizeHrefForHtml(url);
      if (safe) {
        out += `<a href="${escapeHtmlAttr(safe.href)}"${safe.isInternal ? '' : ' target="_blank" rel="noopener noreferrer"'}>${escapeHtmlText(url)}</a>`;
      } else {
        out += escapeHtmlText(url);
      }
      out += escapeHtmlText(trailing);
      lastIndex = start + full.length;
      continue;
    }

    if (match[6] !== undefined) {
      let token = match[6];
      let leading = '';
      if (token.length > 0 && token[0] !== '/') {
        leading = token[0];
        token = token.slice(1);
        start += 1;
      }
      let trailing = '';
      const punct = token.match(/[.,;:!?]+$/);
      if (punct) {
        trailing = punct[0];
        token = token.slice(0, -trailing.length);
      }
      out += escapeHtmlText(input.slice(lastIndex, start - leading.length)) + escapeHtmlText(leading);
      const safe = sanitizeHrefForHtml(token);
      out += safe
        ? `<a href="${escapeHtmlAttr(safe.href)}">${escapeHtmlText(safe.href)}</a>`
        : escapeHtmlText(token);
      out += escapeHtmlText(trailing);
      lastIndex = match.index + full.length;
    }
  }

  if (lastIndex < input.length) {
    out += escapeHtmlText(input.slice(lastIndex));
  }
  return out;
}

export function generateRobotsTxt(origin: string = CANONICAL_ORIGIN): string {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    'Allow: /ev/',
    'Allow: /blogs/',
    'Disallow: /admin',
    'Disallow: /user-dashboard',
    'Disallow: /api/',
    '',
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function generateLlmsTxt(
  origin: string = CANONICAL_ORIGIN,
  modelCount = 203,
  brandCount = 27,
  blogCount?: number,
): string {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, '');
  const blogsLabel =
    typeof blogCount === 'number' && blogCount > 0
      ? `${blogCount} published EV guides and news articles`
      : 'in-depth EV guides and news articles';
  return [
    '# GoInfoEV',
    '',
    `> Pakistan's electric bikes and scooters database featuring ${modelCount} models across ${brandCount} companies, calibrated EV calculators, charging station directory, and ${blogsLabel}.`,
    '',
    'GoInfoEV helps commuters, delivery riders, fleet owners, and buyers research verified electric two-wheeler specifications, compare models side-by-side, estimate real-world riding range, compute WAPDA/K-Electric charging costs, size rooftop solar EV charging setups, and calculate petrol-to-EV fuel savings.',
    '',
    '## Key Links',
    `- [Home](${cleanOrigin}/): Overview of GoInfoEV calculators, EV fleet highlights, and FAQs.`,
    `- [Electric Bikes & Scooters Directory](${cleanOrigin}/ev): Full directory of ${modelCount} electric bikes and scooters from ${brandCount} companies in Pakistan.`,
    `- [EV Fleet Catalog](${cleanOrigin}/products): Filterable specifications catalog with prices, battery Wh, range, motor wattage, and warranties.`,
    `- [Side-by-Side Comparison](${cleanOrigin}/comparison): Compare electric two-wheelers across specs, energy use, and estimated savings.`,
    `- [EV Guides & Blogs](${cleanOrigin}/blogs): Research articles on LFP vs graphene batteries, charging tariffs, solar charging, maintenance, and Pakistan EV market updates.`,
    `- [Sitemap](${cleanOrigin}/sitemap.xml): Dynamic XML sitemap listing all published pages, EV models, and blog articles.`,
    '',
    '## Calculators & Tools',
    `- [EV vs Petrol Savings Calculator](${cleanOrigin}/savings): Monthly and annual cost savings and payback timeline.`,
    `- [Range Estimator](${cleanOrigin}/range): Real-world riding range based on speed, load, terrain, and battery capacity.`,
    `- [Charging Cost Calculator](${cleanOrigin}/charging): Per-charge and monthly electricity bill impact across utility tariff slabs.`,
    `- [Solar EV Calculator](${cleanOrigin}/solar): Rooftop solar PV sizing for charging electric bikes and scooters.`,
    `- [Battery Health Tracker](${cleanOrigin}/battery): Cycle life and State of Health (SOH) projections for LFP, NMC, and graphene packs.`,
    `- [Rider Profit Calculator](${cleanOrigin}/rider): Earnings and fuel-saving analysis for delivery and gig riders.`,
    `- [Charging Stations Map](${cleanOrigin}/charging-stations): Locate EV charging points and dealerships in Pakistan.`,
    `- [EV Buyer & Owner Guide](${cleanOrigin}/content): Checklists, battery chemistry notes, and FAQs.`,
    '',
    '## Optional',
    `- [About GoInfoEV](${cleanOrigin}/about)`,
    `- [Contact](${cleanOrigin}/contact)`,
    '',
  ].join('\n');
}

export function generateSitemapXml(
  models: EVModel[],
  posts: SeoBlogInput[],
  origin: string = CANONICAL_ORIGIN,
  lastmodDate?: string,
): string {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, '');
  const today = lastmodDate || new Date().toISOString().split('T')[0];

  const urlEntries: { loc: string; changefreq: string; priority: string }[] = [];
  const seenLocs = new Set<string>();
  const pushUrl = (loc: string, changefreq: string, priority: string) => {
    if (!seenLocs.has(loc)) {
      seenLocs.add(loc);
      urlEntries.push({ loc, changefreq, priority });
    }
  };

  for (const key of PUBLIC_SITEMAP_TABS) {
    const cfg = STATIC_ROUTE_SEO[key];
    const priority =
      key === 'home'
        ? '1.0'
        : ['ev', 'products', 'savings', 'range', 'charging', 'solar', 'blogs'].includes(key)
        ? '0.9'
        : '0.8';
    pushUrl(
      `${cleanOrigin}${cfg.canonicalPath}`,
      key === 'home' || key === 'ev' || key === 'products' || key === 'blogs' ? 'weekly' : 'monthly',
      priority,
    );
  }

  for (const model of models) {
    if (!model?.id) continue;
    pushUrl(`${cleanOrigin}/ev/${encodeURIComponent(model.id)}`, 'monthly', '0.75');
  }

  for (const post of posts) {
    if (!post?.id) continue;
    pushUrl(`${cleanOrigin}/blogs/${encodeURIComponent(post.id)}`, 'monthly', '0.75');
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
}

export function buildFactualModelDescription(model: EVModel): string {
  const fullName = `${model.brand} ${model.model}${model.variant ? ` (${model.variant})` : ''}`.trim();
  const sentences: string[] = [];

  const categoryText = model.category ? ` in the ${model.category} segment` : '';
  const hasPrice = typeof model.price === 'number' && model.price > 0;
  const priceClause = hasPrice
    ? ` with a listed price of ${model.currency || 'PKR'} ${model.price!.toLocaleString('en-PK')} in Pakistan`
    : '';
  sentences.push(
    `${fullName} is an electric two-wheeler${model.brand ? ` by ${model.brand}` : ''}${categoryText}${priceClause}.`,
  );

  const perfParts: string[] = [];
  if (model.motor) perfParts.push(`a ${model.motor} motor`);
  if (model.batteryLabel) {
    perfParts.push(
      `a ${model.batteryLabel} battery${model.batteryWh ? ` (${model.batteryWh} Wh)` : ''}`,
    );
  } else if (model.batteryWh) {
    perfParts.push(`a ${model.batteryWh} Wh battery`);
  }
  if (perfParts.length > 0) {
    sentences.push(`It is equipped with ${perfParts.join(' and ')}.`);
  }

  const statParts: string[] = [];
  if (model.rangeMin || model.rangeMax) {
    const rText =
      model.rangeText ||
      (model.rangeMin === model.rangeMax ? `${model.rangeMin} km` : `${model.rangeMin}-${model.rangeMax} km`);
    statParts.push(`listed range of ${rText}`);
  }
  if (model.topSpeed) statParts.push(`top speed of ${model.topSpeed}`);
  if (model.chargeTime) statParts.push(`charging time of ${model.chargeTime}`);
  if (statParts.length > 0) {
    sentences.push(`Published figures list a ${statParts.join(', ')}.`);
  }

  const buildParts: string[] = [];
  if (model.brakes) buildParts.push(`brakes: ${model.brakes}`);
  if (model.suspension) buildParts.push(`suspension: ${model.suspension}`);
  if (model.weight) buildParts.push(`curb weight: ${model.weight}`);
  if (model.loadingCapacity) buildParts.push(`loading capacity: ${model.loadingCapacity}`);
  if (buildParts.length > 0) {
    sentences.push(`Hardware specifications include ${buildParts.join('; ')}.`);
  }

  if (model.warranty) {
    sentences.push(`Published warranty details: ${model.warranty}.`);
  }

  return sentences.join(' ');
}

export function pickRelatedModels(target: EVModel, allModels: EVModel[], count = 3): EVModel[] {
  const others = allModels.filter((m) => m.id !== target.id);
  const targetPrice = target.price || 0;
  return others
    .map((m) => {
      let score = 0;
      if (m.brand === target.brand) score += 3;
      if (m.chemistry === target.chemistry) score += 2;
      if (targetPrice > 0 && m.price) {
        const diff = Math.abs(m.price - targetPrice);
        if (diff <= 50000) score += 2;
        else if (diff <= 100000) score += 1;
      }
      return { m, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((x) => x.m);
}

export function renderSsrRootContent(
  pathname: string,
  search: string,
  seo: ResolvedSeo,
  models: EVModel[],
  posts: SeoBlogInput[],
): string {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const segments = cleanPath.replace(/^\/+/, '').split('/').filter(Boolean);
  const firstLower = (segments[0] || '').toLowerCase();
  const searchParams = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);

  const modelSlug =
    firstLower === 'ev' && segments[1]
      ? decodeURIComponent(segments[1])
      : searchParams.get('model');

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/ev', label: 'EV Bikes & Scooters' },
    { href: '/products', label: 'Fleet Catalog' },
    { href: '/comparison', label: 'Comparison' },
    { href: '/savings', label: 'Savings' },
    { href: '/range', label: 'Range' },
    { href: '/charging', label: 'Charging Cost' },
    { href: '/solar', label: 'Solar' },
    { href: '/battery', label: 'Battery' },
    { href: '/rider', label: 'Rider Profit' },
    { href: '/charging-stations', label: 'Stations' },
    { href: '/blogs', label: 'Blogs' },
    { href: '/content', label: 'FAQs' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]
    .map((l) => `<a href="${escapeHtmlAttr(l.href)}">${escapeHtmlText(l.label)}</a>`)
    .join(' · ');

  // 1. Product detail SSR view — rich, factual, strictly from stored model data
  if (modelSlug) {
    const targetLower = modelSlug.toLowerCase();
    const model = models.find(
      (m) => m.id.toLowerCase() === targetLower || (m.slug && m.slug.toLowerCase() === targetLower),
    );
    if (model) {
      const fullName = `${model.brand} ${model.model}${model.variant ? ` (${model.variant})` : ''}`.trim();
      const hasPrice = typeof model.price === 'number' && model.price > 0;
      const rangeText =
        model.rangeText ||
        (model.rangeMin || model.rangeMax
          ? model.rangeMin === model.rangeMax
            ? `${model.rangeMin} km`
            : `${model.rangeMin}-${model.rangeMax} km`
          : '');
      const chemMap: Record<string, string> = {
        lfp: 'Lithium Iron Phosphate (LFP)',
        nmc: 'Lithium NMC',
        graphene: 'Graphene',
        'lead-acid': 'Lead-Acid',
      };
      const specRows: [string, string][] = [];
      const addSpec = (label: string, val: unknown) => {
        const s = val === null || val === undefined ? '' : String(val).trim();
        if (s) specRows.push([label, s]);
      };

      if (hasPrice) addSpec('Price in Pakistan', `${model.currency || 'PKR'} ${model.price!.toLocaleString('en-PK')}`);
      addSpec('Brand', model.brand);
      addSpec('Model', model.model);
      addSpec('Variant', model.variant);
      addSpec('Category', model.category);
      addSpec('Battery Pack', model.batteryLabel || model.batteryType);
      if (model.batteryWh) addSpec('Battery Energy', `${model.batteryWh} Wh`);
      if (model.voltage && model.ampHours) addSpec('Voltage & Capacity', `${model.voltage}V / ${model.ampHours}Ah`);
      else if (model.voltage) addSpec('Voltage', `${model.voltage}V`);
      else if (model.ampHours) addSpec('Battery Capacity', `${model.ampHours}Ah`);
      addSpec('Battery Chemistry', model.chemistry ? chemMap[model.chemistry] || model.chemistry.toUpperCase() : '');
      addSpec('Motor', model.motor);
      addSpec('Range', rangeText);
      addSpec('Top Speed', model.topSpeed);
      addSpec('Charging Time', model.chargeTime);
      addSpec('Charger', model.charger);
      if (model.speedModes) addSpec('Speed Modes', `${model.speedModes} Modes`);
      addSpec('Curb Weight', model.weight);
      addSpec('Loading Capacity', model.loadingCapacity);
      addSpec('Brakes', model.brakes);
      addSpec('Suspension', model.suspension);
      addSpec('Security', model.security);
      if (typeof model.regenBraking === 'boolean') addSpec('Regenerative Braking', model.regenBraking ? 'Yes' : 'No');
      addSpec('Water Resistance', model.waterResistance);
      if (Array.isArray(model.colors) && model.colors.length > 0) addSpec('Available Colors', model.colors.join(', '));
      addSpec('Warranty', model.warranty);

      const factualSummary = buildFactualModelDescription(model);
      const specHtml = specRows
        .map(([k, v]) => `<tr><th scope="row">${escapeHtmlText(k)}</th><td>${escapeHtmlText(v)}</td></tr>`)
        .join('');

      const featuresHtml =
        Array.isArray(model.keyFeatures) && model.keyFeatures.length > 0
          ? `<section><h2>Key Features &amp; Equipment</h2><ul>${model.keyFeatures
              .filter((f) => String(f || '').trim())
              .map((f) => `<li>${escapeHtmlText(f)}</li>`)
              .join('')}</ul></section>`
          : '';

      const highlightsHtml =
        Array.isArray(model.featureHighlights) && model.featureHighlights.length > 0
          ? `<section><h2>Highlights</h2><ul>${model.featureHighlights
              .filter((h) => h && (h.title || h.description))
              .map(
                (h) =>
                  `<li><strong>${escapeHtmlText(h.title || '')}</strong>${h.description ? `: ${escapeHtmlText(h.description)}` : ''}</li>`,
              )
              .join('')}</ul></section>`
          : '';

      const extraNotes = [model.note, model.notes, model.extraFeatures]
        .map((s) => String(s || '').trim())
        .filter((s, idx, arr) => s && arr.indexOf(s) === idx);
      const notesHtml =
        extraNotes.length > 0
          ? `<section><h2>Model Notes</h2>${extraNotes.map((n) => `<p>${escapeHtmlText(n)}</p>`).join('')}</section>`
          : '';

      const related = pickRelatedModels(model, models, 4);
      const relatedLinks = related
        .map((rel) => {
          const relName = `${rel.brand} ${rel.model}${rel.variant ? ` (${rel.variant})` : ''}`.trim();
          const relPrice = rel.price ? `PKR ${rel.price.toLocaleString('en-PK')}` : '';
          const relRange = rel.rangeMin || rel.rangeMax ? `${rel.rangeMin}-${rel.rangeMax} km` : '';
          const meta = [relPrice, relRange].filter(Boolean).join(', ');
          return `<li><a href="/ev/${encodeURIComponent(rel.id)}">${escapeHtmlText(relName)}</a>${meta ? ` (${escapeHtmlText(meta)})` : ''}</li>`;
        })
        .join('');

      const headingText = `${fullName} Specifications & Overview`;
      const sourceHtml =
        model.source && /^https?:\/\//i.test(model.source)
          ? `<p>Reference source: <a href="${escapeHtmlAttr(model.source)}" rel="noopener noreferrer">${escapeHtmlText(model.sourceName || model.source)}</a></p>`
          : '';

      return `<main>
  <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/ev">Electric Bikes &amp; Scooters</a> &rsaquo; <span>${escapeHtmlText(fullName)}</span></nav>
  <article>
    <h1>${escapeHtmlText(headingText)}</h1>
    <p>${escapeHtmlText(factualSummary)}</p>
    <section><h2>Full Technical Specifications</h2><table><tbody>${specHtml}</tbody></table></section>
    ${featuresHtml}
    ${highlightsHtml}
    ${notesHtml}
    ${sourceHtml}
  </article>
  <p><a href="/ev">Browse All Electric Bikes &amp; Scooters</a> · <a href="/products">EV Fleet Catalog</a> · <a href="/comparison">Compare Electric Bikes</a> · <a href="/savings">Calculate Petrol Savings</a></p>
  <section aria-label="Related Electric Bikes"><h2>Related Electric Bikes &amp; Scooters</h2><ul>${relatedLinks}</ul></section>
</main>`;
    }
  }

  // 2. Blog article SSR view — real published article content + clickable links
  const blogSlug =
    firstLower === 'blogs' && segments[1]
      ? decodeURIComponent(segments[1])
      : searchParams.get('article');
  if (blogSlug) {
    const post = posts.find((p) => p.id.toLowerCase() === blogSlug.toLowerCase());
    if (post) {
      const h1Text = getDistinctBlogHeading(post.title, seo.title);
      const introText = post.content?.introduction || post.excerpt || '';
      const sectionsHtml = Array.isArray(post.content?.sections)
        ? post.content!.sections!
            .map((sec) => {
              const heading = sec.heading ? `<h2>${escapeHtmlText(sec.heading)}</h2>` : '';
              const bodyHtml = Array.isArray(sec.body)
                ? sec.body
                    .filter((p) => String(p || '').trim())
                    .map((p) => `<p>${renderInlineLinksHtml(p)}</p>`)
                    .join('')
                : '';
              const tableHtml =
                sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows)
                  ? `<table><thead><tr>${sec.table.headers
                      .map((h) => `<th>${escapeHtmlText(h)}</th>`)
                      .join('')}</tr></thead><tbody>${sec.table.rows
                      .map(
                        (r) =>
                          `<tr>${r.map((c) => `<td>${renderInlineLinksHtml(c)}</td>`).join('')}</tr>`,
                      )
                      .join('')}</tbody></table>`
                  : '';
              const calloutHtml = sec.callout ? `<blockquote>${renderInlineLinksHtml(sec.callout)}</blockquote>` : '';
              return `<section>${heading}${bodyHtml}${tableHtml}${calloutHtml}</section>`;
            })
            .join('')
        : '';

      const takeawaysHtml =
        Array.isArray(post.content?.takeaways) && post.content!.takeaways!.length > 0
          ? `<section><h2>Key Takeaways</h2><ul>${post.content!.takeaways!
              .filter((t) => String(t || '').trim())
              .map((t) => `<li>${renderInlineLinksHtml(t)}</li>`)
              .join('')}</ul></section>`
          : '';

      const relatedPosts = posts
        .filter((p) => p.id !== post.id)
        .slice(0, 4)
        .map((p) => `<li><a href="/blogs/${encodeURIComponent(p.id)}">${escapeHtmlText(p.title)}</a></li>`)
        .join('');

      const metaLine = [post.author, post.date, post.category].filter(Boolean).join(' · ');

      return `<main>
  <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/blogs">EV Guides &amp; Blog</a> &rsaquo; <span>${escapeHtmlText(post.title)}</span></nav>
  <article>
    <h1>${escapeHtmlText(h1Text)}</h1>
    ${metaLine ? `<p>${escapeHtmlText(metaLine)}</p>` : ''}
    ${introText ? `<p>${renderInlineLinksHtml(introText)}</p>` : ''}
    ${sectionsHtml}
    ${takeawaysHtml}
  </article>
  <p><a href="/blogs">All EV Guides</a> · <a href="/ev">Browse Electric Bikes &amp; Scooters</a> · <a href="/sitemap.xml">Sitemap</a></p>
  <section aria-label="More EV Guides"><h2>More EV Guides</h2><ul>${relatedPosts}</ul></section>
</main>`;
    }
  }

  // 3. Home, /ev, /products, tools & general pages — distinct H1 from <title>
  const tabKey = (firstLower || searchParams.get('tab') || searchParams.get('page') || 'home').toLowerCase() as SeoTabKey;
  const headingText =
    tabKey in PAGE_H1_HEADINGS ? PAGE_H1_HEADINGS[tabKey] : seo.title.replace(/\s*[|–-]\s*goinfoev\s*$/i, '').trim() || 'GoInfoEV';

  const brandCount = new Set(models.map((m) => m.brand).filter(Boolean)).size;
  const modelListItems = models
    .map((m) => {
      const fullName = `${m.brand} ${m.model}${m.variant ? ` (${m.variant})` : ''}`.trim();
      const priceText = m.price ? `PKR ${m.price.toLocaleString('en-PK')}` : '';
      return `<li><a href="/ev/${encodeURIComponent(m.id)}">${escapeHtmlText(fullName)}</a>${priceText ? ` — ${escapeHtmlText(priceText)}` : ''}</li>`;
    })
    .join('');

  const blogListItems = posts
    .map((p) => `<li><a href="/blogs/${encodeURIComponent(p.id)}">${escapeHtmlText(p.title)}</a></li>`)
    .join('');

  return `<main>
  <nav aria-label="Primary">${navLinks}</nav>
  <h1>${escapeHtmlText(headingText)}</h1>
  <p>${escapeHtmlText(seo.description)}</p>
  <p>GoInfoEV indexes ${models.length} electric bike and scooter models across ${brandCount} companies in Pakistan along with ${posts.length} published EV research guides and free calculators.</p>
  <section aria-label="Pakistan EV Fleet Catalog Links"><h2>All Electric Bikes &amp; Scooters (${models.length} Models)</h2><ul>${modelListItems}</ul></section>
  <section aria-label="EV Guides and Articles"><h2>EV Guides &amp; Articles (${posts.length} Guides)</h2><ul>${blogListItems}</ul></section>
</main>`;
}

export function injectSeoIntoHtml(html: string, seo: ResolvedSeo, ssrBodyHtml?: string): string {
  const safeTitle = escapeHtmlAttr(seo.title);
  const safeDesc = escapeHtmlAttr(seo.description);
  const safeKeywords = escapeHtmlAttr(seo.keywords);
  const safeRobots = escapeHtmlAttr(seo.robots);
  const safeCanonical = escapeHtmlAttr(seo.canonicalUrl);
  const safeOgImage = escapeHtmlAttr(seo.ogImageUrl);
  const safeOgType = escapeHtmlAttr(seo.ogType);

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(/<meta\s+name=["']?description["']?[^>]*>/i, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<meta\s+name=["']?keywords["']?[^>]*>/i, `<meta name="keywords" content="${safeKeywords}" />`)
    .replace(/<meta\s+name=["']?robots["']?[^>]*>/i, `<meta name="robots" content="${safeRobots}" />`)
    .replace(/<link\s+rel=["']?canonical["']?[^>]*>/i, `<link rel="canonical" href="${safeCanonical}" />`)
    .replace(/<meta\s+property=["']?og:type["']?[^>]*>/i, `<meta property="og:type" content="${safeOgType}" />`)
    .replace(/<meta\s+property=["']?og:title["']?[^>]*>/i, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta\s+property=["']?og:description["']?[^>]*>/i, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta\s+property=["']?og:url["']?[^>]*>/i, `<meta property="og:url" content="${safeCanonical}" />`)
    .replace(/<meta\s+property=["']?og:image["']?[^>]*>/i, `<meta property="og:image" content="${safeOgImage}" />`)
    .replace(/<meta\s+name=["']?twitter:title["']?[^>]*>/i, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta\s+name=["']?twitter:description["']?[^>]*>/i, `<meta name="twitter:description" content="${safeDesc}" />`)
    .replace(/<meta\s+name=["']?twitter:image["']?[^>]*>/i, `<meta name="twitter:image" content="${safeOgImage}" />`);

  const jsonLdScripts = seo.jsonLd
    .map(
      (schema) =>
        `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
    )
    .join('\n    ');

  if (/<script[^>]*data-seo-jsonld=["']?true["']?[^>]*>[\s\S]*?<\/script>/i.test(out)) {
    out = out.replace(/<script[^>]*data-seo-jsonld=["']?true["']?[^>]*>[\s\S]*?<\/script>/gi, jsonLdScripts);
  } else {
    out = out.replace(/<\/head>/i, `    ${jsonLdScripts}\n  </head>`);
  }

  if (ssrBodyHtml) {
    out = out.replace(/<div\s+id=["']?root["']?\s*>\s*<\/div>/i, `<div id="root">${ssrBodyHtml}</div>`);
  }

  return out;
}
