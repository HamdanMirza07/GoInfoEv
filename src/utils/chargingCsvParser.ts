export type DatasetSource = 'ChargePK' | 'ChargeStationMap';

export interface UnifiedChargingStation {
  id: string;
  name: string;
  operator: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  chargerType: 'DC' | 'AC' | 'Unknown';
  powerKW: number | null;
  powerTier: 'ultra' | 'fast' | 'ac' | 'unknown';
  connectors: string[];
  eBikeCompatible: boolean;
  status: string;
  pricePKR: number | null;
  priceLabel: string;
  phone?: string;
  timings?: string;
  notes?: string;
  corridor: string;
  sources: DatasetSource[];
  sourceUrls: string[];
}

export interface ParsedCsvDatasetStats {
  totalRawCSM: number;
  totalRawChargePK: number;
  skippedDuplicateRows: number;
  crossSourceMergedCount: number;
  totalUniqueStations: number;
}

const CITY_CANONICAL_MAP: Record<string, string> = {
  'abdul hakim': 'Abdul Hakeem',
  'abdul hakeem': 'Abdul Hakeem',
  'islamabad ': 'Islamabad',
  'rawalpindi ': 'Rawalpindi',
  'lahore ': 'Lahore',
  'karachi ': 'Karachi',
};

const STOP_WORDS = new Set([
  'electric',
  'vehicle',
  'charging',
  'station',
  'charger',
  'ev',
  'limited',
  'ltd',
  'pakistan',
  'csm',
  'pump',
  'filling',
  'petrol',
  'petroleum',
  'station,',
  'and',
  'the',
  'for',
  'near',
  'main',
  'road',
  'rd',
  'city',
  'hub',
  'fast',
  'ac',
  'dc',
  'point',
  'by',
  'of',
  'in',
  'at',
]);

export function parseCsvRows(csvText: string): Record<string, string>[] {
  const cleaned = csvText.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let cur = '';
  let inQuotes = false;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch === '"') {
      if (inQuotes && cleaned[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      row.push(cur);
      cur = '';
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && cleaned[i + 1] === '\n') i++;
      row.push(cur);
      cur = '';
      if (row.some((cell) => cell.trim().length > 0)) {
        rows.push(row);
      }
      row = [];
    } else {
      cur += ch;
    }
  }

  if (cur.length > 0 || row.length > 0) {
    row.push(cur);
    if (row.some((cell) => cell.trim().length > 0)) {
      rows.push(row);
    }
  }

  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim().toLowerCase());

  return rows.slice(1).map((cells) => {
    const record: Record<string, string> = {};
    headers.forEach((header, idx) => {
      record[header] = (cells[idx] ?? '').trim();
    });
    return record;
  });
}

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function normalizeCity(rawCity: string): string {
  const trimmed = (rawCity || '').trim().replace(/\s+/g, ' ');
  if (!trimmed) return 'Pakistan';
  const mapped = CITY_CANONICAL_MAP[trimmed.toLowerCase()];
  return mapped || trimmed;
}

export function normalizeConnectors(rawConnectors: string): string[] {
  if (!rawConnectors) return [];
  const parts = rawConnectors
    .split(/[;|,/]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const normalizedSet: string[] = [];
  const pushUnique = (label: string) => {
    if (!normalizedSet.includes(label)) normalizedSet.push(label);
  };

  for (const raw of parts) {
    const lower = raw.toLowerCase();
    if (lower === 'ccs2' || lower === 'ccs 2') pushUnique('CCS2');
    else if (lower === 'ccs1' || lower === 'ccs 1') pushUnique('CCS1');
    else if (lower === 'gb' || lower === 'gb/t' || lower === 'gbt' || lower === 'gbt dc') pushUnique('GB/T');
    else if (lower === 't' || lower === 'type 2' || lower === 'type-2' || lower === 'type2') pushUnique('Type 2');
    else if (lower === 'type 1' || lower === 'type-1') pushUnique('Type 1');
    else if (lower === 'chademo') pushUnique('CHAdeMO');
    else if (lower === 'tesla') pushUnique('Tesla (NACS)');
    else if (lower === 'socket' || lower.includes('15a') || lower.includes('3-pin')) {
      pushUnique('3-Pin Socket (E-Bike)');
    } else {
      pushUnique(raw);
    }
  }

  return normalizedSet;
}

function inferOperator(explicitOp: string, stationName: string, address: string): string {
  const op = (explicitOp || '').trim();
  const combined = `${op} ${stationName} ${address}`.toLowerCase();

  if (op) {
    if (op.toLowerCase() === 'pso') return 'PSO EV';
    if (op.toLowerCase().includes('shell')) return 'Shell Recharge';
    if (op.toLowerCase().includes('attock')) return 'Attock Petroleum';
    if (op.toLowerCase().includes('go petroleum')) return 'GO Petroleum';
    if (op.toLowerCase().includes('go green')) return 'Go Green Avenue';
    if (op.toLowerCase().includes('tesla')) return 'Tesla Industries';
    if (op.toLowerCase().includes('nha')) return 'NHA EV Network';
    if (op.toLowerCase().includes('chawla')) return 'Chawla Green Motors';
    if (op.toLowerCase().includes('inverex')) return 'Inverex EV';
    if (op.toLowerCase().includes('kaira')) return 'Kaira Motors';
    if (op.toLowerCase().includes('bmw')) return 'BMW Destination';
    if (op.toLowerCase() === 'private' || op.toLowerCase() === 'private operator') return 'Private / Community';
    if (op.toLowerCase() === 'residential') return 'Residential / Home';
    if (
      op.toLowerCase().includes('hotel') ||
      op.toLowerCase().includes('hilton') ||
      op.toLowerCase().includes('lodge') ||
      op.toLowerCase().includes('premier inn') ||
      op.toLowerCase().includes('mall') ||
      op.toLowerCase().includes('club')
    ) {
      return op;
    }
    return op;
  }

  if (combined.includes('hubco')) return 'Hubco Green';
  if (combined.includes('go green avenue')) return 'Go Green Avenue';
  if (combined.includes('shell')) return 'Shell Recharge';
  if (/\bpso\b/.test(combined)) return 'PSO EV';
  if (combined.includes('total parco') || /\btotal\b/.test(combined)) return 'Total Parco';
  if (combined.includes('attock') || combined.includes('apl')) return 'Attock Petroleum';
  if (combined.includes('tesla industries') || /\btesla\b/.test(combined)) return 'Tesla Industries';
  if (combined.includes('hascol')) return 'Hascol / BMW';
  if (combined.includes('byd')) return 'BYD Mega';
  if (combined.includes('inverex')) return 'Inverex EV';
  if (combined.includes('chawla')) return 'Chawla Green Motors';
  if (combined.includes('okla')) return 'OKLA';
  if (combined.includes('kaira')) return 'Kaira Motors';
  if (combined.includes('euro express')) return 'EURO Express';
  if (combined.includes('adm')) return 'ADM';
  if (combined.includes('suzuki')) return 'Suzuki Motors';
  if (combined.includes('haval')) return 'Haval';
  if (combined.includes('kfc') || combined.includes('mcdonald')) return 'Restaurant / Commercial';
  if (combined.includes('mall') || combined.includes('centaurus') || combined.includes('dolmen') || combined.includes('emporium') || combined.includes('packages')) {
    return 'Shopping Mall';
  }
  if (combined.includes('hotel') || combined.includes('resort') || combined.includes('serena') || combined.includes('marriott') || combined.includes('movenpick')) {
    return 'Hotel / Resort';
  }
  return 'Independent Network';
}

function inferCorridor(city: string, name: string, address: string): string {
  const text = `${city} ${name} ${address}`.toLowerCase();
  if (/\bm-?2\b/.test(text) || /bhera|sukheki|kallar kahar|chakri|balkasar|dharabi/.test(text)) {
    return 'M-2 (Lahore–Islamabad)';
  }
  if (/\bm-?1\b/.test(text) || /rashakai|hakla|harro|swabi|mardan/.test(text)) {
    return 'M-1 (Islamabad–Peshawar)';
  }
  if (/\bm-?3\b/.test(text) || /abdul hak|painsra|gojra|samundri/.test(text)) {
    return 'M-3 (Lahore–Multan)';
  }
  if (/\bm-?4\b/.test(text) || /pindi bhattian|toba tek|shorkot/.test(text)) {
    return 'M-4 (Faisalabad–Multan)';
  }
  if (/\bm-?5\b/.test(text) || /zahir pir|uch sharif|daharki|jalalpur|moro|sadiqabad/.test(text)) {
    return 'M-5 / N-5 (South Corridor)';
  }
  if (/\bm-?9\b/.test(text) || /nooriabad|gadap|superhighway/.test(text)) {
    return 'M-9 (Karachi–Hyderabad)';
  }
  if (/nathia gali|murree|bhurban|naran|shogran|balakot|kaghan|abbottabad|landakay/.test(text)) {
    return 'Northern / Galiyat & Hazara';
  }
  if (/g\.?t\.?\s*road|\bn-?5\b|gujranwala|gujrat|kharian|jhelum|wazirabad|gujar khan/.test(text)) {
    return 'N-5 (GT Road Corridor)';
  }
  return 'Urban City Hub';
}

function inferPowerTier(chargerType: 'DC' | 'AC' | 'Unknown', powerKW: number | null): UnifiedChargingStation['powerTier'] {
  if (powerKW !== null) {
    if (powerKW >= 100) return 'ultra';
    if (powerKW >= 30 || chargerType === 'DC') return 'fast';
    return 'ac';
  }
  if (chargerType === 'DC') return 'fast';
  if (chargerType === 'AC') return 'ac';
  return 'unknown';
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function tokenizeDistinctive(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 3 && !STOP_WORDS.has(t));
}

function shouldMergeStations(a: UnifiedChargingStation, b: UnifiedChargingStation): boolean {
  const distKm = haversineKm(a.lat, a.lng, b.lat, b.lng);
  if (distKm > 0.35) return false;

  const tokensA = new Set(tokenizeDistinctive(`${a.name} ${a.address}`));
  const tokensB = new Set(tokenizeDistinctive(`${b.name} ${b.address}`));
  const overlapCount = [...tokensA].filter((t) => tokensB.has(t)).length;

  if (overlapCount >= 1 && distKm <= 0.35) return true;

  // Generic CSM name ("Electric Vehicle Charging Station") right next to named station (<85m) in same city
  const isGenericA = /^electric vehicle charging station$/i.test(a.name.trim());
  const isGenericB = /^electric vehicle charging station$/i.test(b.name.trim());
  if ((isGenericA || isGenericB) && distKm <= 0.085 && a.city.toLowerCase() === b.city.toLowerCase()) {
    return true;
  }

  return false;
}

function mergeStationPair(primary: UnifiedChargingStation, secondary: UnifiedChargingStation): UnifiedChargingStation {
  const betterName =
    primary.name.length >= secondary.name.length && !/^electric vehicle charging station$/i.test(primary.name)
      ? primary.name
      : secondary.name;

  const betterOperator =
    primary.operator !== 'Independent Network' ? primary.operator : secondary.operator;

  const mergedConnectors = Array.from(new Set([...primary.connectors, ...secondary.connectors]));
  const mergedPowerKW =
    primary.powerKW !== null && secondary.powerKW !== null
      ? Math.max(primary.powerKW, secondary.powerKW)
      : primary.powerKW ?? secondary.powerKW;

  const mergedChargerType: 'DC' | 'AC' | 'Unknown' =
    primary.chargerType === 'DC' || secondary.chargerType === 'DC'
      ? 'DC'
      : primary.chargerType === 'AC' || secondary.chargerType === 'AC'
      ? 'AC'
      : 'Unknown';

  const mergedPricePKR = primary.pricePKR ?? secondary.pricePKR;
  const mergedAddress =
    primary.address.length >= secondary.address.length ? primary.address : secondary.address;
  const mergedNotes = [primary.notes, secondary.notes].filter(Boolean).join(' · ') || undefined;
  const mergedSources = Array.from(new Set([...primary.sources, ...secondary.sources]));
  const mergedSourceUrls = Array.from(new Set([...primary.sourceUrls, ...secondary.sourceUrls]));
  const eBikeCompatible =
    primary.eBikeCompatible ||
    secondary.eBikeCompatible ||
    mergedConnectors.some((c) => c.includes('Socket') || c.includes('Type 2')) ||
    betterOperator === 'OKLA';

  return {
    ...primary,
    name: betterName,
    operator: betterOperator,
    address: mergedAddress,
    chargerType: mergedChargerType,
    powerKW: mergedPowerKW,
    powerTier: inferPowerTier(mergedChargerType, mergedPowerKW),
    connectors: mergedConnectors,
    eBikeCompatible,
    status: primary.status || secondary.status || 'Operational',
    pricePKR: mergedPricePKR,
    priceLabel: mergedPricePKR !== null ? `Rs. ${mergedPricePKR} / kWh` : 'Check Station Tariff',
    phone: primary.phone || secondary.phone,
    timings: primary.timings || secondary.timings,
    notes: mergedNotes,
    corridor: primary.corridor !== 'Urban City Hub' ? primary.corridor : secondary.corridor,
    sources: mergedSources,
    sourceUrls: mergedSourceUrls,
  };
}

function rowToStation(
  row: Record<string, string>,
  datasetSource: DatasetSource,
  index: number
): UnifiedChargingStation | null {
  const lat = parseFloat(row.latitude || row.lat || '');
  const lng = parseFloat(row.longitude || row.lng || '');
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  // Filter out intra-dataset self-flagged duplicates from CSM notes
  const notes = (row.notes || '').trim();
  if (/^(same map pin as|duplicate listing of)\b/i.test(notes)) {
    return null;
  }

  const name = (row.station_name || row.name || 'EV Charging Station').trim();
  const city = normalizeCity(row.city || '');
  const address = (row.address_location || row.address || city).trim();
  const operator = inferOperator(row.operator || '', name, address);

  const rawType = (row.charger_type || '').trim().toUpperCase();
  const rawPower = parseFloat(row.power_kw || '');
  const powerKW = Number.isFinite(rawPower) && rawPower > 0 ? Math.round(rawPower) : null;

  let chargerType: 'DC' | 'AC' | 'Unknown' = 'Unknown';
  if (rawType === 'DC') chargerType = 'DC';
  else if (rawType === 'AC') chargerType = 'AC';
  else if (powerKW !== null) chargerType = powerKW >= 25 ? 'DC' : 'AC';
  else if (/\bdc\b|fast charger|supercharger|ccs2/i.test(`${name} ${row.connectors || ''}`)) chargerType = 'DC';

  const connectors = normalizeConnectors(row.connectors || '');
  const rawPrice = parseFloat(row.price_pkr_per_kwh || '');
  const pricePKR = Number.isFinite(rawPrice) && rawPrice > 0 ? Math.round(rawPrice) : null;

  const phone = (row.phone || '').trim() || undefined;
  const timings = (row.timings || '').trim() || undefined;
  const rawStatus = (row.status || '').trim();
  const status = rawStatus ? rawStatus.charAt(0).toUpperCase() + rawStatus.slice(1) : 'Operational';
  const sourceUrl = (row.source_url || '').trim();

  const eBikeCompatible =
    connectors.some((c) => c.includes('Socket') || c.includes('Type 2')) ||
    operator === 'OKLA' ||
    /e-?bike|scooter|2-wheeler/i.test(`${name} ${notes}`);

  const prefix = datasetSource === 'ChargePK' ? 'cpk' : 'csm';
  return {
    id: `${prefix}-${slugify(city)}-${slugify(name)}-${index}`,
    name,
    operator,
    city,
    address,
    lat,
    lng,
    chargerType,
    powerKW,
    powerTier: inferPowerTier(chargerType, powerKW),
    connectors,
    eBikeCompatible,
    status,
    pricePKR,
    priceLabel: pricePKR !== null ? `Rs. ${pricePKR} / kWh` : 'Check Station Tariff',
    phone,
    timings,
    notes: notes || undefined,
    corridor: inferCorridor(city, name, address),
    sources: [datasetSource],
    sourceUrls: sourceUrl ? [sourceUrl] : [],
  };
}

export function mergeChargingCsvDatasets(
  chargePkCsv: string,
  chargeStationMapCsv: string
): { stations: UnifiedChargingStation[]; stats: ParsedCsvDatasetStats } {
  const rawCpkRows = parseCsvRows(chargePkCsv);
  const rawCsmRows = parseCsvRows(chargeStationMapCsv);

  const cpkStations: UnifiedChargingStation[] = [];
  rawCpkRows.forEach((row, i) => {
    const parsed = rowToStation(row, 'ChargePK', i);
    if (parsed) cpkStations.push(parsed);
  });

  let skippedDuplicateRows = 0;
  const csmStations: UnifiedChargingStation[] = [];
  rawCsmRows.forEach((row, i) => {
    const parsed = rowToStation(row, 'ChargeStationMap', i);
    if (!parsed) {
      skippedDuplicateRows++;
    } else {
      csmStations.push(parsed);
    }
  });

  // Start with ChargePK (structured power/operator/status/tariffs) and merge/append ChargeStationMap (phone/timings/notes)
  const merged: UnifiedChargingStation[] = [...cpkStations];
  let crossSourceMergedCount = 0;

  for (const csmItem of csmStations) {
    const matchIndex = merged.findIndex((existing) => shouldMergeStations(existing, csmItem));
    if (matchIndex >= 0) {
      merged[matchIndex] = mergeStationPair(merged[matchIndex], csmItem);
      crossSourceMergedCount++;
    } else {
      merged.push(csmItem);
    }
  }

  // Sort cleanly by City then highest kW then Name
  merged.sort((a, b) => {
    const cityCmp = a.city.localeCompare(b.city);
    if (cityCmp !== 0) return cityCmp;
    const kwDiff = (b.powerKW ?? -1) - (a.powerKW ?? -1);
    if (kwDiff !== 0) return kwDiff;
    return a.name.localeCompare(b.name);
  });

  return {
    stations: merged,
    stats: {
      totalRawCSM: rawCsmRows.length,
      totalRawChargePK: rawCpkRows.length,
      skippedDuplicateRows,
      crossSourceMergedCount,
      totalUniqueStations: merged.length,
    },
  };
}
