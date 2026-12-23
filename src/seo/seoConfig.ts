import type { EVModel } from '../data/evModels';

export type SeoTabKey =
  | 'home'
  | 'ev'
  | 'charging-stations'
  | 'products'
  | 'comparison'
  | 'range'
  | 'charging'
  | 'battery'
  | 'savings'
  | 'solar'
  | 'rider'
  | 'blogs'
  | 'content'
  | 'about'
  | 'contact'
  | 'admin'
  | 'user-dashboard';

export interface SeoBlogFaqItem {
  q?: string;
  a?: string;
  question?: string;
  answer?: string;
}

export interface SeoBlogSectionInput {
  heading?: string;
  body?: string[];
  table?: {
    headers?: string[];
    rows?: string[][];
  };
  callout?: string;
}

export interface SeoBlogInput {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  coverImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  datePublished?: string;
  dateModified?: string;
  updatedAt?: string;
  faqs?: SeoBlogFaqItem[];
  faq?: SeoBlogFaqItem[];
  content?: {
    introduction?: string;
    sections?: SeoBlogSectionInput[];
    takeaways?: string[];
    faqs?: SeoBlogFaqItem[];
    faq?: SeoBlogFaqItem[];
  };
}

export const PAGE_H1_HEADINGS: Record<SeoTabKey, string> = {
  home: 'Electric Vehicle Calculators, Range & Fleet Guide for Pakistan',
  ev: 'Browse Electric Bikes & Scooters in Pakistan',
  products: 'Pakistan Electric Vehicle Fleet Catalog & Specifications',
  comparison: 'Compare Electric Bikes & Scooters Side-by-Side',
  range: 'Real-World EV Range & Speed Estimator',
  charging: 'EV Charging Cost & Electricity Tariff Calculator',
  battery: 'EV Battery Health & State of Health (SOH) Tracker',
  savings: 'EV vs Petrol Savings & Payback Calculator',
  solar: 'Solar EV Charging & Panel Sizing Calculator',
  rider: 'Delivery & Gig Rider EV Profit Calculator',
  'charging-stations': 'EV Charging Stations & Dealership Directory',
  blogs: 'EV Guides, Battery Tips & Market Insights',
  content: 'EV Buyer Checklists, Battery Chemistry & FAQs',
  about: 'About the GoInfoEV Research Platform',
  contact: 'Contact GoInfoEV Support & Partnerships',
  admin: 'GoInfoEV Platform Administration',
  'user-dashboard': 'Account & Subscription Overview',
};

const MONTH_NAME_MAP: Record<string, string> = {
  jan: '01', january: '01',
  feb: '02', february: '02',
  mar: '03', march: '03',
  apr: '04', april: '04',
  may: '05',
  jun: '06', june: '06',
  jul: '07', july: '07',
  aug: '08', august: '08',
  sep: '09', sept: '09', september: '09',
  oct: '10', october: '10',
  nov: '11', november: '11',
  dec: '12', december: '12',
};

export function parseDateToIso(raw?: string): string | undefined {
  const s = String(raw || '').trim();
  if (!s) return undefined;

  // Already YYYY-MM-DD or full ISO timestamp
  const isoMatch = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    if (Number(m) >= 1 && Number(m) <= 12 && Number(d) >= 1 && Number(d) <= 31) {
      return `${y}-${m}-${d}`;
    }
  }

  // "15 Dec 2026" or "Dec 15, 2026"
  const dmyMatch = s.match(/^(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})$/);
  if (dmyMatch) {
    const month = MONTH_NAME_MAP[dmyMatch[2].toLowerCase()];
    if (month) {
      const day = dmyMatch[1].padStart(2, '0');
      return `${dmyMatch[3]}-${month}-${day}`;
    }
  }
  const mdyMatch = s.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (mdyMatch) {
    const month = MONTH_NAME_MAP[mdyMatch[1].toLowerCase()];
    if (month) {
      const day = mdyMatch[2].padStart(2, '0');
      return `${mdyMatch[3]}-${month}-${day}`;
    }
  }

  // "Dec 2026" or "December 2026"
  const myMatch = s.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (myMatch) {
    const month = MONTH_NAME_MAP[myMatch[1].toLowerCase()];
    if (month) {
      return `${myMatch[2]}-${month}-01`;
    }
  }

  const parsed = Date.parse(s);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString().split('T')[0];
  }

  return undefined;
}

function cleanPlainTextForSchema(raw?: string): string {
  return String(raw || '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractBlogFaqs(post: SeoBlogInput): { question: string; answer: string }[] {
  const results: { question: string; answer: string }[] = [];
  const seen = new Set<string>();

  const pushPair = (qRaw?: string, aRaw?: string) => {
    const question = cleanPlainTextForSchema(qRaw);
    const answer = cleanPlainTextForSchema(aRaw);
    if (question.length < 4 || answer.length < 4) return;
    const key = question.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    results.push({ question, answer });
  };

  // 1. Explicit FAQ arrays on post or post.content
  const explicitLists = [post.faqs, post.faq, post.content?.faqs, post.content?.faq];
  for (const list of explicitLists) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (!item || typeof item !== 'object') continue;
      pushPair(item.question ?? item.q, item.answer ?? item.a);
    }
  }

  if (results.length > 0) return results;

  // 2. Fallback: parse FAQ sections inside post.content.sections when heading clearly indicates FAQs
  const sections = Array.isArray(post.content?.sections) ? post.content!.sections! : [];
  for (const sec of sections) {
    const heading = String(sec?.heading || '').trim();
    if (!/\b(faq|faqs|frequently asked questions)\b/i.test(heading)) continue;

    // Table-based FAQs (2 columns: Question | Answer)
    if (sec.table && Array.isArray(sec.table.rows)) {
      for (const row of sec.table.rows) {
        if (Array.isArray(row) && row.length >= 2) {
          const qText = cleanPlainTextForSchema(row[0]);
          if (qText.includes('?')) {
            pushPair(qText, row[1]);
          }
        }
      }
    }

    // Body-based FAQs ("Q: ... / A: ..." or question ending with "?" followed by answer line)
    const body = Array.isArray(sec.body) ? sec.body : [];
    for (let i = 0; i < body.length; i += 1) {
      const line = String(body[i] || '').trim();
      if (!line) continue;

      const inlineQA = line.match(/^Q[:.)]\s*(.+?)\s+(?:A[:.)])\s*(.+)$/i);
      if (inlineQA) {
        pushPair(inlineQA[1], inlineQA[2]);
        continue;
      }

      const qOnly = line.match(/^(?:Q[:.)]\s*)?([^?]+\?)\s*(.+)?$/i);
      if (qOnly) {
        const question = qOnly[1].replace(/^[*_\s]+|[*_\s]+$/g, '');
        let answer = (qOnly[2] || '').replace(/^A[:.)]\s*/i, '').trim();
        if (!answer && i + 1 < body.length) {
          const nextLine = String(body[i + 1] || '').trim();
          if (nextLine && !nextLine.endsWith('?')) {
            answer = nextLine.replace(/^A[:.)]\s*/i, '').trim();
            i += 1;
          }
        }
        if (answer) pushPair(question, answer);
      }
    }
  }

  return results;
}

export function getDistinctBlogHeading(articleTitle: string, pageTitle: string): string {
  const cleanArticle = String(articleTitle || '').replace(/\s+/g, ' ').trim();
  const cleanPage = String(pageTitle || '').replace(/\s+/g, ' ').trim();
  if (!cleanArticle) return 'EV Guide & Research Article';
  if (cleanArticle.toLowerCase() !== cleanPage.toLowerCase()) {
    return cleanArticle;
  }
  const withoutBrand = cleanArticle.replace(/\s*[|–-]\s*goinfoev\s*$/i, '').trim();
  if (withoutBrand && withoutBrand.toLowerCase() !== cleanPage.toLowerCase()) {
    return withoutBrand;
  }
  return `${cleanArticle} — Full Guide`;
}

function pruneEmptySchema<T>(value: T): T | undefined {
  if (value === null || value === undefined) return undefined;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return (trimmed ? trimmed : undefined) as T | undefined;
  }
  if (Array.isArray(value)) {
    const filtered = value
      .map((item) => pruneEmptySchema(item))
      .filter((item) => item !== undefined);
    return (filtered.length > 0 ? filtered : undefined) as T | undefined;
  }
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      const cleaned = pruneEmptySchema(v);
      if (cleaned !== undefined) {
        out[k] = cleaned;
      }
    }
    return (Object.keys(out).length > 0 ? out : undefined) as T | undefined;
  }
  return value;
}

export interface SeoPayload {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  robots: string;
  ogType: 'website' | 'article' | 'product';
  ogImagePath?: string;
  jsonLd: Record<string, unknown>[];
}

export interface ResolvedSeo extends SeoPayload {
  canonicalUrl: string;
  ogImageUrl: string;
  siteName: string;
}

export const SITE_NAME = 'GoInfoEV';
export const CANONICAL_ORIGIN = 'https://goinfoev.orinexai.com';
export const DEFAULT_OG_IMAGE_PATH = '/og-image.jpg';

export function resolveOgImageUrl(rawPath: string | undefined, origin: string): string {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, '');
  const trimmed = (rawPath || '').trim();
  if (!trimmed || trimmed.startsWith('data:')) {
    return `${cleanOrigin}${DEFAULT_OG_IMAGE_PATH}`;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const prefixed = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${cleanOrigin}${prefixed}`;
}

export function clampTitle(raw: string, suffix = ' | GoInfoEV'): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  const full = /goinfoev/i.test(clean) ? clean : `${clean}${suffix}`;
  if (full.length <= 68) return full;
  const maxBase = Math.max(20, 68 - suffix.length - 1);
  return `${clean.slice(0, maxBase).trim()}…${suffix}`;
}

export function clampProductTitle(fullName: string): string {
  const cleanName = fullName.replace(/\s+/g, ' ').trim();
  const withYear = `${cleanName} Price in Pakistan 2026 | GoInfoEV`;
  if (withYear.length <= 72) return withYear;
  const withoutYear = `${cleanName} Price in Pakistan | GoInfoEV`;
  if (withoutYear.length <= 72) return withoutYear;
  const suffix = ' Price in Pakistan | GoInfoEV';
  const maxBase = Math.max(16, 72 - suffix.length - 1);
  return `${cleanName.slice(0, maxBase).trim()}…${suffix}`;
}

export function clampDescription(raw: string, fallbackTail = ' Explore specs and free EV tools on GoInfoEV.'): string {
  let clean = raw.replace(/\s+/g, ' ').trim();
  if (clean.length < 120) {
    clean = `${clean}${fallbackTail}`.replace(/\s+/g, ' ').trim();
  }
  if (clean.length <= 165) return clean;
  return `${clean.slice(0, 162).trimEnd()}...`;
}

export const HOME_FAQS = [
  {
    q: 'How much does it cost to charge an electric bike per 100 km in Pakistan and globally?',
    a: 'A typical 2.2 kWh electric bike or scooter uses about 2.4 to 2.6 kWh from the wall for 80 to 100 km of real-world riding. In Pakistan (at Rs 35–55/unit), a full charge costs Rs 85–145; globally (at $0.15/kWh), it costs roughly $0.38 per 100 km—around 75% to 85% cheaper than petrol.',
  },
  {
    q: 'Which EV battery chemistry is best for hot climates: LFP, NMC, or Graphene?',
    a: 'Lithium Iron Phosphate (LiFePO4 / LFP) is the top choice for 40°C–48°C summer climates in Pakistan, the Middle East, and South Asia, delivering 2,500–4,000 cycles (6–9 years) with superior thermal stability compared to Graphene (800–1,200 cycles) and NMC (1,200–1,800 cycles).',
  },
  {
    q: 'How much monthly money can delivery riders save by switching from a 70cc petrol bike to an EV?',
    a: 'Riding 1,500 to 2,500 km per month on a 70cc or 125cc petrol motorcycle typically costs Rs 10,500 to Rs 18,000 in fuel plus Rs 1,500–2,500 in engine oil and tuning. Switching to an electric two-wheeler cuts monthly energy costs by 75%+, often paying back the vehicle price in 12 to 20 months.',
  },
  {
    q: 'Can I charge an electric scooter or EV motorcycle directly from home solar panels?',
    a: 'Yes. A 1 kW to 3 kW solar PV setup with a pure sine wave inverter easily covers daily 2–3 kWh electric bike charging, enabling near-zero running cost via daytime solar charging or net-metering.',
  },
];

export function buildFaqJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildBaseSchemas(origin: string): Record<string, unknown>[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'GoInfoEV – EV Calculators & Fleet Analytics',
      url: origin,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      inLanguage: ['en', 'ur'],
      description:
        'Compare 200+ electric bikes & scooters, estimate real-world EV range, charging costs, petrol fuel savings, solar sizing, and battery health.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'GoInfoEV',
      url: origin,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${origin}/products?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'GoInfoEV',
      url: origin,
      logo: `${origin}${DEFAULT_OG_IMAGE_PATH}`,
      email: 'Hamdan7394@gmail.com',
      areaServed: ['PK', 'Global'],
    },
  ];
}

export const STATIC_ROUTE_SEO: Record<SeoTabKey, Omit<SeoPayload, 'jsonLd'> & { appCategory?: string }> = {
  home: {
    title: 'GoInfoEV – EV Calculators, Range & Fleet Guide Pakistan 2026',
    description:
      'Compare 200+ EV bikes & scooters in Pakistan and worldwide. Calculate EV vs petrol savings, charging costs, range & solar sizing free.',
    keywords:
      'GoInfoEV, electric bike price in Pakistan, EV vs petrol savings calculator, EV charging cost calculator, EV range estimator, solar EV charging, LFP electric scooter',
    canonicalPath: '/',
    robots: 'index, follow',
    ogType: 'website',
  },
  ev: {
    title: 'Electric Bikes & Scooters Price in Pakistan 2026 | GoInfoEV',
    description:
      'Browse 200+ electric bikes and scooters in Pakistan with 2026 prices, real-world range, top speed, LFP & graphene battery specs on GoInfoEV.',
    keywords:
      'electric bikes Pakistan 2026, electric scooter prices Pakistan, Crown Electric, Evee, YADEA, REVOO, VLEKTRA, MS Jaguar, Jolta EV',
    canonicalPath: '/ev',
    robots: 'index, follow',
    ogType: 'website',
  },
  products: {
    title: 'EV Bikes & Scooters Catalog | 2026 Specs & Prices – GoInfoEV',
    description:
      'Browse 200+ electric bikes and scooters with verified prices, LFP & graphene battery specs, real-world range, top speed, and motor power on GoInfoEV.',
    keywords:
      'Pakistan EV bikes catalog, Crown Electric scooter price, VLEKTRA price, MS Jaguar EV, YADEA Pakistan, REVOO electric bike, Jolta EV, OKLA electric scooter, Metro EV',
    canonicalPath: '/products',
    robots: 'index, follow',
    ogType: 'website',
  },
  comparison: {
    title: 'Compare Electric Bikes Side-by-Side | GoInfoEV',
    description:
      'Compare electric scooters and EV motorcycles side-by-side by price, battery kWh, range, top speed, motor wattage, and monthly petrol fuel savings.',
    keywords:
      'compare electric bikes, EV scooter comparison tool, Crown vs Yadea, Vlektra vs MS Jaguar, electric motorcycle spec comparison',
    canonicalPath: '/comparison',
    robots: 'index, follow',
    ogType: 'website',
  },
  range: {
    title: 'EV Range Estimator – Real-World Distance | GoInfoEV',
    description:
      'Estimate real-world electric bike and scooter range by speed, rider weight, terrain, and temperature for Pakistan and global EV riders.',
    keywords:
      'EV range calculator, electric scooter range estimator, real world EV mileage calculator, battery Wh to km calculator',
    canonicalPath: '/range',
    robots: 'index, follow',
    ogType: 'website',
    appCategory: 'UtilitiesApplication',
  },
  charging: {
    title: 'EV Charging Cost Calculator – kWh & Tariffs | GoInfoEV',
    description:
      'Calculate electric vehicle charging cost per kWh, full charge price, and monthly bill across WAPDA, K-Electric, and global electricity tariffs.',
    keywords:
      'EV charging cost calculator, WAPDA EV charging bill, K-Electric slab EV cost, kWh to charging cost calculator, electric scooter electricity cost',
    canonicalPath: '/charging',
    robots: 'index, follow',
    ogType: 'website',
    appCategory: 'FinanceApplication',
  },
  battery: {
    title: 'EV Battery Health & SOH Tracker | LFP & NMC | GoInfoEV',
    description:
      'Track EV battery State of Health (SOH), cycle life, and thermal degradation for LFP, NMC, and graphene batteries to maximize battery lifespan.',
    keywords:
      'EV battery health tracker, battery SOH calculator, LFP vs graphene battery life, EV battery degradation estimator',
    canonicalPath: '/battery',
    robots: 'index, follow',
    ogType: 'website',
    appCategory: 'UtilitiesApplication',
  },
  savings: {
    title: 'EV vs Petrol & Gas Savings Calculator | GoInfoEV',
    description:
      'Calculate monthly and yearly EV vs petrol savings, ROI payback period, and CO2 reduction for daily commuters and fleets worldwide.',
    keywords:
      'EV vs petrol calculator, electric vs gas bike savings, EV ROI payback calculator, petrol savings electric scooter Pakistan global',
    canonicalPath: '/savings',
    robots: 'index, follow',
    ogType: 'website',
    appCategory: 'FinanceApplication',
  },
  solar: {
    title: 'Solar EV Charging & Panel Calculator | GoInfoEV',
    description:
      'Size solar panels, inverter capacity, and battery backup for zero-cost daily EV charging at home with net-metering and off-grid support.',
    keywords:
      'solar EV charging calculator, solar panel size for electric bike, net metering EV charging, zero cost solar scooter charging',
    canonicalPath: '/solar',
    robots: 'index, follow',
    ogType: 'website',
    appCategory: 'UtilitiesApplication',
  },
  rider: {
    title: 'Delivery & Gig Rider EV Profit Calculator | GoInfoEV',
    description:
      'Calculate daily and monthly net profit for Bykea, InDrive, Foodpanda, and global delivery riders switching from petrol to electric bikes.',
    keywords:
      'Bykea electric bike profit calculator, Foodpanda EV rider earnings, InDrive EV savings, delivery rider electric scooter ROI',
    canonicalPath: '/rider',
    robots: 'index, follow',
    ogType: 'website',
    appCategory: 'BusinessApplication',
  },
  'charging-stations': {
    title: 'EV Charging Stations & Showrooms Map | GoInfoEV',
    description:
      'Locate electric vehicle charging stations, battery swap hubs, and verified EV dealerships across Karachi, Lahore, Islamabad, and nearby hubs.',
    keywords:
      'EV charging stations Pakistan, electric bike showrooms Karachi Lahore Islamabad, EV battery swap stations map',
    canonicalPath: '/charging-stations',
    robots: 'index, follow',
    ogType: 'website',
  },
  blogs: {
    title: 'EV Guides, Battery Tips & News Blog | GoInfoEV',
    description:
      'Read expert EV guides in English on LFP batteries, electricity tariffs, solar charging, maintenance, and Pakistan EV market news.',
    keywords:
      'EV blog Pakistan, electric scooter maintenance guides, LFP battery tips, NEPRA EV tariff guides, electric bike buyer guides',
    canonicalPath: '/blogs',
    robots: 'index, follow',
    ogType: 'website',
  },
  content: {
    title: 'EV Battery, Wiring & Buyer FAQs Guide | GoInfoEV',
    description:
      'Explore EV battery chemistry comparisons, maintenance checklists, registration rules, and detailed EV FAQs for electric bike buyers worldwide.',
    keywords:
      'EV buyer checklist, electric bike FAQs, LFP vs graphene comparison, EV wiring safety, electric scooter registration Pakistan',
    canonicalPath: '/content',
    robots: 'index, follow',
    ogType: 'website',
  },
  about: {
    title: 'About GoInfoEV – EV Analytics & Research Platform',
    description:
      'Learn how GoInfoEV helps daily commuters, fleet owners, and global EV buyers make smart electric mobility decisions with calibrated tools.',
    keywords: 'about GoInfoEV, Hamdan Mirza, OrinexAI EV research, Pakistan electric mobility analytics',
    canonicalPath: '/about',
    robots: 'index, follow',
    ogType: 'website',
  },
  contact: {
    title: 'Contact GoInfoEV – EV Inquiries & Partnerships',
    description:
      'Contact the GoInfoEV team for EV dealership listings, fleet analytics, technical support, sponsored placements, and partnership inquiries.',
    keywords: 'contact GoInfoEV, EV dealership listing Pakistan, EV advertising partnerships',
    canonicalPath: '/contact',
    robots: 'index, follow',
    ogType: 'website',
  },
  admin: {
    title: 'Admin Portal – GoInfoEV Platform Management',
    description:
      'Internal GoInfoEV platform administration portal for managing EV catalog models, user subscriptions, and system configuration settings.',
    keywords: 'GoInfoEV admin',
    canonicalPath: '/admin',
    robots: 'noindex, nofollow',
    ogType: 'website',
  },
  'user-dashboard': {
    title: 'My EV Account & Subscription Dashboard | GoInfoEV',
    description:
      'View your GoInfoEV account status, remaining free calculator runs, subscription activation details, and recent EV simulation activity.',
    keywords: 'GoInfoEV account dashboard',
    canonicalPath: '/user-dashboard',
    robots: 'noindex, nofollow',
    ogType: 'website',
  },
};

export function buildModelSeo(model: EVModel, origin: string): SeoPayload {
  const fullName = `${model.brand} ${model.model}${model.variant ? ` (${model.variant})` : ''}`.trim();
  const title = clampProductTitle(fullName);
  const hasPrice = typeof model.price === 'number' && model.price > 0;
  const priceText = hasPrice ? `PKR ${model.price!.toLocaleString('en-PK')}` : 'Price on request';
  const hasRange = Boolean(model.rangeMin || model.rangeMax);
  const rangeText = hasRange
    ? model.rangeMin === model.rangeMax
      ? `${model.rangeMin} km`
      : `${model.rangeMin}-${model.rangeMax} km`
    : '';
  const speedText = String(model.topSpeed || '').trim();
  const cleanSpeedForMeta = speedText.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  const cleanMotorForMeta = String(model.motor || '').replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  const chemLabel =
    model.chemistry === 'lfp'
      ? 'Lithium LFP'
      : model.chemistry === 'graphene'
      ? 'Graphene'
      : model.chemistry === 'nmc'
      ? 'Lithium NMC'
      : model.chemistry === 'lead-acid'
      ? 'Lead-Acid'
      : '';
  const battParts = [
    model.voltage ? `${model.voltage}V` : '',
    model.ampHours ? `${model.ampHours}Ah` : '',
    chemLabel,
    model.batteryWh ? `(${model.batteryWh}Wh)` : '',
  ].filter(Boolean);
  const shortBatt = battParts.join(' ');
  const rawDesc = [
    `${fullName} price in Pakistan: ${priceText}.`,
    rangeText ? `Range ${rangeText}.` : '',
    cleanSpeedForMeta ? `Top speed ${cleanSpeedForMeta}.` : '',
    shortBatt ? `Battery ${shortBatt}.` : '',
    cleanMotorForMeta ? `Motor ${cleanMotorForMeta}.` : '',
  ]
    .filter(Boolean)
    .join(' ');
  const description = clampDescription(rawDesc, ' Full specs on GoInfoEV.');
  const canonicalPath = `/ev/${encodeURIComponent(model.id)}`;

  const additionalProperty = [
    model.batteryWh && model.batteryLabel
      ? { '@type': 'PropertyValue', name: 'Battery Capacity', value: `${model.batteryWh} Wh (${model.batteryLabel})` }
      : model.batteryWh
      ? { '@type': 'PropertyValue', name: 'Battery Capacity', value: `${model.batteryWh} Wh` }
      : null,
    model.chemistry ? { '@type': 'PropertyValue', name: 'Battery Chemistry', value: model.chemistry.toUpperCase() } : null,
    rangeText ? { '@type': 'PropertyValue', name: 'Range', value: rangeText } : null,
    model.motor ? { '@type': 'PropertyValue', name: 'Motor Power', value: model.motor } : null,
    speedText ? { '@type': 'PropertyValue', name: 'Top Speed', value: speedText } : null,
    model.chargeTime ? { '@type': 'PropertyValue', name: 'Charge Time', value: model.chargeTime } : null,
    model.warranty ? { '@type': 'PropertyValue', name: 'Warranty', value: model.warranty } : null,
  ].filter((p): p is { '@type': string; name: string; value: string } => Boolean(p && p.value.trim()));

  const productSchema = pruneEmptySchema<Record<string, unknown>>({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: fullName,
    brand: model.brand
      ? {
          '@type': 'Brand',
          name: model.brand,
        }
      : undefined,
    category: model.category || 'Electric Two-Wheeler',
    description,
    url: `${origin}${canonicalPath}`,
    image: resolveOgImageUrl(model.image, origin),
    additionalProperty: additionalProperty.length > 0 ? additionalProperty : undefined,
    offers: hasPrice
      ? {
          '@type': 'Offer',
          priceCurrency: model.currency || 'PKR',
          price: model.price,
          availability: 'https://schema.org/InStock',
          url: `${origin}${canonicalPath}`,
        }
      : undefined,
  });

  return {
    title,
    description,
    keywords: [
      fullName,
      `${fullName} price in Pakistan`,
      model.brand ? `${model.brand} EV price Pakistan` : '',
      model.model ? `${model.model} range specs` : '',
      model.batteryType ? `${model.batteryType} electric bike` : '',
    ]
      .filter(Boolean)
      .join(', '),
    canonicalPath,
    robots: 'index, follow',
    ogType: 'product',
    ogImagePath: model.image,
    jsonLd: productSchema ? [productSchema] : [],
  };
}

export function buildBlogSeo(post: SeoBlogInput, origin: string): SeoPayload {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, '');
  const title = clampTitle(post.seoTitle || post.title);
  const description = clampDescription(post.seoDescription || post.excerpt);
  const keywords =
    post.seoKeywords?.trim() ||
    [post.category, post.title, 'GoInfoEV guides', 'electric vehicle tips'].filter(Boolean).join(', ');
  const canonicalPath = `/blogs/${encodeURIComponent(post.id)}`;
  const canonicalUrl = `${cleanOrigin}${canonicalPath}`;

  const rawHeadline = cleanPlainTextForSchema(post.seoTitle || post.title);
  const headline = rawHeadline.length > 110 ? `${rawHeadline.slice(0, 107).trimEnd()}...` : rawHeadline;
  const schemaDescription = cleanPlainTextForSchema(post.seoDescription || post.excerpt);
  const authorName = String(post.author || '').trim() || 'GoInfoEV Editorial Team';
  const isOrgAuthor = /\b(team|editorial|goinfoev|staff|research)\b/i.test(authorName);
  const publishedIso =
    parseDateToIso(post.datePublished) ||
    parseDateToIso(post.date) ||
    parseDateToIso(post.updatedAt);
  const modifiedIso =
    parseDateToIso(post.dateModified) ||
    parseDateToIso(post.updatedAt) ||
    publishedIso;
  const imageUrl = resolveOgImageUrl(post.coverImage, cleanOrigin);
  const sectionText = cleanPlainTextForSchema(post.category);

  const articleSchema = pruneEmptySchema<Record<string, unknown>>({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline,
    description: schemaDescription,
    image: imageUrl ? [imageUrl] : undefined,
    datePublished: publishedIso,
    dateModified: modifiedIso,
    author: {
      '@type': isOrgAuthor ? 'Organization' : 'Person',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'GoInfoEV',
      logo: {
        '@type': 'ImageObject',
        url: `${cleanOrigin}${DEFAULT_OG_IMAGE_PATH}`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    url: canonicalUrl,
    articleSection: sectionText || undefined,
    keywords: post.seoKeywords?.trim() || undefined,
    inLanguage: 'en',
  });

  const schemas: Record<string, unknown>[] = [];
  if (articleSchema) schemas.push(articleSchema);

  const faqPairs = extractBlogFaqs(post);
  if (faqPairs.length > 0) {
    const faqSchema = pruneEmptySchema<Record<string, unknown>>({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqPairs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
    if (faqSchema) schemas.push(faqSchema);
  }

  return {
    title,
    description,
    keywords,
    canonicalPath,
    robots: 'index, follow',
    ogType: 'article',
    ogImagePath: post.coverImage,
    jsonLd: schemas,
  };
}

export function buildTabSeo(tab: SeoTabKey, origin: string): SeoPayload {
  const config = STATIC_ROUTE_SEO[tab] || STATIC_ROUTE_SEO.home;
  const schemas: Record<string, unknown>[] = [];

  if (tab === 'home') {
    schemas.push(...buildBaseSchemas(origin), buildFaqJsonLd());
  } else if (tab === 'content') {
    schemas.push(buildFaqJsonLd());
  } else if (config.appCategory) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: config.title,
      url: `${origin}${config.canonicalPath}`,
      applicationCategory: config.appCategory,
      operatingSystem: 'All',
      description: config.description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    });
  } else {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: config.title,
      url: `${origin}${config.canonicalPath}`,
      description: config.description,
    });
  }

  return {
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    canonicalPath: config.canonicalPath,
    robots: config.robots,
    ogType: config.ogType,
    jsonLd: schemas,
  };
}

export function resolveSeoForPath(
  pathname: string,
  search: string,
  origin: string,
  models: EVModel[],
  posts: SeoBlogInput[],
): ResolvedSeo {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, '');
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const segments = cleanPath.replace(/^\/+/, '').split('/').filter(Boolean);
  const searchParams = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);

  let payload: SeoPayload | null = null;

  // 1. Check /ev/:modelId or /products?model=:modelId
  const firstLower = (segments[0] || '').toLowerCase();
  const modelSlug =
    firstLower === 'ev' && segments[1]
      ? decodeURIComponent(segments[1])
      : searchParams.get('model');

  if (modelSlug) {
    const targetLower = modelSlug.toLowerCase();
    const foundModel = models.find(
      (m) => m.id.toLowerCase() === targetLower || (m.slug && m.slug.toLowerCase() === targetLower),
    );
    if (foundModel) {
      payload = buildModelSeo(foundModel, cleanOrigin);
    } else if (firstLower === 'ev') {
      payload = {
        title: `EV Model Specifications | GoInfoEV`,
        description: STATIC_ROUTE_SEO.ev.description,
        keywords: STATIC_ROUTE_SEO.ev.keywords,
        canonicalPath: `/ev/${encodeURIComponent(modelSlug)}`,
        robots: 'noindex, follow',
        ogType: 'website',
        jsonLd: [],
      };
    }
  }

  // 2. Check /ev index route
  if (!payload && firstLower === 'ev' && !segments[1]) {
    payload = buildTabSeo('ev', cleanOrigin);
  }

  // 3. Check /blogs/:articleId or /blogs?article=:articleId
  if (!payload) {
    const blogSlug =
      firstLower === 'blogs' && segments[1]
        ? decodeURIComponent(segments[1])
        : searchParams.get('article');

    if (blogSlug) {
      const foundPost = posts.find((p) => p.id.toLowerCase() === blogSlug.toLowerCase());
      if (foundPost) {
        payload = buildBlogSeo(foundPost, cleanOrigin);
      } else if (firstLower === 'blogs') {
        payload = {
          title: `EV Guide Not Found | GoInfoEV`,
          description: STATIC_ROUTE_SEO.blogs.description,
          keywords: STATIC_ROUTE_SEO.blogs.keywords,
          canonicalPath: `/blogs/${encodeURIComponent(blogSlug)}`,
          robots: 'noindex, follow',
          ogType: 'article',
          jsonLd: [],
        };
      }
    }
  }

  // 4. Static tab route or self-referencing fallback (never canonical non-home routes to '/')
  if (!payload) {
    const candidate = (firstLower || searchParams.get('tab') || searchParams.get('page') || 'home').toLowerCase();
    if (candidate in STATIC_ROUTE_SEO) {
      payload = buildTabSeo(candidate as SeoTabKey, cleanOrigin);
    } else if (cleanPath === '/') {
      payload = buildTabSeo('home', cleanOrigin);
    } else {
      const base = buildTabSeo('home', cleanOrigin);
      payload = {
        ...base,
        title: `${segments.join(' ')} | GoInfoEV`,
        canonicalPath: cleanPath,
        robots: 'noindex, follow',
      };
    }
  }

  return {
    ...payload,
    canonicalUrl: `${cleanOrigin}${payload.canonicalPath}`,
    ogImageUrl: resolveOgImageUrl(payload.ogImagePath, cleanOrigin),
    siteName: SITE_NAME,
  };
}
