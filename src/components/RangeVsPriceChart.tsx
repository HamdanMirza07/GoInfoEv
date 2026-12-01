import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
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
  if (!price || price <= 0) return 'N/A';
  if (price >= 100000) {
    return `Rs ${(price / 100000).toFixed(2).replace(/\.00$/, '')}L`;
  }
  return `Rs ${Math.round(price / 1000)}k`;
}

export const RangeVsPriceChart: React.FC<RangeVsPriceChartProps> = ({ items }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [rangeMode, setRangeMode] = useState<'real' | 'official'>('real');
  const [containerWidth, setContainerWidth] = useState<number>(760);
  const [hoveredDatum, setHoveredDatum] = useState<RangePriceDatum | null>(null);

  // Build unique chart data per slot
  const chartData: RangePriceDatum[] = React.useMemo(() => {
    const nameCounts = new Map<string, number>();
    items.forEach((it) => {
      const name = `${it.model.brand} ${it.model.model}`;
      nameCounts.set(name, (nameCounts.get(name) || 0) + 1);
    });

    return items.map((it, idx) => {
      const baseName = `${it.model.brand} ${it.model.model}`;
      const isDuplicate = (nameCounts.get(baseName) || 0) > 1;
      const shortLabel = isDuplicate ? `#${idx + 1} ${baseName}` : baseName;
      const officialRange = it.model.rangeMax || it.model.rangeMin || it.avgRange || 0;
      const price = typeof it.model.price === 'number' && it.model.price > 0 ? it.model.price : 0;
      const activeRange = rangeMode === 'real' ? it.realRange : officialRange;
      return {
        slotKey: `${idx}-${it.model.id}`,
        label: shortLabel,
        fullName: getFullName(it.model),
        model: it.model,
        realRange: Math.round(it.realRange),
        officialRange: Math.round(officialRange),
        price,
        pricePerKmRange: activeRange > 0 && price > 0 ? Math.round(price / activeRange) : 0,
      };
    });
  }, [items, rangeMode]);

  // Identify best value (lowest PKR per km of range) among priced bikes
  const bestValueKey = React.useMemo(() => {
    const valid = chartData.filter((d) => d.pricePerKmRange > 0);
    if (valid.length === 0) return null;
    return valid.reduce((best, curr) => (curr.pricePerKmRange < best.pricePerKmRange ? curr : best), valid[0]).slotKey;
  }, [chartData]);

  // Track responsive container width
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const w = el.clientWidth;
      if (w > 0) setContainerWidth(w);
    };
    updateWidth();

    const observer = new ResizeObserver(() => {
      updateWidth();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Render D3 Grouped Side-by-Side Bar Chart
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl || chartData.length === 0) return;

    const isCompact = containerWidth < 540;
    const margin = {
      top: 34,
      right: isCompact ? 54 : 74,
      bottom: isCompact || chartData.length > 4 ? 76 : 56,
      left: isCompact ? 46 : 60,
    };
    const width = Math.max(320, containerWidth);
    const height = isCompact ? 340 : 370;
    const innerWidth = Math.max(120, width - margin.left - margin.right);
    const innerHeight = Math.max(140, height - margin.top - margin.bottom);

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    svg
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('width', width)
      .attr('height', height)
      .attr('role', 'img')
      .attr('aria-label', 'Side-by-side bar chart comparing Range vs. Price for selected EV bikes');

    const root = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Scales
    const x0 = d3
      .scaleBand<string>()
      .domain(chartData.map((d) => d.slotKey))
      .range([0, innerWidth])
      .paddingInner(0.28)
      .paddingOuter(0.14);

    const x1 = d3
      .scaleBand<'range' | 'price'>()
      .domain(['range', 'price'])
      .range([0, x0.bandwidth()])
      .padding(0.14);

    const getRangeVal = (d: RangePriceDatum) => (rangeMode === 'real' ? d.realRange : d.officialRange);
    const maxRangeVal = Math.max(50, d3.max(chartData, getRangeVal) || 100);
    const maxPriceVal = Math.max(100000, d3.max(chartData, (d) => d.price) || 300000);

    const yRange = d3
      .scaleLinear()
      .domain([0, maxRangeVal * 1.18])
      .nice()
      .range([innerHeight, 0]);

    const yPrice = d3
      .scaleLinear()
      .domain([0, maxPriceVal * 1.18])
      .nice()
      .range([innerHeight, 0]);

    // Horizontal Gridlines (aligned to Left Range axis)
    const gridAxis = d3
      .axisLeft(yRange)
      .ticks(5)
      .tickSize(-innerWidth)
      .tickFormat(() => '');

    root
      .append('g')
      .attr('class', 'grid-lines')
      .call(gridAxis)
      .call((g) => g.select('.domain').remove())
      .call((g) =>
        g
          .selectAll('.tick line')
          .attr('stroke', '#E2E8F0')
          .attr('stroke-dasharray', '3,4')
      );

    // Left Y-Axis: Range (km)
    const leftAxis = root
      .append('g')
      .call(
        d3
          .axisLeft(yRange)
          .ticks(5)
          .tickFormat((d) => `${Number(d)} km`)
      );

    leftAxis.select('.domain').attr('stroke', '#CBD5E1');
    leftAxis.selectAll('.tick line').attr('stroke', '#CBD5E1');
    leftAxis
      .selectAll('.tick text')
      .attr('fill', '#16A36A')
      .attr('font-size', isCompact ? '10px' : '11px')
      .attr('font-weight', '700');

    // Left Y-Axis Title
    root
      .append('text')
      .attr('x', -margin.left + 4)
      .attr('y', -14)
      .attr('fill', '#16A36A')
      .attr('font-size', '11px')
      .attr('font-weight', '800')
      .text(rangeMode === 'real' ? 'Range (km, real-world)' : 'Range (km, official)');

    // Right Y-Axis: Price (PKR)
    const rightAxis = root
      .append('g')
      .attr('transform', `translate(${innerWidth},0)`)
      .call(
        d3
          .axisRight(yPrice)
          .ticks(5)
          .tickFormat((d) => formatCompactPKR(Number(d)))
      );

    rightAxis.select('.domain').attr('stroke', '#CBD5E1');
    rightAxis.selectAll('.tick line').attr('stroke', '#CBD5E1');
    rightAxis
      .selectAll('.tick text')
      .attr('fill', '#071B2B')
      .attr('font-size', isCompact ? '10px' : '11px')
      .attr('font-weight', '700');

    // Right Y-Axis Title
    root
      .append('text')
      .attr('x', innerWidth + margin.right - 4)
      .attr('y', -14)
      .attr('text-anchor', 'end')
      .attr('fill', '#071B2B')
      .attr('font-size', '11px')
      .attr('font-weight', '800')
      .text('Price (PKR)');

    // X-Axis (Selected EV Models)
    const labelBySlot = new Map(chartData.map((d) => [d.slotKey, d.label]));
    const xAxis = root
      .append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(
        d3
          .axisBottom(x0)
          .tickFormat((key) => {
            const raw = labelBySlot.get(key) || '';
            const maxChars = isCompact ? 13 : chartData.length > 4 ? 15 : 22;
            return raw.length > maxChars ? `${raw.slice(0, maxChars - 1)}…` : raw;
          })
      );

    xAxis.select('.domain').attr('stroke', '#CBD5E1');
    xAxis.selectAll('.tick line').remove();

    const rotateLabels = isCompact || chartData.length > 3;
    xAxis
      .selectAll('.tick text')
      .attr('fill', '#071B2B')
      .attr('font-size', isCompact ? '10px' : '11px')
      .attr('font-weight', '700')
      .attr('transform', rotateLabels ? 'rotate(-20)' : null)
      .style('text-anchor', rotateLabels ? 'end' : 'middle')
      .attr('dx', rotateLabels ? '-0.4em' : '0')
      .attr('dy', rotateLabels ? '0.45em' : '0.85em');

    // Grouped Bars per Bike
    const groups = root
      .selectAll<SVGGElement, RangePriceDatum>('.bike-group')
      .data(chartData, (d) => d.slotKey)
      .join('g')
      .attr('class', 'bike-group')
      .attr('transform', (d) => `translate(${x0(d.slotKey) || 0},0)`)
      .style('cursor', 'pointer')
      .on('mouseenter', function (_event, d) {
        d3.select(this).select('.group-highlight').transition().duration(150).attr('opacity', 1);
        setHoveredDatum(d);
      })
      .on('mouseleave', function () {
        d3.select(this).select('.group-highlight').transition().duration(150).attr('opacity', 0);
        setHoveredDatum(null);
      });

    // Subtle hover backdrop
    groups
      .append('rect')
      .attr('class', 'group-highlight')
      .attr('x', -6)
      .attr('y', 0)
      .attr('width', x0.bandwidth() + 12)
      .attr('height', innerHeight)
      .attr('rx', 10)
      .attr('fill', '#16A36A')
      .attr('fill-opacity', 0.06)
      .attr('opacity', 0);

    // Bar 1: Range (Emerald #16A36A)
    const rangeBars = groups
      .append('rect')
      .attr('class', 'bar-range')
      .attr('x', x1('range') || 0)
      .attr('width', x1.bandwidth())
      .attr('rx', 6)
      .attr('fill', '#16A36A')
      .attr('y', innerHeight)
      .attr('height', 0);

    rangeBars
      .transition()
      .duration(480)
      .ease(d3.easeCubicOut)
      .attr('y', (d) => yRange(getRangeVal(d)))
      .attr('height', (d) => Math.max(0, innerHeight - yRange(getRangeVal(d))));

    // Bar 2: Price (Navy #071B2B)
    const priceBars = groups
      .append('rect')
      .attr('class', 'bar-price')
      .attr('x', x1('price') || 0)
      .attr('width', x1.bandwidth())
      .attr('rx', 6)
      .attr('fill', '#071B2B')
      .attr('y', innerHeight)
      .attr('height', 0);

    priceBars
      .transition()
      .duration(480)
      .delay(60)
      .ease(d3.easeCubicOut)
      .attr('y', (d) => (d.price > 0 ? yPrice(d.price) : innerHeight))
      .attr('height', (d) => (d.price > 0 ? Math.max(0, innerHeight - yPrice(d.price)) : 0));

    // Value Labels above Range Bar
    groups
      .append('text')
      .attr('x', (x1('range') || 0) + x1.bandwidth() / 2)
      .attr('y', (d) => yRange(getRangeVal(d)) - 6)
      .attr('text-anchor', 'middle')
      .attr('fill', '#15803D')
      .attr('font-size', isCompact ? '9.5px' : '11px')
      .attr('font-weight', '800')
      .attr('opacity', 0)
      .text((d) => `${getRangeVal(d)}km`)
      .transition()
      .delay(260)
      .duration(220)
      .attr('opacity', 1);

    // Value Labels above Price Bar
    groups
      .append('text')
      .attr('x', (x1('price') || 0) + x1.bandwidth() / 2)
      .attr('y', (d) => (d.price > 0 ? yPrice(d.price) - 6 : innerHeight - 6))
      .attr('text-anchor', 'middle')
      .attr('fill', '#071B2B')
      .attr('font-size', isCompact ? '9.5px' : '11px')
      .attr('font-weight', '800')
      .attr('opacity', 0)
      .text((d) => formatCompactPKR(d.price))
      .transition()
      .delay(300)
      .duration(220)
      .attr('opacity', 1);
  }, [chartData, containerWidth, rangeMode]);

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
            Dual-axis grouped bar chart comparing riding range (left axis) against retail price (right axis). Hover any bike to inspect value per km.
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

        {bestValueKey && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-extrabold">
            <Award className="w-3.5 h-3.5 text-[#16A36A]" />
            <span>
              Best Range/PKR:{' '}
              {chartData.find((d) => d.slotKey === bestValueKey)?.label} (
              Rs {chartData.find((d) => d.slotKey === bestValueKey)?.pricePerKmRange.toLocaleString('en-PK')}/km)
            </span>
          </div>
        )}
      </div>

      {/* D3 SVG Canvas */}
      <div ref={containerRef} className="w-full bg-white border border-slate-200/80 rounded-2xl p-2 sm:p-4 overflow-hidden">
        <svg ref={svgRef} className="w-full h-auto block select-none" />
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
            Hover over any bike&apos;s bar pair above to inspect exact range, retail price, and price-per-km value ratio.
          </span>
        )}
      </div>
    </div>
  );
};
