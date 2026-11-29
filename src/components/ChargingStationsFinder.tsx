import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpDown,
  Bike,
  Check,
  Clock,
  Compass,
  Copy,
  Crosshair,
  ExternalLink,
  Filter,
  LayoutGrid,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  PlugZap,
  Radio,
  RotateCcw,
  Search,
  SlidersHorizontal,
  SplitSquareHorizontal,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import {
  CSV_DATASET_STATS,
  INITIAL_MERGED_CSV_STATIONS,
} from '../data/importedCsvStations';
import {
  DatasetSource,
  haversineKm,
  mergeChargingCsvDatasets,
  ParsedCsvDatasetStats,
  UnifiedChargingStation,
} from '../utils/chargingCsvParser';
import { ChargingStationsMap, LiveCoordinates } from './ChargingStationsMap';

interface ChargingStationsFinderProps {
  onContactClick?: () => void;
}

type ViewMode = 'split' | 'map' | 'grid';
type SortMode = 'nearest' | 'power-desc' | 'price-asc' | 'city-asc' | 'name-asc';
type PowerFilter = 'all' | 'ultra' | 'fast' | 'ac' | 'ebike';
type SourceFilter = 'all' | 'ChargePK' | 'ChargeStationMap' | 'both';

const QUICK_CITIES = [
  'All Cities',
  'Islamabad',
  'Lahore',
  'Karachi',
  'Rawalpindi',
  'Multan',
  'Faisalabad',
  'Peshawar',
  'Gujranwala',
  'Sialkot',
  'Hyderabad',
  'Bhera',
  'Nathia Gali',
];

const INITIAL_VISIBLE_COUNT = 30;

export const ChargingStationsFinder: React.FC<ChargingStationsFinderProps> = ({
  onContactClick,
}) => {
  const [stations, setStations] = useState<UnifiedChargingStation[]>(INITIAL_MERGED_CSV_STATIONS);
  const [datasetStats, setDatasetStats] = useState<ParsedCsvDatasetStats>(CSV_DATASET_STATS);

  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedCorridor, setSelectedCorridor] = useState('All Corridors');
  const [selectedOperator, setSelectedOperator] = useState('All Operators');
  const [selectedConnector, setSelectedConnector] = useState('All Connectors');
  const [powerFilter, setPowerFilter] = useState<PowerFilter>('all');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [onlyPriced, setOnlyPriced] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('power-desc');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const [selectedStation, setSelectedStation] = useState<UnifiedChargingStation | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [userLocation, setUserLocation] = useState<LiveCoordinates | null>(null);
  const [isTrackingLive, setIsTrackingLive] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [centerOnUserNonce, setCenterOnUserNonce] = useState(0);
  const [fitBoundsNonce, setFitBoundsNonce] = useState(0);

  const watchIdRef = useRef<number | null>(null);
  const mapSectionRef = useRef<HTMLDivElement | null>(null);
  const customCsvInputRef = useRef<HTMLInputElement | null>(null);

  // Sync live CSV files cleanly on mount so edits to either public CSV reflect immediately
  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/assets/aistudio/chargepk-data_f6d92c05.csv').then((r) => (r.ok ? r.text() : '')),
      fetch('/assets/aistudio/chargestationmap-data_09adb7da.csv').then((r) => (r.ok ? r.text() : '')),
    ])
      .then(([cpkText, csmText]) => {
        if (!active || (!cpkText && !csmText)) return;
        const parsed = mergeChargingCsvDatasets(cpkText, csmText);
        if (parsed.stations.length > 0) {
          setStations(parsed.stations);
          setDatasetStats(parsed.stats);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Cleanup live watchPosition on unmount
  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  const stopLiveTracking = useCallback(() => {
    if (watchIdRef.current !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsTrackingLive(false);
    setGpsLoading(false);
  }, []);

  const startLiveLocation = useCallback(
    (continuousWatch = true) => {
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        setGpsError('Geolocation is not supported in this browser.');
        return;
      }
      setGpsError(null);
      setGpsLoading(true);

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords: LiveCoordinates = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
            updatedAt: Date.now(),
          };
          setUserLocation(coords);
          setGpsLoading(false);
          setSortMode('nearest');
          setCenterOnUserNonce((n) => n + 1);

          if (continuousWatch) {
            if (watchIdRef.current !== null) {
              navigator.geolocation.clearWatch(watchIdRef.current);
            }
            watchIdRef.current = navigator.geolocation.watchPosition(
              (livePos) => {
                setUserLocation({
                  lat: livePos.coords.latitude,
                  lng: livePos.coords.longitude,
                  accuracy: livePos.coords.accuracy,
                  updatedAt: Date.now(),
                });
              },
              () => {},
              { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 }
            );
            setIsTrackingLive(true);
          }
        },
        (err) => {
          setGpsLoading(false);
          setIsTrackingLive(false);
          if (err.code === err.PERMISSION_DENIED) {
            setGpsError('Location permission denied. Please allow GPS access to find nearest chargers.');
          } else {
            setGpsError('Unable to detect live GPS location right now. Try selecting your city below.');
          }
        },
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 }
      );
    },
    []
  );

  // Derived dynamic dropdown options with counts
  const cityOptions = useMemo(() => {
    const counts: Record<string, number> = {};
    stations.forEach((s) => {
      counts[s.city] = (counts[s.city] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [stations]);

  const corridorOptions = useMemo(() => {
    const counts: Record<string, number> = {};
    stations.forEach((s) => {
      counts[s.corridor] = (counts[s.corridor] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [stations]);

  const operatorOptions = useMemo(() => {
    const counts: Record<string, number> = {};
    stations.forEach((s) => {
      counts[s.operator] = (counts[s.operator] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [stations]);

  const connectorOptions = useMemo(() => {
    const counts: Record<string, number> = {};
    stations.forEach((s) => {
      s.connectors.forEach((c) => {
        counts[c] = (counts[c] || 0) + 1;
      });
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [stations]);

  const maxStationPower = useMemo(() => {
    return stations.reduce((max, st) => Math.max(max, st.powerKW ?? 0), 0);
  }, [stations]);

  // Filtering + Distance Computation + Sorting
  const filteredWithDistance = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = stations.filter((st) => {
      if (selectedCity !== 'All Cities' && st.city.toLowerCase() !== selectedCity.toLowerCase()) {
        return false;
      }
      if (selectedCorridor !== 'All Corridors' && st.corridor !== selectedCorridor) {
        return false;
      }
      if (selectedOperator !== 'All Operators' && st.operator !== selectedOperator) {
        return false;
      }
      if (selectedConnector !== 'All Connectors' && !st.connectors.includes(selectedConnector)) {
        return false;
      }
      if (powerFilter === 'ultra' && (st.powerKW === null || st.powerKW < 100)) return false;
      if (powerFilter === 'fast' && st.powerTier !== 'fast') return false;
      if (powerFilter === 'ac' && st.powerTier !== 'ac') return false;
      if (powerFilter === 'ebike' && !st.eBikeCompatible) return false;

      if (sourceFilter === 'ChargePK' && !st.sources.includes('ChargePK')) return false;
      if (sourceFilter === 'ChargeStationMap' && !st.sources.includes('ChargeStationMap')) return false;
      if (sourceFilter === 'both' && st.sources.length < 2) return false;

      if (onlyPriced && st.pricePKR === null) return false;

      if (q) {
        const haystack = `${st.name} ${st.city} ${st.address} ${st.operator} ${st.corridor} ${st.connectors.join(' ')} ${st.phone || ''} ${st.notes || ''}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const enriched = filtered.map((station) => ({
      station,
      distanceKm: userLocation
        ? haversineKm(userLocation.lat, userLocation.lng, station.lat, station.lng)
        : null,
    }));

    enriched.sort((a, b) => {
      if (sortMode === 'nearest' && a.distanceKm !== null && b.distanceKm !== null) {
        return a.distanceKm - b.distanceKm;
      }
      if (sortMode === 'power-desc') {
        const diff = (b.station.powerKW ?? -1) - (a.station.powerKW ?? -1);
        if (diff !== 0) return diff;
      }
      if (sortMode === 'price-asc') {
        const pA = a.station.pricePKR ?? 99999;
        const pB = b.station.pricePKR ?? 99999;
        if (pA !== pB) return pA - pB;
      }
      if (sortMode === 'city-asc') {
        const c = a.station.city.localeCompare(b.station.city);
        if (c !== 0) return c;
      }
      return a.station.name.localeCompare(b.station.name);
    });

    return enriched;
  }, [
    stations,
    searchQuery,
    selectedCity,
    selectedCorridor,
    selectedOperator,
    selectedConnector,
    powerFilter,
    sourceFilter,
    onlyPriced,
    sortMode,
    userLocation,
  ]);

  const filteredStationsOnly = useMemo(
    () => filteredWithDistance.map((item) => item.station),
    [filteredWithDistance]
  );

  // Closest 3 chargers when live location is enabled (ignoring filters if needed, or across all stations)
  const nearestStationsSnapshot = useMemo(() => {
    if (!userLocation) return [];
    return stations
      .map((station) => ({
        station,
        distanceKm: haversineKm(userLocation.lat, userLocation.lng, station.lat, station.lng),
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .slice(0, 3);
  }, [stations, userLocation]);

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCity !== 'All Cities' ||
    selectedCorridor !== 'All Corridors' ||
    selectedOperator !== 'All Operators' ||
    selectedConnector !== 'All Connectors' ||
    powerFilter !== 'all' ||
    sourceFilter !== 'all' ||
    onlyPriced;

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCity('All Cities');
    setSelectedCorridor('All Corridors');
    setSelectedOperator('All Operators');
    setSelectedConnector('All Connectors');
    setPowerFilter('all');
    setSourceFilter('all');
    setOnlyPriced(false);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setFitBoundsNonce((n) => n + 1);
  };

  const handleFocusOnMap = (station: UnifiedChargingStation) => {
    setSelectedStation(station);
    if (viewMode === 'grid') {
      setViewMode('split');
    }
    setTimeout(() => {
      mapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const handleCopyCoordinates = (station: UnifiedChargingStation) => {
    const summary = `${station.name} (${station.city}) — ${station.lat.toFixed(6)}, ${station.lng.toFixed(6)}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary);
      setCopiedId(station.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleUploadExtraCsv = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const isCpkSchema = /^[^,\n]*,operator,/i.test(text) || text.toLowerCase().includes('chargepk.com');
    const [cpkBase, csmBase] = await Promise.all([
      fetch('/assets/aistudio/chargepk-data_f6d92c05.csv').then((r) => (r.ok ? r.text() : '')),
      fetch('/assets/aistudio/chargestationmap-data_09adb7da.csv').then((r) => (r.ok ? r.text() : '')),
    ]);
    const nextCpk = isCpkSchema ? `${cpkBase}\n${text.replace(/^[^\n]+\n/, '')}` : cpkBase;
    const nextCsm = !isCpkSchema ? `${csmBase}\n${text.replace(/^[^\n]+\n/, '')}` : csmBase;
    const merged = mergeChargingCsvDatasets(nextCpk, nextCsm);
    if (merged.stations.length > 0) {
      setStations(merged.stations);
      setDatasetStats(merged.stats);
      setFitBoundsNonce((n) => n + 1);
    }
    e.target.value = '';
  };

  const buildNavigationHref = (station: UnifiedChargingStation) => {
    const dest = `${station.lat},${station.lng}`;
    if (userLocation) {
      return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${userLocation.lat},${userLocation.lng}`)}&destination=${encodeURIComponent(dest)}&travelmode=driving`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest)}`;
  };

  const visibleItems = filteredWithDistance.slice(0, visibleCount);

  return (
    <div className="space-y-6 pb-16">
      {/* Header & Unified Telemetry */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="text-xs font-semibold tracking-wide uppercase text-[#16A36A] flex flex-wrap items-center gap-2">
              <span>Pakistan Unified EV Charging Directory</span>
              <span className="text-slate-300">·</span>
              <span className="text-slate-500 font-mono tabular-nums">
                ChargePK ({datasetStats.totalRawChargePK}) + ChargeStationMap ({datasetStats.totalRawCSM}) Merged
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#071B2B] leading-tight">
              Live EV Charging Map &amp; Station Directory
            </h1>

            <p className="text-sm text-slate-600 leading-relaxed">
              Normalized multi-source directory combining {datasetStats.totalUniqueStations} verified locations across {cityOptions.length} cities with exact GPS coordinates, live distance sorting, plug specs, tariffs, and station timings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => (isTrackingLive ? stopLiveTracking() : startLiveLocation(true))}
              disabled={gpsLoading}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-2 border ${
                isTrackingLive
                  ? 'bg-[#071B2B] text-white border-[#071B2B] hover:bg-slate-800'
                  : 'bg-[#16A36A] text-white border-[#16A36A] hover:bg-[#138A59]'
              }`}
            >
              {isTrackingLive ? (
                <>
                  <Radio className="w-4 h-4 text-emerald-400" />
                  <span>Live GPS Active (Stop)</span>
                </>
              ) : (
                <>
                  <Crosshair className="w-4 h-4" />
                  <span>{gpsLoading ? 'Detecting GPS...' : 'Use My Live Location'}</span>
                </>
              )}
            </button>

            <input
              ref={customCsvInputRef}
              type="file"
              accept=".csv,text/csv"
              onChange={handleUploadExtraCsv}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => customCsvInputRef.current?.click()}
              className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-[#071B2B] border border-slate-200 transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5 text-slate-600" />
              <span>Append CSV</span>
            </button>
          </div>
        </div>

        {/* Single-Elevation Tabular Summary Strip */}
        <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <div className="text-xs font-medium text-slate-500">Merged Unique Hubs</div>
            <div className="text-2xl font-extrabold text-[#071B2B] font-mono tabular-nums mt-0.5">
              {datasetStats.totalUniqueStations}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {datasetStats.crossSourceMergedCount} cross-verified · {datasetStats.skippedDuplicateRows} duplicates removed
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-500">Cities Covered</div>
            <div className="text-2xl font-extrabold text-[#071B2B] font-mono tabular-nums mt-0.5">
              {cityOptions.length}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Motorways, GT Road &amp; Metro</div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-500">Peak DC Output</div>
            <div className="text-2xl font-extrabold text-[#D97706] font-mono tabular-nums mt-0.5">
              {maxStationPower} kW
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {stations.filter((s) => s.powerTier === 'ultra').length} stations 100kW+
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-500">Data Coverage</div>
            <div className="text-2xl font-extrabold text-[#16A36A] font-mono tabular-nums mt-0.5">
              {stations.filter((s) => s.pricePKR !== null).length} Priced
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {stations.filter((s) => s.phone).length} with phone · {stations.filter((s) => s.timings).length} timings
            </div>
          </div>
        </div>
      </section>

      {/* Live GPS Nearest Stations Strip (Visible when user enables Live Location or GPS error) */}
      {gpsError && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
            <span>{gpsError}</span>
          </div>
          <button
            type="button"
            onClick={() => setGpsError(null)}
            className="text-amber-700 hover:text-amber-950 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {userLocation && (
        <section className="rounded-2xl bg-[#071B2B] text-white p-4 sm:p-5 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="font-bold text-emerald-300">Live GPS Coordinates Active</span>
              <span className="text-slate-500">·</span>
              <span className="font-mono tabular-nums text-slate-300">
                {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setCenterOnUserNonce((n) => n + 1)}
              className="text-xs font-bold text-emerald-300 hover:text-emerald-200 underline cursor-pointer"
            >
              Re-center Map on Me
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {nearestStationsSnapshot.map(({ station, distanceKm }) => (
              <button
                key={`near-${station.id}`}
                type="button"
                onClick={() => handleFocusOnMap(station)}
                className="text-left p-3 rounded-xl bg-white/8 hover:bg-white/12 border border-white/10 transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-slate-300 truncate">
                    {station.operator} · {station.city}
                  </div>
                  <div className="text-xs font-bold text-white truncate mt-0.5">
                    {station.name}
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-sm font-extrabold text-emerald-400 font-mono tabular-nums">
                    {distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm)} km
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono tabular-nums">
                    {station.powerKW ? `${station.powerKW} kW` : station.chargerType}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Search & Filter Console */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
        {/* Search Bar + View Switcher + Sort */}
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(INITIAL_VISIBLE_COUNT);
              }}
              placeholder="Search station, city, address, motorway (M-2, N-5), connector (CCS2, GB/T), operator or phone..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#071B2B] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#16A36A] focus:bg-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Sort Select */}
            <div className="relative inline-flex items-center">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-500 absolute left-3 pointer-events-none" />
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#071B2B] focus:outline-none focus:ring-2 focus:ring-[#16A36A] cursor-pointer"
              >
                {userLocation && <option value="nearest">Sort: Nearest to Me</option>}
                <option value="power-desc">Sort: Highest Power (kW)</option>
                <option value="price-asc">Sort: Lowest Tariff (PKR)</option>
                <option value="city-asc">Sort: City A–Z</option>
                <option value="name-asc">Sort: Name A–Z</option>
              </select>
            </div>

            {/* Layout Mode Tabs */}
            <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 transition-colors ${
                  viewMode === 'split'
                    ? 'bg-[#071B2B] text-white'
                    : 'text-slate-600 hover:text-[#071B2B]'
                }`}
              >
                <SplitSquareHorizontal className="w-3.5 h-3.5" />
                <span>Split Map</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 transition-colors ${
                  viewMode === 'map'
                    ? 'bg-[#071B2B] text-white'
                    : 'text-slate-600 hover:text-[#071B2B]'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>Map Only</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#071B2B] text-white'
                    : 'text-slate-600 hover:text-[#071B2B]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Major Cities Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {QUICK_CITIES.map((city) => {
            const active = selectedCity.toLowerCase() === city.toLowerCase();
            return (
              <button
                key={city}
                type="button"
                onClick={() => {
                  setSelectedCity(city);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                  setFitBoundsNonce((n) => n + 1);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors border ${
                  active
                    ? 'bg-[#071B2B] text-white border-[#071B2B]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>

        {/* Structured Dropdown Filter Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 pt-2 border-t border-slate-100">
          <select
            value={selectedCity}
            onChange={(e) => {
              setSelectedCity(e.target.value);
              setVisibleCount(INITIAL_VISIBLE_COUNT);
              setFitBoundsNonce((n) => n + 1);
            }}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-[#071B2B] cursor-pointer"
          >
            <option value="All Cities">All Cities ({stations.length})</option>
            {cityOptions.map(([city, count]) => (
              <option key={city} value={city}>
                {city} ({count})
              </option>
            ))}
          </select>

          <select
            value={selectedCorridor}
            onChange={(e) => {
              setSelectedCorridor(e.target.value);
              setVisibleCount(INITIAL_VISIBLE_COUNT);
              setFitBoundsNonce((n) => n + 1);
            }}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-[#071B2B] cursor-pointer"
          >
            <option value="All Corridors">All Corridors &amp; Cities</option>
            {corridorOptions.map(([corridor, count]) => (
              <option key={corridor} value={corridor}>
                {corridor} ({count})
              </option>
            ))}
          </select>

          <select
            value={selectedOperator}
            onChange={(e) => {
              setSelectedOperator(e.target.value);
              setVisibleCount(INITIAL_VISIBLE_COUNT);
              setFitBoundsNonce((n) => n + 1);
            }}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-[#071B2B] cursor-pointer"
          >
            <option value="All Operators">All Operators ({operatorOptions.length})</option>
            {operatorOptions.map(([operator, count]) => (
              <option key={operator} value={operator}>
                {operator} ({count})
              </option>
            ))}
          </select>

          <select
            value={selectedConnector}
            onChange={(e) => {
              setSelectedConnector(e.target.value);
              setVisibleCount(INITIAL_VISIBLE_COUNT);
            }}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-[#071B2B] cursor-pointer"
          >
            <option value="All Connectors">All Connectors</option>
            {connectorOptions.map(([conn, count]) => (
              <option key={conn} value={conn}>
                {conn} ({count})
              </option>
            ))}
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => {
              setSourceFilter(e.target.value as SourceFilter);
              setVisibleCount(INITIAL_VISIBLE_COUNT);
            }}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-[#071B2B] cursor-pointer"
          >
            <option value="all">Source: All Datasets</option>
            <option value="ChargePK">Source: ChargePK</option>
            <option value="ChargeStationMap">Source: ChargeStationMap</option>
            <option value="both">Cross-Verified (Both Sites)</option>
          </select>
        </div>

        {/* Speed Tier & Quick Switches */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500 mr-1 inline-flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Charger Output:</span>
            </span>

            {(
              [
                { id: 'all', label: 'All Types' },
                { id: 'ultra', label: 'Ultra-Fast 100kW+' },
                { id: 'fast', label: 'Fast DC 30–99kW' },
                { id: 'ac', label: 'AC Charger' },
                { id: 'ebike', label: 'E-Bike / Socket' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPowerFilter(item.id);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors border ${
                  powerFilter === item.id
                    ? 'bg-[#16A36A] text-white border-[#16A36A]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setOnlyPriced((p) => !p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors border ${
                onlyPriced
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Listed Tariff Only
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-mono tabular-nums font-bold text-[#071B2B]">
              {filteredWithDistance.length} / {stations.length} stations shown
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Content: Split View (Interactive Live Map + Synchronized Station Directory) OR Map Only OR Grid */}
      {viewMode !== 'grid' && (
        <section
          ref={mapSectionRef}
          className={`grid gap-5 ${
            viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-12 items-start' : 'grid-cols-1'
          }`}
        >
          {/* Interactive Google Maps / Live Locations Panel */}
          <div className={viewMode === 'split' ? 'lg:col-span-7' : 'col-span-1'}>
            <ChargingStationsMap
              stations={filteredStationsOnly}
              selectedStation={selectedStation}
              onSelectStation={setSelectedStation}
              userLocation={userLocation}
              isTrackingLive={isTrackingLive}
              onRequestLiveLocation={() => startLiveLocation(true)}
              centerOnUserNonce={centerOnUserNonce}
              fitBoundsNonce={fitBoundsNonce}
            />
          </div>

          {/* Synchronized Scrollable Station Directory in Split View */}
          {viewMode === 'split' && (
            <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col h-[480px] lg:h-[640px]">
              <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
                <div className="text-xs font-extrabold text-[#071B2B] flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span>Station Directory</span>
                  <span className="text-slate-300">·</span>
                  <span className="font-mono tabular-nums text-slate-600">
                    {filteredWithDistance.length} results
                  </span>
                </div>
                {userLocation && (
                  <span className="text-[11px] font-semibold text-emerald-700">
                    Sorted by GPS distance
                  </span>
                )}
              </div>

              {filteredWithDistance.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <AlertCircle className="w-8 h-8 text-slate-400" />
                  <div className="text-sm font-bold text-[#071B2B]">
                    No charging stations match these filters
                  </div>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-4 py-2 rounded-xl bg-[#16A36A] text-white text-xs font-bold cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
                  {visibleItems.map(({ station, distanceKm }) => {
                    const isSelected = selectedStation?.id === station.id;
                    return (
                      <div
                        key={station.id}
                        onClick={() => setSelectedStation(station)}
                        className={`p-4 cursor-pointer transition-colors ${
                          isSelected ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-slate-500 flex flex-wrap items-center gap-1.5">
                              <span className="text-[#071B2B] font-bold">{station.operator}</span>
                              <span>·</span>
                              <span>{station.city}</span>
                              <span>·</span>
                              <span>{station.sources.join(' + ')}</span>
                            </div>
                            <h3 className="text-sm font-extrabold text-[#071B2B] mt-0.5 leading-snug">
                              {station.name}
                            </h3>
                            <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">
                              {station.address}
                            </p>
                          </div>

                          <div className="shrink-0 text-right">
                            <div
                              className={`text-sm font-extrabold font-mono tabular-nums ${
                                station.powerTier === 'ultra'
                                  ? 'text-[#D97706]'
                                  : station.powerTier === 'fast'
                                  ? 'text-[#16A36A]'
                                  : 'text-blue-600'
                              }`}
                            >
                              {station.powerKW ? `${station.powerKW} kW` : station.chargerType}
                            </div>
                            {distanceKm !== null ? (
                              <div className="text-[11px] font-bold font-mono tabular-nums text-emerald-700 mt-0.5">
                                {distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm)} km
                              </div>
                            ) : (
                              <div className="text-[11px] font-mono tabular-nums text-slate-500 mt-0.5">
                                {station.pricePKR ? `Rs.${station.pricePKR}/kWh` : 'Tariff N/A'}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            {station.connectors.length > 0 && (
                              <span className="font-semibold text-slate-700">
                                {station.connectors.join(' · ')}
                              </span>
                            )}
                            {station.timings && (
                              <>
                                <span className="text-slate-300">·</span>
                                <span>{station.timings}</span>
                              </>
                            )}
                          </div>

                          <div
                            className="flex items-center gap-2 shrink-0"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {station.phone && (
                              <a
                                href={`tel:${station.phone}`}
                                className="text-emerald-700 hover:text-emerald-900 font-bold inline-flex items-center gap-1"
                              >
                                <Phone className="w-3 h-3" />
                                <span>Call</span>
                              </a>
                            )}
                            <a
                              href={buildNavigationHref(station)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded-lg bg-[#16A36A] hover:bg-[#138A59] text-white font-bold inline-flex items-center gap-1"
                            >
                              <Navigation className="w-3 h-3" />
                              <span>Navigate</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {visibleCount < filteredWithDistance.length && (
                    <div className="p-4 bg-slate-50 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + 40)}
                        className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-[#071B2B] cursor-pointer"
                      >
                        Load More ({filteredWithDistance.length - visibleCount} remaining)
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibleCount(filteredWithDistance.length)}
                        className="px-3 py-2 rounded-xl bg-[#071B2B] text-white text-xs font-bold cursor-pointer"
                      >
                        Show All {filteredWithDistance.length}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Full Station Cards Grid (Shown in Grid mode, and below Split/Map for deep inspection) */}
      {(viewMode === 'grid' || viewMode === 'map') && (
        <section className="space-y-4">
          {filteredWithDistance.length === 0 ? (
            <div className="text-center py-14 px-4 rounded-2xl bg-white border border-slate-200 space-y-3">
              <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-[#071B2B]">
                No charging stations match your filters
              </h3>
              <p className="text-xs text-slate-500">
                Try clearing city, connector, or source filters to browse all {stations.length} stations.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-4 py-2 rounded-xl bg-[#16A36A] text-white text-xs font-bold cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleItems.map(({ station, distanceKm }) => {
                  const isCopied = copiedId === station.id;
                  const isSelected = selectedStation?.id === station.id;
                  return (
                    <article
                      key={`card-${station.id}`}
                      className={`rounded-2xl bg-white border p-5 flex flex-col justify-between transition-colors ${
                        isSelected ? 'border-[#16A36A] ring-1 ring-[#16A36A]' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="space-y-3.5">
                        {/* Header Metadata */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 flex flex-wrap items-center gap-1.5">
                            <span className="text-[#071B2B]">{station.operator}</span>
                            <span>·</span>
                            <span>{station.status}</span>
                          </div>
                          <div className="text-[11px] font-semibold text-slate-500 shrink-0">
                            {station.sources.join(' + ')}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-base font-extrabold text-[#071B2B] leading-snug">
                            {station.name}
                          </h3>
                          <div className="mt-1 text-xs font-semibold text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="inline-flex items-center gap-1 text-blue-700">
                              <MapPin className="w-3.5 h-3.5" />
                              <span>{station.city}</span>
                            </span>
                            <span className="text-slate-300">·</span>
                            <span>{station.corridor}</span>
                          </div>
                        </div>

                        {/* Spec Block */}
                        <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 border border-slate-200 p-3">
                          <div>
                            <div className="text-[10px] font-semibold uppercase text-slate-500">Power</div>
                            <div className="text-sm font-extrabold text-[#071B2B] font-mono tabular-nums">
                              {station.powerKW ? `${station.powerKW} kW` : station.chargerType}
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] font-semibold uppercase text-slate-500">Tariff</div>
                            <div className="text-sm font-extrabold text-[#071B2B] font-mono tabular-nums">
                              {station.pricePKR ? `Rs.${station.pricePKR}` : 'N/A'}
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] font-semibold uppercase text-slate-500">
                              {distanceKm !== null ? 'Distance' : 'Type'}
                            </div>
                            <div className="text-sm font-extrabold text-[#16A36A] font-mono tabular-nums">
                              {distanceKm !== null
                                ? `${distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm)} km`
                                : station.chargerType}
                            </div>
                          </div>
                        </div>

                        {/* Connectors & Address */}
                        <div className="space-y-2 text-xs">
                          <div className="flex items-start gap-1.5 text-slate-700">
                            <PlugZap className="w-3.5 h-3.5 text-[#16A36A] shrink-0 mt-0.5" />
                            <span className="font-semibold">
                              {station.connectors.length > 0
                                ? station.connectors.join(' · ')
                                : 'Connectors unlisted — verify before arrival'}
                            </span>
                          </div>

                          <p className="text-slate-600 leading-relaxed">{station.address}</p>

                          <div className="text-[11px] font-mono tabular-nums text-slate-500 flex items-center justify-between gap-2">
                            <span>
                              GPS: {station.lat.toFixed(5)}, {station.lng.toFixed(5)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyCoordinates(station)}
                              className="inline-flex items-center gap-1 text-slate-600 hover:text-[#071B2B] font-sans font-semibold cursor-pointer"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-600" />
                                  <span className="text-emerald-700">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>

                          {(station.timings || station.phone || station.notes) && (
                            <div className="pt-2 border-t border-slate-100 space-y-1 text-[11px] text-slate-600">
                              {station.timings && (
                                <div className="flex items-center gap-1.5">
                                  <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                                  <span>{station.timings}</span>
                                </div>
                              )}
                              {station.phone && (
                                <div className="flex items-center gap-1.5 font-mono tabular-nums">
                                  <Phone className="w-3 h-3 text-emerald-600 shrink-0" />
                                  <a href={`tel:${station.phone}`} className="underline text-[#071B2B]">
                                    {station.phone}
                                  </a>
                                </div>
                              )}
                              {station.notes && <p className="text-slate-500 italic">{station.notes}</p>}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleFocusOnMap(station)}
                          className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#071B2B] text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <MapPin className="w-3.5 h-3.5 text-blue-600" />
                          <span>Pin on Map</span>
                        </button>

                        <a
                          href={buildNavigationHref(station)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 px-3 rounded-xl bg-[#16A36A] hover:bg-[#138A59] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>Navigate</span>
                          <ExternalLink className="w-3 h-3 opacity-80" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>

              {visibleCount < filteredWithDistance.length && (
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 36)}
                    className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-[#071B2B] cursor-pointer"
                  >
                    Load 36 More ({filteredWithDistance.length - visibleCount} remaining)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredWithDistance.length)}
                    className="px-5 py-2.5 rounded-xl bg-[#071B2B] text-white text-xs font-bold cursor-pointer"
                  >
                    Show All {filteredWithDistance.length}
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* Community Addition Banner */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1 max-w-xl">
          <div className="text-xs font-bold uppercase tracking-wider text-[#16A36A] flex items-center gap-1.5">
            <Bike className="w-4 h-4" />
            <span>Pakistan EV Network Updates</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-[#071B2B]">
            Know a new charger or updated tariff rate?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Report new DC fast chargers, e-bike sockets, or station status updates across Pakistan for verification.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="https://wa.me/923036001701?text=Hello%20Hamdan,%20I%20would%20like%20to%20add/update%20an%20EV%20Charging%20Station%20in%20Pakistan"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#138A59] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Submit via WhatsApp</span>
          </a>
          {onContactClick && (
            <button
              type="button"
              onClick={onContactClick}
              className="px-4 py-2.5 rounded-xl bg-[#071B2B] hover:bg-slate-800 text-white font-bold text-xs sm:text-sm cursor-pointer"
            >
              Contact Support
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
