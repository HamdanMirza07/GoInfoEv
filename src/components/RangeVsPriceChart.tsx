import React, { useEffect, useMemo, useRef, useState } from 'react';
import { scaleBand, scaleLinear, max } from 'd3';
import { EVModel, formatPKR, getFullName } from '../data/evModels';
import { BarChart2, Gauge, DollarSign, Award } from 'lucide-react';

export interface RangePriceDatum {
  slotKey: string;
  label: string;
  fullName: string;
  model: EVModel;
  realRange: number;
  officialRange: number;
  price: number;
  pricePerKmRange: number;
}

interface RangeVsPriceChartProps {
  items: {
    model: EVModel;
    avgRange: number;
    realRange: number;
  }[];
}

function formatCompactPKR(price: number): string {
  if (!Number.isFinite(price) || price <= 0) return 'N/A';
  if (price >= 100000) {
    return `Rs ${(price / 100000).toFixed(2).replace(/\.00$/, '')}L`;
  }
  return `Rs ${Math.round(price / 1000)}k`;
}

export const RangeVsPriceChart: React.FC<RangeVsPriceChartProps> = ({ items }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rangeMode, setRangeMode] = useState<'real' | 'official'>('real');
  const [containerWidth, setContainerWidth] = useState<number>(760);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  // Build unique chart data per slot
  const chartData: RangePriceDatum[] = useMemo(() => {
    const nameCounts = new Map<string, number>();
    items.forEach((it) => {
      const name = `${it.model.brand || ''} ${it.model.model || ''}`.trim() || 'EV Model';
      nameCounts.set(name, (nameCounts.get(name) || 0) + 1);
    });

    return items.map((it, idx) => {
      const baseName = `${it.model.brand || ''} ${it.model.model || ''}`.trim() || `Bike #${idx + 1}`;
      const isDuplicate = (nameCounts.get(baseName) || 0) > 1;
      const shortLabel = isDuplicate ? `#${idx + 1} ${baseName}` : baseName;
      const rawOfficial = Number(it.model.rangeMax) || Number(it.model.rangeMin) || Number(it.avgRange) || 0;
      const rawReal = Number.isFinite(it.realRange) ? it.realRange : rawOfficial * 0.9;
      const price = typeof it.model.price === 'number' && Number.isFinite(it.model.price) && it.model.price > 0
        ? it.model.price
        : 0;
      const activeRange = rangeMode === 'real' ? rawReal : rawOfficial;

      return {
        slotKey: `${idx}-${it.model.id}`,
        label: shortLabel,
        fullName: getFullName(it.model),
        model: it.model,
        realRange: Math.max(0, Math.round(rawReal)),
        officialRange: Math.max(0, Math.round(rawOfficial)),
        price,
        pricePerKmRange: activeRange > 0 && price > 0 ? Math.round(price / activeRange) : 0,
      };
    });
  }, [items, rangeMode]);

  // Identify best value (lowest PKR per km of range) among priced bikes
  const bestValueKey = useMemo(() => {
    const valid = chartData.filter((d) => d.pricePerKmRange > 0);
    if (valid.length === 0) return null;
    return valid.reduce((best, curr) => (curr.pricePerKmRange < best.pricePerKmRange ? curr : best), valid[0]).slotKey;
  }, [chartData]);

  const hoveredDatum = useMemo(
    () => (hoveredKey ? chartData.find((d) => d.slotKey === hoveredKey) || null : null),
    [chartData, hoveredKey]
  );

  // Track responsive container width safely
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const w = el.clientWidth;
      if (w > 0) setContainerWidth(w);
    };
    updateWidth();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth);
      return () => window.removeEventListener('resize', updateWidth);
    }

    const observer = new ResizeObserver(() => {
      updateWidth();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Compute chart layout and pure D3 scales (no imperative selection.transition side-effects)
  const layout = useMemo(() => {
    const isCompact = containerWidth < 540;
    const margin = {
      top: 36,
      right: isCompact ? 56 : 76,
      bottom: isCompact || chartData.length > 4 ? 78 : 58,
      left: isCompact ? 48 : 62,
    };
    const width = Math.max(320, containerWidth);
    const height = isCompact ? 340 : 370;
    const innerWidth = Math.max(120, width - margin.left - margin.right);
    const innerHeight = Math.max(140, height - margin.top - margin.bottom);

    const x0 = scaleBand<string>()
      .domain(chartData.map((d) => d.slotKey))
      .range([0, innerWidth])
      .paddingInner(0.28)
      .paddingOuter(0.14);

    const x1 = scaleBand<'range' | 'price'>()
      .domain(['range', 'price'])
      .range([0, Math.max(8, x0.bandwidth())])
      .padding(0.14);

    const getRangeVal = (d: RangePriceDatum) => (rangeMode === 'real' ? d.realRange : d.officialRange);
    const maxRangeVal = Math.max(50, max(chartData, getRangeVal) || 100);
    const maxPriceVal = Math.max(100000, max(chartData, (d) => d.price) || 300000);

    const yRange = scaleLinear()
      .domain([0, maxRangeVal * 1.18])
      .nice()
      .range([innerHeight, 0]);

    const yPrice = scaleLinear()
      .domain([0, maxPriceVal * 1.18])
      .nice()
      .range([innerHeight, 0]);

    const rangeTicks = yRange.ticks(5);
    const priceTicks = yPrice.ticks(5);
    const rotateLabels = isCompact || chartData.length > 3;

    return {
      isCompact,
      margin,
      width,
      height,
      innerWidth,
      innerHeight,
      x0,
      x1,
      yRange,
      yPrice,
      rangeTicks,
      priceTicks,
      rotateLabels,
      getRangeVal,
    };
  }, [chartData, containerWidth, rangeMode]);

  const bestValueItem = bestValueKey ? chartData.find((d) => d.slotKey === bestValueKey) : null;

  return (
    <div className="bg-[#F5F8F6] border border-slate-200/90 rounded-2xl p-4 sm:p-6 space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
        <div>
          <h3 className="text-sm font-black uppercase tracking-wider text-[#071B2B] flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-[#16A36A]" />
            <span>Range vs. Price Side-by-Side Comparison</span>
          </h3>
          <p className="text-[11px] text-slate-600 mt-0.5">
            Dual-axis grouped bar chart comparing riding range (left axis) against retail price (right axis). Hover or tap any bike to inspect value per km.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setRangeMode('real')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
              rangeMode === 'real'
                ? 'bg-[#16A36A] text-white shadow-2xs'
                : 'text-slate-600 hover:text-[#071B2B]'
            }`}
          >
            Real-World (90%)
          </button>
          <button
            type="button"
            onClick={() => setRangeMode('official')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
              rangeMode === 'official'
                ? 'bg-[#071B2B] text-white shadow-2xs'
                : 'text-slate-600 hover:text-[#071B2B]'
            }`}
          >
            Official Range
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center gap-2 font-bold text-[#071B2B]">
            <span className="w-3 h-3 rounded-sm bg-[#16A36A] inline-block" />
            <Gauge className="w-3.5 h-3.5 text-[#16A36A]" />
            <span>{rangeMode === 'real' ? 'Real-World Range (km)' : 'Official Max Range (km)'}</span>
          </div>
          <div className="inline-flex items-center gap-2 font-bold text-[#071B2B]">
            <span className="w-3 h-3 rounded-sm bg-[#071B2B] inline-block" />
            <DollarSign className="w-3.5 h-3.5 text-[#071B2B]" />
            <span>Retail Price (PKR)</span>
          </div>
        </div>

        {bestValueItem && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-extrabold">
            <Award className="w-3.5 h-3.5 text-[#16A36A]" />
            <span>
              Best Range/PKR: {bestValueItem.label} (Rs {bestValueItem.pricePerKmRange.toLocaleString('en-PK')}/km)
            </span>
          </div>
        )}
      </div>

      {/* Declarative Responsive SVG Chart */}
      <div ref={containerRef} className="w-full bg-white border border-slate-200/80 rounded-2xl p-2 sm:p-4 overflow-hidden">
        {chartData.length > 0 && (
          <svg
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            width={layout.width}
            height={layout.height}
            role="img"
            aria-label="Side-by-side bar chart comparing Range vs. Price for selected EV bikes"
            className="w-full h-auto block select-none"
          >
            <g transform={`translate(${layout.margin.left},${layout.margin.top})`}>
              {/* Horizontal Gridlines */}
              {layout.rangeTicks.map((tick) => {
                const y = layout.yRange(tick);
                return (
                  <line
                    key={`grid-${tick}`}
                    x1={0}
                    x2={layout.innerWidth}
                    y1={y}
                    y2={y}
                    stroke="#E2E8F0"
                    strokeDasharray="3,4"
                  />
                );
              })}

              {/* Left Y-Axis: Range (km) */}
              <line x1={0} x2={0} y1={0} y2={layout.innerHeight} stroke="#CBD5E1" />
              {layout.rangeTicks.map((tick) => {
                const y = layout.yRange(tick);
                return (
                  <g key={`left-tick-${tick}`} transform={`translate(0,${y})`}>
                    <line x1={-5} x2={0} y1={0} y2={0} stroke="#CBD5E1" />
                    <text
                      x={-8}
                      y={0}
                      dy="0.32em"
                      textAnchor="end"
                      fill="#16A36A"
                      fontSize={layout.isCompact ? '10px' : '11px'}
                      fontWeight="700"
                    >
                      {`${Number(tick)} km`}
                    </text>
                  </g>
                );
              })}
              <text
                x={-layout.margin.left + 4}
                y={-14}
                fill="#16A36A"
                fontSize="11px"
                fontWeight="800"
              >
                {rangeMode === 'real' ? 'Range (km, real-world)' : 'Range (km, official)'}
              </text>

              {/* Right Y-Axis: Price (PKR) */}
              <line x1={layout.innerWidth} x2={layout.innerWidth} y1={0} y2={layout.innerHeight} stroke="#CBD5E1" />
              {layout.priceTicks.map((tick) => {
                const y = layout.yPrice(tick);
                return (
                  <g key={`right-tick-${tick}`} transform={`translate(${layout.innerWidth},${y})`}>
                    <line x1={0} x2={5} y1={0} y2={0} stroke="#CBD5E1" />
                    <text
                      x={8}
                      y={0}
                      dy="0.32em"
                      textAnchor="start"
                      fill="#071B2B"
                      fontSize={layout.isCompact ? '10px' : '11px'}
                      fontWeight="700"
                    >
                      {formatCompactPKR(Number(tick))}
                    </text>
                  </g>
                );
              })}
              <text
                x={layout.innerWidth + layout.margin.right - 4}
                y={-14}
                textAnchor="end"
                fill="#071B2B"
                fontSize="11px"
                fontWeight="800"
              >
                Price (PKR)
              </text>

              {/* X-Axis */}
              <line x1={0} x2={layout.innerWidth} y1={layout.innerHeight} y2={layout.innerHeight} stroke="#CBD5E1" />
              {chartData.map((d) => {
                const bandX = layout.x0(d.slotKey) || 0;
                const centerX = bandX + layout.x0.bandwidth() / 2;
                const maxChars = layout.isCompact ? 13 : chartData.length > 4 ? 15 : 22;
                const displayLabel = d.label.length > maxChars ? `${d.label.slice(0, maxChars - 1)}…` : d.label;

                return (
                  <text
                    key={`x-label-${d.slotKey}`}
                    x={centerX}
                    y={layout.innerHeight + (layout.rotateLabels ? 14 : 18)}
                    fill="#071B2B"
                    fontSize={layout.isCompact ? '10px' : '11px'}
                    fontWeight="700"
                    textAnchor={layout.rotateLabels ? 'end' : 'middle'}
                    transform={
                      layout.rotateLabels
                        ? `rotate(-20 ${centerX} ${layout.innerHeight + 14})`
                        : undefined
                    }
                  >
                    {displayLabel}
                  </text>
                );
              })}

              {/* Grouped Bars per Bike */}
              {chartData.map((d) => {
                const groupX = layout.x0(d.slotKey) || 0;
                const rangeVal = layout.getRangeVal(d);
                const rangeY = layout.yRange(rangeVal);
                const rangeH = Math.max(0, layout.innerHeight - rangeY);

                const priceY = d.price > 0 ? layout.yPrice(d.price) : layout.innerHeight;
                const priceH = d.price > 0 ? Math.max(0, layout.innerHeight - priceY) : 0;

                const rangeBarX = layout.x1('range') || 0;
                const priceBarX = layout.x1('price') || 0;
                const barWidth = Math.max(4, layout.x1.bandwidth());
                const isHovered = hoveredKey === d.slotKey;

                return (
                  <g
                    key={d.slotKey}
                    transform={`translate(${groupX},0)`}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredKey(d.slotKey)}
                    onMouseLeave={() => setHoveredKey((prev) => (prev === d.slotKey ? null : prev))}
                    onClick={() => setHoveredKey((prev) => (prev === d.slotKey ? null : d.slotKey))}
                  >
                    {/* Hover backdrop */}
                    <rect
                      x={-6}
                      y={0}
                      width={layout.x0.bandwidth() + 12}
                      height={layout.innerHeight}
                      rx={10}
                      fill="#16A36A"
                      fillOpacity={0.08}
                      opacity={isHovered ? 1 : 0}
                      className="transition-opacity duration-150"
                    />

                    {/* Bar 1: Range (Emerald #16A36A) */}
                    <rect
                      x={rangeBarX}
                      y={rangeY}
                      width={barWidth}
                      height={rangeH}
                      rx={6}
                      fill="#16A36A"
                      className="transition-all duration-300 ease-out"
                    />

                    {/* Bar 2: Price (Navy #071B2B) */}
                    <rect
                      x={priceBarX}
                      y={priceY}
                      width={barWidth}
                      height={priceH}
                      rx={6}
                      fill="#071B2B"
                      className="transition-all duration-300 ease-out"
                    />

                    {/* Value Label above Range Bar */}
                    <text
                      x={rangeBarX + barWidth / 2}
                      y={Math.max(10, rangeY - 6)}
                      textAnchor="middle"
                      fill="#15803D"
                      fontSize={layout.isCompact ? '9.5px' : '11px'}
                      fontWeight="800"
                    >
                      {`${rangeVal}km`}
                    </text>

                    {/* Value Label above Price Bar */}
                    <text
                      x={priceBarX + barWidth / 2}
                      y={d.price > 0 ? Math.max(10, priceY - 6) : layout.innerHeight - 6}
                      textAnchor="middle"
                      fill="#071B2B"
                      fontSize={layout.isCompact ? '9.5px' : '11px'}
                      fontWeight="800"
                    >
                      {formatCompactPKR(d.price)}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        )}
      </div>

      {/* Interactive Inspector Strip */}
      <div className="bg-white border border-slate-200/80 rounded-xl px-4 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2 min-h-[40px]">
        {hoveredDatum ? (
          <>
            <div className="flex items-center gap-2 font-extrabold text-[#071B2B]">
              <span className="w-2 h-2 rounded-full bg-[#16A36A]" />
              <span>{hoveredDatum.fullName}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold">
              <span className="text-[#16A36A]">
                Range: {rangeMode === 'real' ? `~${hoveredDatum.realRange} km real` : `${hoveredDatum.officialRange} km official`}
              </span>
              <span className="text-[#071B2B]">
                Price: {formatPKR(hoveredDatum.price)}
              </span>
              {hoveredDatum.pricePerKmRange > 0 && (
                <span className="text-slate-600">
                  Cost per km of range: <strong className="text-[#071B2B]">Rs {hoveredDatum.pricePerKmRange.toLocaleString('en-PK')}</strong>
                </span>
              )}
            </div>
          </>
        ) : (
          <span className="text-[11px] text-slate-500 font-medium">
            Hover or tap any bike&apos;s bar pair above to inspect exact range, retail price, and price-per-km value ratio.
          </span>
        )}
      </div>
    </div>
  );
};
