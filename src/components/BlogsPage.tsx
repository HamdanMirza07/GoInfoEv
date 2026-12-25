import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Search,
  Tag,
  Clock,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Share2,
  CheckCircle2,
  X,
  Filter,
  Check,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { TabType } from './Navbar';
import { BLOG_CATEGORIES } from '../data/allBlogPosts';
import {
  CONTENT_UPDATED_EVENT,
  fetchBlogsStateFromServer,
  mergeBlogsList,
  readLocalBlogsState,
  StoredBlogsState,
} from '../utils/contentStore';
import { UI_TRANSLATIONS } from '../data/blogTranslations';
import { renderInlineLinks } from '../utils/renderInlineLinks';
import { clampTitle, getDistinctBlogHeading } from '../seo/seoConfig';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  relatedTool: TabType;
  relatedToolLabel: string;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  coverImage?: string;
  content: {
    introduction: string;
    sections: {
      heading: string;
      body: string[];
      table?: {
        headers: string[];
        rows: string[][];
      };
      callout?: string;
      image?: string;
      imageCaption?: string;
    }[];
    takeaways: string[];
  };
}

interface BlogsPageProps {
  onNavigate: (tab: TabType) => void;
  initialArticleId?: string | null;
  onArticleChange?: (article: BlogPost | null) => void;
  initialCategory?: string;
  categoryRequestNonce?: number;
}

export const BlogsPage: React.FC<BlogsPageProps> = ({
  onNavigate,
  initialArticleId = null,
  onArticleChange,
  initialCategory,
  categoryRequestNonce,
}) => {
  const POSTS_PER_PAGE = 12;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(initialArticleId);
  const [copiedLink, setCopiedLink] = useState(false);
  const [readerFontSize, setReaderFontSize] = useState<'normal' | 'large'>('normal');
  const [currentPage, setCurrentPage] = useState<number>(() => {
    if (typeof window === 'undefined') return 1;
    const raw = Number(new URLSearchParams(window.location.search).get('page'));
    return Number.isInteger(raw) && raw >= 1 ? raw : 1;
  });
  const listingRef = React.useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      localStorage.removeItem('goinfoev_blog_language');
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (categoryRequestNonce && initialCategory) {
      setSelectedCategory(initialCategory);
      setCurrentPage(1);
      setActiveArticleId(null);
      onArticleChange?.(null);
    }
  }, [categoryRequestNonce, initialCategory, onArticleChange]);

  const [blogsState, setBlogsState] = useState<StoredBlogsState>(() => readLocalBlogsState());

  useEffect(() => {
    let active = true;
    const syncBlogs = async () => {
      const next = await fetchBlogsStateFromServer();
      if (active) setBlogsState(next);
    };
    syncBlogs();
    const onUpdated = () => {
      syncBlogs();
    };
    window.addEventListener(CONTENT_UPDATED_EVENT, onUpdated);
    return () => {
      active = false;
      window.removeEventListener(CONTENT_UPDATED_EVENT, onUpdated);
    };
  }, []);

  const articles = useMemo(() => mergeBlogsList(blogsState), [blogsState]);
  const categories = useMemo(() => {
    const base: string[] = [...BLOG_CATEGORIES];
    const seen = new Set<string>(base);
    for (const post of articles) {
      const cat = String(post.category || '').trim();
      if (cat && !seen.has(cat)) {
        seen.add(cat);
        base.push(cat);
      }
    }
    return base;
  }, [articles]);
  const getCategoryCount = (cat: string) =>
    cat === 'All' ? articles.length : articles.filter((p) => p.category === cat).length;
  const ui = UI_TRANSLATIONS.en;

  const getCategoryBadgeClass = (category: string) => {
    if (category.includes('Battery')) return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    if (category.includes('Maintenance')) return 'bg-amber-50 text-amber-800 border-amber-200';
    if (category.includes('Tariffs')) return 'bg-cyan-50 text-cyan-800 border-cyan-200';
    if (category.includes('Gig')) return 'bg-purple-50 text-purple-800 border-purple-200';
    if (category.includes('Buyer')) return 'bg-indigo-50 text-indigo-800 border-indigo-200';
    if (category.includes('Solar')) return 'bg-yellow-50 text-yellow-800 border-yellow-200';
    return 'bg-blue-50 text-blue-700 border-blue-100';
  };

  const getCategoryLabel = (cat: string) => (cat === 'All' ? 'All Guides' : cat);

  const categoryCards = [
    {
      id: 'All',
      icon: '🌟',
      title: 'All Guides',
      desc: `All ${articles.length} In-Depth Guides`,
      bgGradient: 'from-blue-50 via-indigo-50 to-blue-50 border-blue-200 text-blue-950',
      activeRing: 'ring-4 ring-blue-600 border-blue-600 bg-blue-100/90 shadow-lg scale-[1.02]',
      accentColor: 'text-blue-700',
      badgeBg: 'bg-blue-100 text-blue-800',
      count: getCategoryCount('All')
    },
    {
      id: '🔋 Battery & Chemistry',
      icon: '🔋',
      title: 'Battery & Chemistry',
      desc: 'In-Depth Tech Guides',
      bgGradient: 'from-emerald-50 via-teal-50 to-emerald-50 border-emerald-200 text-emerald-950',
      activeRing: 'ring-4 ring-emerald-600 border-emerald-600 bg-emerald-100/90 shadow-lg scale-[1.02]',
      accentColor: 'text-emerald-700',
      badgeBg: 'bg-emerald-100 text-emerald-800',
      count: getCategoryCount('🔋 Battery & Chemistry')
    },
    {
      id: '🔧 Maintenance & Repairs',
      icon: '🔧',
      title: 'Maintenance & Repairs',
      desc: 'Troubleshooting Guides',
      bgGradient: 'from-amber-50 via-orange-50 to-amber-50 border-amber-200 text-amber-950',
      activeRing: 'ring-4 ring-amber-600 border-amber-600 bg-amber-100/90 shadow-lg scale-[1.02]',
      accentColor: 'text-amber-700',
      badgeBg: 'bg-amber-100 text-amber-800',
      count: getCategoryCount('🔧 Maintenance & Repairs')
    },
    {
      id: '⚡ Tariffs & Charging',
      icon: '⚡',
      title: 'Tariffs & Charging',
      desc: 'WAPDA & K-Electric Slabs',
      bgGradient: 'from-cyan-50 via-sky-50 to-cyan-50 border-cyan-200 text-cyan-950',
      activeRing: 'ring-4 ring-cyan-600 border-cyan-600 bg-cyan-100/90 shadow-lg scale-[1.02]',
      accentColor: 'text-cyan-700',
      badgeBg: 'bg-cyan-100 text-cyan-800',
      count: getCategoryCount('⚡ Tariffs & Charging')
    },
    {
      id: '🛵 Buyer Guides',
      icon: '🛵',
      title: 'Buyer Guides',
      desc: 'Top Models & Specs Checklist',
      bgGradient: 'from-indigo-50 via-violet-50 to-indigo-50 border-indigo-200 text-indigo-950',
      activeRing: 'ring-4 ring-indigo-600 border-indigo-600 bg-indigo-100/90 shadow-lg scale-[1.02]',
      accentColor: 'text-indigo-700',
      badgeBg: 'bg-indigo-100 text-indigo-800',
      count: getCategoryCount('🛵 Buyer Guides')
    },
    {
      id: '📦 Gig Economy',
      icon: '📦',
      title: 'Gig Economy',
      desc: 'Bykea & Delivery Savings',
      bgGradient: 'from-purple-50 via-fuchsia-50 to-purple-50 border-purple-200 text-purple-950',
      activeRing: 'ring-4 ring-purple-600 border-purple-600 bg-purple-100/90 shadow-lg scale-[1.02]',
      accentColor: 'text-purple-700',
      badgeBg: 'bg-purple-100 text-purple-800',
      count: getCategoryCount('📦 Gig Economy')
    },
    {
      id: '☀️ Solar & Green',
      icon: '☀️',
      title: 'Solar & Green',
      desc: 'Zero-Cost Free Charging',
      bgGradient: 'from-yellow-50 via-amber-50 to-yellow-50 border-yellow-200 text-yellow-950',
      activeRing: 'ring-4 ring-yellow-600 border-yellow-600 bg-yellow-100/90 shadow-lg scale-[1.02]',
      accentColor: 'text-yellow-700',
      badgeBg: 'bg-yellow-100 text-yellow-800',
      count: getCategoryCount('☀️ Solar & Green')
    }
  ];

  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return articles.filter((article) => {
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        (article.seoKeywords || '').toLowerCase().includes(q) ||
        (article.author || '').toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [articles, searchQuery, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / POSTS_PER_PAGE));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);
  const pageStartIndex = (safeCurrentPage - 1) * POSTS_PER_PAGE;
  const paginatedArticles = useMemo(
    () => filteredArticles.slice(pageStartIndex, pageStartIndex + POSTS_PER_PAGE),
    [filteredArticles, pageStartIndex]
  );

  const paginationItems = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const items: (number | 'ellipsis')[] = [1];
    const start = Math.max(2, safeCurrentPage - 1);
    const end = Math.min(totalPages - 1, safeCurrentPage + 1);
    if (start > 2) items.push('ellipsis');
    for (let p = start; p <= end; p += 1) items.push(p);
    if (end < totalPages - 1) items.push('ellipsis');
    items.push(totalPages);
    return items;
  }, [safeCurrentPage, totalPages]);

  const syncPageUrl = (nextPage: number) => {
    if (typeof window === 'undefined' || activeArticleId) return;
    if (!window.location.pathname.startsWith('/blogs')) return;
    const url = new URL(window.location.href);
    if (nextPage <= 1) {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', String(nextPage));
    }
    const nextHref = `${url.pathname}${url.search}${url.hash}`;
    if (nextHref !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(window.history.state, '', nextHref);
    }
  };

  const goToPage = (page: number) => {
    const clamped = Math.min(Math.max(1, page), totalPages);
    setCurrentPage(clamped);
    syncPageUrl(clamped);
    if (listingRef.current) {
      listingRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const activeArticle = useMemo(() => {
    if (!activeArticleId) return null;
    return articles.find((a) => a.id === activeArticleId) || null;
  }, [activeArticleId, articles]);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    const sameCategory = articles.filter(
      (a) => a.id !== activeArticle.id && a.category === activeArticle.category
    );
    const others = articles.filter(
      (a) => a.id !== activeArticle.id && a.category !== activeArticle.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [activeArticle, articles]);

  useEffect(() => {
    setActiveArticleId(initialArticleId || null);
  }, [initialArticleId]);

  useEffect(() => {
    if (!activeArticleId) {
      onArticleChange?.(null);
      return;
    }
    const orig = articles.find((a) => a.id === activeArticleId) || null;
    onArticleChange?.(orig);
  }, [activeArticleId, articles, onArticleChange]);

  useEffect(() => {
    if (activeArticleId && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeArticleId]);

  const openArticle = (articleId: string) => {
    setActiveArticleId(articleId);
    if (typeof window !== 'undefined') {
      const targetUrl = `/blogs/${encodeURIComponent(articleId)}`;
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({ tab: 'blogs', articleId }, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeArticle = () => {
    setActiveArticleId(null);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== '/blogs') {
        window.history.pushState({ tab: 'blogs' }, '', '/blogs');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInternalLink = (href: string) => {
    const clean = href.replace(/\/+$/, '') || '/';
    const blogMatch = clean.match(/^\/blogs\/([^/?#]+)/i);
    if (blogMatch) {
      openArticle(decodeURIComponent(blogMatch[1]));
      return;
    }
    const evMatch = clean.match(/^\/ev\/([^/?#]+)/i);
    if (evMatch && typeof window !== 'undefined') {
      window.history.pushState({}, '', clean);
      window.dispatchEvent(new PopStateEvent('popstate'));
      return;
    }
    const tabMap: Record<string, TabType> = {
      '/': 'home',
      '/ev': 'products',
      '/products': 'products',
      '/comparison': 'comparison',
      '/savings': 'savings',
      '/range': 'range',
      '/charging': 'charging',
      '/solar': 'solar',
      '/battery': 'battery',
      '/rider': 'rider',
      '/charging-stations': 'charging-stations',
      '/blogs': 'blogs',
      '/content': 'content',
      '/about': 'about',
      '/contact': 'contact',
    };
    const pathOnly = clean.split(/[?#]/)[0];
    if (pathOnly in tabMap) {
      if (pathOnly === '/blogs') {
        closeArticle();
        return;
      }
      if (pathOnly === '/ev' && typeof window !== 'undefined') {
        window.history.pushState({}, '', href);
        window.dispatchEvent(new PopStateEvent('popstate'));
        return;
      }
      onNavigate(tabMap[pathOnly]);
      return;
    }
    if (typeof window !== 'undefined') {
      window.location.href = href;
    }
  };

  const handleShareArticle = (article: BlogPost) => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  if (activeArticle) {
    return (
      <div className="max-w-4xl mx-auto pb-16 space-y-6 animate-in fade-in duration-300">
        {/* Top Breadcrumb & Reading Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 px-4 py-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={closeArticle}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{ui.backToArticles}</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 hidden sm:inline" />
            <button
              type="button"
              onClick={() => {
                setSelectedCategory(activeArticle.category);
                closeArticle();
              }}
              className={`px-2.5 py-1 rounded-full font-bold border text-xs cursor-pointer ${getCategoryBadgeClass(activeArticle.category)}`}
            >
              {activeArticle.category}
            </button>
            <span className="text-slate-400 hidden sm:inline">•</span>
            <span className="text-slate-500 font-medium inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{activeArticle.readTime}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {copiedLink && (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                {ui.copiedNotice}
              </span>
            )}

            <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl gap-1">
              <button
                type="button"
                onClick={() => setReaderFontSize('normal')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg cursor-pointer ${
                  readerFontSize === 'normal' ? 'bg-white shadow-xs text-blue-700' : 'text-slate-600'
                }`}
                title="Normal Font Size"
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setReaderFontSize('large')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg cursor-pointer ${
                  readerFontSize === 'large' ? 'bg-white shadow-xs text-blue-700' : 'text-slate-600'
                }`}
                title="Large Font Size"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleShareArticle(activeArticle)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
              title={ui.shareBtn}
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{ui.shareBtn}</span>
            </button>
          </div>
        </div>

        {/* Full Blog Article */}
        <article
          className={`bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8 text-slate-800 ${
            readerFontSize === 'large' ? 'text-base leading-relaxed' : 'text-sm sm:text-[15px] leading-relaxed'
          }`}
        >
          {/* Article Title & Meta */}
          <header className="space-y-4">
            <h1 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
              {getDistinctBlogHeading(activeArticle.title, clampTitle(activeArticle.seoTitle || activeArticle.title))}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {activeArticle.excerpt}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500 border-t border-slate-100">
              <span>
                {ui.authorLabel}: <strong className="text-slate-800">{activeArticle.author}</strong>
              </span>
              <span>•</span>
              <span>{activeArticle.date}</span>
              <span>•</span>
              <span>{activeArticle.readTime}</span>
            </div>
          </header>

          {/* HD Uncropped Hero Image */}
          {activeArticle.coverImage && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-2 sm:p-4 flex items-center justify-center overflow-hidden">
              <img
                src={activeArticle.coverImage}
                alt={activeArticle.title}
                className="w-full h-auto max-h-[580px] object-contain rounded-xl mx-auto"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          )}

          {/* Infographic At-a-Glance Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Topic</div>
              <div className="text-xs sm:text-sm font-black text-slate-900 mt-1 truncate">
                {activeArticle.category}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Reading Time</div>
              <div className="text-xs sm:text-sm font-black text-emerald-950 mt-1">
                {activeArticle.readTime}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-200">
              <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Sections &amp; Tables</div>
              <div className="text-xs sm:text-sm font-black text-blue-950 mt-1">
                {activeArticle.content.sections.length} Sections •{' '}
                {activeArticle.content.sections.filter((s) => Boolean(s.table)).length} Tables
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800">Key Takeaways</div>
              <div className="text-xs sm:text-sm font-black text-amber-950 mt-1">
                {activeArticle.content.takeaways.length} Action Points
              </div>
            </div>
          </div>

          {/* Intro Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-blue-50/80 border border-blue-200 border-l-4 border-l-blue-600 text-slate-800 leading-relaxed">
            {renderInlineLinks(activeArticle.content.introduction, handleInternalLink)}
          </div>

          {/* Article Sections */}
          <div className="space-y-9">
            {activeArticle.content.sections.map((sec, idx) => {
              const sectionNumber = String(idx + 1).padStart(2, '0');
              const tableMaxByCol = sec.table
                ? sec.table.headers.map((_, cIdx) => {
                    if (cIdx === 0) return 0;
                    const nums = sec.table!.rows
                      .map((r) => parseFloat(String(r[cIdx] || '').replace(/[^0-9.-]/g, '')))
                      .filter((n) => Number.isFinite(n) && n > 0);
                    return nums.length >= 2 ? Math.max(...nums) : 0;
                  })
                : [];

              return (
                <section
                  key={idx}
                  className="space-y-4 pt-2 border-t border-slate-100 first:border-t-0 first:pt-0"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-600 text-white text-xs font-black shrink-0 mt-0.5 shadow-xs">
                      {sectionNumber}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-snug">
                      {sec.heading}
                    </h2>
                  </div>

                  {sec.image && (
                    <figure className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3 sm:p-4 space-y-2">
                      <img
                        src={sec.image}
                        alt={sec.imageCaption || sec.heading}
                        className="w-full h-auto max-h-[500px] object-contain rounded-xl mx-auto"
                        loading="lazy"
                      />
                      {sec.imageCaption && (
                        <figcaption className="text-center text-xs font-semibold text-slate-500">
                          {sec.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {sec.body.length > 0 && (
                    <div className="space-y-3">
                      {sec.body.map((p, pIdx) => {
                        const trimmed = p.trim();
                        if (trimmed.startsWith('• ') || trimmed.startsWith('- ')) {
                          const bulletText = trimmed.replace(/^[•-]\s+/, '');
                          return (
                            <div
                              key={pIdx}
                              className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80 text-slate-800"
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span className="leading-relaxed font-medium">
                                {renderInlineLinks(bulletText, handleInternalLink)}
                              </span>
                            </div>
                          );
                        }
                        return (
                          <p key={pIdx} className="text-slate-700 leading-relaxed">
                            {renderInlineLinks(p, handleInternalLink)}
                          </p>
                        );
                      })}
                    </div>
                  )}

                  {sec.table && (
                    <div className="my-5 rounded-2xl border border-slate-200 overflow-hidden shadow-xs bg-white">
                      <div className="px-4 py-2.5 bg-slate-900 text-white text-xs font-bold flex items-center justify-between">
                        <span>Data Infographic &amp; Comparison Table</span>
                        <span className="text-emerald-300 font-semibold">
                          {sec.table.rows.length} Rows
                        </span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs sm:text-sm border-collapse">
                          <thead>
                            <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                              {sec.table.headers.map((h, hIdx) => (
                                <th key={hIdx} className="p-3.5 text-left">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {sec.table.rows.map((row, rIdx) => (
                              <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}>
                                {row.map((cell, cIdx) => {
                                  const colMax = tableMaxByCol[cIdx] || 0;
                                  const numVal = parseFloat(String(cell || '').replace(/[^0-9.-]/g, ''));
                                  const showBar =
                                    colMax > 0 &&
                                    Number.isFinite(numVal) &&
                                    numVal > 0 &&
                                    String(cell).length <= 18;
                                  const pct = showBar ? Math.min(100, Math.round((numVal / colMax) * 100)) : 0;

                                  return (
                                    <td
                                      key={cIdx}
                                      className={`p-3.5 text-left ${
                                        cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-800 font-medium'
                                      }`}
                                    >
                                      <div>{renderInlineLinks(cell, handleInternalLink)}</div>
                                      {showBar && (
                                        <progress
                                          value={pct}
                                          max={100}
                                          aria-label={`${cell} proportion`}
                                          className="mt-1.5 block h-1.5 w-24 rounded-full overflow-hidden appearance-none bg-slate-200 [&::-webkit-progress-bar]:bg-slate-200 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-value]:bg-emerald-600 [&::-webkit-progress-value]:rounded-full [&::-moz-progress-bar]:bg-emerald-600 [&::-moz-progress-bar]:rounded-full"
                                        />
                                      )}
                                    </td>
                                  );
                                })}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {sec.callout && (
                    <div className="p-4 sm:p-5 rounded-xl bg-amber-50 border border-amber-200 border-l-4 border-l-amber-500 text-amber-950 text-xs sm:text-sm font-medium flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{renderInlineLinks(sec.callout, handleInternalLink)}</span>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Key Takeaways */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              <span>{ui.takeawaysTitle}</span>
            </div>
            <ul className="space-y-2.5 text-slate-200">
              {activeArticle.content.takeaways.map((point, ptIdx) => (
                <li key={ptIdx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>{renderInlineLinks(point, handleInternalLink)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Launch Related Calculator */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-0.5 text-left">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                Calculate For Your Setup
              </div>
              <div className="text-sm sm:text-base font-black">
                Want to run the exact math for your electric vehicle?
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                const tool = activeArticle.relatedTool;
                setActiveArticleId(null);
                onNavigate(tool);
              }}
              className="px-4 py-2.5 rounded-xl bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs sm:text-sm transition-all shadow-md cursor-pointer shrink-0"
            >
              {activeArticle.relatedToolLabel}
            </button>
          </div>
        </article>

        {/* Related Articles & Bottom Navigation */}
        {relatedArticles.length > 0 && (
          <section className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                More EV Guides to Explore
              </h3>
              <button
                type="button"
                onClick={closeArticle}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A36A] hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{ui.backToArticles}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.id}
                  onClick={() => openArticle(rel.id)}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 p-4 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3 group"
                >
                  <div className="space-y-2.5">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full font-bold border text-[10px] ${getCategoryBadgeClass(rel.category)}`}
                    >
                      {rel.category}
                    </span>
                    {rel.coverImage && (
                      <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-50/70 p-1.5">
                        <img
                          src={rel.coverImage}
                          alt={rel.title}
                          className="w-full h-36 object-contain"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <h4 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 leading-snug line-clamp-2">
                      {rel.title}
                    </h4>
                  </div>
                  <div className="text-xs font-bold text-blue-600 inline-flex items-center gap-1">
                    <span>{ui.readArticle}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* HERO BANNER */}
      <section className="relative overflow-hidden rounded-3xl bg-[#F5F8F6] border border-slate-200/90 text-[#071B2B] p-6 sm:p-10 shadow-xs">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#16A36A]/12 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-[#F0B429]/12 blur-3xl pointer-events-none"></div>

        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200/90 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[#071B2B] text-xs font-bold w-fit shadow-xs">
            <BookOpen className="w-3.5 h-3.5 text-[#16A36A]" />
            <span>{ui.badge}</span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[#16A36A] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#16A36A]" />
            <span>{articles.length} Research Guides Available</span>
          </span>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="relative z-10 max-w-3xl space-y-4 pt-6 text-left">
          <h1 className="font-black tracking-tight text-[#071B2B] text-3xl sm:text-4xl lg:text-5xl leading-tight">
            <span>{ui.heroTitle} </span>
            <span className="text-[#16A36A]">{ui.heroHighlight}</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
            {ui.heroSubtitle}
          </p>
        </div>

        {/* Search Input Box */}
        <div className="relative z-10 mt-8 pt-6 border-t border-slate-200/90 space-y-3">
          <div className="relative max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 left-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
                syncPageUrl(1);
              }}
              placeholder={ui.searchPlaceholder}
              className="w-full py-2.5 pl-10 pr-4 rounded-2xl bg-white border border-slate-300 text-slate-800 placeholder-slate-400 text-xs sm:text-sm focus:ring-2 focus:ring-[#16A36A] focus:outline-none shadow-xs font-medium"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCurrentPage(1);
                  syncPageUrl(1);
                }}
                className="absolute top-1/2 -translate-y-1/2 right-3 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* BLOG CATEGORIES SECTION (7 CATEGORIES) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-blue-100 text-blue-700">
                <Tag className="w-4 h-4" />
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Blog Categories
              </h2>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                7 Categories / {articles.length} Guides
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Click any category below to filter in-depth editorial guides:
            </p>
          </div>

          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setCurrentPage(1);
                syncPageUrl(1);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#16A36A] hover:bg-[#138a59] text-white font-bold text-xs shadow-sm transition-all cursor-pointer w-fit"
            >
              <X className="w-3.5 h-3.5" />
              <span>Show All {articles.length} Guides</span>
            </button>
          )}
        </div>

        {/* 7 Interactive Category Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {categoryCards.map((card) => {
            const isSelected = selectedCategory === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(card.id);
                  setCurrentPage(1);
                  syncPageUrl(1);
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer group relative flex flex-col justify-between ${
                  isSelected
                    ? `${card.activeRing} bg-gradient-to-br ${card.bgGradient}`
                    : `bg-gradient-to-br ${card.bgGradient} hover:border-blue-400 hover:shadow-md hover:-translate-y-0.5`
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span className="text-2xl p-1 rounded-xl bg-white/80 shadow-xs border border-slate-100">
                      {card.icon}
                    </span>
                    {isSelected ? (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-black px-2 py-0.5 rounded-full bg-slate-950 text-white shadow-xs">
                        <Check className="w-2.5 h-2.5 text-emerald-400" />
                        <span>Active</span>
                      </span>
                    ) : (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${card.badgeBg}`}>
                        {card.count}
                      </span>
                    )}
                  </div>

                  <div className="font-black text-xs text-slate-900 group-hover:text-blue-700 leading-snug">
                    {card.title}
                  </div>
                </div>

                <div className={`text-[11px] font-semibold mt-2.5 pt-2 border-t border-slate-200/60 ${card.accentColor}`}>
                  {card.desc}
                </div>
              </button>
            );
          })}
        </div>

        {/* Quick Horizontal Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Quick Filter:</span>
          </span>
          {categories.map((cat) => {
            const count = getCategoryCount(cat);
            const isSelected = selectedCategory === cat;
            const label = getCategoryLabel(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                  syncPageUrl(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#16A36A] text-white shadow-md shadow-[#16A36A]/30 ring-2 ring-[#16A36A]/40'
                    : 'bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-200 shadow-2xs'
                }`}
              >
                <span>{label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                    isSelected ? 'bg-emerald-950/60 text-emerald-100' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ARTICLES LISTING */}
      <section ref={listingRef} className="space-y-6 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>{ui.articlesCount}</span>
              <span className="text-xs px-2.5 py-0.5 bg-blue-100 text-blue-800 rounded-full font-black">
                {filteredArticles.length}
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {filteredArticles.length > 0 ? (
                <>
                  Showing{' '}
                  <span className="font-bold text-slate-800">
                    {pageStartIndex + 1}–{Math.min(pageStartIndex + POSTS_PER_PAGE, filteredArticles.length)}
                  </span>{' '}
                  of <span className="font-bold text-slate-800">{filteredArticles.length}</span>{' '}
                  • {ui.showingCategory}:{' '}
                  <span className="font-bold text-slate-800">{getCategoryLabel(selectedCategory)}</span>
                </>
              ) : (
                <>
                  {ui.showingCategory}:{' '}
                  <span className="font-bold text-slate-800">{getCategoryLabel(selectedCategory)}</span>
                </>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {totalPages > 1 && (
              <span className="text-xs font-semibold text-slate-500">
                Page {safeCurrentPage} of {totalPages}
              </span>
            )}
            {copiedLink && (
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full animate-in fade-in">
                {ui.copiedNotice}
              </span>
            )}
          </div>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3">
            <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="font-bold text-slate-700">No articles matched your query</h3>
            <p className="text-xs text-slate-500">Try searching for broader terms like "battery", "solar", or "tariff".</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setCurrentPage(1);
                syncPageUrl(1);
              }}
              className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs hover:bg-blue-100 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedArticles.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-3xl border border-slate-200/90 hover:border-blue-300 p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between text-xs gap-2">
                      <span className={`px-2.5 py-1 rounded-full font-bold border text-[11px] truncate ${getCategoryBadgeClass(article.category)}`}>
                        {article.category}
                      </span>
                      <span className="text-slate-400 flex items-center gap-1 text-[11px] shrink-0">
                        <Clock className="w-3 h-3" />
                        <span>{article.readTime}</span>
                      </span>
                    </div>

                    <a
                      href={`/blogs/${encodeURIComponent(article.id)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openArticle(article.id);
                      }}
                      className="block overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/60 p-2 cursor-pointer"
                    >
                      {article.coverImage ? (
                        <img
                          src={article.coverImage}
                          alt={article.title}
                          className="w-full h-52 object-contain group-hover:scale-[1.02] transition-transform duration-300"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-52 rounded-xl bg-gradient-to-br from-[#F5F8F6] via-emerald-50 to-slate-100 flex flex-col items-center justify-center gap-2 text-[#16A36A] px-4 text-center">
                          <BookOpen className="w-9 h-9 opacity-80" />
                          <span className="text-[11px] font-bold text-slate-600 line-clamp-2">
                            {article.category}
                          </span>
                        </div>
                      )}
                    </a>

                    <h3 className="font-black text-slate-900 group-hover:text-blue-600 transition-colors text-lg leading-snug">
                      <a
                        href={`/blogs/${encodeURIComponent(article.id)}`}
                        onClick={(e) => {
                          e.preventDefault();
                          openArticle(article.id);
                        }}
                        className="block"
                      >
                        {article.title}
                      </a>
                    </h3>

                    <p className="text-slate-600 line-clamp-3 text-xs leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-400 text-[11px] font-medium">{article.date}</span>

                    <a
                      href={`/blogs/${encodeURIComponent(article.id)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openArticle(article.id);
                      }}
                      className="inline-flex items-center gap-1.5 font-bold text-blue-600 group-hover:text-blue-700 cursor-pointer"
                    >
                      <span>{ui.readArticle}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <nav
                aria-label="Blog pagination"
                className="flex flex-wrap items-center justify-center gap-2 pt-4"
              >
                <button
                  type="button"
                  onClick={() => goToPage(safeCurrentPage - 1)}
                  disabled={safeCurrentPage <= 1}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                {paginationItems.map((item, idx) =>
                  item === 'ellipsis' ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="px-2 text-xs font-bold text-slate-400 select-none"
                    >
                      ...
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => goToPage(item)}
                      aria-current={item === safeCurrentPage ? 'page' : undefined}
                      className={`min-w-[36px] h-9 px-3 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        item === safeCurrentPage
                          ? 'bg-[#16A36A] text-white shadow-sm shadow-[#16A36A]/30'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => goToPage(safeCurrentPage + 1)}
                  disabled={safeCurrentPage >= totalPages}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </nav>
            )}
          </>
        )}
      </section>
    </div>
  );
};
