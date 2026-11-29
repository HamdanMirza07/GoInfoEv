import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import L from 'leaflet';
import {
  Compass,
  Crosshair,
  ExternalLink,
  Maximize2,
  Navigation,
  Phone,
  Clock,
  Zap,
} from 'lucide-react';
import type { UnifiedChargingStation } from '../utils/chargingCsvParser';
import { haversineKm } from '../utils/chargingCsvParser';

export interface LiveCoordinates {
  lat: number;
  lng: number;
  accuracy?: number;
  updatedAt: number;
}

interface ChargingStationsMapProps {
  stations: UnifiedChargingStation[];
  selectedStation: UnifiedChargingStation | null;
  onSelectStation: (station: UnifiedChargingStation | null) => void;
  userLocation: LiveCoordinates | null;
  isTrackingLive: boolean;
  onRequestLiveLocation: () => void;
  centerOnUserNonce: number;
  fitBoundsNonce: number;
}

const PAKISTAN_CENTER = { lat: 30.3753, lng: 69.3451 };

function getTierColors(tier: UnifiedChargingStation['powerTier']) {
  switch (tier) {
    case 'ultra':
      return { bg: '#D97706', border: '#92400E', glyph: '#FFFFFF', label: 'Ultra-Fast 100kW+' };
    case 'fast':
      return { bg: '#16A36A', border: '#065F46', glyph: '#FFFFFF', label: 'Fast DC 30–99kW' };
    case 'ac':
      return { bg: '#2563EB', border: '#1E40AF', glyph: '#FFFFFF', label: 'AC Charger' };
    default:
      return { bg: '#475569', border: '#1E293B', glyph: '#FFFFFF', label: 'Standard / Verify' };
  }
}

function buildDirectionsUrl(
  station: UnifiedChargingStation,
  userLocation: LiveCoordinates | null
): string {
  const dest = `${station.lat},${station.lng}`;
  if (userLocation) {
    const origin = `${userLocation.lat},${userLocation.lng}`;
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&travelmode=driving`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest)}`;
}

interface StationMarkerNodeProps {
  station: UnifiedChargingStation;
  isSelected: boolean;
  userLocation: LiveCoordinates | null;
  onSelect: (station: UnifiedChargingStation) => void;
  onCloseInfo: () => void;
}

const StationMarkerNode: React.FC<StationMarkerNodeProps> = ({
  station,
  isSelected,
  userLocation,
  onSelect,
  onCloseInfo,
}) => {
  const [markerRef, markerInstance] = useAdvancedMarkerRef();
  const colors = getTierColors(station.powerTier);
  const distanceKm = userLocation
    ? haversineKm(userLocation.lat, userLocation.lng, station.lat, station.lng)
    : null;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: station.lat, lng: station.lng }}
        title={`${station.name} (${station.city})`}
        zIndex={isSelected ? 900 : station.powerTier === 'ultra' ? 300 : 100}
        onClick={() => onSelect(station)}
      >
        <Pin
          background={colors.bg}
          borderColor={isSelected ? '#071B2B' : colors.border}
          glyphColor={colors.glyph}
          glyphText={station.powerKW ? `${station.powerKW}` : station.chargerType === 'DC' ? 'DC' : 'EV'}
          scale={isSelected ? 1.32 : 0.96}
        />
      </AdvancedMarker>

      {isSelected && markerInstance && (
        <InfoWindow
          anchor={markerInstance}
          maxWidth={310}
          onCloseClick={onCloseInfo}
        >
          <div className="p-1 text-[#071B2B] font-sans space-y-2 max-w-[280px]">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 flex items-center gap-1.5">
                <span>{station.operator}</span>
                <span>·</span>
                <span className="font-mono tabular-nums">
                  {station.powerKW ? `${station.powerKW} kW ${station.chargerType}` : station.chargerType}
                </span>
              </div>
              <h4 className="text-sm font-extrabold text-[#071B2B] leading-snug mt-0.5">
                {station.name}
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                {station.city} · {station.address}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-[11px] bg-slate-50 border border-slate-200 rounded-lg p-2">
              <div>
                <div className="text-slate-500">Tariff</div>
                <div className="font-bold text-slate-900 font-mono tabular-nums">
                  {station.pricePKR ? `Rs. ${station.pricePKR}/kWh` : 'Unlisted'}
                </div>
              </div>
              <div>
                <div className="text-slate-500">
                  {distanceKm !== null ? 'Distance' : 'Plugs'}
                </div>
                <div className="font-bold text-emerald-700 font-mono tabular-nums truncate">
                  {distanceKm !== null
                    ? `${distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm)} km away`
                    : station.connectors.slice(0, 2).join(', ') || 'Check site'}
                </div>
              </div>
            </div>

            {station.connectors.length > 0 && (
              <div className="text-[11px] text-slate-700">
                <span className="font-semibold text-slate-500">Connectors: </span>
                <span className="font-semibold">{station.connectors.join(' · ')}</span>
              </div>
            )}

            {(station.timings || station.phone) && (
              <div className="text-[11px] text-slate-600 space-y-0.5">
                {station.timings && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 shrink-0 text-slate-400" />
                    <span>{station.timings}</span>
                  </div>
                )}
                {station.phone && (
                  <div className="flex items-center gap-1 font-mono tabular-nums">
                    <Phone className="w-3 h-3 shrink-0 text-emerald-600" />
                    <a href={`tel:${station.phone}`} className="underline text-emerald-800">
                      {station.phone}
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="pt-1 flex items-center gap-1.5">
              <a
                href={buildDirectionsUrl(station, userLocation)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#16A36A] hover:bg-[#138A59] text-white font-bold text-xs transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Navigate</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

interface GoogleMapControllerProps {
  stations: UnifiedChargingStation[];
  selectedStation: UnifiedChargingStation | null;
  userLocation: LiveCoordinates | null;
  centerOnUserNonce: number;
  fitBoundsNonce: number;
  onStatusError: () => void;
}

const GoogleMapController: React.FC<GoogleMapControllerProps> = ({
  stations,
  selectedStation,
  userLocation,
  centerOnUserNonce,
  fitBoundsNonce,
  onStatusError,
}) => {
  const map = useMap();
  const status = useApiLoadingStatus();

  useEffect(() => {
    if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      onStatusError();
    }
  }, [status, onStatusError]);

  useEffect(() => {
    if (!map || !selectedStation) return;
    map.panTo({ lat: selectedStation.lat, lng: selectedStation.lng });
    const currentZoom = map.getZoom() ?? 6;
    if (currentZoom < 13) {
      map.setZoom(14);
    }
  }, [map, selectedStation]);

  useEffect(() => {
    if (!map || !userLocation || centerOnUserNonce === 0) return;
    map.panTo({ lat: userLocation.lat, lng: userLocation.lng });
    map.setZoom(12);
  }, [map, userLocation, centerOnUserNonce]);

  useEffect(() => {
    if (!map || stations.length === 0) return;
    if (fitBoundsNonce === 0) return;
    if (stations.length === 1) {
      map.panTo({ lat: stations[0].lat, lng: stations[0].lng });
      map.setZoom(13);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    stations.forEach((st) => bounds.extend({ lat: st.lat, lng: st.lng }));
    if (userLocation) {
      bounds.extend({ lat: userLocation.lat, lng: userLocation.lng });
    }
    map.fitBounds(bounds, { top: 44, right: 44, bottom: 44, left: 44 });
  }, [map, stations, userLocation, fitBoundsNonce]);

  return null;
};

interface FallbackInteractiveMapProps {
  stations: UnifiedChargingStation[];
  selectedStation: UnifiedChargingStation | null;
  onSelectStation: (station: UnifiedChargingStation | null) => void;
  userLocation: LiveCoordinates | null;
  centerOnUserNonce: number;
  fitBoundsNonce: number;
}

const FallbackInteractiveMap: React.FC<FallbackInteractiveMapProps> = ({
  stations,
  selectedStation,
  onSelectStation,
  userLocation,
  centerOnUserNonce,
  fitBoundsNonce,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const userLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const mapInstance = L.map(containerRef.current, {
      center: [PAKISTAN_CENTER.lat, PAKISTAN_CENTER.lng],
      zoom: 6,
      zoomControl: true,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(mapInstance);

    markersLayerRef.current = L.layerGroup().addTo(mapInstance);
    userLayerRef.current = L.layerGroup().addTo(mapInstance);
    mapRef.current = mapInstance;

    return () => {
      mapInstance.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      userLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const layer = markersLayerRef.current;
    const mapInstance = mapRef.current;
    if (!layer || !mapInstance) return;
    layer.clearLayers();

    stations.forEach((st) => {
      const colors = getTierColors(st.powerTier);
      const isSelected = selectedStation?.id === st.id;
      const distKm = userLocation
        ? haversineKm(userLocation.lat, userLocation.lng, st.lat, st.lng)
        : null;

      const marker = L.circleMarker([st.lat, st.lng], {
        radius: isSelected ? 10 : 6.5,
        fillColor: colors.bg,
        color: isSelected ? '#071B2B' : '#FFFFFF',
        weight: isSelected ? 3 : 2,
        opacity: 1,
        fillOpacity: 0.94,
      });

      const popupEl = document.createElement('div');
      popupEl.className = 'text-xs font-sans space-y-1.5 min-w-[210px]';

      const meta = document.createElement('div');
      meta.className = 'text-[10px] font-bold uppercase text-slate-500';
      meta.textContent = `${st.operator} · ${st.powerKW ? `${st.powerKW} kW ${st.chargerType}` : st.chargerType}`;
      popupEl.appendChild(meta);

      const title = document.createElement('div');
      title.className = 'text-sm font-extrabold text-slate-900 leading-snug';
      title.textContent = st.name;
      popupEl.appendChild(title);

      const loc = document.createElement('div');
      loc.className = 'text-[11px] text-slate-600';
      loc.textContent = `${st.city} · ${st.address}`;
      popupEl.appendChild(loc);

      if (st.connectors.length > 0) {
        const conn = document.createElement('div');
        conn.className = 'text-[11px] font-semibold text-slate-700';
        conn.textContent = `Plugs: ${st.connectors.join(', ')}`;
        popupEl.appendChild(conn);
      }

      if (distKm !== null) {
        const distEl = document.createElement('div');
        distEl.className = 'text-[11px] font-bold text-emerald-700';
        distEl.textContent = `${distKm < 10 ? distKm.toFixed(1) : Math.round(distKm)} km from your live location`;
        popupEl.appendChild(distEl);
      }

      const navLink = document.createElement('a');
      navLink.href = buildDirectionsUrl(st, userLocation);
      navLink.target = '_blank';
      navLink.rel = 'noopener noreferrer';
      navLink.className =
        'mt-1.5 inline-flex items-center justify-center w-full px-2.5 py-1.5 rounded-lg bg-[#16A36A] text-white font-bold text-[11px]';
      navLink.textContent = 'Navigate in Google Maps';
      popupEl.appendChild(navLink);

      marker.bindPopup(popupEl);
      marker.on('click', () => onSelectStation(st));
      marker.addTo(layer);
      if (isSelected) {
        setTimeout(() => {
          marker.openPopup();
        }, 50);
      }
    });
  }, [stations, selectedStation, userLocation, onSelectStation]);

  useEffect(() => {
    const layer = userLayerRef.current;
    if (!layer) return;
    layer.clearLayers();
    if (!userLocation) return;

    L.circle([userLocation.lat, userLocation.lng], {
      radius: Math.min(Math.max(userLocation.accuracy || 120, 60), 800),
      color: '#2563EB',
      fillColor: '#3B82F6',
      fillOpacity: 0.14,
      weight: 1,
    }).addTo(layer);

    L.circleMarker([userLocation.lat, userLocation.lng], {
      radius: 8,
      fillColor: '#2563EB',
      color: '#FFFFFF',
      weight: 3,
      fillOpacity: 1,
    })
      .bindTooltip('Your Live GPS Location', { direction: 'top' })
      .addTo(layer);
  }, [userLocation]);

  useEffect(() => {
    const mapInstance = mapRef.current;
    if (!mapInstance || !selectedStation) return;
    mapInstance.flyTo([selectedStation.lat, selectedStation.lng], Math.max(mapInstance.getZoom(), 13), {
      duration: 0.5,
    });
  }, [selectedStation]);

  useEffect(() => {
    const mapInstance = mapRef.current;
    if (!mapInstance || !userLocation || centerOnUserNonce === 0) return;
    mapInstance.flyTo([userLocation.lat, userLocation.lng], 12, { duration: 0.6 });
  }, [userLocation, centerOnUserNonce]);

  useEffect(() => {
    const mapInstance = mapRef.current;
    if (!mapInstance || stations.length === 0 || fitBoundsNonce === 0) return;
    const latLngs: [number, number][] = stations.map((s) => [s.lat, s.lng]);
    if (userLocation) latLngs.push([userLocation.lat, userLocation.lng]);
    mapInstance.fitBounds(latLngs, { padding: [36, 36], maxZoom: 13 });
  }, [stations, userLocation, fitBoundsNonce]);

  return <div ref={containerRef} className="w-full h-full z-0" />;
};

export const ChargingStationsMap: React.FC<ChargingStationsMapProps> = ({
  stations,
  selectedStation,
  onSelectStation,
  userLocation,
  isTrackingLive,
  onRequestLiveLocation,
  centerOnUserNonce,
  fitBoundsNonce,
}) => {
  const envBuildKey =
    (import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_PLATFORM_KEY ||
    '';

  const [mapsApiKey, setMapsApiKey] = useState<string>(envBuildKey);
  const [mapsUnavailable, setMapsUnavailable] = useState<boolean>(false);
  const [localCenterNonce, setLocalCenterNonce] = useState<number>(0);
  const [localFitNonce, setLocalFitNonce] = useState<number>(0);

  useEffect(() => {
    if (envBuildKey) {
      setMapsApiKey(envBuildKey);
      return;
    }
    let active = true;
    fetch('/api/public-maps-config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.apiKey === 'string' && data.apiKey.trim()) {
          setMapsApiKey(data.apiKey.trim());
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [envBuildKey]);

  useEffect(() => {
    const onQuota = () => setMapsUnavailable(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const useGoogleMaps = Boolean(mapsApiKey) && !mapsUnavailable;

  return (
    <div className="relative w-full h-[460px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
      {useGoogleMaps ? (
        <APIProvider
          apiKey={mapsApiKey}
          libraries={['marker']}
          language="en"
          region="PK"
        >
          <GoogleMap
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            defaultCenter={PAKISTAN_CENTER}
            defaultZoom={6}
            gestureHandling="greedy"
            mapTypeControl={false}
            streetViewControl={false}
            fullscreenControl={false}
            onClick={() => onSelectStation(null)}
            className="w-full h-full"
          >
            <GoogleMapController
              stations={stations}
              selectedStation={selectedStation}
              userLocation={userLocation}
              centerOnUserNonce={centerOnUserNonce + localCenterNonce}
              fitBoundsNonce={fitBoundsNonce + localFitNonce}
              onStatusError={() => setMapsUnavailable(true)}
            />

            {stations.map((station) => (
              <StationMarkerNode
                key={station.id}
                station={station}
                isSelected={selectedStation?.id === station.id}
                userLocation={userLocation}
                onSelect={onSelectStation}
                onCloseInfo={() => onSelectStation(null)}
              />
            ))}

            {userLocation && (
              <AdvancedMarker
                position={{ lat: userLocation.lat, lng: userLocation.lng }}
                title="Your Live GPS Location"
                zIndex={1000}
              >
                <div className="relative flex items-center justify-center w-6 h-6">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-65" />
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-blue-600 border-2 border-white shadow-md" />
                </div>
              </AdvancedMarker>
            )}
          </GoogleMap>
        </APIProvider>
      ) : (
        <FallbackInteractiveMap
          stations={stations}
          selectedStation={selectedStation}
          onSelectStation={onSelectStation}
          userLocation={userLocation}
          centerOnUserNonce={centerOnUserNonce + localCenterNonce}
          fitBoundsNonce={fitBoundsNonce + localFitNonce}
        />
      )}

      {/* Map Floating Controls (Top-Left Legend & Top-Right GPS Actions) */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex flex-wrap items-start justify-between gap-2 z-10">
        <div className="pointer-events-auto bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl px-3 py-2 text-[11px] text-slate-700 shadow-sm flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" />
            <span>100kW+</span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-[#16A36A]" />
            <span>Fast DC</span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
            <span>AC</span>
          </span>
          <span className="text-slate-300">·</span>
          <span className="font-mono tabular-nums font-bold text-[#071B2B]">
            {stations.length} pins
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (userLocation) {
                setLocalCenterNonce((n) => n + 1);
              } else {
                onRequestLiveLocation();
              }
            }}
            className={`px-3 py-2 rounded-xl text-xs font-bold border shadow-sm transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              userLocation
                ? 'bg-[#071B2B] text-white border-[#071B2B] hover:bg-slate-800'
                : 'bg-white/95 text-[#071B2B] border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Crosshair className={`w-3.5 h-3.5 ${isTrackingLive ? 'text-emerald-400' : 'text-blue-600'}`} />
            <span>{userLocation ? 'Center on Me' : 'Locate Me'}</span>
          </button>

          <button
            type="button"
            onClick={() => setLocalFitNonce((n) => n + 1)}
            title="Fit all filtered stations in map view"
            className="px-2.5 py-2 rounded-xl text-xs font-bold bg-white/95 text-[#071B2B] border border-slate-200 hover:bg-slate-50 shadow-sm transition-colors cursor-pointer inline-flex items-center gap-1"
          >
            <Maximize2 className="w-3.5 h-3.5 text-slate-600" />
            <span className="hidden sm:inline">Fit View</span>
          </button>
        </div>
      </div>

      {/* Selected Station Bottom Quick Tray on Mobile/Desktop */}
      {selectedStation && (
        <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-md z-10 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl p-3 shadow-md flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5 truncate">
              <Zap className="w-3 h-3 text-emerald-600 shrink-0" />
              <span>{selectedStation.operator}</span>
              <span>·</span>
              <span className="font-mono tabular-nums">
                {selectedStation.powerKW ? `${selectedStation.powerKW} kW` : selectedStation.chargerType}
              </span>
              {userLocation && (
                <>
                  <span>·</span>
                  <span className="font-mono tabular-nums text-emerald-700 font-bold">
                    {haversineKm(userLocation.lat, userLocation.lng, selectedStation.lat, selectedStation.lng).toFixed(1)} km
                  </span>
                </>
              )}
            </div>
            <div className="text-sm font-extrabold text-[#071B2B] truncate">
              {selectedStation.name}
            </div>
            <div className="text-xs text-slate-600 truncate">
              {selectedStation.city} · {selectedStation.address}
            </div>
          </div>

          <a
            href={buildDirectionsUrl(selectedStation, userLocation)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-3 py-2 rounded-lg bg-[#16A36A] hover:bg-[#138A59] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Go</span>
          </a>
        </div>
      )}
    </div>
  );
};
