import type { EVModel } from '../data/evModels';
import {
  CANONICAL_ORIGIN,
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
    { href: '/comparison', label: 'Side-by-Side Comparison' },
    { href: '/savings', label: 'EV vs Petrol Savings' },
    { href: '/range', label: 'Range Estimator' },
    { href: '/charging', label: 'Charging Cost' },
    { href: '/solar', label: 'Solar EV Calculator' },
    { href: '/battery', label: 'Battery Health' },
    { href: '/rider', label: 'Rider Profit' },
    { href: '/charging-stations', label: 'Charging Stations' },
    { href: '/blogs', label: 'EV Guides & Blog' },
    { href: '/content', label: 'FAQs & Checklists' },
    { href: '/about', label: 'About GoInfoEV' },
    { href: '/contact', label: 'Contact' },
  ]
    .map((l) => `<a href="${escapeHtmlAttr(l.href)}">${escapeHtmlText(l.label)}</a>`)
    .join(' · ');

  // 1. Product detail SSR view
  if (modelSlug) {
    const targetLower = modelSlug.toLowerCase();
    const model = models.find(
      (m) => m.id.toLowerCase() === targetLower || (m.slug && m.slug.toLowerCase() === targetLower),
    );
    if (model) {
      const fullName = `${model.brand} ${model.model}${model.variant ? ` (${model.variant})` : ''}`.trim();
      const priceText = model.price ? `PKR ${model.price.toLocaleString('en-PK')}` : 'Price on request';
      const rangeText = model.rangeMin === model.rangeMax ? `${model.rangeMin} km` : `${model.rangeMin}-${model.rangeMax} km`;
      const related = pickRelatedModels(model, models, 4);
      const relatedLinks = related
        .map((rel) => {
          const relName = `${rel.brand} ${rel.model}${rel.variant ? ` (${rel.variant})` : ''}`.trim();
          const relPrice = rel.price ? `PKR ${rel.price.toLocaleString('en-PK')}` : 'Contact showroom';
          return `<li><a href="/ev/${encodeURIComponent(rel.id)}">${escapeHtmlText(relName)} — ${escapeHtmlText(relPrice)}</a></li>`;
        })
        .join('');

      return `<main style="max-width:960px;margin:0 auto;padding:24px;font-family:Manrope,sans-serif;color:#071B2B">
  <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/ev">Electric Bikes &amp; Scooters (/ev)</a> &rsaquo; <span>${escapeHtmlText(fullName)}</span></nav>
  <h1>${escapeHtmlText(fullName)} Price in Pakistan 2026 &amp; Full Specs</h1>
  <p>${escapeHtmlText(seo.description)}</p>
  <dl>
    <dt>Price in Pakistan</dt><dd>${escapeHtmlText(priceText)}</dd>
    <dt>Brand</dt><dd>${escapeHtmlText(model.brand)}</dd>
    <dt>Battery</dt><dd>${escapeHtmlText(`${model.batteryLabel} (${model.batteryWh} Wh)`)}</dd>
    <dt>Range</dt><dd>${escapeHtmlText(rangeText)}</dd>
    <dt>Top Speed</dt><dd>${escapeHtmlText(model.topSpeed)}</dd>
    <dt>Motor</dt><dd>${escapeHtmlText(model.motor)}</dd>
    <dt>Charge Time</dt><dd>${escapeHtmlText(model.chargeTime)}</dd>
  </dl>
  <p><a href="/ev">Browse All Electric Bikes &amp; Scooters</a> | <a href="/products">Open EV Fleet Catalog</a> | <a href="/comparison">Compare Electric Bikes</a></p>
  <section aria-label="Related Electric Bikes">
    <h2>Related Electric Bikes &amp; Scooters</h2>
    <ul>${relatedLinks}</ul>
  </section>
</main>`;
    }
  }

  // 2. Blog article SSR view
  const blogSlug =
    firstLower === 'blogs' && segments[1]
      ? decodeURIComponent(segments[1])
      : searchParams.get('article');
  if (blogSlug) {
    const post = posts.find((p) => p.id.toLowerCase() === blogSlug.toLowerCase());
    if (post) {
      const relatedPosts = posts
        .filter((p) => p.id !== post.id)
        .slice(0, 4)
        .map((p) => `<li><a href="/blogs/${encodeURIComponent(p.id)}">${escapeHtmlText(p.title)}</a></li>`)
        .join('');
      return `<main style="max-width:960px;margin:0 auto;padding:24px;font-family:Manrope,sans-serif;color:#071B2B">
  <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/blogs">EV Guides &amp; Blog</a> &rsaquo; <span>${escapeHtmlText(post.title)}</span></nav>
  <h1>${escapeHtmlText(post.title)}</h1>
  <p>${escapeHtmlText(post.excerpt)}</p>
  <p><a href="/blogs">All EV Guides</a> | <a href="/ev">Browse Electric Bikes &amp; Scooters</a></p>
  <section aria-label="More EV Guides">
    <h2>More EV Guides</h2>
    <ul>${relatedPosts}</ul>
  </section>
</main>`;
    }
  }

  // 3. Home, /ev, /products, and general pages: include full crawlable product links & blog links
  const modelListItems = models
    .map((m) => {
      const fullName = `${m.brand} ${m.model}${m.variant ? ` (${m.variant})` : ''}`.trim();
      const priceText = m.price ? `PKR ${m.price.toLocaleString('en-PK')}` : 'Contact showroom';
      return `<li><a href="/ev/${encodeURIComponent(m.id)}">${escapeHtmlText(fullName)} — ${escapeHtmlText(priceText)}</a></li>`;
    })
    .join('');

  const blogListItems = posts
    .map((p) => `<li><a href="/blogs/${encodeURIComponent(p.id)}">${escapeHtmlText(p.title)}</a></li>`)
    .join('');

  return `<main style="max-width:960px;margin:0 auto;padding:24px;font-family:Manrope,sans-serif;color:#071B2B">
  <nav aria-label="Primary">${navLinks}</nav>
  <h1>${escapeHtmlText(seo.title)}</h1>
  <p>${escapeHtmlText(seo.description)}</p>
  <section aria-label="Pakistan EV Fleet Catalog Links">
    <h2>All Electric Bikes &amp; Scooters (${models.length} Models)</h2>
    <ul>${modelListItems}</ul>
  </section>
  <section aria-label="EV Guides and Articles">
    <h2>EV Guides &amp; Articles (${posts.length} Guides)</h2>
    <ul>${blogListItems}</ul>
  </section>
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
    .map((schema) => `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(schema)}</script>`)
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
