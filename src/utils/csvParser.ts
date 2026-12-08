import type { EVModel } from '../data/evModels';

export interface CSVParseResult {
  success: boolean;
  models: EVModel[];
  detectedBrand?: string;
  totalRows: number;
  error?: string;
  isScraperFormat: boolean;
}

/**
 * Robust CSV parser that handles quotes, escaped quotes, newlines inside quotes, and commas.
 */
export function parseCSVToRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let inQuotes = false;
  let curVal = '';

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"' && inQuotes && nextChar === '"') {
      curVal += '"';
      i++;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      row.push(curVal.trim());
      curVal = '';
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') i++;
      row.push(curVal.trim());
      if (row.some(c => c.length > 0)) {
        rows.push(row);
      }
      row = [];
      curVal = '';
    } else {
      curVal += char;
    }
  }
  if (curVal.length > 0 || row.length > 0) {
    row.push(curVal.trim());
    if (row.some(c => c.length > 0)) {
      rows.push(row);
    }
  }
  return rows;
}

/**
 * Extracts a numeric price from a string like "PKR 184,000 (NCF)" or "250,000".
 */
export function extractPrice(text?: string): number | null {
  if (!text) return null;
  const match = text.match(/[\d,]+/);
  if (!match) return null;
  const num = parseInt(match[0].replace(/,/g, ''), 10);
  return isNaN(num) || num <= 0 ? null : num;
}

/**
 * Extracts voltage from strings like "72V 38Ah" or descriptions.
 */
export function extractVoltage(text: string): number {
  const match = text.match(/(\d+(?:\.\d+)?)\s*v(?:olts?)?/i);
  if (match) {
    const val = parseFloat(match[1]);
    if (val >= 24 && val <= 120) return val;
  }
  return 72; // Standard default in Pakistan
}

/**
 * Extracts ampere-hours from strings like "72V 30Ah".
 */
export function extractAh(text: string): number {
  const match = text.match(/(\d+(?:\.\d+)?)\s*ah/i);
  if (match) {
    const val = parseFloat(match[1]);
    if (val >= 10 && val <= 120) return val;
  }
  return 30; // Standard default
}

/**
 * Detects battery chemistry from text.
 */
export function detectChemistry(text: string): 'lfp' | 'nmc' | 'graphene' | 'lead-acid' {
  const lower = text.toLowerCase();
  if (lower.includes('iron phosphate') || lower.includes('lfp') || lower.includes('lifepo4')) {
    return 'lfp';
  }
  if (lower.includes('lithium') || lower.includes('ncm') || lower.includes('nmc') || lower.includes('ternary')) {
    return 'nmc';
  }
  if (lower.includes('graphene') || lower.includes('nano carbon') || lower.includes('ncf') || lower.includes('ttfar')) {
    return 'graphene';
  }
  if (lower.includes('lead acid') || lower.includes('dry battery') || lower.includes('gel')) {
    return 'lead-acid';
  }
  return 'graphene';
}

export const STANDARD_CSV_HEADERS = [
  'id',
  'name',
  'brand',
  'category',
  'status',
  'price_pkr',
  'price_numeric_pkr',
  'currency',
  'description',
  'motor',
  'battery',
  'range',
  'top_speed',
  'charging_time',
  'load_capacity',
  'weight',
  'security',
  'brakes',
  'colours',
  'extra_features',
  'closest_current_model',
  'product_url',
  'image_key',
  'image_file_white_bg_webp',
  'image_source_url',
  'notes'
] as const;

/**
 * Unwraps broken Vercel/Next.js image optimizer proxy URLs (/_next/image?url=...) into direct working asset URLs.
 */
export function unwrapImageUrl(rawUrl?: string, notesFallback?: string): string | undefined {
  const clean = (u?: string): string | undefined => {
    if (!u) return undefined;
    const trimmed = u.split('\n')[0].trim();
    if (!trimmed) return undefined;
    if (trimmed.includes('/_next/image?')) {
      try {
        const parsed = new URL(trimmed);
        const inner = parsed.searchParams.get('url');
        if (inner) {
          const decoded = decodeURIComponent(inner);
          if (decoded.startsWith('/')) {
            return `${parsed.origin}${decoded}`;
          }
          if (decoded.startsWith('http')) {
            return decoded;
          }
        }
      } catch {
        // Fallback manual decode if malformed URL
        const m = trimmed.match(/^(https?:\/\/[^/]+)\/_next\/image\?[^#]*?url=([^&]+)/i);
        if (m) {
          const decoded = decodeURIComponent(m[2]);
          if (decoded.startsWith('/')) return `${m[1]}${decoded}`;
          if (decoded.startsWith('http')) return decoded;
        }
      }
    }
    return trimmed;
  };

  const primary = clean(rawUrl);
  if (primary) return primary;

  if (notesFallback) {
    const imgMatch = notesFallback.match(/Image:\s*(https?:\/\/\S+)/i);
    if (imgMatch) {
      return clean(imgMatch[1]);
    }
  }
  return undefined;
}

/**
 * Normalizes known brand name variants so catalogs never split the same brand across duplicate filter tabs.
 */
export function normalizeBrandName(rawBrand?: string): string {
  const b = (rawBrand || '').trim();
  if (!b) return 'Custom EV';
  const lower = b.toLowerCase();
  if (lower === 'crown electric mobility' || lower === 'crown' || lower === 'crown electric') {
    return 'Crown Electric';
  }
  return b;
}

/**
 * Smartly parse any CSV content into EVModel array.
 */
export function parseEVModelsCSV(
  csvContent: string,
  targetBrandOverride?: string
): CSVParseResult {
  if (!csvContent || !csvContent.trim()) {
    return {
      success: false,
      models: [],
      totalRows: 0,
      error: 'CSV file is empty.',
      isScraperFormat: false
    };
  }

  const rows = parseCSVToRows(csvContent);
  if (rows.length < 2) {
    return {
      success: false,
      models: [],
      totalRows: rows.length,
      error: 'CSV file must contain a header and at least one data row.',
      isScraperFormat: false
    };
  }

  const rawHeader = rows[0].map(h => h.replace(/^\uFEFF/, '').trim().toLowerCase());
  const dataRows = rows.slice(1);

  // Check if standard EV schema (new 26-column format OR legacy standard schema)
  const isStandard =
    rawHeader.includes('brand') ||
    rawHeader.includes('price_numeric_pkr') ||
    rawHeader.includes('image_source_url') ||
    (rawHeader.includes('model') && rawHeader.includes('price')) ||
    (rawHeader.includes('name') && (rawHeader.includes('motor') || rawHeader.includes('battery')));

  // Detect WebScraper format
  const isScraper =
    !isStandard &&
    (rawHeader.includes('web_scraper_order') ||
      rawHeader.includes('item_page_link') ||
      (rawHeader.includes('title') && rawHeader.includes('title2')));

  const parsedModels: EVModel[] = [];
  let detectedBrand = targetBrandOverride || '';

  const findHeaderIndex = (candidates: string[]): number => {
    for (const c of candidates) {
      const idx = rawHeader.findIndex(h => h === c);
      if (idx !== -1) return idx;
    }
    return -1;
  };

  if (isStandard) {
    // STANDARD CSV PARSING (Supports exact 26-column schema + legacy schema aliases)
    const idIdx = findHeaderIndex(['id', 'model_id', 'slug']);
    const brandIdx = findHeaderIndex(['brand', 'brand_name', 'manufacturer', 'company']);
    const modelIdx = findHeaderIndex(['model', 'model_name', 'name', 'product_name', 'product', 'vehicle_name']);
    const variantIdx = findHeaderIndex(['variant', 'version', 'trim']);
    const categoryIdx = findHeaderIndex(['category', 'vehicle_type', 'body_type', 'class']);
    const statusIdx = findHeaderIndex(['status', 'availability']);
    const priceIdx = findHeaderIndex(['price_numeric_pkr', 'price', 'price_pkr', 'product_price', 'cost']);
    const currencyIdx = findHeaderIndex(['currency']);
    const voltIdx = findHeaderIndex(['voltage', 'volts', 'battery_voltage']);
    const ahIdx = findHeaderIndex(['amphours', 'amp_hours', 'ah', 'capacity', 'battery_capacity_ah', 'battery_capacity']);
    const whIdx = findHeaderIndex(['batterywh', 'wh', 'energy']);
    const chemIdx = findHeaderIndex(['chemistry', 'battery_chemistry']);
    const bLabelIdx = findHeaderIndex(['battery', 'batterylabel', 'battery_label', 'battery_spec']);
    const bTypeIdx = findHeaderIndex(['batterytype', 'battery_type', 'battery']);
    const motorIdx = findHeaderIndex(['motor', 'motor_power', 'motor_power_w', 'motor_watts']);
    const rMinIdx = findHeaderIndex(['range', 'rangemin', 'range_min', 'range_km']);
    const rMaxIdx = findHeaderIndex(['rangemax', 'range_max']);
    const speedIdx = findHeaderIndex(['top_speed', 'topspeed', 'speed', 'max_speed', 'top_speed_kmh']);
    const chargeIdx = findHeaderIndex(['charging_time', 'chargetime', 'charge_time', 'charging']);
    const loadIdx = findHeaderIndex(['load_capacity', 'loadingcapacity', 'loading_capacity', 'payload', 'max_load']);
    const weightIdx = findHeaderIndex(['weight', 'curb_weight', 'net_weight']);
    const securityIdx = findHeaderIndex(['security', 'anti_theft', 'lock']);
    const colorsIdx = findHeaderIndex(['colours', 'colors', 'color_options']);
    const imgIdx = findHeaderIndex(['image_source_url', 'image', 'image_url', 'image_png', 'image2', 'image_2', 'photo']);
    const imgKeyIdx = findHeaderIndex(['image_key']);
    const imgFileIdx = findHeaderIndex(['image_file_white_bg_webp']);
    const descIdx = findHeaderIndex(['description', 'note', 'desc']);
    const notesIdx = findHeaderIndex(['notes', 'note', 'description']);
    const featIdx = findHeaderIndex(['extra_features', 'keyfeatures', 'features', 'key_features']);
    const closestIdx = findHeaderIndex(['closest_current_model']);
    const srcIdx = findHeaderIndex(['product_url', 'source', 'item_page_link', 'link', 'url']);
    const chargerIdx = findHeaderIndex(['charger']);
    const warrantyIdx = findHeaderIndex(['warranty', 'battery_warranty_months', 'warranty_months']);
    const brakesIdx = findHeaderIndex(['brakes', 'brake_system']);
    const fBrakeIdx = rawHeader.findIndex(h => h === 'front_brake' || h.includes('front_brake'));
    const rBrakeIdx = rawHeader.findIndex(h => h === 'rear_brake' || h.includes('rear_brake'));

    for (let i = 0; i < dataRows.length; i++) {
      const row = dataRows[i];
      const rawModelVal = modelIdx >= 0 && row[modelIdx] ? row[modelIdx].trim() : '';
      const rawBrandVal = brandIdx >= 0 && row[brandIdx] ? row[brandIdx].trim() : '';
      const brand = targetBrandOverride
        ? normalizeBrandName(targetBrandOverride)
        : normalizeBrandName(rawBrandVal || 'Custom EV');
      if (!detectedBrand && brand) detectedBrand = brand;

      let modelName = rawModelVal || `Model ${i + 1}`;
      if (rawBrandVal && modelName.toLowerCase().startsWith(rawBrandVal.toLowerCase())) {
        modelName = modelName.replace(new RegExp(`^${rawBrandVal}\\s*`, 'i'), '').trim();
      }
      if (brand && modelName.toLowerCase().startsWith(brand.toLowerCase())) {
        modelName = modelName.replace(new RegExp(`^${brand}\\s*`, 'i'), '').trim();
      }
      if (brand === 'Crown Electric') {
        modelName = modelName.replace(/^Crown(?:\s+Electric(?:\s+Mobility)?)?\s*/i, '').trim();
      }
      if (!modelName) modelName = rawModelVal || `Model ${i + 1}`;

      let variant = variantIdx >= 0 && row[variantIdx] ? row[variantIdx].trim() : '';
      const parenMatch = modelName.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
      if (parenMatch && !variant) {
        modelName = parenMatch[1].trim();
        variant = parenMatch[2].trim();
      }

      const price = extractPrice(priceIdx >= 0 ? row[priceIdx] : undefined) || 200000;
      const batteryLabelRaw = bLabelIdx >= 0 && row[bLabelIdx] ? row[bLabelIdx].trim() : '';
      const batteryTypeRaw = bTypeIdx >= 0 && row[bTypeIdx] ? row[bTypeIdx].trim() : '';
      const notesRaw = notesIdx >= 0 && row[notesIdx] ? row[notesIdx].trim() : '';
      const descRaw = descIdx >= 0 && row[descIdx] ? row[descIdx].trim() : '';
      const combinedBatteryText = `${batteryLabelRaw} ${batteryTypeRaw} ${notesRaw} ${descRaw}`;

      const rawVolt = voltIdx >= 0 && row[voltIdx] ? String(row[voltIdx]).replace(/[^0-9.]/g, '') : '';
      const voltage = rawVolt ? parseFloat(rawVolt) || extractVoltage(combinedBatteryText) : extractVoltage(combinedBatteryText);
      const rawAh = ahIdx >= 0 && row[ahIdx] ? String(row[ahIdx]).replace(/[^0-9.]/g, '') : '';
      const ampHours = rawAh ? parseFloat(rawAh) || extractAh(combinedBatteryText) : extractAh(combinedBatteryText);
      const batteryWh =
        whIdx >= 0 && row[whIdx]
          ? parseFloat(row[whIdx]) || Math.round(voltage * ampHours)
          : Math.round(voltage * ampHours);

      const chemVal = chemIdx >= 0 && row[chemIdx] ? row[chemIdx].toLowerCase() : '';
      const chemistry: 'lfp' | 'nmc' | 'graphene' | 'lead-acid' =
        chemVal === 'lfp' || chemVal === 'nmc' || chemVal === 'graphene' || chemVal === 'lead-acid'
          ? (chemVal as any)
          : detectChemistry(combinedBatteryText);

      const rawId = idIdx >= 0 && row[idIdx] ? row[idIdx].trim() : '';
      const id =
        rawId && !/^\d+$/.test(rawId)
          ? rawId
          : `${brand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${modelName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}${variant ? `-${variant.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : ''}-${Date.now().toString().slice(-4)}${i}`;

      const keyFeatures =
        featIdx >= 0 && row[featIdx]
          ? row[featIdx].split(/[,|;·•]/).map(s => s.trim()).filter(Boolean)
          : undefined;

      const colors =
        colorsIdx >= 0 && row[colorsIdx]
          ? row[colorsIdx].split(/[,|;]/).map(s => s.trim()).filter(Boolean)
          : undefined;

      let parsedRMin = 75;
      let parsedRMax = 95;
      const rangeText = rMinIdx >= 0 && row[rMinIdx] ? row[rMinIdx].trim() : '';
      if (rangeText) {
        const match = rangeText.match(/(\d+)(?:\s*(?:-|–|—|to)\s*(\d+))?/i);
        if (match) {
          parsedRMin = parseInt(match[1], 10);
          parsedRMax = match[2] ? parseInt(match[2], 10) : parsedRMin;
        }
      }
      if (rMaxIdx >= 0 && row[rMaxIdx]) {
        const val = parseFloat(row[rMaxIdx]);
        if (!isNaN(val) && val > 0) parsedRMax = val;
      }

      const charger = chargerIdx >= 0 && row[chargerIdx] ? row[chargerIdx].trim() : undefined;
      let warranty = warrantyIdx >= 0 && row[warrantyIdx] ? row[warrantyIdx].trim() : undefined;
      if (warranty && /^\d+$/.test(warranty)) {
        warranty = `${warranty} Months (Battery Only)`;
      }

      let brakes = brakesIdx >= 0 && row[brakesIdx] ? row[brakesIdx].trim() : undefined;
      if (!brakes) {
        const frontBrake = fBrakeIdx >= 0 && row[fBrakeIdx] ? row[fBrakeIdx].trim() : '';
        const rearBrake = rBrakeIdx >= 0 && row[rBrakeIdx] ? row[rBrakeIdx].trim() : '';
        brakes = [frontBrake, rearBrake].filter(Boolean).join(' / ') || undefined;
      }

      let motor = motorIdx >= 0 && row[motorIdx] ? row[motorIdx].trim() : '1200W Multi-Mode Motor';
      if (/^\d+$/.test(motor)) {
        motor = `${motor}W Electric Motor`;
      }

      let topSpeed = (speedIdx >= 0 && row[speedIdx]) ? row[speedIdx].trim() : '50 km/h';
      if (/^\d+$/.test(topSpeed)) {
        topSpeed = `${topSpeed} km/h`;
      }

      const chargeTime =
        (chargeIdx >= 0 && row[chargeIdx] && row[chargeIdx].trim()) ||
        (chemistry === 'lfp' ? '4-5 hrs' : '6-8 hrs');

      const resolvedImage = unwrapImageUrl(imgIdx >= 0 ? row[imgIdx] : undefined, notesRaw);

      parsedModels.push({
        id,
        brand,
        model: modelName,
        variant: variant || undefined,
        category: (categoryIdx >= 0 && row[categoryIdx]) ? row[categoryIdx].trim() : 'Electric Scooter',
        status: (statusIdx >= 0 && row[statusIdx]) ? row[statusIdx].trim() : undefined,
        price,
        currency: (currencyIdx >= 0 && row[currencyIdx]) ? row[currencyIdx].trim() : 'PKR',
        voltage,
        ampHours,
        batteryWh,
        batteryLabel: batteryLabelRaw || `${voltage}V ${ampHours}Ah`,
        batteryType:
          batteryTypeRaw ||
          (chemistry === 'lfp'
            ? 'Lithium Iron Phosphate (LFP)'
            : chemistry === 'nmc'
            ? 'Lithium NMC'
            : 'Nano Carbon Graphene'),
        chemistry,
        motor,
        rangeMin: parsedRMin,
        rangeMax: parsedRMax,
        rangeText: rangeText || undefined,
        topSpeed,
        chargeTime,
        charger,
        weight: (weightIdx >= 0 && row[weightIdx]) ? row[weightIdx].trim() : undefined,
        loadingCapacity: (loadIdx >= 0 && row[loadIdx]) ? row[loadIdx].trim() : undefined,
        security: (securityIdx >= 0 && row[securityIdx]) ? row[securityIdx].trim() : undefined,
        brakes,
        colors,
        warranty,
        image: resolvedImage,
        imageKey: (imgKeyIdx >= 0 && row[imgKeyIdx]) ? row[imgKeyIdx].trim() : undefined,
        imageFileWhiteBgWebp: (imgFileIdx >= 0 && row[imgFileIdx]) ? row[imgFileIdx].trim() : undefined,
        closestCurrentModel: (closestIdx >= 0 && row[closestIdx]) ? row[closestIdx].trim() : undefined,
        keyFeatures,
        source: (srcIdx >= 0 && row[srcIdx]) ? row[srcIdx].trim() : 'Admin CSV Import',
        sourceName: `${brand} Official`,
        note: descRaw || notesRaw || `Imported via Admin Dashboard`,
        notes: notesRaw || undefined
      });
    }

    if (!targetBrandOverride) {
      const uniqueBrands = Array.from(
        new Set(parsedModels.map((m) => normalizeBrandName(m.brand).trim()).filter(Boolean))
      );
      detectedBrand = uniqueBrands.length === 1 ? uniqueBrands[0] : undefined;
    }
  } else {
    // SCRAPER / RAW FORMAT PARSER
    // Handles formats like WebScraper / Octoparse CSVs (Metro, Jinpeng, Crown, Yadea)
    const titleIdx = rawHeader.indexOf('title');
    const title2Idx = rawHeader.indexOf('title2');
    const descIdx = rawHeader.indexOf('name_1') !== -1 ? rawHeader.indexOf('name_1') : rawHeader.indexOf('product_description_paragraph_1');
    const linkIdx = rawHeader.indexOf('item_page_link');

    // Collect all price & image column indices
    const priceColIndices = rawHeader
      .map((h, idx) => (h.includes('price') || h.includes('title3') || h.includes('title4') || h.includes('title5') || h.includes('title6') || h.includes('title7') || h.includes('title8') ? idx : -1))
      .filter(idx => idx !== -1);

    const imageColIndices = rawHeader
      .map((h, idx) => ((h.includes('image') || h.includes('url')) && !h.includes('start_url') && !h.includes('item_page_link') ? idx : -1))
      .filter(idx => idx !== -1);

    // Specific feature column lookups
    const speedColIdx = rawHeader.findIndex(h => h.includes('feature_speed') || h.includes('topspeed') || h.includes('speed'));
    const rangeColIdx = rawHeader.findIndex(h => h.includes('feature_range') || h.includes('range'));
    const motorColIdx = rawHeader.findIndex(h => h.includes('motor_power') || h.includes('motor'));
    const batteryColIdx = rawHeader.findIndex(h => h.includes('battery_type') || h.includes('battery') || h.includes('specification'));
    const priceGrapheneIdx = rawHeader.findIndex(h => h.includes('price_graphene'));
    const priceLithiumIdx = rawHeader.findIndex(h => h.includes('price_lithium'));
    const priceProductIdx = rawHeader.findIndex(h => h.includes('product_price') || h === 'price');

    for (let r = 0; r < dataRows.length; r++) {
      const row = dataRows[r];
      const title1 = titleIdx >= 0 ? row[titleIdx] : '';
      const title2 = title2Idx >= 0 ? row[title2Idx] : '';
      const link = linkIdx >= 0 ? row[linkIdx] : '';
      const desc = descIdx >= 0 ? row[descIdx] : '';

      const speedStr = speedColIdx >= 0 ? row[speedColIdx] || '' : '';
      const rangeStr = rangeColIdx >= 0 ? row[rangeColIdx] || '' : '';
      const motorStr = motorColIdx >= 0 ? row[motorColIdx] || '' : '';
      const batteryStr = batteryColIdx >= 0 ? row[batteryColIdx] || '' : '';
      const pGrapheneRaw = priceGrapheneIdx >= 0 ? row[priceGrapheneIdx] || '' : '';
      const pLithiumRaw = priceLithiumIdx >= 0 ? row[priceLithiumIdx] || '' : '';
      const pProductRaw = priceProductIdx >= 0 ? row[priceProductIdx] || '' : '';

      const fullText = `${title1} ${title2} ${desc} ${speedStr} ${rangeStr} ${motorStr} ${batteryStr}`;

      // Extract prices
      const pGraphene = extractPrice(pGrapheneRaw);
      const pLithium = extractPrice(pLithiumRaw);
      let detectedPrice = extractPrice(pProductRaw);

      if (!detectedPrice) {
        for (const pIdx of priceColIndices) {
          const val = row[pIdx];
          if (val && (/PKR|Rs|₨/i.test(val) || /[\d,]{4,}/.test(val))) {
            const p = extractPrice(val);
            if (p && p >= 35000 && p <= 5000000) {
              detectedPrice = p;
              break;
            }
          }
        }
      }

      // Find best image (support image_2, image_1, image, url)
      let detectedImage: string | undefined = undefined;
      for (const iIdx of imageColIndices) {
        const val = row[iIdx];
        if (val && val.startsWith('http') && !val.includes('/icon_') && !val.includes('download') && (val.includes('.webp') || val.includes('.png') || val.includes('.jpg') || val.includes('.jpeg'))) {
          detectedImage = val.split('\n')[0].trim();
          break;
        }
      }

      // Determine model name
      let rawName = (title1 || title2 || `Model ${r + 1}`).trim() || `Model ${r + 1}`;
      let brand = (targetBrandOverride || '').trim();

      // Auto-detect brand if not provided
      if (!brand) {
        const combined = `${rawName} ${link} ${desc}`.toLowerCase();
        if (combined.includes('crown')) brand = 'Crown';
        else if (combined.includes('jinpeng')) brand = 'Jinpeng';
        else if (combined.includes('metro')) brand = 'Metro';
        else if (combined.includes('yadea')) brand = 'Yadea';
        else if (combined.includes('evee')) brand = 'Evee';
        else if (combined.includes('jaguar')) brand = 'MS Jaguar';
        else if (combined.includes('revoo')) brand = 'REVOO';
        else if (combined.includes('vlektra')) brand = 'Vlektra';
        else brand = 'Custom EV';
      }
      if (!brand) brand = 'Custom EV';
      if (!detectedBrand) detectedBrand = brand;

      // Clean model name
      let cleanModel = rawName.replace(new RegExp(`^${brand}\\s*`, 'i'), '').trim();
      if (!cleanModel) cleanModel = rawName || `Model ${r + 1}`;

      // Extract speeds
      let topSpeed = '50 km/h';
      const speedMatch = `${speedStr} ${fullText}`.match(/(\d+(?:\s*-\s*\d+)?)\s*km(?:\/|\s*per\s*)?h/i);
      if (speedMatch) {
        topSpeed = `${speedMatch[1].replace(/\s+/g, '')} km/h`;
      }

      // Extract ranges
      let rangeMin = 65;
      let rangeMax = 85;
      const rangeMatch = `${rangeStr} ${fullText}`.match(/(\d+)(?:\s*(?:-|to)\s*(\d+))?\s*km/i);
      if (rangeMatch) {
        rangeMin = parseInt(rangeMatch[1], 10);
        rangeMax = rangeMatch[2] ? parseInt(rangeMatch[2], 10) : rangeMin;
      }

      // Extract motor
      let motor = '1000W Electric Motor';
      const motorMatch = `${motorStr} ${fullText}`.match(/(\d{3,4})\s*w(?:atts?)?/i);
      if (motorMatch) {
        motor = `${motorMatch[1]}W Electric Motor`;
      }

      // If both Graphene and Lithium prices exist, produce two distinct realistic options
      if (pGraphene && pLithium) {
        // Variant 1: Graphene
        const vGraphene = extractVoltage(fullText) || 72;
        const ahGraphene = extractAh(fullText) || 32;
        const whGraphene = Math.round(vGraphene * ahGraphene);
        const gId = `${brand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${cleanModel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-graphene-${r + 1}`;

        parsedModels.push({
          id: gId,
          brand,
          model: cleanModel,
          variant: 'Graphene',
          category: cleanModel.toLowerCase().includes('3w') ? 'trike' : 'scooter',
          price: pGraphene,
          voltage: vGraphene,
          ampHours: ahGraphene,
          batteryWh: whGraphene,
          batteryLabel: `${vGraphene}V ${ahGraphene}Ah Graphene`,
          batteryType: 'Chilwee Graphene Battery',
          chemistry: 'graphene',
          motor,
          rangeMin,
          rangeMax,
          topSpeed,
          chargeTime: '7-8 Hours',
          image: detectedImage,
          source: link || 'https://pakev.pk',
          sourceName: `${brand} Official`,
          note: desc || `Official ${brand} ${cleanModel} Graphene edition.`
        });

        // Variant 2: Lithium LFP
        const vLithium = 76.8;
        const ahLithium = 30;
        const whLithium = Math.round(vLithium * ahLithium);
        const lId = `${brand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${cleanModel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-lithium-${r + 1}`;

        parsedModels.push({
          id: lId,
          brand,
          model: cleanModel,
          variant: 'Phylion Lithium LFP',
          category: cleanModel.toLowerCase().includes('3w') ? 'trike' : 'scooter',
          price: pLithium,
          voltage: vLithium,
          ampHours: ahLithium,
          batteryWh: whLithium,
          batteryLabel: `${vLithium}V ${ahLithium}Ah Lithium LFP`,
          batteryType: 'Phylion Lithium Iron Phosphate (LFP)',
          chemistry: 'lfp',
          motor: motor.includes('1000') ? '1500W High Torque Motor' : motor,
          rangeMin: rangeMin + 10,
          rangeMax: rangeMax + 15,
          topSpeed,
          chargeTime: '4-5 Hours',
          image: detectedImage,
          source: link || 'https://pakev.pk',
          sourceName: `${brand} Official`,
          note: desc || `Official ${brand} ${cleanModel} Phylion Lithium LFP edition.`
        });
      } else {
        // Single model
        const chemistry = detectChemistry(fullText);
        const voltage = extractVoltage(fullText);
        const ampHours = extractAh(fullText);
        const batteryWh = Math.round(voltage * ampHours);
        const isLithium = chemistry === 'lfp' || chemistry === 'nmc';

        let variant = '';
        if (/LFP|Lithium Iron Phosphate/i.test(fullText)) variant = 'LFP';
        else if (/NCF|Nano Carbon/i.test(fullText)) variant = 'NCF';
        else if (/Graphene|TTFAR/i.test(fullText)) variant = 'Graphene';
        else if (/Lithium|NCM/i.test(fullText)) variant = 'Lithium';

        const id = `${brand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${cleanModel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${r + 1}`;

        parsedModels.push({
          id,
          brand,
          model: cleanModel,
          variant: variant || (isLithium ? 'Lithium' : 'Graphene'),
          category: cleanModel.toLowerCase().includes('3w') ? 'trike' : 'scooter',
          price: detectedPrice || pGraphene || pLithium || 185000,
          voltage,
          ampHours,
          batteryWh,
          batteryLabel: `${voltage}V ${ampHours}Ah ${variant || ''}`.trim(),
          batteryType: chemistry === 'lfp' ? 'Lithium Iron Phosphate (LFP)' : chemistry === 'nmc' ? 'Lithium Battery' : 'Nano Carbon Graphene',
          chemistry,
          motor,
          rangeMin,
          rangeMax,
          topSpeed,
          chargeTime: isLithium ? '4-5 Hours' : '7-8 Hours',
          image: detectedImage,
          source: link || 'https://pakev.pk',
          sourceName: `${brand} Official`,
          note: desc || `Official ${brand} electric vehicle model.`
        });
      }
    }
  }

  if (!targetBrandOverride) {
    const uniqueBrands = Array.from(
      new Set(parsedModels.map((m) => normalizeBrandName(m.brand).trim()).filter(Boolean))
    );
    detectedBrand = uniqueBrands.length === 1 ? uniqueBrands[0] : undefined;
  }

  return {
    success: parsedModels.length > 0,
    models: parsedModels,
    detectedBrand,
    totalRows: dataRows.length,
    isScraperFormat: isScraper
  };
}

/**
 * Generates CSV string for exporting current models.
 */
export function exportModelsToCSV(models: EVModel[]): string {
  const escapeCSV = (val: any) => {
    if (val === undefined || val === null) return '';
    const str = String(val);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = models.map((m, idx) => {
    const modelBase = m.model || `Model ${idx + 1}`;
    const fullName = modelBase.toLowerCase().startsWith((m.brand || '').toLowerCase())
      ? modelBase
      : `${m.brand || 'EV'} ${modelBase}`.trim();
    const displayName =
      m.variant && !fullName.toLowerCase().includes(m.variant.toLowerCase())
        ? `${fullName} (${m.variant})`
        : fullName;

    const currency = m.currency || 'PKR';
    const priceNumeric = m.price !== null && m.price !== undefined ? m.price : '';
    const priceFormatted =
      m.price !== null && m.price !== undefined
        ? `${currency} ${Number(m.price).toLocaleString('en-US')}`
        : '';

    const batteryStr =
      m.batteryLabel || `${m.voltage}V ${m.ampHours}Ah ${(m.chemistry || 'lfp').toUpperCase()}`;
    const rangeStr =
      m.rangeText ||
      (m.rangeMin === m.rangeMax ? `${m.rangeMin} km` : `${m.rangeMin}-${m.rangeMax} km`);

    const imgSlug = modelBase.toLowerCase().replace(/[^a-z0-9]+/g, '');
    const compiledNotes =
      m.notes ||
      [
        m.note,
        m.motor ? `Motor ${m.motor}` : '',
        batteryStr ? `Battery ${batteryStr}` : '',
        rangeStr ? `Range ${rangeStr}` : '',
        m.topSpeed ? `Top speed ${m.topSpeed}` : '',
        m.chargeTime ? `Charging ${m.chargeTime}` : '',
        m.loadingCapacity ? `Load ${m.loadingCapacity}` : '',
        m.weight ? `Weight ${m.weight}` : '',
        m.security || '',
        m.brakes ? `Brakes ${m.brakes}` : '',
        Array.isArray(m.colors) && m.colors.length ? `Colours: ${m.colors.join(', ')}` : ''
      ]
        .filter(Boolean)
        .join('; ');

    return [
      m.id || String(idx + 1),
      displayName,
      m.brand || '',
      m.category || 'Electric Scooter',
      m.status || 'active',
      priceFormatted,
      priceNumeric,
      currency,
      m.note || '',
      m.motor || '',
      batteryStr,
      rangeStr,
      m.topSpeed || '',
      m.chargeTime || '',
      m.loadingCapacity !== undefined ? String(m.loadingCapacity) : '',
      m.weight !== undefined ? String(m.weight) : '',
      m.security || '',
      m.brakes || '',
      Array.isArray(m.colors) ? m.colors.join(', ') : '',
      Array.isArray(m.keyFeatures) ? m.keyFeatures.join(' · ') : '',
      m.closestCurrentModel || '',
      m.source || '',
      m.imageKey || imgSlug,
      m.imageFileWhiteBgWebp || (imgSlug ? `${imgSlug}.webp` : ''),
      m.image || '',
      compiledNotes
    ];
  });

  return [
    STANDARD_CSV_HEADERS.join(','),
    ...rows.map(r => r.map(escapeCSV).join(','))
  ].join('\n');
}

/**
 * Returns a ready-to-fill sample CSV template in the standard 26-column format.
 */
export function getSampleCSVTemplate(): string {
  return `${STANDARD_CSV_HEADERS.join(',')}
1,Crown Electric Spark Lithium,Crown Electric Mobility,Performance Series,researching,"PKR 195,000",195000,PKR,Electric scooter.,800-1200W Brushless,64V 30Ah Lithium LFP,70-90 km (eco),55-65 km/h,3-4 hrs,150 kg,72 kg,NFC Unlock & Remote Alarm,F-Disc/R-Drum,"Blue, Black, Grey",,,https://crownelectricmobility.com/crown-electric-spark-lithium,sparklithium,sparklithium.webp,https://crownelectricmobility.com/_next/static/media/Spark_Lithium_Image.6a6362c3.webp,"Electric scooter. Motor 800-1200W Brushless; Battery 64V 30Ah Lithium LFP; Range 70-90 km (eco); Top speed 55-65 km/h; Charging 3-4 hrs; Load 150 kg; Weight 72 kg; NFC Unlock & Remote Alarm; Brakes F-Disc/R-Drum; Colours: Blue, Black, Grey."
2,Crown Electric Champion (Standard),Crown Electric Mobility,Performance Series,researching,"PKR 285,000",285000,PKR,Champion (Standard) variant.,1500-2200W Brushless,73.6V 40Ah (3kW) Lithium LFP,100-120 km (eco),60-70 km/h,4-5 hrs,180 kg,100 kg,NFC Unlock & Remote Alarm,F/R Disc (CBS),"Grey, Red, Black, Blue",,,https://crownelectricmobility.com/crown-electric-champion,champion,champion.webp,https://crownelectricmobility.com/_next/static/media/Onyx-Black.3005aae5.webp,"Motor 1500-2200W Brushless; Battery 73.6V 40Ah (3kW) Lithium LFP; Range 100-120 km (eco); Top speed 60-70 km/h; Charging 4-5 hrs; Load 180 kg; Weight 100 kg; NFC Unlock & Remote Alarm; Brakes F/R Disc (CBS); Colours: Grey, Red, Black, Blue."`;
}
