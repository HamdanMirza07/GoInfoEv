import { EVModel } from '../data/evModels';
import {
  parseCSVToRows,
  extractPrice,
  extractVoltage,
  extractAh,
  detectChemistry,
  exportModelsToCSV,
  unwrapImageUrl,
  normalizeBrandName
} from './csvParser';

export interface ColumnMappingConfig {
  idCol: string;
  modelCol: string;
  brandCol: string;
  categoryCol: string;
  statusCol: string;
  variantCol: string;
  priceCol: string;
  currencyCol: string;
  descriptionCol: string;
  batteryCol: string;
  voltageCol: string;
  ahCol: string;
  chemistryCol: string;
  motorCol: string;
  rangeMinCol: string;
  rangeMaxCol: string;
  speedCol: string;
  chargeTimeCol: string;
  loadCapacityCol: string;
  weightCol: string;
  securityCol: string;
  brakesCol: string;
  colorsCol: string;
  extraFeaturesCol: string;
  closestModelCol: string;
  imageCol: string;
  imageKeyCol: string;
  imageFileCol: string;
  sourceCol: string;
  noteCol: string;
}

export interface SmartConversionResult {
  success: boolean;
  models: EVModel[];
  standardCSV: string;
  detectedHeaders: string[];
  mappings: ColumnMappingConfig;
  totalRawRows: number;
  warnings: string[];
  error?: string;
}

// Target fields definition for mapping UI
export interface TargetFieldDef {
  key: keyof ColumnMappingConfig;
  label: string;
  required: boolean;
  description: string;
  aliases: string[];
}

export const TARGET_FIELDS: TargetFieldDef[] = [
  {
    key: 'idCol',
    label: 'ID / Row Identifier (id)',
    required: false,
    description: 'Unique ID or serial number (e.g. 1, 2, crown-spark-lithium)',
    aliases: ['id', 'model_id', 'slug', 'sku']
  },
  {
    key: 'modelCol',
    label: 'Model / Vehicle Name (name)',
    required: true,
    description: 'Name of the electric bike/scooter (e.g. Crown Electric Spark Lithium)',
    aliases: ['name', 'model', 'model_name', 'modelname', 'title', 'title1', 'bike_name', 'product_name', 'product', 'item', 'item_name', 'vehicle', 'bike']
  },
  {
    key: 'brandCol',
    label: 'Brand / Manufacturer (brand)',
    required: false,
    description: 'Company name (e.g. Crown Electric Mobility, United, Yadea)',
    aliases: ['brand', 'brand_name', 'company', 'company_name', 'make', 'manufacturer', 'vendor']
  },
  {
    key: 'categoryCol',
    label: 'Category / Series (category)',
    required: false,
    description: 'Vehicle class or series (e.g. Performance Series, 3-Wheeler, X-Series)',
    aliases: ['category', 'vehicle_type', 'body_type', 'class', 'series']
  },
  {
    key: 'statusCol',
    label: 'Catalog Status (status)',
    required: false,
    description: 'Status tag (e.g. active, researching)',
    aliases: ['status', 'availability', 'state']
  },
  {
    key: 'priceCol',
    label: 'Price in PKR (price_numeric_pkr / price_pkr)',
    required: false,
    description: 'Numeric price or PKR string (e.g. 195000 or PKR 195,000)',
    aliases: ['price_numeric_pkr', 'price', 'price_pkr', 'cost', 'cost_pkr', 'pkr', 'rs', 'rate', 'amount', 'msrp', 'regular_price', 'sale_price', 'price1']
  },
  {
    key: 'currencyCol',
    label: 'Currency (currency)',
    required: false,
    description: 'Currency code (default: PKR)',
    aliases: ['currency', 'curr']
  },
  {
    key: 'descriptionCol',
    label: 'Short Description (description)',
    required: false,
    description: 'Brief vehicle summary',
    aliases: ['description', 'desc', 'summary']
  },
  {
    key: 'motorCol',
    label: 'Motor Power (motor)',
    required: false,
    description: 'Motor rating in watts (e.g. 800-1200W Brushless)',
    aliases: ['motor', 'motor_power', 'motor_watts', 'watts', 'power', 'motor_type', 'engine']
  },
  {
    key: 'batteryCol',
    label: 'Combined Battery Spec (battery)',
    required: false,
    description: 'Full battery string (e.g. 73.6V 40Ah (3kW) Lithium LFP)',
    aliases: ['battery', 'battery_spec', 'battery_pack', 'battery_label', 'batterylabel', 'battery_type', 'batterytype', 'pack', 'power_pack', 'accumulator']
  },
  {
    key: 'rangeMinCol',
    label: 'Range / Mileage (range)',
    required: false,
    description: 'Single distance or range span (e.g. 70-90 km (eco))',
    aliases: ['range', 'estimated_range', 'rangemin', 'range_min', 'mileage', 'km', 'distance', 'travel_distance', 'km_per_charge']
  },
  {
    key: 'speedCol',
    label: 'Top Speed (top_speed)',
    required: false,
    description: 'Maximum speed (e.g. 55-65 km/h)',
    aliases: ['top_speed', 'topspeed', 'max_velocity', 'speed', 'max_speed', 'velocity', 'kmh']
  },
  {
    key: 'chargeTimeCol',
    label: 'Charging Time (charging_time)',
    required: false,
    description: 'Time to full charge (e.g. 3-4 hrs)',
    aliases: ['charging_time', 'chargetime', 'charge_time', 'charging', 'hours']
  },
  {
    key: 'loadCapacityCol',
    label: 'Load Capacity (load_capacity)',
    required: false,
    description: 'Maximum payload (e.g. 150 kg)',
    aliases: ['load_capacity', 'loadingcapacity', 'loading_capacity', 'payload', 'max_load']
  },
  {
    key: 'weightCol',
    label: 'Curb Weight (weight)',
    required: false,
    description: 'Vehicle weight (e.g. 72 kg)',
    aliases: ['weight', 'curb_weight', 'net_weight']
  },
  {
    key: 'securityCol',
    label: 'Security System (security)',
    required: false,
    description: 'NFC Unlock, Remote Alarm, etc.',
    aliases: ['security', 'anti_theft', 'lock']
  },
  {
    key: 'brakesCol',
    label: 'Brake System (brakes)',
    required: false,
    description: 'F-Disc/R-Drum, F/R Disc (CBS), etc.',
    aliases: ['brakes', 'brake_system']
  },
  {
    key: 'colorsCol',
    label: 'Available Colours (colours)',
    required: false,
    description: 'Comma-separated colours (e.g. Blue, Black, Grey)',
    aliases: ['colours', 'colors', 'color_options', 'colour']
  },
  {
    key: 'extraFeaturesCol',
    label: 'Extra Features (extra_features)',
    required: false,
    description: 'Special features (e.g. Reverse gear · USB charging)',
    aliases: ['extra_features', 'keyfeatures', 'key_features', 'features']
  },
  {
    key: 'closestModelCol',
    label: 'Closest Current Model (closest_current_model)',
    required: false,
    description: 'Closest modern equivalent for legacy models',
    aliases: ['closest_current_model', 'equivalent_model']
  },
  {
    key: 'sourceCol',
    label: 'Product URL (product_url)',
    required: false,
    description: 'Product page link or manufacturer website',
    aliases: ['product_url', 'source', 'url', 'link', 'item_page_link', 'website', 'web_link']
  },
  {
    key: 'imageKeyCol',
    label: 'Image Key (image_key)',
    required: false,
    description: 'Media asset key (e.g. sparklithium)',
    aliases: ['image_key']
  },
  {
    key: 'imageFileCol',
    label: 'White-BG Image Filename (image_file_white_bg_webp)',
    required: false,
    description: 'Image filename slug (e.g. sparklithium.webp)',
    aliases: ['image_file_white_bg_webp', 'image_filename']
  },
  {
    key: 'imageCol',
    label: 'Product Photo URL (image_source_url)',
    required: false,
    description: 'Web link or path to product image',
    aliases: ['image_source_url', 'image', 'image_url', 'bike_photo_link', 'img', 'photo', 'pic', 'picture', 'thumbnail', 'featured_image', 'images', 'image_src']
  },
  {
    key: 'noteCol',
    label: 'Full Notes / Specs (notes)',
    required: false,
    description: 'Detailed notes string',
    aliases: ['notes', 'note', 'details', 'specifications', 'specs', 'extra_details']
  },
  {
    key: 'voltageCol',
    label: 'System Voltage (V)',
    required: false,
    description: 'Optional separate voltage column',
    aliases: ['voltage', 'volts', 'volt', 'v', 'system_voltage', 'battery_voltage']
  },
  {
    key: 'ahCol',
    label: 'Battery Capacity (Ah)',
    required: false,
    description: 'Optional separate Ah column',
    aliases: ['amphours', 'amp_hours', 'ah', 'amphour', 'capacity', 'battery_ah', 'ampere']
  },
  {
    key: 'chemistryCol',
    label: 'Battery Chemistry',
    required: false,
    description: 'Optional chemistry column (LFP, NMC, Graphene)',
    aliases: ['chemistry', 'battery_chemistry', 'cell_type', 'chem']
  },
  {
    key: 'variantCol',
    label: 'Variant / Trim',
    required: false,
    description: 'Optional sub-model or edition',
    aliases: ['variant', 'version', 'edition', 'trim', 'type', 'sub_model']
  },
  {
    key: 'rangeMaxCol',
    label: 'Max Range (KM)',
    required: false,
    description: 'Optional separate upper range column',
    aliases: ['rangemax', 'range_max', 'max_range', 'top_range', 'max_km']
  }
];

/**
 * Automatically maps raw headers from an uploaded file to standard target fields.
 */
export function autoDetectColumnMappings(
  rawHeaders: string[],
  sampleRows: string[][] = []
): ColumnMappingConfig {
  const cleanHeaders = rawHeaders.map(h => h.toLowerCase().replace(/[^a-z0-9_]/g, '_').trim());
  const mapping: ColumnMappingConfig = {
    idCol: '',
    modelCol: '',
    brandCol: '',
    categoryCol: '',
    statusCol: '',
    variantCol: '',
    priceCol: '',
    currencyCol: '',
    descriptionCol: '',
    batteryCol: '',
    voltageCol: '',
    ahCol: '',
    chemistryCol: '',
    motorCol: '',
    rangeMinCol: '',
    rangeMaxCol: '',
    speedCol: '',
    chargeTimeCol: '',
    loadCapacityCol: '',
    weightCol: '',
    securityCol: '',
    brakesCol: '',
    colorsCol: '',
    extraFeaturesCol: '',
    closestModelCol: '',
    imageCol: '',
    imageKeyCol: '',
    imageFileCol: '',
    sourceCol: '',
    noteCol: ''
  };

  const usedHeaderIndices = new Set<number>();

  // 1. First Pass: Exact alias match in priority order of each field's aliases
  for (const field of TARGET_FIELDS) {
    let matchedIdx = -1;

    for (const alias of field.aliases) {
      const idx = cleanHeaders.findIndex((h, i) => !usedHeaderIndices.has(i) && h === alias);
      if (idx !== -1) {
        matchedIdx = idx;
        break;
      }
    }

    // Secondary match: substring match if not matched exactly
    if (matchedIdx === -1) {
      for (let i = 0; i < cleanHeaders.length; i++) {
        if (usedHeaderIndices.has(i)) continue;
        const h = cleanHeaders[i];
        if (!h) continue;
        if (field.aliases.some(alias => alias.length >= 4 && (h.includes(alias) || alias.includes(h)))) {
          matchedIdx = i;
          break;
        }
      }
    }

    if (matchedIdx !== -1) {
      mapping[field.key] = rawHeaders[matchedIdx];
      usedHeaderIndices.add(matchedIdx);
    }
  }

  // 2. Second Pass: Sample Data Inspection (Heuristic Sniffing)
  if (sampleRows.length > 0) {
    for (let c = 0; c < rawHeaders.length; c++) {
      if (usedHeaderIndices.has(c)) continue;
      const rawHeaderName = rawHeaders[c];
      const samples = sampleRows.map(r => r[c] || '').filter(Boolean);
      if (samples.length === 0) continue;

      if (!mapping.imageCol && samples.some(s => s.startsWith('http') && (s.includes('.jpg') || s.includes('.png') || s.includes('.webp') || s.includes('.svg') || s.includes('/upload') || s.includes('_next/image')))) {
        mapping.imageCol = rawHeaderName;
        usedHeaderIndices.add(c);
        continue;
      }

      if (!mapping.priceCol && samples.some(s => /PKR|\d{5,}/i.test(s) && extractPrice(s) !== null)) {
        mapping.priceCol = rawHeaderName;
        usedHeaderIndices.add(c);
        continue;
      }

      if (!mapping.batteryCol && samples.some(s => /\d+\s*V/i.test(s) && /\d+\s*Ah/i.test(s))) {
        mapping.batteryCol = rawHeaderName;
        usedHeaderIndices.add(c);
        continue;
      }

      if (!mapping.motorCol && samples.some(s => /\d+\s*W(?:att)?/i.test(s))) {
        mapping.motorCol = rawHeaderName;
        usedHeaderIndices.add(c);
        continue;
      }

      if (!mapping.rangeMinCol && samples.some(s => /\d+\s*-\s*\d+\s*km/i.test(s) || (/\d+\s*km/i.test(s) && !s.includes('/h')))) {
        mapping.rangeMinCol = rawHeaderName;
        usedHeaderIndices.add(c);
        continue;
      }

      if (!mapping.speedCol && samples.some(s => /km\/h|kmph|\d+\s*km\s*speed/i.test(s))) {
        mapping.speedCol = rawHeaderName;
        usedHeaderIndices.add(c);
        continue;
      }
    }
  }

  if (!mapping.modelCol && rawHeaders.length > 0) {
    mapping.modelCol = rawHeaders[0];
  }

  return mapping;
}

export interface SmartConversionOptions {
  defaultBrand?: string;
  defaultCategory?: string;
  defaultPrice?: number;
  defaultVoltage?: number;
  defaultAh?: number;
  defaultMotor?: string;
}

/**
 * Universal conversion engine: converts any arbitrary CSV content into standardized EVModel array and standard 26-column CSV.
 */
export function convertArbitraryCSVToEVModels(
  csvContent: string,
  userMappings?: Partial<ColumnMappingConfig>,
  options: SmartConversionOptions = {}
): SmartConversionResult {
  const warnings: string[] = [];

  if (!csvContent || !csvContent.trim()) {
    return {
      success: false,
      models: [],
      standardCSV: '',
      detectedHeaders: [],
      mappings: {} as any,
      totalRawRows: 0,
      warnings,
      error: 'CSV content is empty.'
    };
  }

  const rows = parseCSVToRows(csvContent);
  if (rows.length < 2) {
    return {
      success: false,
      models: [],
      standardCSV: '',
      detectedHeaders: [],
      mappings: {} as any,
      totalRawRows: rows.length,
      warnings,
      error: 'CSV file must have a header row and at least one data row.'
    };
  }

  const rawHeaders = rows[0];
  const dataRows = rows.slice(1);
  const sampleRows = dataRows.slice(0, 5);

  const autoMappings = autoDetectColumnMappings(rawHeaders, sampleRows);
  const mappings: ColumnMappingConfig = {
    ...autoMappings,
    ...(userMappings || {})
  };

  const headerIndexMap: Record<string, number> = {};
  rawHeaders.forEach((h, idx) => {
    headerIndexMap[h] = idx;
  });

  const getVal = (row: string[], colName?: string): string => {
    if (!colName || !(colName in headerIndexMap)) return '';
    const idx = headerIndexMap[colName];
    return row[idx] ? row[idx].trim() : '';
  };

  const parsedModels: EVModel[] = [];

  for (let i = 0; i < dataRows.length; i++) {
    const row = dataRows[i];

    // 1. Model Name
    let rawModel = getVal(row, mappings.modelCol) || `EV Vehicle ${i + 1}`;

    // 2. Brand
    const rawBrand = getVal(row, mappings.brandCol);
    let brand = options.defaultBrand
      ? normalizeBrandName(options.defaultBrand)
      : normalizeBrandName(rawBrand || 'Custom EV');

    // Auto-detect brand from model string if not explicitly supplied
    const brandTokens = ['Crown Electric Mobility', 'Crown Electric', 'United', 'Crown', 'Metro', 'Jinpeng', 'Yadea', 'Evee', 'MS Jaguar', 'Road Prince', 'REVOO', 'Vlektra', 'Jolta', 'Okla'];
    for (const b of brandTokens) {
      if (rawModel.toLowerCase().startsWith(b.toLowerCase())) {
        if (!rawBrand && (!brand || brand === 'Custom EV')) {
          brand = normalizeBrandName(b);
        }
        rawModel = rawModel.replace(new RegExp(`^${b}\\s*`, 'i'), '').trim();
        break;
      }
    }
    if (!rawModel) rawModel = getVal(row, mappings.modelCol) || `EV Vehicle ${i + 1}`;

    // 3. Variant
    let variant = getVal(row, mappings.variantCol);
    const parenMatch = rawModel.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
    if (parenMatch && !variant) {
      rawModel = parenMatch[1].trim();
      variant = parenMatch[2].trim();
    }

    // 4. Battery, Voltage, Ah, Wh
    const batteryStr = getVal(row, mappings.batteryCol);
    const voltStr = getVal(row, mappings.voltageCol);
    const ahStr = getVal(row, mappings.ahCol);
    const descriptionStr = getVal(row, mappings.descriptionCol);
    const notesStr = getVal(row, mappings.noteCol);
    const fullSpecsText = `${batteryStr} ${rawModel} ${variant} ${descriptionStr} ${notesStr}`;

    let voltage = voltStr ? parseFloat(voltStr.replace(/[^\d.]/g, '')) : extractVoltage(fullSpecsText);
    if (!voltage || isNaN(voltage)) voltage = options.defaultVoltage || 72;

    let ampHours = ahStr ? parseFloat(ahStr.replace(/[^\d.]/g, '')) : extractAh(fullSpecsText);
    if (!ampHours || isNaN(ampHours)) ampHours = options.defaultAh || 30;

    const batteryWh = Math.round(voltage * ampHours);

    // 5. Chemistry
    let chemistry: 'lfp' | 'nmc' | 'graphene' | 'lead-acid' = 'lfp';
    const chemStr = getVal(row, mappings.chemistryCol).toLowerCase();
    if (chemStr.includes('lfp') || chemStr.includes('lifepo4') || chemStr.includes('phosphate')) {
      chemistry = 'lfp';
    } else if (chemStr.includes('nmc') || chemStr.includes('lithium') || chemStr.includes('ncm')) {
      chemistry = 'nmc';
    } else if (chemStr.includes('graphene') || chemStr.includes('ttfar') || chemStr.includes('ncf')) {
      chemistry = 'graphene';
    } else if (chemStr.includes('lead') || chemStr.includes('acid') || chemStr.includes('dry')) {
      chemistry = 'lead-acid';
    } else {
      chemistry = detectChemistry(fullSpecsText);
    }

    // 6. Price
    const priceRaw = getVal(row, mappings.priceCol);
    const parsedPrice = extractPrice(priceRaw);
    const price = parsedPrice !== null ? parsedPrice : (options.defaultPrice || 250000);

    // 7. Motor
    let motor = getVal(row, mappings.motorCol);
    if (!motor) {
      const matchMotor = fullSpecsText.match(/(\d{3,5})\s*W(?:att)?/i);
      motor = matchMotor
        ? `${matchMotor[1]}W Motor Power`
        : options.defaultMotor || (voltage >= 72 ? '1500W-2000W Motor' : '1000W-1200W Motor');
    }

    // 8. Range
    let rangeMin = 70;
    let rangeMax = 90;
    const rMinStr = getVal(row, mappings.rangeMinCol);
    const rMaxStr = getVal(row, mappings.rangeMaxCol);

    if (rMinStr) {
      const rangeMatch = rMinStr.match(/(\d+)\s*(?:-|–|—|to)?\s*(\d+)?/i);
      if (rangeMatch) {
        const val1 = parseInt(rangeMatch[1], 10);
        const val2 = rangeMatch[2] ? parseInt(rangeMatch[2], 10) : val1;
        rangeMin = val1;
        rangeMax = val2;
      } else {
        const single = parseFloat(rMinStr.replace(/[^\d.]/g, ''));
        if (!isNaN(single) && single > 0) {
          rangeMin = Math.round(single * 0.9);
          rangeMax = Math.round(single);
        }
      }
    } else {
      rangeMin = Math.max(50, Math.round(batteryWh / 28));
      rangeMax = Math.max(65, Math.round(batteryWh / 22));
    }

    if (rMaxStr) {
      const parsedMax = parseFloat(rMaxStr.replace(/[^\d.]/g, ''));
      if (!isNaN(parsedMax) && parsedMax > 0) {
        rangeMax = parsedMax;
      }
    }

    // 9. Top Speed
    let topSpeed = getVal(row, mappings.speedCol);
    if (!topSpeed) {
      const matchSpeed = fullSpecsText.match(/(\d{2,3})\s*(?:km\/h|kmh)/i);
      topSpeed = matchSpeed ? `${matchSpeed[1]} km/h` : (voltage >= 72 ? '70-75 km/h' : '50-55 km/h');
    }

    // 10. Charging Time
    let chargeTime = getVal(row, mappings.chargeTimeCol);
    if (!chargeTime) {
      const matchCharge = fullSpecsText.match(/(\d+(?:\s*-\s*\d+)?)\s*(?:hours|hrs|h)/i);
      chargeTime = matchCharge ? `${matchCharge[1]} hrs` : (chemistry === 'lfp' ? '4-5 hrs' : '5-6 hrs');
    }

    // 11. Image URL (automatically unwraps Next.js optimizer URLs and falls back to notes Image:)
    let image = unwrapImageUrl(getVal(row, mappings.imageCol), notesStr) || '';
    if (image && !image.startsWith('http') && !image.startsWith('/')) {
      image = '';
    }

    // 12. Extra fields from 26-column schema
    const colorsRaw = getVal(row, mappings.colorsCol);
    const colors = colorsRaw ? colorsRaw.split(/[,|;]/).map(s => s.trim()).filter(Boolean) : undefined;
    const extraRaw = getVal(row, mappings.extraFeaturesCol);
    const keyFeatures = extraRaw ? extraRaw.split(/[,|;·•]/).map(s => s.trim()).filter(Boolean) : undefined;

    // 13. ID generation
    const rawId = getVal(row, mappings.idCol);
    const cleanBrandSlug = brand.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const cleanModelSlug = rawModel.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 25);
    const id =
      rawId && !/^\d+$/.test(rawId)
        ? rawId
        : `${cleanBrandSlug}-${cleanModelSlug}-${Date.now().toString(36).slice(-4)}${i}`;

    const modelObj: EVModel = {
      id,
      brand,
      model: rawModel,
      variant: variant || undefined,
      category: getVal(row, mappings.categoryCol) || options.defaultCategory || 'Electric Scooter',
      status: getVal(row, mappings.statusCol) || undefined,
      price,
      currency: getVal(row, mappings.currencyCol) || 'PKR',
      voltage,
      ampHours,
      batteryWh,
      batteryLabel: batteryStr || `${voltage}V ${ampHours}Ah ${chemistry.toUpperCase()}`,
      batteryType: chemistry === 'lfp' ? 'Lithium Iron Phosphate (LFP)' : chemistry === 'nmc' ? 'Ternary Lithium NMC' : 'Nano Carbon Graphene',
      chemistry,
      motor,
      rangeMin,
      rangeMax,
      rangeText: rMinStr || undefined,
      topSpeed,
      chargeTime,
      weight: getVal(row, mappings.weightCol) || undefined,
      loadingCapacity: getVal(row, mappings.loadCapacityCol) || undefined,
      security: getVal(row, mappings.securityCol) || undefined,
      brakes: getVal(row, mappings.brakesCol) || undefined,
      colors,
      keyFeatures,
      closestCurrentModel: getVal(row, mappings.closestModelCol) || undefined,
      image: image || undefined,
      imageKey: getVal(row, mappings.imageKeyCol) || undefined,
      imageFileWhiteBgWebp: getVal(row, mappings.imageFileCol) || undefined,
      source: getVal(row, mappings.sourceCol) || 'Converted CSV Fleet Import',
      sourceName: `${brand} Official`,
      note: descriptionStr || notesStr || `Converted into standardized 26-column goinfoEV schema`,
      notes: notesStr || undefined
    };

    parsedModels.push(modelObj);
  }

  // Generate standardized 26-column CSV string
  const standardCSV = exportModelsToCSV(parsedModels);

  return {
    success: parsedModels.length > 0,
    models: parsedModels,
    standardCSV,
    detectedHeaders: rawHeaders,
    mappings,
    totalRawRows: dataRows.length,
    warnings
  };
}

/**
 * Provides a ready-to-test non-standard scraped CSV sample to demonstrate auto-conversion.
 */
export function getSampleArbitraryCSV(): string {
  return `Product Title,Company Name,Cost_PKR,Battery_Pack,Motor_Watts,Estimated_Range,Max_Velocity,Bike_Photo_Link,Extra_Details
United Electric Bullet 2000W,United,285000,Lithium 72V 30AH,2000W Motor,80 - 90 KM,90 - 95 KM/H,/assets/aistudio/Bullet-1024x683_fa90dce1.webp,High torque performance electric bike with disc brakes
Metro Metrix Carbon Pro,Metro,335000,76.8V 45Ah LFP,3000W Brushless,140-160 KM,65 km/h,https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=300,Lithium Iron Phosphate battery pack with 4-year warranty
Crown Champion Sports,Crown,285000,73.6V 40Ah LFP,2200W,100-120 km,75 km/h,https://crownelectricmobility.com/_next/static/media/Onyx-Black.3005aae5.webp,Dual disc brakes and regenerative stopping
Yadea Ruibin Graphene,Yadea,209000,72V 26Ah TTFAR Graphene,1500W,90-100 km,55 km/h,https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=300,Fast charging TTFAR graphene power system`;
}
