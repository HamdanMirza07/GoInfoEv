import React, { useState, useMemo, useRef, useEffect } from 'react';
import { EV_MODELS, EVModel, formatPKR, getFullName } from '../data/evModels';
import { TabType } from './Navbar';
import { useSubscription } from '../context/SubscriptionContext';
import { useCatalog } from '../context/CatalogContext';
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
  ArrowLeftRight
} from 'lucide-react';

interface HomeOverviewProps {
  onNavigate: (tab: TabType) => void;
  onSelectModelForTool?: (modelId: string, tool: TabType) => void;
  onOpenModel?: (modelId: string) => void;
}

export const HomeOverview: React.FC<HomeOverviewProps> = ({ onNavigate, onSelectModelForTool, onOpenModel }) => {
  const { isSubscriber, isPending, remainingUses, freeUsesCount, maxFreeUses, openSubscriptionModal } = useSubscription();
  const { models: activeCatalogModels } = useCatalog();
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
      const rangeLabel =
        m.rangeMin && m.rangeMax && m.rangeMax > m.rangeMin
          ? `${m.rangeMin}–${m.rangeMax} km Range`
          : m.rangeMax || m.rangeMin
          ? `${m.rangeMax || m.rangeMin} km Range`
          : m.topSpeed || '';
      const specs = [priceLabel, rangeLabel].filter(Boolean).join(' • ');
      const fullName = getFullName(m);

      return {
        id: `fleet-slide-${m.id}`,
        modelId: m.id,
        title: fullName,
        category: m.category || m.brand || 'EV Fleet',
        specs,
        alt: `${fullName}${m.category ? ` - ${m.category}` : ''}`,
        image: m.image || '',
        targetBrand: m.brand,
      };
    });
  }, [allModels]);

  const [sliderIndex, setSliderIndex] = useState(0);
  const [failedSlideIds, setFailedSlideIds] = useState<Record<string, boolean>>({});
  const activeSlideIndex = heroSlides.length > 0 ? sliderIndex % heroSlides.length : 0;

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const interval = setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % heroSlides.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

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
      
      {/* 1. PREMIUM LIGHT AUTOMOTIVE EV HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-[#F5F8F6] p-6 sm:p-10 lg:p-12 border border-slate-200/90 shadow-xs">
        {/* Soft Ambient Glows */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#16A36A]/10 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-[#F0B429]/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Hero Copy & Stats */}
          <div className="lg:col-span-6 space-y-5 text-left">
            {/* Clean Metadata Kicker */}
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#071B2B]">
              <span>2026 Collection</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="text-[#16A36A]">{totalModelsCount}+ Verified EV Bikes &amp; Scooties</span>
            </div>

            {/* Big Headline in Deep Navy & Electric Green */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#071B2B] text-balance">
              The Future <br />
              <span className="text-[#16A36A]">
                Drives Now.
              </span>
            </h1>

            {/* Subtitle Description */}
            <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
              Precision EV calculators, real-world range analytics, and verified electric bike &amp; scooty specs built for Pakistan and global EV riders. Zero emissions. Infinite savings.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button 
                onClick={() => {
                  if (fleetSectionRef.current) {
                    fleetSectionRef.current.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    onNavigate('products');
                  }
                }}
                className="px-7 py-3.5 rounded-full bg-[#16A36A] hover:bg-[#138a59] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#16A36A]/20 transition-all transform hover:-translate-y-0.5 flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore Models</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button 
                onClick={() => onNavigate('comparison')}
                className="px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#071B2B] border border-slate-200 shadow-xs hover:border-[#16A36A]/40 text-sm sm:text-base font-semibold transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Zap className="w-4 h-4 text-[#16A36A]" />
                <span>Side-by-Side Comparison</span>
              </button>
            </div>

            {/* Bottom Floating Stats Cards Row in Pure White */}
            <div className="pt-4 grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
              <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 shadow-xs transition-colors">
                <div className="text-2xl sm:text-3xl font-black text-[#071B2B] tracking-tight tabular-nums flex items-baseline gap-1">
                  <span>{maxRangeModel?.rangeMax || 180}</span>
                  <span className="text-xs sm:text-sm font-bold text-[#16A36A]">km</span>
                </div>
                <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">
                  Max Range
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 shadow-xs transition-colors">
                <div className="text-2xl sm:text-3xl font-black text-[#071B2B] tracking-tight tabular-nums flex items-baseline gap-1">
                  <span>4.2</span>
                  <span className="text-xs sm:text-sm font-bold text-[#16A36A]">s</span>
                </div>
                <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">
                  0-50 km/h
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 shadow-xs transition-colors">
                <div className="text-2xl sm:text-3xl font-black text-[#071B2B] tracking-tight tabular-nums flex items-baseline gap-1">
                  <span>90</span>
                  <span className="text-xs sm:text-sm font-bold text-[#16A36A]">kph</span>
                </div>
                <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">
                  Top Speed
                </div>
              </div>
            </div>
          </div>

          {/* Right Animated E-Bike & Electric Scooty Slider Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[290px] sm:h-[380px] lg:h-[420px] w-full rounded-2xl overflow-hidden bg-gradient-to-br from-white via-[#F5F8F6] to-emerald-50/50 border border-slate-200/80 shadow-xs">
              {heroSlides.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                const isBroken = Boolean(failedSlideIds[slide.id]);

                return (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 flex items-center justify-center p-4 sm:p-6 transition-all duration-700 ease-out ${
                      isActive
                        ? 'opacity-100 scale-100 translate-x-0'
                        : 'opacity-0 scale-95 translate-x-6 pointer-events-none'
                    }`}
                  >
                    {/* Subtle backdrop glow */}
                    <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#16A36A]/10 blur-3xl pointer-events-none"></div>

                    {!isBroken && slide.image ? (
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        referrerPolicy="no-referrer"
                        onClick={() => {
                          if (onOpenModel) {
                            onOpenModel(slide.modelId);
                          } else {
                            setBrandFilter(slide.targetBrand);
                            fleetSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        onError={() =>
                          setFailedSlideIds((prev) => ({ ...prev, [slide.id]: true }))
                        }
                        className="relative z-10 w-full h-full max-h-[220px] sm:max-h-[300px] lg:max-h-[330px] object-contain mix-blend-multiply drop-shadow-xl transition-transform duration-500 cursor-pointer"
                      />
                    ) : (
                      <div className="relative z-10 flex items-center justify-center w-48 h-48 sm:w-64 sm:h-64 text-[#16A36A]">
                        <AnimatedEVBikeSvg className="w-full h-full" />
                      </div>
                    )}

                    {/* Floating Model Info Card */}
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-20 flex items-center justify-between gap-3 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl px-3.5 py-2.5 shadow-sm">
                      <button
                        type="button"
                        onClick={() => {
                          if (onOpenModel) {
                            onOpenModel(slide.modelId);
                          } else {
                            setBrandFilter(slide.targetBrand);
                            if (fleetSectionRef.current) {
                              fleetSectionRef.current.scrollIntoView({ behavior: 'smooth' });
                            }
                          }
                        }}
                        className="flex items-center gap-3 text-left min-w-0 cursor-pointer group"
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#071B2B] text-[#16A36A] flex items-center justify-center shrink-0">
                          <Zap className="w-4 h-4 fill-[#F0B429] text-[#F0B429]" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-black text-[#071B2B] truncate group-hover:text-[#16A36A] transition-colors">
                            {slide.title}
                          </div>
                          <div className="text-[10px] sm:text-xs font-semibold text-slate-600 truncate">
                            <span className="text-[#16A36A] font-bold">{slide.category}</span>
                            {slide.specs && (
                              <>
                                <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                                <span>{slide.specs}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </button>

                      {/* Prev / Dots / Next Controls */}
                      {heroSlides.length > 1 && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setSliderIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
                            }
                            aria-label="Previous vehicle slide"
                            className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[#071B2B] transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <div className="hidden sm:flex items-center gap-1 px-1">
                            {heroSlides.map((dotSlide, dotIdx) => (
                              <button
                                key={dotSlide.id}
                                type="button"
                                onClick={() => setSliderIndex(dotIdx)}
                                aria-label={`View ${dotSlide.title}`}
                                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                  dotIdx === activeSlideIndex
                                    ? 'w-5 bg-[#16A36A]'
                                    : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                                }`}
                              />
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setSliderIndex((prev) => (prev + 1) % heroSlides.length)
                            }
                            aria-label="Next vehicle slide"
                            className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[#071B2B] transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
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
              Read 40+ EV Guides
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
