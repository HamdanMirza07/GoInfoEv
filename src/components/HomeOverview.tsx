import React, { useState, useMemo, useRef, useEffect } from 'react';
import { EV_MODELS, EVModel, formatPKR, getFullName } from '../data/evModels';
import { TabType } from './Navbar';
import { useSubscription } from '../context/SubscriptionContext';
import { useCatalog } from '../context/CatalogContext';
import { useLiveBlogs } from '../hooks/useLiveBlogs';
import { HOME_FAQS } from '../seo/seoConfig';
import { 
  AnimatedBatteryCellSvg, 
  AnimatedMotorHubSvg, 
  AnimatedSolarPVSvg, 
  AnimatedEVBikeSvg 
} from './EVSvgIllustrations';
import { 
  Calculator, 
  Sun, 
  Gauge, 
  Zap, 
  ShieldCheck, 
  Bike, 
  Sliders, 
  ArrowRight, 
  Database, 
  CheckCircle2, 
  Search,
  SlidersHorizontal,
  BatteryCharging,
  TrendingUp,
  Flame,
  LayoutGrid,
  List,
  ArrowUpRight,
  Clock,
  RotateCcw,
  Info,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CreditCard,
  ArrowLeftRight,
  Pause,
  Play
} from 'lucide-react';

const HERO_STAGE_THEMES = [
  {
    bgGradient: 'linear-gradient(135deg, #041827 0%, #071B2B 52%, #063830 100%)',
    glow: 'radial-gradient(circle at 54% 48%, rgba(22, 163, 106, 0.28), transparent 62%)',
  },
  {
    bgGradient: 'linear-gradient(135deg, #03122A 0%, #071B2B 52%, #0C3160 100%)',
    glow: 'radial-gradient(circle at 54% 48%, rgba(56, 189, 248, 0.24), transparent 62%)',
  },
  {
    bgGradient: 'linear-gradient(135deg, #071625 0%, #0B2034 52%, #2B240D 100%)',
    glow: 'radial-gradient(circle at 54% 48%, rgba(240, 180, 41, 0.22), transparent 62%)',
  },
  {
    bgGradient: 'linear-gradient(135deg, #041522 0%, #0A2538 52%, #0C3E4A 100%)',
    glow: 'radial-gradient(circle at 54% 48%, rgba(45, 212, 191, 0.24), transparent 62%)',
  },
];

interface HomeOverviewProps {
  onNavigate: (tab: TabType) => void;
  onSelectModelForTool?: (modelId: string, tool: TabType) => void;
  onOpenModel?: (modelId: string) => void;
}

export const HomeOverview: React.FC<HomeOverviewProps> = ({ onNavigate, onSelectModelForTool, onOpenModel }) => {
  const { isSubscriber, isPending, remainingUses, freeUsesCount, maxFreeUses, openSubscriptionModal } = useSubscription();
  const { models: activeCatalogModels } = useCatalog();
  const { totalBlogsCount } = useLiveBlogs();
  const allModels = activeCatalogModels && activeCatalogModels.length > 0 ? activeCatalogModels : EV_MODELS;

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [brandFilter, setBrandFilter] = useState('all');
  const [batteryFilter, setBatteryFilter] = useState('all');
  const [priceTier, setPriceTier] = useState('all');
  const [sortBy, setSortBy] = useState<'recommended' | 'range-desc' | 'price-asc' | 'price-desc' | 'savings-desc'>('recommended');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Baseline Constants for simulation snapshot
  const monthlyKm = 1500;
  const petrolPrice = 280;
  const petrolAvg = 45; // 45 km/L
  const elecRate = 50; // PKR / kWh
  const efficiency = 0.85;
  const rangeAcc = 0.9;

  const petrolMonthlyCost = (monthlyKm / petrolAvg) * petrolPrice;

  // Extract unique brands and chemistries
  const brands = useMemo(() => {
    return ['all', ...Array.from(new Set(allModels.map(m => m.brand)))].sort();
  }, [allModels]);

  const batteryTypes = useMemo(() => {
    return [
      { id: 'all', label: 'All Batteries' },
      { id: 'lfp', label: 'Lithium LFP' },
      { id: 'graphene', label: 'Graphene' },
      { id: 'lead-acid', label: 'Lead Acid' },
      { id: 'nmc', label: 'Lithium NMC' },
    ];
  }, []);

  // Filter & Sort models
  const filteredModels = useMemo(() => {
    const bfClean = brandFilter.toLowerCase().replace(/[^a-z0-9]/g, '');
    return allModels.filter(m => {
      // Brand match
      const mbClean = m.brand.toLowerCase().replace(/[^a-z0-9]/g, '');
      const matchesBrand = brandFilter === 'all' || 
        m.brand === brandFilter ||
        m.brand.toLowerCase() === brandFilter.toLowerCase() ||
        mbClean === bfClean ||
        mbClean.includes(bfClean) ||
        bfClean.includes(mbClean) ||
        (brandFilter.toLowerCase().startsWith('crown') && m.brand.toLowerCase().startsWith('crown')) ||
        (brandFilter.toLowerCase().startsWith('metro') && m.brand.toLowerCase().startsWith('metro'));
      
      // Battery chemistry match
      const matchesBattery = batteryFilter === 'all' || 
        (batteryFilter === 'lfp' && (m.chemistry === 'lfp' || m.batteryType.toLowerCase().includes('lfp') || m.batteryType.toLowerCase().includes('lithium'))) ||
        (batteryFilter === 'graphene' && (m.chemistry === 'graphene' || m.batteryType.toLowerCase().includes('graphene'))) ||
        (batteryFilter === 'lead-acid' && (m.chemistry === 'lead-acid' || m.batteryType.toLowerCase().includes('lead') || m.batteryType.toLowerCase().includes('acid'))) ||
        (batteryFilter === 'nmc' && (m.chemistry === 'nmc' || m.batteryType.toLowerCase().includes('nmc')));

      // Price tier match
      const price = m.price || 0;
      let matchesPrice = true;
      if (priceTier === 'under-200k') matchesPrice = price < 200000;
      else if (priceTier === '200k-300k') matchesPrice = price >= 200000 && price <= 300000;
      else if (priceTier === '300k-400k') matchesPrice = price > 300000 && price <= 400000;
      else if (priceTier === 'above-400k') matchesPrice = price > 400000;

      // Search query
      const query = searchTerm.toLowerCase().trim();
      const matchesSearch = !query || 
        m.brand.toLowerCase().includes(query) || 
        m.model.toLowerCase().includes(query) || 
        (m.variant && m.variant.toLowerCase().includes(query)) ||
        (m.category && m.category.toLowerCase().includes(query)) ||
        m.batteryType.toLowerCase().includes(query) ||
        m.motor.toLowerCase().includes(query);

      return matchesBrand && matchesBattery && matchesPrice && matchesSearch;
    }).sort((a, b) => {
      const avgRangeA = ((a.rangeMin || 0) + (a.rangeMax || a.rangeMin || 0)) / 2;
      const avgRangeB = ((b.rangeMin || 0) + (b.rangeMax || b.rangeMin || 0)) / 2;
      
      if (sortBy === 'range-desc') return avgRangeB - avgRangeA;
      if (sortBy === 'price-asc') return (a.price || 0) - (b.price || 0);
      if (sortBy === 'price-desc') return (b.price || 0) - (a.price || 0);
      if (sortBy === 'savings-desc') {
        const savingsA = avgRangeA > 0 ? (a.batteryWh) : 0;
        const savingsB = avgRangeB > 0 ? (b.batteryWh) : 0;
        return savingsB - savingsA;
      }
      return 0; // recommended original order
    });
  }, [allModels, searchTerm, brandFilter, batteryFilter, priceTier, sortBy]);

  const resetFilters = () => {
    setSearchTerm('');
    setBrandFilter('all');
    setBatteryFilter('all');
    setPriceTier('all');
    setSortBy('recommended');
    setCurrentPage(1);
  };

  const hasActiveFilters = searchTerm !== '' || brandFilter !== 'all' || batteryFilter !== 'all' || priceTier !== 'all' || sortBy !== 'recommended';

  // Fleet Section Ref for smooth scrolling upon page changes
  const fleetSectionRef = useRef<HTMLDivElement>(null);

  // Pagination State for Pakistan EV Fleet Explorer
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(6); // 6 cards gives clean 2 rows on desktop (3x2), 3 rows on tablet, 6 on mobile

  // Auto-reset page to 1 whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, brandFilter, batteryFilter, priceTier, sortBy]);

  // Fleet Catalog Hero Slider (live products from allModels only)
  const heroSlides = useMemo(() => {
    const MAX_SLIDES = 8;
    const withImages = allModels.filter((m) => m && m.image && m.image.trim() !== '');
    const pool = withImages.length > 0 ? withImages : allModels;

    const selected: EVModel[] = [];
    const selectedIds = new Set<string>();
    const seenBrands = new Set<string>();

    // First pass: pick up to one flagship model per brand with valid price/range
    for (const m of pool) {
      if (selected.length >= MAX_SLIDES) break;
      if (!m || !m.id || selectedIds.has(m.id)) continue;
      const brandKey = (m.brand || '').trim().toLowerCase();
      if (!seenBrands.has(brandKey)) {
        seenBrands.add(brandKey);
        selected.push(m);
        selectedIds.add(m.id);
      }
    }

    // Second pass: fill remaining slots up to MAX_SLIDES from remaining fleet products
    for (const m of pool) {
      if (selected.length >= MAX_SLIDES) break;
      if (!m || !m.id || selectedIds.has(m.id)) continue;
      selected.push(m);
      selectedIds.add(m.id);
    }

    return selected.map((m) => {
      const priceLabel = m.price && m.price > 0 ? formatPKR(m.price) : 'Price on Request';
      const rangeValue =
        m.rangeMin && m.rangeMax && m.rangeMax > m.rangeMin
          ? `${m.rangeMin}–${m.rangeMax} km`
          : m.rangeMax || m.rangeMin
          ? `${m.rangeMax || m.rangeMin} km`
          : '';
      const fullName = getFullName(m);
      const shortName = [m.model, m.variant].filter(Boolean).join(' ') || fullName;

      return {
        id: `fleet-slide-${m.id}`,
        modelId: m.id,
        brand: m.brand || 'EV Fleet',
        shortName,
        title: fullName,
        category: m.category || m.brand || 'Electric Two-Wheeler',
        priceLabel,
        rangeLabel: rangeValue ? `${rangeValue} Range` : (m.topSpeed || ''),
        rangeShort: rangeValue || '—',
        topSpeed: m.topSpeed || '',
        motor: m.motor || '',
        batteryLabel: m.batteryLabel || m.batteryType || '',
        alt: `${fullName}${m.category ? ` - ${m.category}` : ''}`,
        image: m.image || '',
        targetBrand: m.brand,
      };
    });
  }, [allModels]);

  const [sliderIndex, setSliderIndex] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [failedSlideIds, setFailedSlideIds] = useState<Record<string, boolean>>({});
  const activeSlideIndex = heroSlides.length > 0 ? sliderIndex % heroSlides.length : 0;
  const nextSlideIndex = heroSlides.length > 0 ? (activeSlideIndex + 1) % heroSlides.length : 0;
  const currentHeroSlide = heroSlides[activeSlideIndex];
  const nextHeroSlide = heroSlides[nextSlideIndex];
  const currentHeroTheme = HERO_STAGE_THEMES[activeSlideIndex % HERO_STAGE_THEMES.length];

  useEffect(() => {
    if (heroSlides.length <= 1 || isSliderPaused || isHeroHovered) return;
    const interval = setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % heroSlides.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [heroSlides.length, isSliderPaused, isHeroHovered]);

  const isBrandSelected = brandFilter !== 'all';
  const totalFiltered = filteredModels.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / itemsPerPage));
  const validCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = isBrandSelected ? 0 : (validCurrentPage - 1) * itemsPerPage;
  const endIndex = isBrandSelected ? totalFiltered : Math.min(startIndex + itemsPerPage, totalFiltered);

  const paginatedModels = useMemo(() => {
    if (isBrandSelected) {
      return filteredModels;
    }
    return filteredModels.slice(startIndex, endIndex);
  }, [filteredModels, startIndex, endIndex, isBrandSelected]);

  const goToPage = (pageNumber: number) => {
    const target = Math.max(1, Math.min(pageNumber, totalPages));
    setCurrentPage(target);
    if (fleetSectionRef.current) {
      const yOffset = -75;
      const y = fleetSectionRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (validCurrentPage <= 3) {
      return [1, 2, 3, 4, '...', totalPages];
    }
    if (validCurrentPage >= totalPages - 2) {
      return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, '...', validCurrentPage - 1, validCurrentPage, validCurrentPage + 1, '...', totalPages];
  };

  // Key KPI stats
  const totalModelsCount = allModels.length;
  const totalBrandsCount = Math.max(0, brands.length - 1);
  const maxRangeModel = useMemo(() => {
    return [...allModels].sort((a, b) => (b.rangeMax || 0) - (a.rangeMax || 0))[0];
  }, [allModels]);

  const maxRangeKm = maxRangeModel?.rangeMax || 180;

  const toolCards = useMemo(() => [
    {
      id: 'savings' as TabType,
      index: '01',
      title: 'Fuel Savings',
      category: 'Calculators',
      tag: 'EV vs Petrol',
      metric: `Rs ${petrolPrice}/L vs Rs ${elecRate}/kWh`,
      description: 'Compare petrol bike fuel expenses against EV charging costs with monthly savings and breakeven timeline.',
      ctaLabel: 'Calculate Savings',
      featured: true,
      darkFeature: true,
      icon: <Calculator className="w-5 h-5" />,
    },
    {
      id: 'range' as TabType,
      index: '02',
      title: 'Range Estimator',
      category: 'Battery & Range',
      tag: 'Live Physics & Maps',
      metric: `Up to ${maxRangeKm} km Fleet Range`,
      description: 'Estimate real-world riding range from rider weight, speed, terrain slope, tire pressure, and route map distance.',
      ctaLabel: 'Estimate Range',
      featured: true,
      darkFeature: false,
      icon: <Gauge className="w-5 h-5" />,
    },
    {
      id: 'charging' as TabType,
      index: '03',
      title: 'Charging Cost',
      category: 'Charging & Energy',
      tag: 'WAPDA 2026',
      metric: 'Residential & Commercial Slabs',
      description: 'Calculate exact electricity bill impact and per-charge costs across verified Pakistani tariff slabs.',
      ctaLabel: 'Check Bill Impact',
      featured: false,
      darkFeature: false,
      icon: <Zap className="w-5 h-5" />,
    },
    {
      id: 'solar' as TabType,
      index: '04',
      title: 'Solar Power',
      category: 'Charging & Energy',
      tag: 'Solar Sizing',
      metric: 'PV & Inverter Calculator',
      description: 'Size solar panels and inverter capacity to charge your electric two-wheeler completely off sunshine.',
      ctaLabel: 'Size Solar Setup',
      featured: false,
      darkFeature: false,
      icon: <Sun className="w-5 h-5" />,
    },
    {
      id: 'battery' as TabType,
      index: '05',
      title: 'Battery Health',
      category: 'Battery & Range',
      tag: 'SOH Model',
      metric: 'LFP · Graphene · NMC',
      description: 'Project cycle lifespan, State of Health retention, thermal wear, and battery replacement milestones.',
      ctaLabel: 'Track SOH',
      featured: false,
      darkFeature: false,
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      id: 'rider' as TabType,
      index: '06',
      title: 'Rider Profit',
      category: 'Business Tools',
      tag: 'Bykea & InDrive',
      metric: 'Daily Net Take-Home',
      description: 'Compute net daily and monthly earnings per ride after platform commission and EV charging cost.',
      ctaLabel: 'Analyze Earnings',
      featured: false,
      darkFeature: false,
      icon: <Bike className="w-5 h-5" />,
    },
    {
      id: 'comparison' as TabType,
      index: '07',
      title: 'Side-by-Side Comparison',
      category: 'EV Research',
      tag: 'Multi-Model Matrix',
      metric: `${totalModelsCount} Models Indexed`,
      description: 'Compare battery capacity, top speed, motor power, warranty coverage, and retail pricing side by side.',
      ctaLabel: 'Compare Bikes',
      featured: false,
      darkFeature: false,
      icon: <Sliders className="w-5 h-5" />,
    },
    {
      id: 'products' as TabType,
      index: '08',
      title: 'Fleet Catalog',
      category: 'EV Research',
      tag: 'Official Datasheets',
      metric: `${totalBrandsCount} Verified Brands`,
      description: 'Browse full technical datasheets, motor variants, braking systems, and local dealer warranties.',
      ctaLabel: 'Browse Catalog',
      featured: false,
      darkFeature: false,
      icon: <Database className="w-5 h-5" />,
    }
  ], [totalModelsCount, totalBrandsCount, maxRangeKm, petrolPrice, elecRate]);

  const [activeToolCategory, setActiveToolCategory] = useState('All Tools');

  const toolCategories = [
    'All Tools',
    'Calculators',
    'Battery & Range',
    'Charging & Energy',
    'Business Tools',
    'EV Research'
  ];

  const filteredTools = useMemo(() => {
    return toolCards.filter(
      (tool) => activeToolCategory === 'All Tools' || tool.category === activeToolCategory
    );
  }, [toolCards, activeToolCategory]);

  return (
    <div className="space-y-12 pb-16">
      
      {/* 1. ATMOSPHERIC FLEET SHOWCASE HERO SECTION */}
      <section
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
        style={{ background: currentHeroTheme.bgGradient }}
        className="relative overflow-hidden rounded-3xl text-white border border-slate-800/80 shadow-xl transition-[background] duration-700"
      >
        {/* Dynamic Per-Slide Radial Spotlight & Dark Vignette */}
        <div
          style={{ background: currentHeroTheme.glow }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(2,10,20,0.48)_100%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-7 sm:px-8 sm:py-10 lg:px-12 lg:py-11">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN: Kicker, Headline, Copy, Mobile Price, CTAs & Slider Controls */}
            <div className="order-2 lg:order-1 lg:col-span-5 text-left">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                <span>2026 Pakistan EV Fleet</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-amber-300 tabular-nums">{totalModelsCount}+ Verified Models</span>
              </div>

              <h1 className="mt-3 text-3xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-[44px] text-balance">
                The Future <br className="hidden sm:inline" />
                <span className="text-emerald-400">Drives Electric.</span>
              </h1>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-200 sm:text-base">
                Real-world EV range analytics, WAPDA charging calculators, and verified electric bike &amp; scooty pricing built for Pakistan.
              </p>

              {/* Compact Mobile Active Vehicle Readout */}
              {currentHeroSlide && (
                <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 lg:hidden">
                  <span className="text-2xl font-black tracking-tight text-white tabular-nums">
                    {currentHeroSlide.priceLabel}
                  </span>
                  <span className="text-xs font-semibold text-emerald-300">
                    {currentHeroSlide.shortName}
                    {currentHeroSlide.rangeShort !== '—' ? ` · ${currentHeroSlide.rangeShort}` : ''}
                  </span>
                </div>
              )}

              {/* Primary & Secondary CTAs */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (fleetSectionRef.current) {
                      fleetSectionRef.current.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      onNavigate('products');
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F0B429] px-6 py-3 text-sm font-extrabold text-[#071B2B] shadow-lg shadow-black/25 transition-all hover:bg-amber-300 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Fleet</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('comparison')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:bg-white/20 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <span>Compare Models</span>
                </button>
              </div>

              {/* Prev / Next / Play-Pause Controls + Counter */}
              {heroSlides.length > 1 && (
                <div className="mt-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSliderIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
                    }
                    aria-label="Previous fleet vehicle"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSliderIndex((prev) => (prev + 1) % heroSlides.length)
                    }
                    aria-label="Next fleet vehicle"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsSliderPaused((prev) => !prev)}
                    aria-label={isSliderPaused ? 'Resume vehicle showcase' : 'Pause vehicle showcase'}
                    title={isSliderPaused ? 'Resume showcase' : 'Pause showcase'}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
                  >
                    {isSliderPaused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4" />}
                  </button>

                  <span className="ml-2 text-xs font-bold tracking-widest text-white/75 tabular-nums">
                    {String(activeSlideIndex + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}
                  </span>
                </div>
              )}
            </div>

            {/* CENTER COLUMN: Halo Ring, Levitating Showcase Card & Frosted Caption */}
            <div className="order-1 lg:order-2 lg:col-span-4 flex flex-col items-center justify-center">
              {currentHeroSlide ? (
                <div className="relative flex w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px] flex-col items-center">
                  {/* Frosted Circular Halo */}
                  <div
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] h-56 w-56 sm:h-68 sm:w-68 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-[2px]"
                    aria-hidden="true"
                  />

                  {/* Levitating Showcase Frame */}
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenModel) {
                        onOpenModel(currentHeroSlide.modelId);
                      } else {
                        setBrandFilter(currentHeroSlide.targetBrand);
                        fleetSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    aria-label={`Inspect ${currentHeroSlide.title}`}
                    className="animate-float relative z-10 w-full aspect-[4/3] overflow-hidden rounded-[24px] lg:rounded-[28px] border-2 border-white/30 bg-white p-4 shadow-[0_32px_68px_-16px_rgba(0,0,0,0.68)] transition-transform duration-300 hover:scale-[1.02] cursor-pointer"
                  >
                    {!failedSlideIds[currentHeroSlide.id] && currentHeroSlide.image ? (
                      <img
                        key={currentHeroSlide.id}
                        src={currentHeroSlide.image}
                        alt={currentHeroSlide.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedSlideIds((prev) => ({ ...prev, [currentHeroSlide.id]: true }))
                        }
                        className="h-full w-full object-contain transition-opacity duration-500"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#16A36A]">
                        <AnimatedEVBikeSvg className="h-40 w-40 sm:h-48 sm:w-48" />
                      </div>
                    )}
                  </button>

                  {/* Soft Ground Shadow */}
                  <div
                    className="pointer-events-none mt-2.5 h-3.5 w-36 rounded-full bg-black/50 blur-md"
                    aria-hidden="true"
                  />

                  {/* Frosted Glass Caption Plate */}
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenModel) {
                        onOpenModel(currentHeroSlide.modelId);
                      } else {
                        setBrandFilter(currentHeroSlide.targetBrand);
                        fleetSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="relative z-10 mt-2 w-full rounded-2xl border border-white/15 bg-black/35 px-4 py-2.5 text-center backdrop-blur-md transition-colors hover:bg-black/45 cursor-pointer"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 truncate">
                      {currentHeroSlide.brand} · {currentHeroSlide.category}
                    </div>
                    <div className="mt-0.5 text-sm sm:text-base font-extrabold text-white truncate">
                      {currentHeroSlide.title}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-300 truncate tabular-nums">
                      {[currentHeroSlide.rangeLabel, currentHeroSlide.topSpeed].filter(Boolean).join(' · ') || currentHeroSlide.batteryLabel}
                    </div>
                  </button>
                </div>
              ) : (
                <div className="flex h-64 w-64 items-center justify-center rounded-3xl border border-white/15 bg-white/5 text-emerald-400">
                  <AnimatedEVBikeSvg className="h-40 w-40" />
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Tabular Price, Spec Highlight, Interactive Thumbnail Dock & Next Up Card */}
            <div className="order-3 lg:col-span-3 flex flex-col justify-between gap-4">
              {currentHeroSlide && (
                <div className="hidden lg:block text-left">
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300">
                    Estimated Ex-Showroom
                  </div>
                  <div className="mt-1 text-3xl font-black tracking-tight text-white tabular-nums">
                    {currentHeroSlide.priceLabel}
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-emerald-300 truncate">
                    {[currentHeroSlide.rangeLabel, currentHeroSlide.motor].filter(Boolean).join(' · ') || currentHeroSlide.batteryLabel}
                  </div>
                </div>
              )}

              {/* Clickable Fleet Thumbnail Dock */}
              {heroSlides.length > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                  {heroSlides.map((thumbSlide, idx) => {
                    const isActive = idx === activeSlideIndex;
                    const isBroken = Boolean(failedSlideIds[thumbSlide.id]);

                    return (
                      <button
                        key={thumbSlide.id}
                        type="button"
                        onClick={() => setSliderIndex(idx)}
                        aria-label={`Select ${thumbSlide.title}`}
                        title={thumbSlide.title}
                        className={`h-11 w-11 overflow-hidden rounded-xl border bg-white p-1 transition-all cursor-pointer ${
                          isActive
                            ? 'scale-105 border-[#F0B429] ring-2 ring-[#F0B429]/50 shadow-md'
                            : 'border-white/25 opacity-70 hover:opacity-100 hover:border-white/60'
                        }`}
                      >
                        {!isBroken && thumbSlide.image ? (
                          <img
                            src={thumbSlide.image}
                            alt={thumbSlide.shortName}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedSlideIds((prev) => ({ ...prev, [thumbSlide.id]: true }))
                            }
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#071B2B]">
                            <Bike className="h-5 w-5" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Desktop "Next Up →" Card */}
              {heroSlides.length > 1 && nextHeroSlide && (
                <button
                  type="button"
                  onClick={() => setSliderIndex(nextSlideIndex)}
                  className="hidden lg:flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.08] p-2.5 text-left backdrop-blur-md transition-colors hover:bg-white/[0.15] cursor-pointer"
                >
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white p-1">
                    {!failedSlideIds[nextHeroSlide.id] && nextHeroSlide.image ? (
                      <img
                        src={nextHeroSlide.image}
                        alt={nextHeroSlide.shortName}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedSlideIds((prev) => ({ ...prev, [nextHeroSlide.id]: true }))
                        }
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#071B2B]">
                        <Bike className="h-5 w-5" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      Next Up →
                    </div>
                    <div className="truncate text-xs font-bold text-white">
                      {nextHeroSlide.title}
                    </div>
                    <div className="truncate text-[11px] text-slate-300 tabular-nums">
                      {nextHeroSlide.priceLabel}
                    </div>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Bottom Hairline Meta & Progress Bar */}
          {currentHeroSlide && (
            <div className="mt-7 hidden lg:flex items-center justify-between border-t border-white/15 pt-4">
              <div className="text-xs font-medium text-slate-300 truncate max-w-sm">
                {currentHeroSlide.brand}
                {currentHeroSlide.batteryLabel ? ` · ${currentHeroSlide.batteryLabel}` : ''}
                {currentHeroSlide.motor ? ` · ${currentHeroSlide.motor}` : ''}
              </div>

              {heroSlides.length > 1 && (
                <div className="flex items-center gap-1.5">
                  {heroSlides.map((dotSlide, dotIdx) => (
                    <button
                      key={dotSlide.id}
                      type="button"
                      onClick={() => setSliderIndex(dotIdx)}
                      aria-label={`Jump to ${dotSlide.title}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        dotIdx === activeSlideIndex
                          ? 'w-8 bg-[#F0B429]'
                          : 'w-2 bg-white/30 hover:bg-white/55'
                      }`}
                    />
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  if (fleetSectionRef.current) {
                    fleetSectionRef.current.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    onNavigate('products');
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white transition-colors hover:text-[#F0B429] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Browse All {totalModelsCount} Models</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* AI BOT ASSISTANT BANNER */}
      <section className="relative overflow-hidden rounded-3xl bg-[#F5F8F6] text-[#071B2B] p-5 sm:p-7 shadow-xs border border-slate-200/90">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-[#16A36A]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-[#F0B429]/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#071B2B] text-xs font-bold shadow-xs">
              <div className="relative flex items-center justify-center">
                <Bike className="w-3.5 h-3.5 text-[#16A36A]" />
                <Zap className="w-2 h-2 text-[#F0B429] fill-[#F0B429] absolute -top-1 -right-1" />
              </div>
              <span className="text-[#071B2B]">Automated EV Scooty AI Consultant • 24/7 Live</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#071B2B]">
              Get Instant Answers to All Your EV Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Have questions about EV scooty &amp; bike prices, battery warranty (LFP vs Graphene), K-Electric charging bills, or fuel savings? Ask our smart EV Scooty assistant anytime!
            </p>
          </div>

          <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-ev-bot', { detail: {} }));
              }}
              className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#16A36A] hover:bg-[#138e5b] text-white font-extrabold text-sm shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer border border-[#16A36A]"
            >
              <div className="relative flex items-center justify-center">
                <Bike className="w-4 h-4 text-white" />
                <Zap className="w-2.5 h-2.5 text-[#F0B429] fill-[#F0B429] absolute -top-1 -right-1.5" />
              </div>
              <span>Ask EV Scooty Bot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Click Prompts */}
        <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-semibold text-slate-500 shrink-0">Popular questions:</span>
          {[
            { label: '🛵 Best bike in Pakistan?', q: 'Which EV bike has the best range and build quality in Pakistan?' },
            { label: '💰 Petrol savings per month?', q: 'How much money can I save monthly compared to a 70cc petrol bike?' },
            { label: '⚡ K-Electric charging cost?', q: 'What is the electricity cost and units consumed for one full charge?' },
            { label: '🔋 LFP vs Graphene battery?', q: 'What is the difference between LFP and Graphene batteries?' },
            { label: '⚡ Motorway charging stations?', q: 'Where are EV fast charging stations located on M-2 Motorway and major cities in Pakistan?' },
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-ev-bot', { detail: { query: item.q } }));
              }}
              className="text-xs shrink-0 bg-white hover:bg-[#16A36A]/10 text-slate-700 hover:text-[#071B2B] border border-slate-200 hover:border-[#16A36A] px-3 py-1 rounded-full transition-colors cursor-pointer shadow-2xs"
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          2. MODERN BENTO EV TOOLS & CALCULATORS WORKBENCH
      ──────────────────────────────────────────────────────────── */}
      <section className="space-y-6">
        {/* Section Header & Segmented Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2 text-xs font-bold text-[#16A36A] tabular-nums">
              <span>{toolCards.length} Interactive Calculators &amp; Specs</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B2B] tracking-tight text-balance">
              EV Tools &amp; Calculators
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Calibrated for local electricity tariffs, solar charging, and real-world two-wheeler specs.
            </p>
          </div>

          {/* Interactive Category Switcher */}
          <div
            role="tablist"
            aria-label="Filter EV tools by category"
            className="flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200/90 overflow-x-auto no-scrollbar max-w-full"
          >
            {toolCategories.map((cat) => {
              const isSelected = activeToolCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveToolCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#071B2B] text-white'
                      : 'text-slate-600 hover:text-[#071B2B] hover:bg-slate-100/80'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {filteredTools.map((tool) => {
            const isAllView = activeToolCategory === 'All Tools';
            const spanClass = isAllView
              ? tool.featured
                ? 'lg:col-span-6'
                : 'lg:col-span-4'
              : filteredTools.length === 1
              ? 'lg:col-span-12'
              : filteredTools.length === 2
              ? 'lg:col-span-6'
              : 'lg:col-span-4';

            const isDark = isAllView && tool.darkFeature;

            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onNavigate(tool.id)}
                className={`group text-left rounded-2xl p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer relative overflow-hidden border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A36A] ${spanClass} ${
                  isDark
                    ? 'bg-[#071B2B] text-white border-[#071B2B] hover:border-[#16A36A] hover:shadow-lg hover:shadow-[#071B2B]/15'
                    : 'bg-white text-[#071B2B] border-slate-200/90 hover:border-[#16A36A]/70 hover:shadow-lg hover:shadow-slate-200/60'
                }`}
              >
                {/* Top Metadata + Visual Header */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                        isDark
                          ? 'bg-[#16A36A]/20 text-[#34D399]'
                          : 'bg-[#F5F8F6] text-[#16A36A] border border-slate-200/70'
                      }`}
                    >
                      {tool.icon}
                    </div>
                    <span
                      className={`text-xs font-semibold tabular-nums tracking-tight ${
                        isDark ? 'text-slate-400' : 'text-slate-400'
                      }`}
                    >
                      {tool.index}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div
                      className={`flex flex-wrap items-center gap-1.5 text-xs font-semibold ${
                        isDark ? 'text-emerald-300' : 'text-[#16A36A]'
                      }`}
                    >
                      <span>{tool.tag}</span>
                      <span className={isDark ? 'text-slate-600' : 'text-slate-300'} aria-hidden="true">
                        ·
                      </span>
                      <span className={`tabular-nums ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                        {tool.metric}
                      </span>
                    </div>

                    <h3
                      className={`text-lg sm:text-xl font-extrabold tracking-tight transition-colors duration-150 ${
                        isDark
                          ? 'text-white group-hover:text-[#34D399]'
                          : 'text-[#071B2B] group-hover:text-[#16A36A]'
                      }`}
                    >
                      {tool.title}
                    </h3>

                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {tool.description}
                    </p>
                  </div>
                </div>

                {/* Clean Action Footer */}
                <div
                  className={`pt-4 mt-5 border-t flex items-center justify-between text-xs font-bold ${
                    isDark
                      ? 'border-white/10 text-white'
                      : 'border-slate-100 text-[#071B2B]'
                  }`}
                >
                  <span className="whitespace-nowrap">{tool.ctaLabel}</span>
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-150 ${
                      isDark
                        ? 'bg-white/10 text-white group-hover:bg-[#16A36A]'
                        : 'bg-[#F5F8F6] text-slate-600 group-hover:bg-[#16A36A] group-hover:text-white'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>


      {/* ───────────────────────────────────────────────────────────
          3. FLEET SHOWCASE WITH RICH INTERACTIVE FILTERS
      ──────────────────────────────────────────────────────────── */}
      <section ref={fleetSectionRef} id="fleet-explorer" className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-xs space-y-6 scroll-mt-24">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Pakistan EV Fleet Explorer
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {filteredModels.length} of {totalModelsCount} Bikes
              </span>
              {totalPages > 1 && (
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold">
                  Page {validCurrentPage} of {totalPages}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Filter by manufacturer, battery chemistry (LFP, Graphene, NMC), and price tier with live savings calculation.
            </p>
          </div>

          {/* View Mode Toggle (Grid vs Table) */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200/80 text-xs font-bold">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Table</span>
              </button>
            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────
            RICH FILTER TOOLBAR
        ─────────────────────────────────────────────── */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 space-y-3.5">
          
          {/* Row 1: Search & Brand Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Search model, brand, motor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs font-medium border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:bg-white bg-white/80 transition-all text-slate-800"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 text-xs px-1"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Manufacturer / Company Filter */}
            <div>
              <select
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                aria-label="Filter by Company / Brand"
                className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-xl outline-none focus:border-blue-600 bg-white text-slate-800 cursor-pointer"
              >
                <option value="all">🏢 All Companies ({totalBrandsCount} Brands)</option>
                {brands.filter(b => b !== 'all').map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Battery Chemistry Filter */}
            <div>
              <select
                value={batteryFilter}
                onChange={(e) => setBatteryFilter(e.target.value)}
                aria-label="Filter by Battery Chemistry"
                className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-xl outline-none focus:border-blue-600 bg-white text-slate-800 cursor-pointer"
              >
                {batteryTypes.map(type => (
                  <option key={type.id} value={type.id}>🔋 {type.label}</option>
                ))}
              </select>
            </div>

            {/* Price Tier Filter */}
            <div>
              <select
                value={priceTier}
                onChange={(e) => setPriceTier(e.target.value)}
                aria-label="Filter by Price Tier"
                className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-xl outline-none focus:border-blue-600 bg-white text-slate-800 cursor-pointer"
              >
                <option value="all">💵 All Price Ranges</option>
                <option value="under-200k">Under PKR 200,000</option>
                <option value="200k-300k">PKR 200,000 - 300,000</option>
                <option value="300k-400k">PKR 300,000 - 400,000</option>
                <option value="above-400k">Above PKR 400,000</option>
              </select>
            </div>

          </div>

          {/* Row 2: Sort By & Quick Brand Chips */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/60">
            
            {/* Quick Brand Badges */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
              <span className="text-[10px] font-black uppercase text-slate-600 tracking-wider mr-1 shrink-0">
                Top Brands:
              </span>
              {['all', 'Crown Electric', 'YADEA', 'Metro EV', 'REVOO', 'VLEKTRA', 'Jinpeng', 'Evee', 'MS Jaguar'].map((brand) => (
                <button
                  key={brand}
                  onClick={() => setBrandFilter(brand)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                    brandFilter === brand
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
                  }`}
                >
                  {brand === 'all' ? 'All' : brand}
                </button>
              ))}
            </div>

            {/* Sort & Reset Actions */}
            <div className="flex items-center gap-2 ml-auto">
              <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  aria-label="Sort models by"
                  className="bg-transparent font-bold text-slate-700 outline-none cursor-pointer text-xs"
                >
                  <option value="recommended">Sort: Recommended</option>
                  <option value="range-desc">Sort: Highest Range</option>
                  <option value="price-asc">Sort: Price (Low to High)</option>
                  <option value="price-desc">Sort: Price (High to Low)</option>
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-lg border border-rose-200 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

          </div>

        </div>

        {/* ──────────────────────────────────────────────
            VIEW 1: MODERN CARD GRID VIEW
        ─────────────────────────────────────────────── */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedModels.map((ev) => {
              const avgRefRange = ((ev.rangeMin || 0) + (ev.rangeMax || ev.rangeMin || 0)) / 2;
              const realRange = avgRefRange * rangeAcc;
              const unitsToFull = (ev.batteryWh / 1000) / efficiency;
              const unitsPerKm = unitsToFull / Math.max(1, realRange);
              const evMonthlyCost = monthlyKm * unitsPerKm * elecRate;
              const monthlySavings = Math.max(0, petrolMonthlyCost - evMonthlyCost);
              const breakevenMonths = ev.price && monthlySavings > 0 ? Math.ceil(ev.price / monthlySavings) : null;

              // Color badge by chemistry
              const isLFP = ev.batteryType.toLowerCase().includes('lfp') || ev.chemistry === 'lfp';
              const isGraphene = ev.batteryType.toLowerCase().includes('graphene') || ev.chemistry === 'graphene';

              return (
                <div
                  key={ev.id}
                  className="bg-white border border-slate-200 hover:border-blue-500/60 rounded-2xl p-4 sm:p-5 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between relative group"
                >
                  {/* Top Metadata */}
                  <div>
                    {/* Vehicle Photo or Animated SVG Vector Graphics */}
                    <div className="relative w-full h-36 mb-3 bg-gradient-to-b from-slate-50 via-blue-50/20 to-slate-100 rounded-xl overflow-hidden border border-slate-100 flex items-center justify-center p-2 group-hover:border-blue-300 transition-colors">
                      {ev.image ? (
                        <img
                          src={ev.image}
                          alt={getFullName(ev)}
                          className="max-h-full max-w-full object-contain mix-blend-multiply filter drop-shadow-xs group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const parent = e.currentTarget.parentElement;
                            if (parent) {
                              const fallback = parent.querySelector('.svg-bike-fallback');
                              if (fallback) fallback.classList.remove('hidden');
                            }
                          }}
                        />
                      ) : null}
                      <div className={`svg-bike-fallback ${ev.image ? 'hidden' : 'block'} w-full h-full flex items-center justify-center`}>
                        <AnimatedEVBikeSvg className="w-full h-28 text-blue-600" />
                      </div>
                      
                      {/* Floating Speed & Battery Badge */}
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-xs text-[9px] font-bold text-slate-700 border border-slate-200 shadow-2xs flex items-center gap-1">
                        <Zap className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
                        <span>{ev.topSpeed || 'EV'}</span>
                      </div>
                    </div>

                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600">
                            {ev.brand}
                          </span>
                          {ev.category && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                              {ev.category}
                            </span>
                          )}
                        </div>
                        <h3 className="text-base font-black text-slate-900 leading-tight mt-0.5">
                          <a
                            href={`/ev/${encodeURIComponent(ev.id)}`}
                            onClick={(e) => {
                              e.preventDefault();
                              if (onOpenModel) onOpenModel(ev.id);
                              else if (onSelectModelForTool) onSelectModelForTool(ev.id, 'products');
                            }}
                            className="hover:text-[#16A36A] transition-colors"
                          >
                            {ev.model} {ev.variant ? `(${ev.variant})` : ''}
                          </a>
                        </h3>
                      </div>
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider border ${
                        isLFP 
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                          : isGraphene 
                          ? 'bg-purple-50 text-purple-800 border-purple-200' 
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}>
                        {isLFP ? 'Lithium LFP' : isGraphene ? 'Graphene' : ev.chemistry || 'Battery'}
                      </span>
                    </div>

                    {/* Price & Motor Tag */}
                    <div className="flex items-baseline justify-between pt-1 pb-3 border-b border-slate-100">
                      <div className="text-lg font-black text-slate-900">
                        {formatPKR(ev.price)}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500 truncate max-w-[150px]">
                        {ev.motor}
                      </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-3 gap-2 py-3 text-center bg-slate-50/80 rounded-xl my-3 border border-slate-100">
                      <div>
                        <span className="text-[9px] uppercase font-extrabold text-slate-600 block">Est Range</span>
                        <span className="text-xs font-bold text-blue-600">~{Math.round(realRange)} km</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-extrabold text-slate-600 block">Top Speed</span>
                        <span className="text-xs font-bold text-slate-800">{ev.topSpeed}</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-extrabold text-slate-600 block">Capacity</span>
                        <span className="text-xs font-bold text-slate-800">{(ev.batteryWh / 1000).toFixed(1)} kWh</span>
                      </div>
                    </div>

                    {/* Monthly Savings Highlight */}
                    <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100 flex items-center justify-between text-xs mb-3">
                      <div>
                        <span className="text-[10px] font-bold text-emerald-800 block">Monthly Petrol Save</span>
                        <span className="text-sm font-black text-emerald-700">
                          Rs {Math.round(monthlySavings).toLocaleString('en-PK')}/mo
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] font-bold text-emerald-600 block">Breakeven</span>
                        <span className="text-xs font-extrabold text-emerald-800">
                          {breakevenMonths !== null ? `${breakevenMonths} Months` : 'On Request'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-1.5">
                    <button
                      onClick={() => {
                        if (onSelectModelForTool) onSelectModelForTool(ev.id, 'range');
                        else onNavigate('range');
                      }}
                      className="w-full py-2 px-1.5 rounded-xl bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-700 text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Gauge className="w-3.5 h-3.5" />
                      <span>Simulate</span>
                    </button>

                    <button
                      onClick={() => {
                        if (onSelectModelForTool) onSelectModelForTool(ev.id, 'comparison');
                        else onNavigate('comparison');
                      }}
                      className="w-full py-2 px-1.5 rounded-xl bg-emerald-50 hover:bg-[#16A36A] hover:text-white text-[#16A36A] text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      <span>Compare</span>
                    </button>

                    <button
                      onClick={() => {
                        if (onSelectModelForTool) onSelectModelForTool(ev.id, 'savings');
                        else onNavigate('savings');
                      }}
                      className="w-full py-2 px-1.5 rounded-xl bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-700 text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>Savings</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* ──────────────────────────────────────────────
            VIEW 2: DATA-DENSE COMPARISON TABLE
        ─────────────────────────────────────────────── */}
        {viewMode === 'table' && (
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-3.5 font-extrabold">Model &amp; Manufacturer</th>
                  <th className="p-3.5 font-extrabold">Battery Chemistry</th>
                  <th className="p-3.5 font-extrabold">Capacity</th>
                  <th className="p-3.5 font-extrabold">Real Range</th>
                  <th className="p-3.5 font-extrabold">Top Speed</th>
                  <th className="p-3.5 font-extrabold">Retail Price</th>
                  <th className="p-3.5 font-extrabold">Fuel Savings</th>
                  <th className="p-3.5 font-extrabold">Breakeven</th>
                  <th className="p-3.5 text-right font-extrabold">Quick Tools</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {paginatedModels.map((ev) => {
                  const avgRefRange = ((ev.rangeMin || 0) + (ev.rangeMax || ev.rangeMin || 0)) / 2;
                  const realRange = avgRefRange * rangeAcc;
                  const unitsToFull = (ev.batteryWh / 1000) / efficiency;
                  const unitsPerKm = unitsToFull / Math.max(1, realRange);
                  const evMonthlyCost = monthlyKm * unitsPerKm * elecRate;
                  const savings = Math.max(0, petrolMonthlyCost - evMonthlyCost);
                  const breakevenMonths = ev.price && savings > 0 ? Math.ceil(ev.price / savings) : null;

                  return (
                    <tr key={ev.id} className="hover:bg-blue-50/40 transition-colors">
                      <td className="p-3.5 font-bold text-slate-900">
                        <div>
                          <a
                            href={`/ev/${encodeURIComponent(ev.id)}`}
                            onClick={(e) => {
                              e.preventDefault();
                              if (onOpenModel) onOpenModel(ev.id);
                              else if (onSelectModelForTool) onSelectModelForTool(ev.id, 'products');
                            }}
                            className="hover:text-[#16A36A] transition-colors"
                          >
                            {getFullName(ev)}
                          </a>
                        </div>
                        <div className="text-[10px] text-slate-400 font-normal">{ev.motor}</div>
                      </td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                          {ev.batteryType}
                        </span>
                      </td>
                      <td className="p-3.5 font-bold text-slate-800">{ev.batteryWh} Wh</td>
                      <td className="p-3.5 font-black text-blue-600">~{Math.round(realRange)} km</td>
                      <td className="p-3.5 font-medium text-slate-700">{ev.topSpeed}</td>
                      <td className="p-3.5 font-black text-slate-900">{formatPKR(ev.price)}</td>
                      <td className="p-3.5 font-black text-emerald-600">
                        Rs {Math.round(savings).toLocaleString('en-PK')}
                      </td>
                      <td className="p-3.5 font-bold text-amber-700">
                        {breakevenMonths !== null ? `${breakevenMonths} Mo` : '—'}
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              if (onSelectModelForTool) onSelectModelForTool(ev.id, 'range');
                              else onNavigate('range');
                            }}
                            className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                            title="Simulate Range"
                          >
                            Range
                          </button>
                          <button
                            onClick={() => {
                              if (onSelectModelForTool) onSelectModelForTool(ev.id, 'comparison');
                              else onNavigate('comparison');
                            }}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-[10px] font-bold hover:bg-[#071B2B] hover:text-white transition-colors cursor-pointer"
                            title="Compare Side-by-Side"
                          >
                            Compare
                          </button>
                          <button
                            onClick={() => {
                              if (onSelectModelForTool) onSelectModelForTool(ev.id, 'savings');
                              else onNavigate('savings');
                            }}
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                            title="Calculate Savings"
                          >
                            Savings
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* ──────────────────────────────────────────────
            PAGINATION CONTROLS (MOBILE & DESKTOP)
        ─────────────────────────────────────────────── */}
        {filteredModels.length > 0 && !isBrandSelected && (
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Left: Summary & Per-Page selector */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 text-xs text-slate-600">
              <span>
                Showing <span className="font-extrabold text-slate-900">{startIndex + 1}</span>–
                <span className="font-extrabold text-slate-900">{endIndex}</span> of{' '}
                <span className="font-extrabold text-slate-900">{filteredModels.length}</span> bikes
              </span>

              <span className="hidden sm:inline text-slate-300">|</span>

              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 font-medium">Bikes per page:</span>
                {[6, 9, 12, 18].map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      setItemsPerPage(size);
                      setCurrentPage(1);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      itemsPerPage === size
                        ? 'bg-[#16A36A] text-white shadow-xs font-black'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Page Navigation Buttons */}
            {totalPages > 1 && (
              <div className="flex items-center gap-1">
                {/* First Page */}
                <button
                  onClick={() => goToPage(1)}
                  disabled={validCurrentPage === 1}
                  className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  title="First Page"
                  aria-label="First page"
                >
                  <ChevronsLeft className="w-4 h-4" />
                </button>

                {/* Previous Page */}
                <button
                  onClick={() => goToPage(validCurrentPage - 1)}
                  disabled={validCurrentPage === 1}
                  className="flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-xs font-bold transition-colors"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                {/* Page Numbers */}
                <div className="flex items-center gap-1 px-1">
                  {getPageNumbers().map((p, idx) => {
                    if (p === '...') {
                      return (
                        <span key={`ellipsis-${idx}`} className="px-1.5 text-slate-400 text-xs font-bold">
                          …
                        </span>
                      );
                    }
                    const isCurrent = p === validCurrentPage;
                    return (
                      <button
                        key={`page-${p}`}
                        onClick={() => goToPage(p as number)}
                        className={`min-w-[34px] h-8 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-[#16A36A] text-white shadow-xs font-black ring-2 ring-[#16A36A]/20'
                            : 'text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>

                {/* Next Page */}
                <button
                  onClick={() => goToPage(validCurrentPage + 1)}
                  disabled={validCurrentPage === totalPages}
                  className="flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-xs font-bold transition-colors"
                  aria-label="Next page"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Last Page */}
                <button
                  onClick={() => goToPage(totalPages)}
                  disabled={validCurrentPage === totalPages}
                  className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  title="Last Page"
                  aria-label="Last page"
                >
                  <ChevronsRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>
        )}

        {/* Brand all products status strip */}
        {filteredModels.length > 0 && isBrandSelected && (
          <div className="pt-4 border-t border-slate-100 text-center text-xs font-bold text-slate-600">
            Showing all {filteredModels.length} models for <strong className="text-slate-900 font-extrabold">{brandFilter}</strong>
          </div>
        )}

        {/* Empty State */}
        {filteredModels.length === 0 && (
          <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-3">
            <Info className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No EV models match your filter criteria</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try resetting the company name, price range, or battery chemistry filter to view available electric bikes.
            </p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-sm hover:bg-blue-700 transition-colors inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}

      </section>

      {/* 4. SEO KNOWLEDGE & FREQUENTLY ASKED QUESTIONS (PAKISTAN + GLOBAL) */}
      <section className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#16A36A]">
              Pakistan &amp; Global EV Knowledgebase
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#071B2B] tracking-tight">
              Electric Vehicle Buying, Charging &amp; Savings FAQs
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Data-backed answers on EV vs petrol savings, kWh charging tariffs, LFP vs graphene battery lifespan, and solar EV charging.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onNavigate('blogs')}
              className="px-4 py-2 rounded-xl bg-[#F5F8F6] hover:bg-slate-100 text-[#071B2B] border border-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              Read {totalBlogsCount} EV Guides
            </button>
            <button
              onClick={() => onNavigate('savings')}
              className="px-4 py-2 rounded-xl bg-[#16A36A] hover:bg-[#138a59] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Open Savings Calculator
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HOME_FAQS.map((faq, idx) => (
            <article
              key={idx}
              className="p-5 rounded-2xl bg-[#F5F8F6]/70 border border-slate-200/80 space-y-2"
            >
              <h3 className="text-sm sm:text-base font-extrabold text-[#071B2B] leading-snug">
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {faq.a}
              </p>
            </article>
          ))}
        </div>

        <nav aria-label="Popular EV SEO Tools" className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-slate-500 mr-1">Explore Tools:</span>
          {[
            { id: 'products' as TabType, label: 'Electric Bikes (/ev)', href: '/ev' },
            { id: 'products' as TabType, label: 'EV Fleet Catalog', href: '/products' },
            { id: 'savings' as TabType, label: 'EV vs Petrol Savings', href: '/savings' },
            { id: 'range' as TabType, label: 'Range Estimator', href: '/range' },
            { id: 'charging' as TabType, label: 'kWh Charging Cost', href: '/charging' },
            { id: 'solar' as TabType, label: 'Solar EV Sizing', href: '/solar' },
            { id: 'battery' as TabType, label: 'Battery SOH Health', href: '/battery' },
            { id: 'rider' as TabType, label: 'Rider Profit ROI', href: '/rider' },
            { id: 'comparison' as TabType, label: 'Side-by-Side Comparison', href: '/comparison' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                if (link.href === '/ev') {
                  window.history.pushState({ tab: 'products' }, '', '/ev');
                }
                onNavigate(link.id);
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-[#16A36A]/10 text-[#071B2B] hover:text-[#16A36A] border border-slate-200 font-semibold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <details className="pt-2 border-t border-slate-100 text-xs text-slate-600">
          <summary className="cursor-pointer font-bold text-[#071B2B] hover:text-[#16A36A] select-none">
            Browse Complete Pakistan EV Models Directory ({allModels.length} Models)
          </summary>
          <nav aria-label="All EV Models Directory" className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1.5 max-h-72 overflow-y-auto pr-1">
            {allModels.map((m) => (
              <a
                key={m.id}
                href={`/ev/${encodeURIComponent(m.id)}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenModel) onOpenModel(m.id);
                }}
                className="truncate px-2 py-1 rounded hover:bg-slate-50 hover:text-[#16A36A] transition-colors"
              >
                {getFullName(m)}
              </a>
            ))}
          </nav>
        </details>
      </section>

    </div>
  );
};

export default HomeOverview;
