import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Navbar, TabType, CatalogFilterPreset, GuideTabType } from './components/Navbar';
import { HomeOverview } from './components/HomeOverview';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { SubscriptionProvider } from './context/SubscriptionContext';
import { CatalogProvider } from './context/CatalogContext';
import { SubscriptionModal } from './components/SubscriptionModal';
import { CalculatorGuard } from './components/CalculatorGuard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { OfflineIndicator } from './components/OfflineIndicator';

const ProductsCatalog = lazy(() => import('./components/ProductsCatalog').then((m) => ({ default: m.ProductsCatalog })));
const RangeEstimator = lazy(() => import('./components/RangeEstimator').then((m) => ({ default: m.RangeEstimator })));
const ChargingCostCalculator = lazy(() => import('./components/ChargingCostCalculator').then((m) => ({ default: m.ChargingCostCalculator })));
const BatteryHealthTracker = lazy(() => import('./components/BatteryHealthTracker').then((m) => ({ default: m.BatteryHealthTracker })));
const SavingsCalculator = lazy(() => import('./components/SavingsCalculator').then((m) => ({ default: m.SavingsCalculator })));
const SolarCalculator = lazy(() => import('./components/SolarCalculator').then((m) => ({ default: m.SolarCalculator })));
const RiderProfitCalculator = lazy(() => import('./components/RiderProfitCalculator').then((m) => ({ default: m.RiderProfitCalculator })));
const ProductComparison = lazy(() => import('./components/ProductComparison').then((m) => ({ default: m.ProductComparison })));
const AboutPage = lazy(() => import('./components/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./components/ContactPage').then((m) => ({ default: m.ContactPage })));
const BlogsPage = lazy(() => import('./components/BlogsPage').then((m) => ({ default: m.BlogsPage })));
const ContentGuidePage = lazy(() => import('./components/ContentGuidePage').then((m) => ({ default: m.ContentGuidePage })));
const ChargingStationsFinder = lazy(() => import('./components/ChargingStationsFinder').then((m) => ({ default: m.ChargingStationsFinder })));
const AdminDashboard = lazy(() => import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard })));
const UserDashboard = lazy(() => import('./components/UserDashboard').then((m) => ({ default: m.UserDashboard })));
import { SeoHead } from './components/SeoHead';
import {
  VisitorLeadModal,
  VISITOR_LEAD_DISMISSED_SESSION_KEY,
  VISITOR_LEAD_STORAGE_KEY,
} from './components/VisitorLeadModal';
import type { EVModel } from './data/evModels';
import type { BlogPost } from './components/BlogsPage';

interface ParsedRouteState {
  tab: TabType;
  modelId?: string;
  articleId?: string;
  searchQuery?: string;
  catalogBase?: '/ev' | '/products';
}

function parseRouteFromWindow(): ParsedRouteState {
  if (typeof window === 'undefined') return { tab: 'home' };
  const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const segments = rawPath.split('/').filter(Boolean);
  const firstSegment = (segments[0] || '').toLowerCase();
  const secondSegment = segments[1] ? decodeURIComponent(segments[1]) : undefined;

  const hash = window.location.hash.replace(/^#+/, '').toLowerCase();
  const searchParams = new URLSearchParams(window.location.search);
  const paramTab = (searchParams.get('tab') || searchParams.get('page') || '').toLowerCase();
  const paramModel = searchParams.get('model') || undefined;
  const paramArticle = searchParams.get('article') || undefined;
  const paramQuery = searchParams.get('q') || undefined;

  const validTabs: TabType[] = [
    'home', 'charging-stations', 'products', 'comparison', 'range', 'charging',
    'battery', 'savings', 'solar', 'rider', 'blogs', 'content', 'about', 'contact',
    'admin', 'user-dashboard'
  ];

  if (firstSegment === 'ev') {
    if (secondSegment) {
      return { tab: 'products', modelId: secondSegment, catalogBase: '/ev' };
    }
    return { tab: 'products', searchQuery: paramQuery, catalogBase: '/ev' };
  }
  if (firstSegment === 'blogs' && secondSegment) {
    return { tab: 'blogs', articleId: secondSegment };
  }
  if (firstSegment === 'admin' || hash === 'admin' || paramTab === 'admin') {
    return { tab: 'admin' };
  }
  if (validTabs.includes(firstSegment as TabType)) {
    return {
      tab: firstSegment as TabType,
      modelId: firstSegment === 'products' ? paramModel : undefined,
      articleId: firstSegment === 'blogs' ? paramArticle : undefined,
      searchQuery: firstSegment === 'products' ? paramQuery : undefined,
      catalogBase: firstSegment === 'products' ? '/products' : undefined,
    };
  }
  if (validTabs.includes(hash as TabType)) return { tab: hash as TabType };
  if (validTabs.includes(paramTab as TabType)) return { tab: paramTab as TabType };
  return { tab: 'home' };
}

export default function App() {
  const initialRoute = parseRouteFromWindow();
  const [activeTab, setActiveTab] = useState<TabType>(initialRoute.tab);
  const [catalogBasePath, setCatalogBasePath] = useState<'/ev' | '/products'>(initialRoute.catalogBase || '/products');
  const [activeModelId, setActiveModelId] = useState<string>(initialRoute.modelId || 'crown-electric-flash-electric-bike');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(initialRoute.articleId || null);
  const [activeSeoModel, setActiveSeoModel] = useState<EVModel | null>(null);
  const [activeSeoArticle, setActiveSeoArticle] = useState<BlogPost | null>(null);
  const [catalogRequest, setCatalogRequest] = useState<{
    modelId?: string;
    searchQuery?: string;
    filters?: CatalogFilterPreset | null;
    nonce: number;
  } | null>(() =>
    initialRoute.modelId || initialRoute.searchQuery
      ? {
          modelId: initialRoute.modelId,
          searchQuery: initialRoute.searchQuery,
          nonce: Date.now(),
        }
      : null
  );
  const [guideRequest, setGuideRequest] = useState<{ tab: GuideTabType; nonce: number } | null>(null);
  const [blogCategoryRequest, setBlogCategoryRequest] = useState<{ category: string; nonce: number } | null>(null);
  const [comparisonRequest, setComparisonRequest] = useState<{ modelId?: string; nonce: number } | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [visitorLeadOpen, setVisitorLeadOpen] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (initialRoute.tab === 'admin' || initialRoute.tab === 'user-dashboard') return;

    const ua = navigator.userAgent || '';
    if (
      navigator.webdriver ||
      /bot|crawler|spider|googlebot|bingbot|yandex|baiduspider|lighthouse|headless/i.test(ua)
    ) {
      return;
    }

    try {
      if (localStorage.getItem(VISITOR_LEAD_STORAGE_KEY)) return;
      if (sessionStorage.getItem(VISITOR_LEAD_DISMISSED_SESSION_KEY) === '1') return;
    } catch {
      // Proceed if storage access fails
    }

    const timer = window.setTimeout(() => {
      setVisitorLeadOpen(true);
    }, 850);

    return () => window.clearTimeout(timer);
  }, []);

  const handleCloseVisitorLead = (reason: 'dismissed' | 'submitted' = 'dismissed') => {
    setVisitorLeadOpen(false);
    if (reason === 'dismissed') {
      try {
        sessionStorage.setItem(VISITOR_LEAD_DISMISSED_SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
    }
  };

  // Sync tab changes with browser URL
  const handleNavigateWithScroll = (tab: TabType, explicitCatalogPath?: '/ev' | '/products') => {
    setActiveTab(tab);
    if (tab !== 'products') {
      setActiveSeoModel(null);
    } else if (explicitCatalogPath) {
      setCatalogBasePath(explicitCatalogPath);
    }
    if (tab !== 'blogs') {
      setActiveArticleId(null);
      setActiveSeoArticle(null);
    }
    if (typeof window !== 'undefined') {
      const targetUrl =
        tab === 'home'
          ? '/'
          : tab === 'products' && explicitCatalogPath
          ? explicitCatalogPath
          : `/${tab}`;
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({ tab }, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectModelForTool = (modelId: string, tool: TabType) => {
    setActiveModelId(modelId);
    if (tool === 'comparison') {
      setComparisonRequest({ modelId, nonce: Date.now() });
    }
    handleNavigateWithScroll(tool);
  };

  const handleSelectModelFromSearch = (modelId: string, tool?: TabType) => {
    setActiveModelId(modelId);
    if (tool && tool !== 'products') {
      if (tool === 'comparison') {
        setComparisonRequest({ modelId, nonce: Date.now() });
      }
      handleNavigateWithScroll(tool);
    } else {
      setCatalogRequest({ modelId, nonce: Date.now() });
      setActiveTab('products');
      if (typeof window !== 'undefined') {
        const targetUrl = `/ev/${encodeURIComponent(modelId)}`;
        if (window.location.pathname !== targetUrl) {
          window.history.pushState({ tab: 'products', modelId }, '', targetUrl);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleSearchCatalog = (query: string) => {
    setCatalogRequest({ searchQuery: query, filters: null, nonce: Date.now() });
    handleNavigateWithScroll('products');
  };

  const handleSelectCatalogFilter = (filters: CatalogFilterPreset) => {
    setCatalogRequest({ filters, nonce: Date.now() });
    handleNavigateWithScroll('products');
  };

  const handleSelectGuideTab = (guideTab: GuideTabType) => {
    setGuideRequest({ tab: guideTab, nonce: Date.now() });
    handleNavigateWithScroll('content');
  };

  const handleSelectBlogCategory = (category: string) => {
    setBlogCategoryRequest({ category, nonce: Date.now() });
    handleNavigateWithScroll('blogs');
  };

  // Listen to browser Back/Forward & direct URL changes
  useEffect(() => {
    const handleUrlChange = () => {
      const parsed = parseRouteFromWindow();
      setActiveTab(parsed.tab);
      if (parsed.tab === 'products') {
        if (parsed.catalogBase) {
          setCatalogBasePath(parsed.catalogBase);
        }
        if (parsed.modelId || parsed.searchQuery) {
          setCatalogRequest({
            modelId: parsed.modelId,
            searchQuery: parsed.searchQuery,
            nonce: Date.now(),
          });
        } else {
          setActiveSeoModel(null);
        }
      } else {
        setActiveSeoModel(null);
      }

      if (parsed.tab === 'blogs') {
        setActiveArticleId(parsed.articleId || null);
        if (!parsed.articleId) setActiveSeoArticle(null);
      } else {
        setActiveArticleId(null);
        setActiveSeoArticle(null);
      }
    };

    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  return (
    <CatalogProvider>
      <SubscriptionProvider>
        <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#F5F8F6] text-[#071B2B] font-sans flex flex-col selection:bg-[#16A36A] selection:text-white">
        <SeoHead
          activeTab={activeTab}
          activeModel={activeSeoModel}
          activeArticle={activeSeoArticle}
          catalogBasePath={catalogBasePath}
        />
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}
        {/* Top Navbar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={handleNavigateWithScroll}
          onSelectModelFromSearch={handleSelectModelFromSearch}
          onSearchCatalog={handleSearchCatalog}
          onSelectCatalogFilter={handleSelectCatalogFilter}
          onSelectGuideTab={handleSelectGuideTab}
          onSelectBlogCategory={handleSelectBlogCategory}
        />

        {/* Main Page Container */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 lg:pb-0">
          <Suspense
            fallback={
              <div className="min-h-[45vh] flex items-center justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-[#16A36A] animate-spin" aria-label="Loading page" />
              </div>
            }
          >
          {activeTab === 'home' && (
            <HomeOverview
              onNavigate={handleNavigateWithScroll}
              onSelectModelForTool={handleSelectModelForTool}
              onOpenModel={(modelId) => handleSelectModelFromSearch(modelId)}
            />
          )}

          {activeTab === 'charging-stations' && (
            <ChargingStationsFinder onContactClick={() => handleNavigateWithScroll('contact')} />
          )}

          {activeTab === 'products' && (
            <ProductsCatalog
              onSelectModelForTool={handleSelectModelForTool}
              onNavigateToEv={() => handleNavigateWithScroll('products', '/ev')}
              initialModelId={catalogRequest?.modelId}
              initialSearchQuery={catalogRequest?.searchQuery}
              initialFilters={catalogRequest?.filters}
              requestNonce={catalogRequest?.nonce}
              onModelModalChange={setActiveSeoModel}
            />
          )}

          {activeTab === 'range' && (
            <CalculatorGuard toolName="Real-World Range & Speed Estimator">
              <RangeEstimator initialModelId={activeModelId} />
            </CalculatorGuard>
          )}

          {activeTab === 'charging' && (
            <CalculatorGuard toolName="Charging Cost & WAPDA Tariff Slab Calculator">
              <ChargingCostCalculator initialModelId={activeModelId} />
            </CalculatorGuard>
          )}

          {activeTab === 'battery' && (
            <CalculatorGuard toolName="Battery SOH Health & Degradation Tracker">
              <BatteryHealthTracker initialModelId={activeModelId} />
            </CalculatorGuard>
          )}

          {activeTab === 'savings' && (
            <CalculatorGuard toolName="EV vs Petrol Fuel Savings & Payback Calculator">
              <SavingsCalculator initialModelId={activeModelId} />
            </CalculatorGuard>
          )}

          {activeTab === 'solar' && (
            <CalculatorGuard toolName="Solar Panel Sizing & Zero-Cost EV Charging">
              <SolarCalculator initialModelId={activeModelId} />
            </CalculatorGuard>
          )}

          {activeTab === 'rider' && (
            <CalculatorGuard toolName="Delivery & Gig Rider Profit Calculator">
              <RiderProfitCalculator />
            </CalculatorGuard>
          )}

          {activeTab === 'comparison' && (
            <ErrorBoundary fallbackTitle="EV Comparison Tool Error">
              <CalculatorGuard toolName="EV Side-by-Side Comparison Matrix">
                <ProductComparison
                  onSelectModelForTool={handleSelectModelForTool}
                  initialModelId={comparisonRequest?.modelId}
                  requestNonce={comparisonRequest?.nonce}
                />
              </CalculatorGuard>
            </ErrorBoundary>
          )}

          {activeTab === 'about' && (
            <AboutPage onNavigate={handleNavigateWithScroll} />
          )}

          {activeTab === 'contact' && (
            <ContactPage onNavigate={handleNavigateWithScroll} />
          )}

          {activeTab === 'blogs' && (
            <BlogsPage
              onNavigate={handleNavigateWithScroll}
              initialArticleId={activeArticleId}
              onArticleChange={setActiveSeoArticle}
              initialCategory={blogCategoryRequest?.category}
              categoryRequestNonce={blogCategoryRequest?.nonce}
            />
          )}

          {activeTab === 'content' && (
            <ContentGuidePage
              onNavigate={handleNavigateWithScroll}
              initialGuideTab={guideRequest?.tab}
              requestNonce={guideRequest?.nonce}
            />
          )}

          {activeTab === 'admin' && (
            <ErrorBoundary fallbackTitle="Admin Portal Error">
              <AdminDashboard />
            </ErrorBoundary>
          )}

          {activeTab === 'user-dashboard' && (
            <UserDashboard onNavigate={handleNavigateWithScroll} />
          )}
          </Suspense>
        </main>

        {/* Global Subscription Modal */}
        <SubscriptionModal />

        {/* Visitor Name & WhatsApp Lead Capture Modal */}
        <VisitorLeadModal
          isOpen={visitorLeadOpen && activeTab !== 'admin' && activeTab !== 'user-dashboard'}
          onClose={handleCloseVisitorLead}
        />

        {/* AI Bot Assistant Widget (Accessible across all views) */}
        {/* <AIBotAssistant onNavigate={handleNavigateWithScroll} /> */}

        {/* Fixed Mobile Bottom Navigation Bar (< lg screen breakpoint) */}
        <MobileBottomNav activeTab={activeTab} setActiveTab={handleNavigateWithScroll} />

        {/* Footer */}
        <Footer
          onNavigate={handleNavigateWithScroll}
          onOpenWhatsAppForm={() => setVisitorLeadOpen(true)}
        />

        {/* Offline Connectivity Status Badge */}
        <OfflineIndicator />
      </div>
    </SubscriptionProvider>
  </CatalogProvider>
  );
}
