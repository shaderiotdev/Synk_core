import React, { useState } from 'react';
import { type DemoDataContract } from '../data/demoFixtures';
import { SourceTag } from './SourceTag';
import { Droplets, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface MoistureChartProps {
  data: DemoDataContract;
}

export const MoistureChart: React.FC<MoistureChartProps> = ({ data }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const series = data.series;
  const targetMin = 35;
  const targetMax = 46;

  // SVG dimensions
  const width = 820;
  const height = 310;
  const padLeft = 46;
  const padRight = 24;
  const padTop = 34;
  const padBottom = 40;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const yMin = 20;
  const yMax = 65;

  const getX = (i: number) => padLeft + (i / (series.length - 1)) * plotW;
  const getY = (val: number) =>
    padTop + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

  // Recorded points (excluding the flagged 13:05 spike from the trusted control curve, or connecting recorded points up to 14:00)
  const recordedPoints = series
    .map((pt, idx) => ({ ...pt, idx }))
    .filter((pt) => !pt.forecast && !pt.flagged);

  const lastRecordedIdx =
    recordedPoints[recordedPoints.length - 1]?.idx ?? 0;

  const forecastPoints = series
    .map((pt, idx) => ({ ...pt, idx }))
    .filter((pt, idx) => idx === lastRecordedIdx || pt.forecast);

  const buildPath = (pts: Array<{ idx: number; moisture: number }>) =>
    pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(p.idx).toFixed(1)} ${getY(p.moisture).toFixed(1)}`)
      .join(' ');

  const buildAreaPath = (pts: Array<{ idx: number; moisture: number }>) => {
    if (pts.length === 0) return '';
    const line = buildPath(pts);
    const firstX = getX(pts[0].idx).toFixed(1);
    const lastX = getX(pts[pts.length - 1].idx).toFixed(1);
    const bottomY = (padTop + plotH).toFixed(1);
    return `${line} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
  };

  const recordedPath = buildPath(recordedPoints);
  const recordedArea = buildAreaPath(recordedPoints);
  const forecastPath = buildPath(forecastPoints);

  const wateredPoint = series
    .map((pt, idx) => ({ ...pt, idx }))
    .find((pt) => pt.watered);

  const flaggedPoint = series
    .map((pt, idx) => ({ ...pt, idx }))
    .find((pt) => pt.flagged);

  const yTicks = [25, 35, 45, 55, 65];
  const hoveredPoint = hoveredIdx !== null ? series[hoveredIdx] : null;

  return (
    <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm">
      {/* Top Metric Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Soil Moisture (Root Zone)
            </span>
            <SourceTag type={data.metrics.soil_moisture.source} />
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
              <CheckCircle2 className="h-3 w-3" />
              Trusted · {data.metrics.soil_moisture.statusText}
            </span>
          </div>

          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-4xl md:text-5xl font-bold tracking-tight tabular-nums text-foreground">
              {data.metrics.soil_moisture.value.toFixed(1)}
              {data.metrics.soil_moisture.unit}
            </span>
            <span className="text-xs text-muted-foreground font-medium">
              Target band: {targetMin}% – {targetMax}%
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <span className="w-5 h-0.5 bg-foreground inline-block rounded-full" />
            <span className="text-foreground font-medium">Recorded (SIMULATED)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-5 h-0.5 border-b-2 border-dashed border-foreground inline-block" />
            <span className="text-foreground font-medium">Forecast (COMPUTED)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-2.5 rounded-xs bg-[#A9B887]/55 border border-dashed border-[#2E3D28] dark:border-[#A9B887] inline-block" />
            <span className="text-foreground font-medium">Target band ({targetMin}–{targetMax}%)</span>
          </div>
        </div>
      </div>

      {/* SVG Chart */}
      <div className="mt-6 relative w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[580px] select-none overflow-visible"
          role="img"
          aria-label="Soil moisture chart showing target band, 06:12 watering event, and 13:05 flagged spike"
        >
          <defs>
            <linearGradient id="moistureAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A9B887" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#A9B887" stopOpacity="0.04" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines & Y-Axis Ticks */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="var(--ink)"
                  strokeOpacity="0.15"
                  strokeDasharray="3 3"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="text-[11px] fill-muted-foreground font-mono"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          {/* Target Band (35% - 50%) — Sage Green fill with Olive dashed limits */}
          <rect
            x={padLeft}
            y={getY(targetMax)}
            width={plotW}
            height={getY(targetMin) - getY(targetMax)}
            fill="#A9B887"
            fillOpacity="0.30"
          />
          <line
            x1={padLeft}
            y1={getY(targetMax)}
            x2={width - padRight}
            y2={getY(targetMax)}
            stroke="var(--ink)"
            strokeOpacity="0.45"
            strokeDasharray="4 4"
          />
          <line
            x1={padLeft}
            y1={getY(targetMin)}
            x2={width - padRight}
            y2={getY(targetMin)}
            stroke="var(--ink)"
            strokeOpacity="0.45"
            strokeDasharray="4 4"
          />
          <rect
            x={width - padRight - 138}
            y={getY(targetMax) + 6}
            width="132"
            height="17"
            rx="4"
            fill="#A9B887"
            stroke="#2E3D28"
            strokeWidth="0.75"
          />
          <text
            x={width - padRight - 72}
            y={getY(targetMax) + 17.5}
            textAnchor="middle"
            fill="#2E3D28"
            className="text-[9.5px] font-bold uppercase tracking-wider"
          >
            Target Band ({targetMin}–{targetMax}%)
          </text>

          {/* Forecast Divider at 14:00 */}
          <line
            x1={getX(lastRecordedIdx)}
            y1={padTop}
            x2={getX(lastRecordedIdx)}
            y2={padTop + plotH}
            stroke="var(--ink)"
            strokeDasharray="2 3"
            strokeOpacity="0.35"
          />

          {/* Area under Recorded Curve */}
          <path d={recordedArea} fill="url(#moistureAreaGrad)" />

          {/* Main Recorded Series (Solid Deep Olive in Light, Soft White in Dark) */}
          <path
            d={recordedPath}
            fill="none"
            stroke="var(--ink)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Direct Label on Main Series */}
          <g transform={`translate(${getX(2)}, ${getY(series[2].moisture) - 24})`}>
            <rect
              x="-34"
              y="0"
              width="68"
              height="16"
              rx="4"
              fill="var(--surface)"
              stroke="var(--ink)"
              strokeWidth="1"
            />
            <text
              x="0"
              y="11"
              textAnchor="middle"
              fill="var(--ink)"
              className="text-[9px] font-semibold"
            >
              Recorded
            </text>
          </g>

          {/* Secondary / Forecast Series (Dashed Line + Direct Label) */}
          <path
            d={forecastPath}
            fill="none"
            stroke="var(--ink)"
            strokeWidth="2.25"
            strokeDasharray="6 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <g transform={`translate(${getX(series.length - 3)}, ${getY(series[series.length - 3].moisture) - 24})`}>
            <rect
              x="-34"
              y="0"
              width="68"
              height="16"
              rx="4"
              fill="#A9B887"
              stroke="#2E3D28"
              strokeWidth="1"
              strokeDasharray="3 2"
            />
            <text
              x="0"
              y="11"
              textAnchor="middle"
              fill="#2E3D28"
              className="text-[9px] font-bold"
            >
              Forecast
            </text>
          </g>

          {/* Watering Marker at 06:12 */}
          {wateredPoint && (
            <g>
              <line
                x1={getX(wateredPoint.idx)}
                y1={getY(wateredPoint.moisture)}
                x2={getX(wateredPoint.idx)}
                y2={padTop + plotH}
                stroke="var(--ink)"
                strokeWidth="1.25"
                strokeDasharray="3 3"
                strokeOpacity="0.6"
              />
              <g
                transform={`translate(${getX(wateredPoint.idx)}, ${
                  getY(wateredPoint.moisture) + 14
                })`}
              >
                <rect
                  x="-64"
                  y="0"
                  width="128"
                  height="20"
                  rx="6"
                  fill="#2E3D28"
                  stroke="#A9B887"
                  strokeWidth="1"
                />
                <text
                  x="0"
                  y="13.5"
                  textAnchor="middle"
                  fill="#E8E9DF"
                  className="text-[9.5px] font-semibold"
                >
                  06:12 · Watered {wateredPoint.wateredAmount} ml
                </text>
              </g>
            </g>
          )}

          {/* Flagged Anomaly Spike Marker at 13:05 — Deep Olive dashed outline + Sage fill + Deep Olive icon/text */}
          {flaggedPoint && (
            <g>
              <line
                x1={getX(flaggedPoint.idx)}
                y1={getY(flaggedPoint.moisture)}
                x2={getX(flaggedPoint.idx)}
                y2={getY(series[flaggedPoint.idx + 1]?.moisture ?? 41.8)}
                stroke="var(--ink)"
                strokeWidth="1.5"
                strokeDasharray="2 2"
                strokeOpacity="0.75"
              />
              <g
                transform={`translate(${getX(flaggedPoint.idx)}, ${
                  getY(flaggedPoint.moisture) - 28
                })`}
              >
                <rect
                  x="-74"
                  y="0"
                  width="148"
                  height="21"
                  rx="6"
                  fill="#A9B887"
                  stroke="#2E3D28"
                  strokeWidth="1.5"
                  strokeDasharray="4 2"
                />
                <text
                  x="0"
                  y="14"
                  textAnchor="middle"
                  fill="#2E3D28"
                  className="text-[9.5px] font-bold"
                >
                  ▲ 13:05 · Reading Flagged
                </text>
              </g>
            </g>
          )}

          {/* X-Axis Labels */}
          {series.map((pt, i) => {
            if (i % 2 !== 0 && i !== series.length - 1) return null;
            return (
              <text
                key={pt.time}
                x={getX(i)}
                y={height - 10}
                textAnchor="middle"
                className="text-[10.5px] fill-muted-foreground font-mono"
              >
                {pt.time}
              </text>
            );
          })}

          {/* Interactive Data Points */}
          {series.map((pt, i) => {
            const cx = getX(i);
            const cy = getY(pt.moisture);
            const isHovered = hoveredIdx === i;

            return (
              <g
                key={pt.time}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <rect
                  x={cx - plotW / series.length / 2}
                  y={padTop}
                  width={plotW / series.length}
                  height={plotH}
                  fill="transparent"
                />

                {isHovered && (
                  <line
                    x1={cx}
                    y1={padTop}
                    x2={cx}
                    y2={padTop + plotH}
                    stroke="var(--ink)"
                    strokeWidth="1"
                    strokeOpacity="0.4"
                  />
                )}

                {pt.flagged ? (
                  <>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="7"
                      fill="#A9B887"
                      opacity="0.45"
                      className="animate-ping"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r="5.5"
                      fill="#A9B887"
                      stroke="#2E3D28"
                      strokeWidth="2"
                      strokeDasharray="2 1"
                    />
                  </>
                ) : pt.watered ? (
                  <>
                    <circle cx={cx} cy={cy} r="6.5" fill="#A9B887" opacity="0.4" />
                    <circle
                      cx={cx}
                      cy={cy}
                      r="4.5"
                      fill="#2E3D28"
                      stroke="#E8E9DF"
                      strokeWidth="1.5"
                    />
                  </>
                ) : pt.forecast ? (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHovered ? 5 : 3.2}
                    fill="#A9B887"
                    stroke="#2E3D28"
                    strokeWidth="1.5"
                  />
                ) : (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHovered ? 5 : 3}
                    fill="var(--ink)"
                    stroke="var(--surface)"
                    strokeWidth="1.5"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Bottom Callout / Hover Status Bar */}
        <div className="mt-4 px-4 py-2.5 rounded-2xl bg-muted/50 border border-border flex flex-wrap items-center justify-between gap-3 text-xs">
          {hoveredPoint ? (
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-mono font-bold text-foreground">
                {hoveredPoint.time}
              </span>
              <span className="font-semibold text-foreground">
                {hoveredPoint.moisture.toFixed(1)}% soil moisture
              </span>
              <SourceTag type={hoveredPoint.forecast ? 'COMPUTED' : 'SIMULATED'} />
              {hoveredPoint.watered && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#2E3D28] text-[#E8E9DF] font-semibold">
                  <Droplets className="h-3 w-3 text-[#A9B887]" />
                  Watered {hoveredPoint.wateredAmount} ml
                </span>
              )}
              {hoveredPoint.flagged && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#A9B887] text-[#2E3D28] border border-dashed border-[#2E3D28] font-bold">
                  <AlertTriangle className="h-3 w-3 text-[#2E3D28]" />
                  Flagged spike (+18 pts in 2s) — ignored by controller
                </span>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
                <Droplets className="h-3.5 w-3.5 text-primary" />
                06:12 · Watered 110 ml when moisture crossed 35% floor
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#A9B887] text-[#2E3D28] border-[1.5px] border-dashed border-[#2E3D28] font-semibold">
                <AlertTriangle className="h-3.5 w-3.5 text-[#2E3D28]" />
                13:05 · Unphysical spike (59.8%) flagged &amp; ignored
              </span>
            </div>
          )}
          <span className="text-[11px] text-muted-foreground ml-auto">
            Hover any point to inspect
          </span>
        </div>
      </div>
    </div>
  );
};
