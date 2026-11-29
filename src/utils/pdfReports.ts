import jsPDF from 'jspdf';
import { EVModel, formatPKR, getFullName } from '../data/evModels';

export interface BatteryHealthYearPoint {
  year: number;
  soh: number;
  cycles: number;
}

export interface BatteryHealthReportData {
  model: EVModel;
  chemistryKey: 'lfp' | 'nmc' | 'graphene' | 'lead-acid';
  chemistryName: string;
  packCost: number;
  nominalAh: number;
  nominalV: number;
  calculatedWh: number;
  dailyCycles: number;
  dod: number;
  targetYears: number;
  fastChargePercent: number;
  climateTemp: 'ideal' | 'warm' | 'pak-extreme';
  chargingHabit: 'optimal' | 'standard' | 'abuse';
  projectedSoh: number;
  totalCyclesAtTarget: number;
  activeAhCapacity: number;
  residualValue: number;
  limitReachedYear: number;
  yearDataPoints: BatteryHealthYearPoint[];
}

export interface SavingsReportData {
  model: EVModel;
  monthlyKm: number;
  petrolPrice: number;
  petrolAvg: number;
  pMaint: number;
  eMaint: number;
  elecRate: number;
  chargerEff: number;
  rangeAccuracy: number;
  monthlyLiters: number;
  petrolFuelCost: number;
  totalPetrolMonthly: number;
  unitsToFull: number;
  costToFull: number;
  avgRefRange: number;
  realWorldRange: number;
  evChargingCostMonthly: number;
  totalEvMonthly: number;
  monthlySavings: number;
  yearlySavings: number;
  breakevenMode: 'full' | 'premium';
  petrolBikePrice: number;
  evPrice: number;
  targetAmount: number;
  breakevenMonths: number;
  co2SavedYearly: number;
  treesEquivalent: number;
}

const CLIMATE_LABELS: Record<BatteryHealthReportData['climateTemp'], string> = {
  ideal: 'Lab Temp (20-25°C Standard)',
  warm: 'Moderate Average (25-35°C)',
  'pak-extreme': 'Extreme Summer Heat (35-45°C+ Pak Penalty)',
};

const HABIT_LABELS: Record<BatteryHealthReportData['chargingHabit'], string> = {
  optimal: '85% Charge Cutoff Protection',
  standard: 'Standard 100% Full Charging',
  abuse: 'Overnight Plugged Abuse (Peak V Resting)',
};

function sanitizeFilename(input: string): string {
  return input.replace(/[^a-z0-9_-]+/gi, '_').replace(/^_+|_+$/g, '').slice(0, 60) || 'Report';
}

function formatRs(val: number): string {
  return `Rs ${Math.round(val).toLocaleString('en-US')}`;
}

function drawReportHeader(doc: jsPDF, title: string, subtitle: string) {
  const pageWidth = doc.internal.pageSize.getWidth();

  // Dark Navy Brand Banner
  doc.setFillColor(7, 27, 43); // #071B2B
  doc.rect(0, 0, pageWidth, 82, 'F');

  // Emerald Accent Stripe
  doc.setFillColor(22, 163, 106); // #16A36A
  doc.rect(0, 82, pageWidth, 4, 'F');

  // Brand Tag
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(22, 163, 106);
  doc.text('goinfoEV PAKISTAN  |  EV INTELLIGENCE & ANALYTICS', 36, 26);

  // Report Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text(title, 36, 48);

  // Subtitle & Timestamp
  const dateStr = new Date().toLocaleString('en-PK', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225);
  doc.text(subtitle, 36, 66);
  doc.text(`Generated: ${dateStr}`, pageWidth - 36, 66, { align: 'right' });
}

function drawFooter(doc: jsPDF, note: string) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.75);
  doc.line(36, pageHeight - 40, pageWidth - 36, pageHeight - 40);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(note, 36, pageHeight - 25);
  doc.text('goinfoEV Pakistan', pageWidth - 36, pageHeight - 25, { align: 'right' });
}

function buildBatteryHealthRecommendations(data: BatteryHealthReportData): string[] {
  const tips: string[] = [];
  if (data.dod > 80) {
    tips.push(`Depth of Discharge is set to ${data.dod}%. Keeping daily discharges between 20%-80% reduces anode stress and noticeably extends cycle life.`);
  } else {
    tips.push(`Good DOD discipline (${data.dod}%). Avoiding deep discharges below 20% preserves cell balance and long-term SOH.`);
  }
  if (data.climateTemp === 'pak-extreme') {
    tips.push('Extreme ambient heat (35-45°C+) accelerates calendar aging. Park in shade and allow the pack 20-30 minutes to cool before charging.');
  }
  if (data.chargingHabit === 'abuse') {
    tips.push('Overnight resting at 100% peak voltage accelerates electrolyte oxidation. Using a timer or 85% cutoff will significantly reduce capacity fade.');
  } else if (data.chargingHabit === 'optimal') {
    tips.push('85% cutoff protection is active, providing an optimal balance between daily commuting range and multi-year battery longevity.');
  }
  if (data.fastChargePercent > 40) {
    tips.push(`DC fast charging ratio (${data.fastChargePercent}%) adds thermal load. Prefer standard AC home charging whenever time permits.`);
  }
  return tips.slice(0, 3);
}

export function buildBatteryHealthPdfDoc(data: BatteryHealthReportData): { doc: jsPDF; filename: string } {
  const doc = new jsPDF('portrait', 'pt', 'a4');
  const pageWidth = doc.internal.pageSize.getWidth(); // ~595pt
  const margin = 36;
  const contentWidth = pageWidth - margin * 2;
  const modelName = getFullName(data.model);

  drawReportHeader(
    doc,
    'EV Battery Health & Aging Report',
    `Vehicle: ${modelName}  |  Horizon: ${data.targetYears} Year(s)`
  );

  let y = 104;

  // 1. HERO HEALTH SUMMARY CARD
  const isExcellent = data.projectedSoh >= 85;
  const isServiceable = data.projectedSoh >= 70 && data.projectedSoh < 85;
  const heroBg: [number, number, number] = isExcellent
    ? [22, 163, 106]
    : isServiceable
    ? [217, 119, 6]
    : [225, 29, 72];
  const statusLabel = isExcellent
    ? 'EXCELLENT ACTIVE HEALTH'
    : isServiceable
    ? 'SERVICEABLE PACK'
    : 'CRITICAL REPLACEMENT DUE';

  doc.setFillColor(...heroBg);
  doc.roundedRect(margin, y, contentWidth, 74, 8, 8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text(`PROJECTED STATE OF HEALTH (SOH) AT YEAR ${data.targetYears}`, margin + 18, y + 22);

  doc.setFontSize(28);
  doc.text(`${data.projectedSoh.toFixed(1)}%`, margin + 18, y + 54);

  // Status Pill on Right
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(pageWidth - margin - 186, y + 22, 168, 28, 6, 6, 'F');
  doc.setFontSize(9);
  doc.setTextColor(...heroBg);
  doc.text(statusLabel, pageWidth - margin - 102, y + 39, { align: 'center' });

  y += 88;

  // 2. FOUR KPI CARDS
  const kpiW = (contentWidth - 24) / 4;
  const kpis = [
    { label: 'TOTAL CYCLES DONE', value: Math.round(data.totalCyclesAtTarget).toLocaleString('en-US'), accent: [15, 23, 42] as [number, number, number] },
    { label: 'REMAINING CAPACITY', value: `${data.activeAhCapacity.toFixed(1)} Ah`, accent: [37, 99, 235] as [number, number, number] },
    { label: 'RESIDUAL EQUITY', value: formatRs(data.residualValue), accent: [22, 163, 106] as [number, number, number] },
    { label: 'LIFETIME (>70% SOH)', value: data.limitReachedYear >= 10 ? '>10 Years' : `${data.limitReachedYear} Years`, accent: [217, 119, 6] as [number, number, number] },
  ];

  kpis.forEach((kpi, idx) => {
    const x = margin + idx * (kpiW + 8);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.75);
    doc.roundedRect(x, y, kpiW, 52, 6, 6, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(kpi.label, x + 10, y + 18);

    doc.setFontSize(13);
    doc.setTextColor(...kpi.accent);
    doc.text(kpi.value, x + 10, y + 39);
  });

  y += 68;

  // 3. TWO-COLUMN CONFIG: BATTERY PACK SPECS + USAGE & STRESS MODIFIERS
  const colW = (contentWidth - 12) / 2;
  const boxH = 118;

  // Left box: Battery Pack Specs
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, colW, boxH, 6, 6, 'FD');
  doc.setFillColor(245, 248, 246);
  doc.rect(margin, y, colW, 24, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(7, 27, 43);
  doc.text('BATTERY PACK SPECIFICATIONS', margin + 12, y + 15.5);

  const packRows: [string, string][] = [
    ['EV Model', modelName],
    ['Chemistry', data.chemistryName],
    ['Pack Rating', `${data.nominalV}V  ${data.nominalAh}Ah (${Math.round(data.calculatedWh)} Wh)`],
    ['Replacement Cost', formatRs(data.packCost)],
  ];
  doc.setFontSize(8.5);
  packRows.forEach(([k, v], i) => {
    const ry = y + 40 + i * 19;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(k, margin + 12, ry);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    const clipped = v.length > 32 ? `${v.slice(0, 30)}..` : v;
    doc.text(clipped, margin + colW - 12, ry, { align: 'right' });
  });

  // Right box: Usage & Stress Modifiers
  const rx = margin + colW + 12;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(rx, y, colW, boxH, 6, 6, 'FD');
  doc.setFillColor(245, 248, 246);
  doc.rect(rx, y, colW, 24, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(7, 27, 43);
  doc.text('USAGE & STRESS MODIFIERS', rx + 12, y + 15.5);

  const usageRows: [string, string][] = [
    ['Daily Cycles / DOD', `${data.dailyCycles}x daily  |  ${data.dod}% DOD`],
    ['DC Fast Charge Ratio', `${data.fastChargePercent}% of charges`],
    ['Climate Profile', CLIMATE_LABELS[data.climateTemp]],
    ['Charging Habit', HABIT_LABELS[data.chargingHabit]],
  ];
  doc.setFontSize(8.5);
  usageRows.forEach(([k, v], i) => {
    const ry = y + 40 + i * 19;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(k, rx + 12, ry);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    const clipped = v.length > 33 ? `${v.slice(0, 31)}..` : v;
    doc.text(clipped, rx + colW - 12, ry, { align: 'right' });
  });

  y += boxH + 14;

  // 4. 10-YEAR SOH DEGRADATION VECTOR CHART
  const chartBoxH = 148;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, chartBoxH, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(7, 27, 43);
  doc.text('10-YEAR SOH DEGRADATION CURVE (100% TO 40% SCALE)', margin + 12, y + 18);

  const plotX = margin + 40;
  const plotY = y + 30;
  const plotW = contentWidth - 58;
  const plotH = 92;

  doc.setFillColor(248, 250, 252);
  doc.rect(plotX, plotY, plotW, plotH, 'F');

  // Horizontal grid lines (100%, 85%, 70%, 55%, 40%)
  const gridLevels = [100, 85, 70, 55, 40];
  gridLevels.forEach((lvl) => {
    const gy = plotY + ((100 - lvl) / 60) * plotH;
    doc.setDrawColor(lvl === 70 ? 225 : 226, lvl === 70 ? 29 : 232, lvl === 70 ? 72 : 240);
    doc.setLineWidth(lvl === 70 ? 0.9 : 0.5);
    doc.setLineDashPattern(lvl === 70 ? [4, 3] : [2, 2], 0);
    doc.line(plotX, gy, plotX + plotW, gy);

    doc.setFont('helvetica', lvl === 70 ? 'bold' : 'normal');
    doc.setFontSize(7);
    doc.setTextColor(lvl === 70 ? 225 : 100, lvl === 70 ? 29 : 116, lvl === 70 ? 72 : 139);
    doc.text(`${lvl}%`, plotX - 6, gy + 2.5, { align: 'right' });
  });
  doc.setLineDashPattern([], 0);

  // Curve line & markers
  const pts = data.yearDataPoints.map((pt, idx) => {
    const px = plotX + (idx / 10) * plotW;
    const clampedSoh = Math.max(40, Math.min(100, pt.soh));
    const py = plotY + ((100 - clampedSoh) / 60) * plotH;
    return { px, py, pt };
  });

  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(2.2);
  for (let i = 0; i < pts.length - 1; i++) {
    doc.line(pts[i].px, pts[i].py, pts[i + 1].px, pts[i + 1].py);
  }

  pts.forEach(({ px, py, pt }) => {
    const isTarget = pt.year === data.targetYears;
    doc.setFillColor(isTarget ? 22 : 217, isTarget ? 163 : 119, isTarget ? 106 : 6);
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(1.2);
    doc.circle(px, py, isTarget ? 4.5 : 3, 'FD');

    // Year label below plot
    doc.setFont('helvetica', isTarget ? 'bold' : 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(isTarget ? 22 : 100, isTarget ? 163 : 116, isTarget ? 106 : 139);
    doc.text(`Y${pt.year}`, px, plotY + plotH + 14, { align: 'center' });
  });

  y += chartBoxH + 14;

  // 5. YEAR-BY-YEAR PROJECTION TABLE (Years 0 to 10)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(7, 27, 43);
  doc.text('YEAR-BY-YEAR DEGRADATION SCHEDULE', margin, y + 10);
  y += 18;

  const colOffsets = [0, 75, 195, 305, 420];
  doc.setFillColor(7, 27, 43);
  doc.rect(margin, y, contentWidth, 20, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text('YEAR', margin + colOffsets[0] + 10, y + 13);
  doc.text('CUMULATIVE CYCLES', margin + colOffsets[1], y + 13);
  doc.text('PROJECTED SOH', margin + colOffsets[2], y + 13);
  doc.text('REMAINING AH', margin + colOffsets[3], y + 13);
  doc.text('HEALTH STATUS', margin + colOffsets[4], y + 13);
  y += 20;

  data.yearDataPoints.forEach((pt, idx) => {
    const isTarget = pt.year === data.targetYears;
    if (isTarget) {
      doc.setFillColor(236, 253, 245);
    } else if (idx % 2 === 1) {
      doc.setFillColor(248, 250, 252);
    } else {
      doc.setFillColor(255, 255, 255);
    }
    doc.rect(margin, y, contentWidth, 17, 'F');
    doc.setDrawColor(241, 245, 249);
    doc.setLineWidth(0.5);
    doc.line(margin, y + 17, margin + contentWidth, y + 17);

    const statusText = pt.soh >= 85 ? 'Excellent' : pt.soh >= 70 ? 'Serviceable' : 'Replace Due';
    const remAh = data.nominalAh * (pt.soh / 100);

    doc.setFont('helvetica', isTarget ? 'bold' : 'normal');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text(isTarget ? `Year ${pt.year} *` : `Year ${pt.year}`, margin + colOffsets[0] + 10, y + 11.5);
    doc.text(Math.round(pt.cycles).toLocaleString('en-US'), margin + colOffsets[1], y + 11.5);
    doc.text(`${pt.soh.toFixed(1)}%`, margin + colOffsets[2], y + 11.5);
    doc.text(`${remAh.toFixed(1)} Ah`, margin + colOffsets[3], y + 11.5);
    doc.setTextColor(pt.soh >= 85 ? 22 : pt.soh >= 70 ? 217 : 225, pt.soh >= 85 ? 163 : pt.soh >= 70 ? 119 : 29, pt.soh >= 85 ? 106 : pt.soh >= 70 ? 6 : 72);
    doc.text(statusText, margin + colOffsets[4], y + 11.5);
    y += 17;
  });

  y += 14;

  // 6. LONGEVITY RECOMMENDATIONS
  const tips = buildBatteryHealthRecommendations(data);
  if (tips.length > 0 && y < 745) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(7, 27, 43);
    doc.text('CARE & LONGEVITY INSIGHTS', margin, y);
    y += 12;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    tips.forEach((tip) => {
      const wrapped = doc.splitTextToSize(`- ${tip}`, contentWidth);
      doc.text(wrapped, margin, y);
      y += wrapped.length * 10 + 3;
    });
  }

  drawFooter(
    doc,
    'Projections estimate real-world wear based on chemistry, thermal load & charging discipline.'
  );

  const filename = `GoInfoEV_Battery_Health_${sanitizeFilename(data.model.brand)}_${sanitizeFilename(data.model.model)}.pdf`;
  return { doc, filename };
}

export function buildSavingsPdfDoc(data: SavingsReportData): { doc: jsPDF; filename: string } {
  const doc = new jsPDF('portrait', 'pt', 'a4');
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 36;
  const contentWidth = pageWidth - margin * 2;
  const modelName = getFullName(data.model);

  drawReportHeader(
    doc,
    'EV vs Petrol Financial Savings Report',
    `Model: ${modelName}  |  Ride Distance: ${data.monthlyKm.toLocaleString('en-US')} km/month`
  );

  let y = 104;

  // 1. HERO SAVINGS BANNER
  const isPositiveSavings = data.monthlySavings > 0;
  const heroBg: [number, number, number] = isPositiveSavings ? [22, 163, 106] : [225, 29, 72];
  doc.setFillColor(...heroBg);
  doc.roundedRect(margin, y, contentWidth, 76, 8, 8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(236, 253, 245);
  doc.text('NET MONTHLY FUEL & MAINTENANCE SAVINGS', margin + 18, y + 22);

  doc.setFontSize(28);
  doc.setTextColor(255, 255, 255);
  doc.text(`${formatRs(data.monthlySavings)} / month`, margin + 18, y + 54);

  // Annual Savings Box on Right
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(pageWidth - margin - 186, y + 15, 168, 46, 6, 6, 'F');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('ANNUAL NET SAVINGS', pageWidth - margin - 102, y + 31, { align: 'center' });
  doc.setFontSize(13);
  doc.setTextColor(...heroBg);
  doc.text(`${formatRs(data.yearlySavings)} / yr`, pageWidth - margin - 102, y + 49, { align: 'center' });

  y += 90;

  // 2. SIDE-BY-SIDE MONTHLY COST COMPARISON CARDS
  const colW = (contentWidth - 12) / 2;
  const cardH = 88;

  // Petrol Card
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.75);
  doc.roundedRect(margin, y, colW, cardH, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('PETROL BIKE MONTHLY EXPENSE', margin + 14, y + 20);
  doc.setFontSize(18);
  doc.setTextColor(225, 29, 72);
  doc.text(formatRs(data.totalPetrolMonthly), margin + 14, y + 43);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Fuel (${data.monthlyLiters.toFixed(1)} L @ Rs ${data.petrolPrice}/L):`, margin + 14, y + 62);
  doc.setFont('helvetica', 'bold');
  doc.text(formatRs(data.petrolFuelCost), margin + colW - 14, y + 62, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.text('Maintenance & Engine Oil:', margin + 14, y + 76);
  doc.setFont('helvetica', 'bold');
  doc.text(formatRs(data.pMaint), margin + colW - 14, y + 76, { align: 'right' });

  // EV Card
  const rx = margin + colW + 12;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(rx, y, colW, cardH, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('EV BIKE MONTHLY EXPENSE', rx + 14, y + 20);
  doc.setFontSize(18);
  doc.setTextColor(22, 163, 106);
  doc.text(formatRs(data.totalEvMonthly), rx + 14, y + 43);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Charging Power (@ Rs ${data.elecRate}/kWh):`, rx + 14, y + 62);
  doc.setFont('helvetica', 'bold');
  doc.text(formatRs(data.evChargingCostMonthly), rx + colW - 14, y + 62, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.text('Maintenance & Service:', rx + 14, y + 76);
  doc.setFont('helvetica', 'bold');
  doc.text(formatRs(data.eMaint), rx + colW - 14, y + 76, { align: 'right' });

  y += cardH + 14;

  // 3. VISUAL MONTHLY EXPENSE BAR COMPARISON
  const barBoxH = 82;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, barBoxH, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(7, 27, 43);
  doc.text('MONTHLY OPERATING COST COMPARISON', margin + 14, y + 18);

  const maxCost = Math.max(data.totalPetrolMonthly, data.totalEvMonthly, 1);
  const maxBarW = contentWidth - 210;

  // Petrol bar
  const petrolBarW = Math.max(6, (data.totalPetrolMonthly / maxCost) * maxBarW);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text('Petrol Bike', margin + 14, y + 40);
  doc.setFillColor(225, 29, 72);
  doc.roundedRect(margin + 90, y + 30, petrolBarW, 14, 3, 3, 'F');
  doc.setTextColor(15, 23, 42);
  doc.text(formatRs(data.totalPetrolMonthly), margin + 98 + petrolBarW, y + 40);

  // EV bar
  const evBarW = Math.max(6, (data.totalEvMonthly / maxCost) * maxBarW);
  doc.setTextColor(71, 85, 105);
  doc.text('Electric Bike', margin + 14, y + 64);
  doc.setFillColor(22, 163, 106);
  doc.roundedRect(margin + 90, y + 54, evBarW, 14, 3, 3, 'F');
  doc.setTextColor(15, 23, 42);
  doc.text(formatRs(data.totalEvMonthly), margin + 98 + evBarW, y + 64);

  y += barBoxH + 14;

  // 4. ASSUMPTIONS & EV SPECS + BREAKEVEN CARD
  const detailH = 128;

  // Left: Input Assumptions & Selected EV
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, colW, detailH, 6, 6, 'FD');
  doc.setFillColor(245, 248, 246);
  doc.rect(margin, y, colW, 24, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(7, 27, 43);
  doc.text('SELECTED EV & CALCULATION INPUTS', margin + 12, y + 15.5);

  const specRows: [string, string][] = [
    ['Selected EV', modelName],
    ['EV Price / Battery', `${formatPKR(data.evPrice)}  |  ${data.model.batteryWh} Wh`],
    ['Full Charge Cost', `${formatRs(data.costToFull)} (${data.unitsToFull.toFixed(2)} kWh)`],
    ['Real-World Range', `${Math.round(data.realWorldRange)} km (${data.rangeAccuracy}% of ${data.avgRefRange} km)`],
    ['Petrol Baseline', `${data.petrolAvg} km/L @ Rs ${data.petrolPrice}/L`],
  ];
  doc.setFontSize(8);
  specRows.forEach(([k, v], i) => {
    const ry = y + 39 + i * 17;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(k, margin + 12, ry);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    const clipped = v.length > 34 ? `${v.slice(0, 32)}..` : v;
    doc.text(clipped, margin + colW - 12, ry, { align: 'right' });
  });

  // Right: Investment Recovery & Green Impact
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(rx, y, colW, detailH, 6, 6, 'FD');
  doc.setFillColor(245, 248, 246);
  doc.rect(rx, y, colW, 24, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(7, 27, 43);
  doc.text('BREAKEVEN & ENVIRONMENTAL IMPACT', rx + 12, y + 15.5);

  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(
    data.breakevenMode === 'full' ? 'RECOVERY TIMELINE (FULL EV PRICE)' : 'RECOVERY TIMELINE (PRICE DIFFERENCE)',
    rx + 12,
    y + 40
  );
  doc.setFontSize(20);
  doc.setTextColor(7, 27, 43);
  doc.text(
    data.monthlySavings <= 0 ? 'Never' : `${data.breakevenMonths} Months`,
    rx + 12,
    y + 62
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  const recoverDesc =
    data.breakevenMode === 'full'
      ? `Target recovery amount: ${formatRs(data.evPrice)}`
      : `Extra over Rs ${data.petrolBikePrice.toLocaleString('en-US')} petrol bike: ${formatRs(data.targetAmount)}`;
  doc.text(recoverDesc, rx + 12, y + 77);

  doc.setDrawColor(226, 232, 240);
  doc.line(rx + 12, y + 88, rx + colW - 12, y + 88);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(22, 163, 106);
  doc.text('GREEN IMPACT (ANNUAL)', rx + 12, y + 102);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  doc.text(
    `${Math.round(data.co2SavedYearly).toLocaleString('en-US')} kg CO2 saved/yr (~${data.treesEquivalent} trees equivalent)`,
    rx + 12,
    y + 116
  );

  y += detailH + 16;

  // 5. MULTI-YEAR SAVINGS HORIZON TABLE
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(7, 27, 43);
  doc.text('MULTI-YEAR SAVINGS HORIZON', margin, y + 8);
  y += 16;

  const tCols = [0, 105, 240, 380];
  doc.setFillColor(7, 27, 43);
  doc.rect(margin, y, contentWidth, 22, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text('HORIZON', margin + tCols[0] + 12, y + 14);
  doc.text('PETROL EXPENSE', margin + tCols[1], y + 14);
  doc.text('EV EXPENSE', margin + tCols[2], y + 14);
  doc.text('CUMULATIVE NET SAVINGS', margin + tCols[3], y + 14);
  y += 22;

  const horizons = [1, 2, 3, 5, 7];
  horizons.forEach((yrs, idx) => {
    doc.setFillColor(idx % 2 === 1 ? 248 : 255, idx % 2 === 1 ? 250 : 255, idx % 2 === 1 ? 252 : 255);
    doc.rect(margin, y, contentWidth, 21, 'F');
    doc.setDrawColor(241, 245, 249);
    doc.line(margin, y + 21, margin + contentWidth, y + 21);

    const petrolCum = data.totalPetrolMonthly * 12 * yrs;
    const evCum = data.totalEvMonthly * 12 * yrs;
    const netCum = data.yearlySavings * yrs;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`${yrs} ${yrs === 1 ? 'Year' : 'Years'}`, margin + tCols[0] + 12, y + 14);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(225, 29, 72);
    doc.text(formatRs(petrolCum), margin + tCols[1], y + 14);
    doc.setTextColor(71, 85, 105);
    doc.text(formatRs(evCum), margin + tCols[2], y + 14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(netCum >= 0 ? 22 : 225, netCum >= 0 ? 163 : 29, netCum >= 0 ? 106 : 72);
    doc.text(formatRs(netCum), margin + tCols[3], y + 14);
    y += 21;
  });

  drawFooter(
    doc,
    'Savings depend on riding distance, petrol prices, WAPDA electricity slabs, and real-world riding habits.'
  );

  const filename = `GoInfoEV_Savings_Report_${sanitizeFilename(data.model.brand)}_${sanitizeFilename(data.model.model)}.pdf`;
  return { doc, filename };
}

export async function shareOrDownloadPdf(
  doc: jsPDF,
  filename: string,
  title: string,
  summaryText: string
): Promise<'shared' | 'downloaded'> {
  const blob = doc.output('blob');
  const file = new File([blob], filename, { type: 'application/pdf' });

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title,
        text: summaryText,
        files: [file],
      });
      return 'shared';
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        return 'shared';
      }
      // Fall through to save if share fails
    }
  }

  doc.save(filename);
  return 'downloaded';
}

export function buildBatteryHealthShareText(data: BatteryHealthReportData): string {
  const modelName = getFullName(data.model);
  return [
    `goinfoEV Battery Health Report (${modelName})`,
    `Chemistry: ${data.chemistryName} (${data.nominalV}V ${data.nominalAh}Ah / ${Math.round(data.calculatedWh)} Wh)`,
    `Projected SOH at Year ${data.targetYears}: ${data.projectedSoh.toFixed(1)}%`,
    `Remaining Capacity: ${data.activeAhCapacity.toFixed(1)} Ah | Total Cycles: ${Math.round(data.totalCyclesAtTarget).toLocaleString('en-PK')}`,
    `Estimated Lifetime (>70% SOH): ${data.limitReachedYear >= 10 ? '>10 Years' : `${data.limitReachedYear} Years`}`,
    `Residual Pack Equity: ${formatRs(data.residualValue)}`,
    `Simulated at goinfoEV Pakistan: ${typeof window !== 'undefined' ? window.location.origin : ''}`,
  ].join('\n');
}

export function buildSavingsShareText(data: SavingsReportData): string {
  const modelName = getFullName(data.model);
  return [
    `goinfoEV Savings Report (${modelName})`,
    `Monthly Distance: ${data.monthlyKm.toLocaleString('en-PK')} km`,
    `Petrol Monthly Cost: ${formatRs(data.totalPetrolMonthly)} vs EV Monthly Cost: ${formatRs(data.totalEvMonthly)}`,
    `Net Monthly Savings: ${formatRs(data.monthlySavings)} (${formatRs(data.yearlySavings)}/year)`,
    `Investment Recovery: ${data.monthlySavings <= 0 ? 'N/A' : `${data.breakevenMonths} months`}`,
    `CO2 Saved: ${Math.round(data.co2SavedYearly).toLocaleString('en-PK')} kg/year (~${data.treesEquivalent} trees)`,
    `Calculated at goinfoEV Pakistan: ${typeof window !== 'undefined' ? window.location.origin : ''}`,
  ].join('\n');
}
