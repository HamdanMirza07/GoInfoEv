import React, { useState, useEffect, useRef } from 'react';
import {
  Home,
  Database,
  Gauge,
  Zap,
  ShieldCheck,
  Calculator,
  Sun,
  Bike,
  SlidersHorizontal,
  Sparkles,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  TrendingUp,
  BookOpen,
  FileText,
  Info,
  Mail,
  User,
  Battery,
  MapPin,
  Wrench,
  HelpCircle,
  ShieldAlert,
  ArrowRight,
  Filter
} from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';
import { useCatalog } from '../context/CatalogContext';
import { GlobalSearchBar } from './GlobalSearchBar';
import { BLOG_CATEGORIES, getCategoryCount } from '../data/allBlogPosts';

export type TabType =
  | 'home'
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

export type GuideTabType =
  | 'battery'
  | 'maintenance'
  | 'checklist'
  | 'wiring'
  | 'policy'
  | 'glossary'
  | 'faqs';

export interface CatalogFilterPreset {
  brand?: string;
  batteryType?: string;
  motorPower?: string;
  range?: string;
  price?: string;
  searchQuery?: string;
}

type MegaMenuType = 'fleet' | 'calculators' | 'guides' | 'blogs' | null;
type DesktopNavId = TabType | 'calculators';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onSelectModelFromSearch?: (modelId: string, tool?: TabType) => void;
  onSearchCatalog?: (query: string) => void;
  onSelectCatalogFilter?: (filters: CatalogFilterPreset) => void;
  onSelectGuideTab?: (guideTab: GuideTabType) => void;
  onSelectBlogCategory?: (category: string) => void;
}

const CALCULATOR_TABS: TabType[] = [
  'savings',
  'range',
  'charging',
  'battery',
  'solar',
  'rider',
  'charging-stations'
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onSelectModelFromSearch,
  onSearchCatalog,
  onSelectCatalogFilter,
  onSelectGuideTab,
  onSelectBlogCategory,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMegaMenu, setOpenMegaMenu] = useState<MegaMenuType>(null);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const { totalCount, brands, brandCounts } = useCatalog();
  const {
    user,
    isSubscriber,
    isPending,
    remainingUses,
    openSubscriptionModal
  } = useSubscription();

  const mobileQuickNavRef = useRef<HTMLDivElement>(null);
  const [mobileQuickScroll, setMobileQuickScroll] = useState({ left: 0, width: 35 });

  const openMenu = (menu: MegaMenuType) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMegaMenu(menu);
  };

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMegaMenu(null);
      closeTimerRef.current = null;
    }, 140);
  };

  const closeMenuImmediate = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMegaMenu(null);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenuImmediate();
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeMenuImmediate();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const updateMobileQuickScroll = () => {
    if (!mobileQuickNavRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = mobileQuickNavRef.current;
    if (scrollWidth <= clientWidth) {
      setMobileQuickScroll({ left: 0, width: 100 });
      return;
    }
    const ratio = clientWidth / scrollWidth;
    const thumbWidth = Math.max(22, Math.round(ratio * 100));
    const maxScrollLeft = scrollWidth - clientWidth;
    const scrollPercent = maxScrollLeft > 0 ? scrollLeft / maxScrollLeft : 0;
    const leftPos = scrollPercent * (100 - thumbWidth);
    setMobileQuickScroll({ left: leftPos, width: thumbWidth });
  };

  const handleQuickNavTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mobileQuickNavRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const maxScroll = mobileQuickNavRef.current.scrollWidth - mobileQuickNavRef.current.clientWidth;
    mobileQuickNavRef.current.scrollTo({ left: ratio * maxScroll, behavior: 'smooth' });
  };

  useEffect(() => {
    updateMobileQuickScroll();
    window.addEventListener('resize', updateMobileQuickScroll);
    return () => {
      window.removeEventListener('resize', updateMobileQuickScroll);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 75) {
        setIsScrolled(true);
      } else if (scrollY < 35) {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabClick = (tabId: TabType) => {
    closeMenuImmediate();
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFleetFilterClick = (filters: CatalogFilterPreset) => {
    closeMenuImmediate();
    setMobileMenuOpen(false);
    if (onSelectCatalogFilter) {
      onSelectCatalogFilter(filters);
    } else {
      setActiveTab('products');
    }
  };

  const handleGuideSectionClick = (guideTab: GuideTabType) => {
    closeMenuImmediate();
    setMobileMenuOpen(false);
    if (onSelectGuideTab) {
      onSelectGuideTab(guideTab);
    } else {
      setActiveTab('content');
    }
  };

  const handleBlogCatClick = (category: string) => {
    closeMenuImmediate();
    setMobileMenuOpen(false);
    if (onSelectBlogCategory) {
      onSelectBlogCategory(category);
    } else {
      setActiveTab('blogs');
    }
  };

  const isHome = activeTab === 'home';

  const desktopNavItems: {
    id: DesktopNavId;
    label: string;
    shortLabel: string;
    badge?: string;
    megaMenu?: MegaMenuType;
  }[] = [
    { id: 'home', label: 'Home', shortLabel: 'Home' },
    { id: 'products', label: 'Fleet Catalog', shortLabel: 'Fleet', badge: `${totalCount}`, megaMenu: 'fleet' },
    { id: 'comparison', label: 'Compare Bikes', shortLabel: 'Compare' },
    { id: 'calculators', label: 'Calculators', shortLabel: 'Calculators', megaMenu: 'calculators' },
    { id: 'content', label: 'EV Guides', shortLabel: 'Guides', megaMenu: 'guides' },
    { id: 'blogs', label: 'Blogs & Insights', shortLabel: 'Blogs', badge: '40+', megaMenu: 'blogs' },
    { id: 'about', label: 'About Us', shortLabel: 'About' },
    { id: 'contact', label: 'Contact Us', shortLabel: 'Contact' },
  ];

  const mobileBarItems: { id: TabType; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-3.5 h-3.5 text-[#16A36A]" /> },
    { id: 'user-dashboard', label: user ? 'Dashboard' : 'Login', icon: <User className="w-3.5 h-3.5 text-[#16A36A]" />, badge: user ? 'My' : 'Sign In' },
    { id: 'products', label: 'Catalog', icon: <Database className="w-3.5 h-3.5 text-emerald-400" />, badge: `${totalCount}` },
    { id: 'comparison', label: 'Compare', icon: <SlidersHorizontal className="w-3.5 h-3.5 text-[#16A36A]" /> },
    { id: 'savings', label: 'Calculators', icon: <Calculator className="w-3.5 h-3.5 text-[#16A36A]" /> },
    { id: 'content', label: 'Guides', icon: <BookOpen className="w-3.5 h-3.5 text-emerald-300" /> },
    { id: 'blogs', label: 'Blogs', icon: <FileText className="w-3.5 h-3.5 text-cyan-300" />, badge: '40+' },
  ];

  const firstMenuItems: {
    id: TabType;
    label: string;
    desc: string;
    icon: React.ReactNode;
    badge?: string;
  }[] = [
    { id: 'home', label: 'Home', desc: 'Main welcome dashboard & fleet overview', icon: <Home className="w-4 h-4 text-[#16A36A]" /> },
    { id: 'products', label: 'Fleet Catalog', desc: `Browse ${totalCount}+ verified EV motorcycle models in Pakistan`, icon: <Database className="w-4 h-4 text-[#16A36A]" />, badge: `${totalCount} Models` },
    { id: 'comparison', label: 'Compare Bikes', desc: 'Compare up to 6 EV bikes side-by-side', icon: <SlidersHorizontal className="w-4 h-4 text-[#16A36A]" />, badge: 'VS' },
    { id: 'content', label: 'EV Buyer Guides & FAQs', desc: 'Pre-purchase checklist, battery tips & home wiring', icon: <BookOpen className="w-4 h-4 text-emerald-400" /> },
    { id: 'blogs', label: 'Blogs & Insights', desc: '40+ in-depth EV technology, repair & tariff articles', icon: <FileText className="w-4 h-4 text-cyan-400" />, badge: '40+' },
    { id: 'about', label: 'About Us & Creator', desc: 'Hamdan Mirza & OrinexAI partnership details', icon: <Info className="w-4 h-4 text-slate-300" /> },
    { id: 'contact', label: 'Contact Us', desc: 'Direct WhatsApp (+92 303 6001701) & inquiry form', icon: <Mail className="w-4 h-4 text-[#16A36A]" /> },
  ];

  const calculatorItems: {
    id: TabType;
    label: string;
    desc: string;
    icon: React.ReactNode;
    tag?: string;
  }[] = [
    { id: 'savings', label: 'Fuel Savings Calculator', desc: 'EV vs Petrol monthly savings, ROI & payback period', icon: <Calculator className="w-4 h-4 text-[#16A36A]" />, tag: 'ROI' },
    { id: 'range', label: 'Range & Route Estimator', desc: 'Real-world riding range & Google Maps trip planner', icon: <Gauge className="w-4 h-4 text-emerald-600" /> },
    { id: 'charging', label: 'Charging Cost Calculator', desc: 'Pakistan WAPDA tariff slabs & per-charge unit cost', icon: <Zap className="w-4 h-4 text-amber-600" /> },
    { id: 'solar', label: 'Solar Power Calculator', desc: 'Solar panel kW sizing for zero-cost daily charging', icon: <Sun className="w-4 h-4 text-amber-500" /> },
    { id: 'battery', label: 'Battery SOH & Lifespan', desc: 'LFP, Graphene & NMC degradation & cycle tracker', icon: <ShieldCheck className="w-4 h-4 text-emerald-600" /> },
    { id: 'rider', label: 'Rider Profit Calculator', desc: 'Bykea, InDrive & Foodpanda net rider profit model', icon: <Bike className="w-4 h-4 text-amber-600" />, tag: 'Gig App' },
    { id: 'comparison', label: 'Side-by-Side Comparison', desc: 'Compare up to 6 EV bikes specs, battery & price', icon: <SlidersHorizontal className="w-4 h-4 text-[#16A36A]" /> },
    { id: 'charging-stations', label: 'Charging Stations Finder', desc: 'Locate EV charging points & battery swap hubs', icon: <MapPin className="w-4 h-4 text-blue-600" /> },
  ];

  const guideSections: { id: GuideTabType; label: string; desc: string; icon: React.ReactNode }[] = [
    { id: 'battery', label: 'Battery Deep Dive', desc: 'LFP vs Graphene vs NMC comparison & summer safety', icon: <Battery className="w-4 h-4 text-[#16A36A]" /> },
    { id: 'maintenance', label: 'Maintenance & Care', desc: 'Monsoon riding, brake servicing & controller health', icon: <Wrench className="w-4 h-4 text-amber-600" /> },
    { id: 'checklist', label: 'Pre-Purchase Checklist', desc: '10 things to inspect before buying an EV in Pakistan', icon: <ShieldCheck className="w-4 h-4 text-emerald-600" /> },
    { id: 'wiring', label: 'Home Wiring & Chargers', desc: 'Safe 16A sockets, breakers & pure sine UPS setups', icon: <Zap className="w-4 h-4 text-blue-600" /> },
    { id: 'policy', label: 'Policy & Licensing', desc: 'Excise registration, helmets & license regulations', icon: <ShieldAlert className="w-4 h-4 text-rose-600" /> },
    { id: 'glossary', label: 'EV Technical Glossary', desc: 'kWh, Ah, BMS, SOH, BLDC & IP67 explained simply', icon: <BookOpen className="w-4 h-4 text-indigo-600" /> },
    { id: 'faqs', label: 'Pakistan EV FAQs', desc: 'Hill climbing, rain safety & replacement costs', icon: <HelpCircle className="w-4 h-4 text-[#16A36A]" /> },
  ];

  const priceFilters = [
    { value: 'under-200k', label: 'Under Rs 2.00 Lac', note: 'Entry & budget city scoots' },
    { value: '200k-275k', label: 'Rs 2.00 – 2.75 Lac', note: 'Mid-range daily commuters' },
    { value: '275k-350k', label: 'Rs 2.75 – 3.50 Lac', note: 'Long-range & lithium models' },
    { value: 'over-350k', label: 'Above Rs 3.50 Lac', note: 'High-speed & heavy cruisers' },
  ];

  const batteryFilters = [
    { value: 'lfp', label: 'Lithium LFP (LiFePO4)', note: '2,000+ cycles · 5–7 yr life' },
    { value: 'graphene', label: 'Graphene / Dry Gel', note: 'Affordable · city commuting' },
    { value: 'nmc', label: 'Ternary Lithium (NMC)', note: 'Lightweight · high density' },
    { value: 'lead-acid', label: 'Lead-Acid Pack', note: 'Low upfront cost' },
  ];

  const rangeFilters = [
    { value: 'under-70', label: 'Under 70 km' },
    { value: '70-100', label: '70 – 100 km' },
    { value: '100-140', label: '100 – 140 km' },
    { value: 'over-140', label: '140+ km Long Range' },
  ];

  const motorFilters = [
    { value: 'under-1000', label: 'Under 1000W' },
    { value: '1000-1500', label: '1000W – 1500W' },
    { value: '1500-2500', label: '1500W – 2500W' },
    { value: 'over-2500', label: '2500W+ High Torque' },
  ];

  const sortedBrands = [...brands].sort((a, b) => (brandCounts[b] || 0) - (brandCounts[a] || 0));

  const renderDesktopNavButton = (item: {
    id: DesktopNavId;
    label: string;
    shortLabel: string;
    badge?: string;
    megaMenu?: MegaMenuType;
  }) => {
    const isActive =
      item.id === 'calculators'
        ? CALCULATOR_TABS.includes(activeTab)
        : activeTab === item.id;
    const isMenuOpen = Boolean(item.megaMenu && openMegaMenu === item.megaMenu);

    return (
      <div
        key={item.id}
        onMouseEnter={() => {
          if (item.megaMenu) {
            openMenu(item.megaMenu);
          } else {
            closeMenuImmediate();
          }
        }}
        onMouseLeave={() => {
          if (item.megaMenu) {
            scheduleCloseMenu();
          }
        }}
        className="relative flex items-center"
      >
        <button
          type="button"
          onClick={() => {
            if (item.id === 'calculators') {
              if (openMegaMenu === 'calculators') {
                handleTabClick('savings');
              } else {
                openMenu('calculators');
              }
            } else {
              handleTabClick(item.id);
            }
          }}
          aria-expanded={item.megaMenu ? isMenuOpen : undefined}
          className={`group relative flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg text-[12px] xl:text-[13px] transition-all duration-150 cursor-pointer shrink-0 whitespace-nowrap ${
            isActive
              ? 'text-[#16A36A] font-bold bg-[#16A36A]/[0.07] after:content-[""] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:bg-[#16A36A] after:rounded-full'
              : isMenuOpen
              ? 'text-[#16A36A] font-semibold bg-slate-100/80'
              : 'text-slate-700 font-semibold hover:text-[#071B2B] hover:bg-slate-100/60'
          }`}
          title={item.label}
        >
          <span className="tracking-tight whitespace-nowrap">
            <span className="hidden xl:inline">{item.label}</span>
            <span className="xl:hidden">{item.shortLabel}</span>
          </span>

          {item.badge && (
            <span className={`text-[11px] font-medium tabular-nums shrink-0 ${
              isActive ? 'text-[#16A36A]' : 'text-slate-400 group-hover:text-slate-600'
            }`}>
              {item.badge}
            </span>
          )}

          {item.megaMenu && (
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 shrink-0 ${
                isMenuOpen ? 'rotate-180 text-[#16A36A]' : isActive ? 'text-[#16A36A]' : 'text-slate-400 group-hover:text-slate-700'
              }`}
            />
          )}
        </button>
      </div>
    );
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md text-[#071B2B] border-b border-slate-200/90 shadow-2xs transition-all duration-300 w-full max-w-full"
    >
      {/* TOP UTILITY BAR (Desktop: Login / Register + Pro CTA + Platform Summary) */}
      <div className="hidden lg:block bg-[#071B2B] text-slate-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 xl:px-8 py-1.5 flex items-center justify-between gap-6 text-xs">
          <div className="flex items-center gap-2.5 text-slate-300 whitespace-nowrap">
            <span className="font-semibold text-white">goinfoEV Pakistan</span>
            <span aria-hidden="true" className="text-slate-500">&middot;</span>
            <span className="tabular-nums">{totalCount} Verified EV Models</span>
            <span aria-hidden="true" className="text-slate-500">&middot;</span>
            <span className="tabular-nums">{brands.length} Manufacturers</span>
            <span aria-hidden="true" className="text-slate-500">&middot;</span>
            <span>WAPDA 2026 Tariff Ready</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {user ? (
              <button
                onClick={() => handleTabClick('user-dashboard')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 border whitespace-nowrap ${
                  activeTab === 'user-dashboard'
                    ? 'bg-[#16A36A] text-white border-[#16A36A]'
                    : 'bg-white/10 text-white hover:bg-white hover:text-[#071B2B] border-white/20'
                }`}
                title={`Logged in as ${user.identifier} - View Dashboard`}
              >
                <User className="w-3.5 h-3.5" />
                <span className="max-w-[130px] truncate">{user.identifier}</span>
              </button>
            ) : (
              <button
                onClick={() => openSubscriptionModal('auth')}
                className="px-3.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 bg-white text-[#071B2B] hover:bg-slate-100 border border-white/20 whitespace-nowrap shadow-2xs"
                title="Sign In or Register"
              >
                <User className="w-3.5 h-3.5 text-[#16A36A]" />
                <span>Login / Register</span>
              </button>
            )}

            <button
              onClick={() => openSubscriptionModal('pay')}
              className={`px-3.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap shadow-2xs ${
                isSubscriber
                  ? 'bg-[#16A36A] text-white hover:bg-[#138e5b]'
                  : isPending
                  ? 'bg-[#F0B429] text-[#071B2B] hover:bg-amber-400'
                  : 'bg-[#16A36A] hover:bg-[#138e5b] text-white'
              }`}
              title={isSubscriber ? 'VIP Unlimited Access' : `Global Free Quota: ${remainingUses} of 7 total uses remaining`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isSubscriber ? 'VIP Active' : isPending ? 'Pending' : `Pro (${remainingUses}/7 Free)`}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* MAIN HEADER BAR (Logo + Spacious Mega Menu Navigation + Global Search) */}
      <div className={`relative z-40 px-3 sm:px-5 lg:px-6 xl:px-8 ${isScrolled ? 'py-2' : 'py-3'} transition-all w-full max-w-full`}>
        <div className="max-w-7xl mx-auto w-full">

          {/* Desktop Layout (lg: 1024px+) */}
          <div className="hidden lg:flex items-center justify-between gap-3 xl:gap-5 2xl:gap-6 w-full min-h-[46px]">
            {/* Left: Brand Logo */}
            <div className="flex items-center shrink-0">
              <button
                onClick={() => handleTabClick('home')}
                className="flex items-center group cursor-pointer focus:outline-none select-none transition-transform active:scale-95 py-0.5"
                title="goinfoEV - Return to Home"
              >
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_f3z76zf3z76zf3z7_25796761.jpg"
                  alt="goinfoEV Logo"
                  referrerPolicy="no-referrer"
                  className="h-9 xl:h-10 2xl:h-11 w-auto object-contain rounded-lg mix-blend-multiply shrink-0"
                />
              </button>
            </div>

            {/* Center: Spacious Modern Navigation Links */}
            <nav className="flex items-center justify-center gap-0.5 lg:gap-1 xl:gap-2 2xl:gap-3.5 flex-nowrap">
              {desktopNavItems.map((item) => renderDesktopNavButton(item))}
            </nav>

            {/* Right: Global Search */}
            <div className="flex items-center shrink-0">
              <GlobalSearchBar
                variant="desktop"
                onNavigate={handleTabClick}
                onSelectModel={onSelectModelFromSearch}
                onSearchCatalog={onSearchCatalog}
              />
            </div>
          </div>

          {/* Mobile Layout (< lg: up to 1023px) */}
          <div className="flex lg:hidden items-center justify-between relative py-0.5 min-h-[42px]">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer border ${
                mobileMenuOpen
                  ? 'bg-[#16A36A] text-white border-[#16A36A]'
                  : 'text-[#071B2B] bg-white hover:bg-slate-100 border-[#071B2B]/25 shadow-2xs'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4 text-[#071B2B]" />}
              <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
            </button>

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-auto">
              <button
                onClick={() => handleTabClick('home')}
                className="flex items-center justify-center group cursor-pointer focus:outline-none select-none py-0.5"
                title="goinfoEV - Return to Home"
              >
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_f3z76zf3z76zf3z7_25796761.jpg"
                  alt="goinfoEV Logo"
                  referrerPolicy="no-referrer"
                  className="h-8 sm:h-9 w-auto object-contain rounded-lg mix-blend-multiply shrink-0"
                />
              </button>
            </div>

            <button
              onClick={() => openSubscriptionModal('pay')}
              className={`z-10 flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-black transition-all cursor-pointer border ${
                isSubscriber
                  ? 'bg-[#16A36A] text-white border-[#16A36A]'
                  : isPending
                  ? 'bg-[#F0B429] text-[#071B2B] border-[#F0B429]'
                  : 'bg-[#16A36A] text-white border-[#16A36A]'
              }`}
              title={isSubscriber ? 'VIP Unlimited Access' : `Global Free Quota: ${remainingUses} of 7 total free uses remaining`}
            >
              <Sparkles className="w-3 h-3" />
              <span>{isSubscriber ? 'VIP' : `${remainingUses}/7`}</span>
            </button>
          </div>

        </div>
      </div>

      {/* DESKTOP HOVER MEGA MENU PANEL */}
      {openMegaMenu && (
        <div
          onMouseEnter={() => openMenu(openMegaMenu)}
          onMouseLeave={scheduleCloseMenu}
          className="hidden lg:block absolute left-0 right-0 top-full z-50 pt-1.5 px-6 xl:px-8 pointer-events-auto animate-fadeIn"
        >
          <div className="max-w-7xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden text-[#071B2B]">

            {/* 1. FLEET CATALOG MEGA MENU */}
            {openMegaMenu === 'fleet' && (
              <div className="p-6">
                <div className="grid grid-cols-12 gap-6">
                  {/* Column 1: All Companies / Brands */}
                  <div className="col-span-5 pr-6 border-r border-slate-100">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-sm font-black text-[#071B2B]">All EV Companies &amp; Brands</h3>
                        <p className="text-xs text-slate-500">{brands.length} manufacturers · {totalCount} verified models</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleFleetFilterClick({ brand: 'all' })}
                        className="text-xs font-bold text-[#16A36A] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>View All</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 xl:grid-cols-3 gap-1.5 max-h-[260px] overflow-y-auto pr-1">
                      {sortedBrands.map((brand) => (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => handleFleetFilterClick({ brand })}
                          className="flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-xs font-bold text-[#071B2B] hover:bg-[#F5F8F6] hover:text-[#16A36A] transition-colors cursor-pointer group"
                        >
                          <span className="truncate pr-1">{brand}</span>
                          <span className="text-[11px] font-mono tabular-nums text-slate-400 group-hover:text-[#16A36A] shrink-0">
                            {brandCounts[brand] || 0}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: Price & Battery Filters */}
                  <div className="col-span-4 pr-6 border-r border-slate-100 space-y-5">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-black text-slate-700 mb-2.5">
                        <Filter className="w-3.5 h-3.5 text-[#16A36A]" />
                        <span>Filter by Price Range</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {priceFilters.map((pf) => (
                          <button
                            key={pf.value}
                            type="button"
                            onClick={() => handleFleetFilterClick({ price: pf.value })}
                            className="p-2 rounded-xl text-left hover:bg-[#F5F8F6] transition-colors cursor-pointer group"
                          >
                            <div className="text-xs font-bold text-[#071B2B] group-hover:text-[#16A36A]">{pf.label}</div>
                            <div className="text-[11px] text-slate-500 truncate">{pf.note}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 text-xs font-black text-slate-700 mb-2.5">
                        <Battery className="w-3.5 h-3.5 text-[#16A36A]" />
                        <span>Filter by Battery Type</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {batteryFilters.map((bf) => (
                          <button
                            key={bf.value}
                            type="button"
                            onClick={() => handleFleetFilterClick({ batteryType: bf.value })}
                            className="p-2 rounded-xl text-left hover:bg-[#F5F8F6] transition-colors cursor-pointer group"
                          >
                            <div className="text-xs font-bold text-[#071B2B] group-hover:text-[#16A36A]">{bf.label}</div>
                            <div className="text-[11px] text-slate-500 truncate">{bf.note}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Column 3: Range, Motor Power & Quick Links */}
                  <div className="col-span-3 flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-black text-slate-700 mb-2">
                          <Gauge className="w-3.5 h-3.5 text-[#16A36A]" />
                          <span>Mileage / Range</span>
                        </div>
                        <div className="grid grid-cols-1 gap-1">
                          {rangeFilters.map((rf) => (
                            <button
                              key={rf.value}
                              type="button"
                              onClick={() => handleFleetFilterClick({ range: rf.value })}
                              className="px-2.5 py-1.5 rounded-lg text-left text-xs font-semibold text-slate-700 hover:bg-[#F5F8F6] hover:text-[#16A36A] transition-colors cursor-pointer flex items-center justify-between"
                            >
                              <span>{rf.label}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100">
                        <div className="flex items-center gap-1.5 text-xs font-black text-slate-700 mb-2">
                          <Zap className="w-3.5 h-3.5 text-amber-500" />
                          <span>Motor Wattage</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          {motorFilters.map((mf) => (
                            <button
                              key={mf.value}
                              type="button"
                              onClick={() => handleFleetFilterClick({ motorPower: mf.value })}
                              className="px-2 py-1.5 rounded-lg text-left text-[11px] font-bold text-slate-700 hover:bg-[#F5F8F6] hover:text-[#16A36A] transition-colors cursor-pointer"
                            >
                              {mf.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => handleTabClick('comparison')}
                        className="w-full px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#071B2B] text-xs font-extrabold flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span>Compare Bikes Side-by-Side</span>
                        <SlidersHorizontal className="w-3.5 h-3.5 text-[#16A36A]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleFleetFilterClick({ brand: 'all' })}
                        className="w-full px-3 py-2 rounded-xl bg-[#16A36A] hover:bg-[#138e5b] text-white text-xs font-black flex items-center justify-between transition-colors cursor-pointer shadow-xs"
                      >
                        <span>Explore All {totalCount} EV Models</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. CALCULATORS & TOOLS MEGA MENU */}
            {openMegaMenu === 'calculators' && (
              <div className="p-6">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-black text-[#071B2B]">Pakistan EV Calculators &amp; Engineering Tools</h3>
                    <p className="text-xs text-slate-500">
                      Calibrated for WAPDA electricity tariff slabs, solar charging, and local petrol prices
                    </p>
                  </div>
                  <div className="text-xs font-bold text-slate-600">
                    {isSubscriber ? (
                      <span className="text-[#16A36A]">VIP Unlimited Access Active</span>
                    ) : (
                      <span>{remainingUses} of 7 Free Uses Remaining</span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  {calculatorItems.map((calc) => {
                    const isCalcActive = activeTab === calc.id;
                    return (
                      <button
                        key={calc.id}
                        type="button"
                        onClick={() => handleTabClick(calc.id)}
                        className={`flex items-start gap-3 p-3.5 rounded-xl text-left transition-all cursor-pointer border ${
                          isCalcActive
                            ? 'bg-[#F5F8F6] border-[#16A36A] shadow-2xs'
                            : 'bg-white border-slate-100 hover:border-[#16A36A]/50 hover:bg-[#F5F8F6]'
                        }`}
                      >
                        <div className={`p-2 rounded-xl shrink-0 ${
                          isCalcActive ? 'bg-[#16A36A] text-white' : 'bg-[#F5F8F6] text-[#16A36A]'
                        }`}>
                          {React.cloneElement(calc.icon as React.ReactElement<{ className?: string }>, {
                            className: `w-4 h-4 ${isCalcActive ? 'text-white' : ''}`
                          })}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className={`text-xs font-extrabold truncate ${
                              isCalcActive ? 'text-[#16A36A]' : 'text-[#071B2B]'
                            }`}>
                              {calc.label}
                            </span>
                            {calc.tag && (
                              <span className="text-[10px] font-bold text-[#16A36A] shrink-0">
                                · {calc.tag}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2 leading-snug">
                            {calc.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. EV GUIDES MEGA MENU */}
            {openMegaMenu === 'guides' && (
              <div className="p-6">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-black text-[#071B2B]">EV Buyer Guides, Battery Science &amp; Maintenance</h3>
                    <p className="text-xs text-slate-500">
                      Practical ownership playbooks tailored for Pakistan roads and climate
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTabClick('content')}
                    className="text-xs font-bold text-[#16A36A] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Open Full Guides</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  {guideSections.map((sec) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleGuideSectionClick(sec.id)}
                      className="flex items-start gap-3 p-3 rounded-xl text-left border border-slate-100 hover:border-[#16A36A]/50 hover:bg-[#F5F8F6] transition-all cursor-pointer"
                    >
                      <div className="p-2 rounded-xl bg-[#F5F8F6] shrink-0">
                        {sec.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-[#071B2B] truncate">{sec.label}</div>
                        <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2 leading-snug">{sec.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 4. BLOGS & INSIGHTS MEGA MENU */}
            {openMegaMenu === 'blogs' && (
              <div className="p-6">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-black text-[#071B2B]">Blogs &amp; EV Insights Library</h3>
                    <p className="text-xs text-slate-500">
                      40+ researched English articles covering batteries, tariffs, and rider ROI
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBlogCatClick('All')}
                    className="text-xs font-bold text-[#16A36A] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Browse All Articles</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  {BLOG_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleBlogCatClick(cat)}
                      className="flex items-center justify-between p-3.5 rounded-xl text-left border border-slate-100 hover:border-[#16A36A]/50 hover:bg-[#F5F8F6] transition-all cursor-pointer group"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-[#071B2B] group-hover:text-[#16A36A] truncate">
                          {cat === 'All' ? 'All Articles' : cat}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                          {getCategoryCount(cat)} guides
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#16A36A] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MOBILE GLOBAL SEARCH BAR STRIP */}
      <div className="lg:hidden bg-[#F5F8F6] border-b border-slate-300/80 px-3 py-2 relative z-30">
        <GlobalSearchBar
          variant="mobile"
          onNavigate={handleTabClick}
          onSelectModel={onSelectModelFromSearch}
          onSearchCatalog={onSearchCatalog}
        />
      </div>

      {/* MOBILE QUICK MENU STRIP (Non-home pages) */}
      {!isHome && (
        <div className="lg:hidden bg-[#F5F8F6] border-b border-slate-300/80 px-2 pt-1.5 pb-2">
          <div className="relative">
            <div
              ref={mobileQuickNavRef}
              onScroll={updateMobileQuickScroll}
              className="overflow-x-auto no-scrollbar pb-1"
            >
              <nav className="flex items-center gap-1.5 min-w-max px-1">
                {mobileBarItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleTabClick(item.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 border ${
                        isActive
                          ? 'bg-[#16A36A] text-white border-[#16A36A] font-black shadow-xs'
                          : 'bg-white text-[#071B2B] hover:bg-slate-100 border-[#071B2B]/25 shadow-2xs font-semibold'
                      }`}
                    >
                      <span className={isActive ? 'text-white' : 'text-[#16A36A]'}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-extrabold border ${
                          isActive ? 'bg-white/20 text-white border-white/30' : 'bg-[#F5F8F6] text-[#071B2B] border-[#071B2B]/20'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-1 px-1 pb-0.5">
              <div
                onClick={handleQuickNavTrackClick}
                className="h-1.5 w-full bg-slate-200 rounded-full relative overflow-hidden cursor-pointer"
              >
                <div
                  className="h-full bg-[#16A36A] rounded-full transition-all duration-75"
                  style={{
                    width: `${mobileQuickScroll.width}%`,
                    left: `${mobileQuickScroll.left}%`,
                    position: 'absolute'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE MENU DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F5F8F6] border-b border-slate-300 shadow-2xl px-4 py-4 space-y-4 max-h-[calc(100vh-100px)] overflow-y-auto text-[#071B2B]">

          {/* Section 1: Main 1st Menu Pages */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between pb-2 border-b border-slate-300">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase text-[#071B2B] tracking-wider">
                  Main Website Navigation
                </span>
                <span className="text-[10px] font-extrabold text-[#16A36A] bg-[#16A36A]/10 border border-[#16A36A]/30 px-2 py-0.5 rounded-full">
                  Primary Pages
                </span>
              </div>
              <span className="text-[11px] font-bold text-slate-500">
                {firstMenuItems.length} Pages
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {firstMenuItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl text-left text-xs font-bold transition-all border ${
                      isActive
                        ? 'bg-[#16A36A] text-white border-[#16A36A] shadow-md'
                        : 'bg-white text-[#071B2B] hover:bg-slate-100 border-[#071B2B]/25 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${
                        isActive
                          ? 'bg-white text-[#16A36A]'
                          : 'bg-[#F5F8F6] text-[#16A36A] border border-slate-200'
                      }`}>
                        {item.icon}
                      </div>
                      <div>
                        <div className="font-extrabold flex items-center gap-2">
                          <span>{item.label}</span>
                          {item.badge && (
                            <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-black border ${
                              isActive
                                ? 'bg-white text-[#071B2B] border-white'
                                : 'bg-[#F5F8F6] text-[#071B2B] border-[#071B2B]/25'
                            }`}>
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className={`text-[10px] ${isActive ? 'text-slate-100' : 'text-slate-500'} font-normal truncate max-w-[220px]`}>
                          {item.desc}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#071B2B]'}`} />
                  </button>
                );
              })}

              {user ? (
                <button
                  onClick={() => handleTabClick('user-dashboard')}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl text-left text-xs font-bold transition-all border ${
                    activeTab === 'user-dashboard'
                      ? 'bg-[#16A36A] text-white border-[#16A36A]'
                      : 'bg-white text-[#071B2B] hover:bg-slate-100 border-[#071B2B]/25 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-[#F5F8F6] text-[#16A36A] border border-slate-200">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-extrabold flex items-center gap-1.5">
                        <span>My Account Dashboard</span>
                        <span className="text-[9px] bg-[#16A36A] text-white px-1.5 py-0.2 rounded-full font-bold">Active</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-normal truncate max-w-[210px]">
                        {user.identifier} • Check saved calculations
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#071B2B]" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openSubscriptionModal('auth');
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-2xl text-left text-xs font-bold transition-all bg-white text-[#071B2B] hover:bg-slate-100 border border-[#071B2B]/25 shadow-2xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-[#F5F8F6] text-[#16A36A] border border-slate-200">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-extrabold flex items-center gap-1.5">
                        <span>Login / Register Account</span>
                        <span className="text-[9px] bg-[#16A36A] text-white px-1.5 py-0.2 rounded-full font-bold">Free</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-normal">
                        Sign in to save calculations &amp; access EV quota
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#071B2B]" />
                </button>
              )}

              {/* VIP Subscription CTA */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openSubscriptionModal('pay');
                }}
                className="w-full flex items-center justify-between p-3 rounded-2xl text-left text-xs font-bold transition-all bg-[#16A36A] text-white shadow-md border border-[#16A36A]"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white/20 text-white">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-extrabold flex items-center gap-1.5">
                      <span>VIP Pro Subscription</span>
                      <span className="text-[9px] bg-white text-[#071B2B] px-1.5 py-0.2 rounded-full font-black">
                        {isSubscriber ? 'Active' : `${remainingUses}/7 Free`}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-100 font-normal">
                      {isSubscriber ? 'Unlimited access to all tools' : 'PKR 499/mo via EasyPaisa & JazzCash'}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Section 2: EV Calculators */}
          <div className="pt-2 border-t border-slate-300 space-y-2.5">
            <div className="flex items-center justify-between pb-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase text-[#071B2B] tracking-wider">
                  EV Calculators &amp; Estimation Tools
                </span>
                <span className="text-[10px] font-extrabold text-[#16A36A] bg-[#16A36A]/10 border border-[#16A36A]/30 px-2 py-0.5 rounded-full">
                  {calculatorItems.length} Tools
                </span>
              </div>
              <span className="text-[11px] font-bold text-slate-500">
                Calculators
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {calculatorItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl text-left text-xs font-bold transition-all border ${
                      isActive
                        ? 'bg-[#16A36A] text-white border-[#16A36A] shadow-md'
                        : 'bg-white text-[#071B2B] hover:bg-slate-100 border-[#071B2B]/25 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${
                        isActive
                          ? 'bg-white text-[#16A36A]'
                          : 'bg-[#F5F8F6] text-[#16A36A] border border-slate-200'
                      }`}>
                        {item.icon}
                      </div>
                      <div>
                        <div className="font-extrabold">{item.label}</div>
                        <div className={`text-[10px] ${isActive ? 'text-slate-100' : 'text-slate-500'} font-normal truncate max-w-[180px]`}>
                          {item.desc}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {item.tag && (
                        <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold border ${
                          isActive ? 'bg-white text-[#071B2B] border-white' : 'bg-[#F5F8F6] text-[#071B2B] border-[#071B2B]/25'
                        }`}>
                          {item.tag}
                        </span>
                      )}
                      <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#071B2B]'}`} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-3 bg-white border border-[#16A36A]/30 rounded-xl text-xs text-[#071B2B] flex items-center gap-2 shadow-2xs">
            <TrendingUp className="w-4 h-4 text-[#16A36A] shrink-0" />
            <span className="text-[11px] leading-tight font-semibold">
              Updated with Pakistan WAPDA 2026 tariff slabs, solar calculators, and {brands.length} EV manufacturers.
            </span>
          </div>

        </div>
      )}

    </header>
  );
};

export default Navbar;
