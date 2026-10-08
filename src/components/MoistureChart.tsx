import React, { useState } from 'react';
import { SourceTag } from './SourceTag';
import { CheckCircle2, AlertTriangle, Droplets } from 'lucide-react';
import type { DemoDataContract } from '../data/demoFixtures';

interface MoistureChartProps {
  data: DemoDataContract;
}

export const MoistureChart: React.FC<MoistureChartProps> = ({ data }) => {
  const [hoveredPoint, setHoveredPoint] = useState<{
    time: string;
    moisture: number;
    note?: string;
    forecast?: boolean;
    flagged?: boolean;
    watered?: boolean;
    wateredAmount?: number;
  } | null>(null);

  const series = data.series;
  const currentMetric = data.metrics.soil_moisture;

  // Chart dimensions
  const width = 800;
  const height = 240;
  const padding = { top: 25, right: 30, bottom: 35, left: 45 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Moisture range: 25% to 65%
  const minMoisture = 25;
  const maxMoisture = 65;

  const getY = (val: number) => {
    const clamped = Math.max(minMoisture, Math.min(maxMoisture, val));
    const normalized = (clamped - minMoisture) / (maxMoisture - minMoisture);
    return padding.top + chartHeight - normalized * chartHeight;
  };

  const getX = (index: number, total: number) => {
    return padding.left + (index / (total - 1)) * chartWidth;
  };

  // Target band 35% to 50%
  const targetBandTop = getY(50);
  const targetBandBottom = getY(35);
  const targetBandHeight = targetBandBottom - targetBandTop;

  // Split series into recorded and forecast
  const recordedPoints = series.filter((p) => !p.forecast);
  // Last recorded point joins forecast for continuity
  const lastRecordedIndex = recordedPoints.length - 1;
  const forecastPoints = series.slice(lastRecordedIndex);

  const createPath = (points: typeof series, startIndex = 0) => {
    if (points.length === 0) return '';
    return points
      .map((p, i) => {
        const x = getX(startIndex + i, series.length);
        const y = getY(p.moisture);
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  };

  const recordedPath = createPath(recordedPoints, 0);
  const forecastPath = createPath(forecastPoints, lastRecordedIndex);

  // Special markers
  const wateredPoint = series.find((p) => p.watered);
  const wateredIdx = wateredPoint ? series.indexOf(wateredPoint) : -1;

  const flaggedPoint = series.find((p) => p.flagged);
  const flaggedIdx = flaggedPoint ? series.indexOf(flaggedPoint) : -1;

  return (
    <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm">
      {/* Panel Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <h3 className="text-xl font-semibold text-foreground">Soil Moisture</h3>
            <SourceTag type={currentMetric.source} />
          </div>
          <p className="text-xs text-muted-foreground">
            Continuous capacitive root-zone sensor · Pot A Tomato Seedling
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="flex items-baseline gap-1 justify-end">
              <span className="text-3xl font-bold tracking-tight text-foreground tabular-nums">
                {currentMetric.value.toFixed(1)}
              </span>
              <span className="text-base text-muted-foreground font-medium">
                {currentMetric.unit}
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {currentMetric.statusText || 'In target band'}
          </span>
        </div>
      </div>

      {/* Accessible screen-reader description */}
      <div className="sr-only" aria-live="polite">
        Soil moisture chart for today showing values between 34.1% and 42%. Shaded target band
        is 35% to 50% (placeholder, to be sourced). At 06:12, moisture dipped to 34.1% and a
        watering of 110 ml was delivered. At 13:05, an anomalous reading spike of 59.8% was
        flagged and ignored. From 14:00 onward, a computed forecast projects moisture gradually
        settling to 34.5% by midnight.
      </div>

      {/* SVG Chart Container */}
      <div className="relative w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[620px] select-none"
          role="img"
          aria-label="Soil moisture throughout today, including watering event at 06:12, anomaly at 13:05, and afternoon forecast."
        >
          {/* Grid lines */}
          {[30, 40, 50, 60].map((level) => (
            <g key={level}>
              <line
                x1={padding.left}
                y1={getY(level)}
                x2={width - padding.right}
                y2={getY(level)}
                stroke="hsl(var(--border))"
                strokeWidth="1"
                strokeDasharray="2 3"
              />
              <text
                x={padding.left - 8}
                y={getY(level) + 4}
                textAnchor="end"
                className="text-[10px] fill-muted-foreground font-mono"
              >
                {level}%
              </text>
            </g>
          ))}

          {/* Shaded Target Band (35% - 50%) */}
          <rect
            x={padding.left}
            y={targetBandTop}
            width={chartWidth}
            height={targetBandHeight}
            fill="hsl(var(--primary))"
            fillOpacity="0.08"
            rx="4"
          />

          <line
            x1={padding.left}
            y1={targetBandTop}
            x2={width - padding.right}
            y2={targetBandTop}
            stroke="hsl(var(--primary))"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            strokeOpacity="0.4"
          />
          <line
            x1={padding.left}
            y1={targetBandBottom}
            x2={width - padding.right}
            y2={targetBandBottom}
            stroke="hsl(var(--primary))"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            strokeOpacity="0.4"
          />

          {/* Target band label */}
          <text
            x={width - padding.right - 8}
            y={targetBandTop + 14}
            textAnchor="end"
            className="text-[10px] font-semibold fill-primary/80"
          >
            Target band: 35% – 50%
          </text>
          <text
            x={width - padding.right - 8}
            y={targetBandTop + 26}
            textAnchor="end"
            className="text-[9px] fill-muted-foreground italic"
          >
            [placeholder, to be sourced]
          </text>

          {/* Watering Event Marker at 06:12 */}
          {wateredIdx !== -1 && (
            <g>
              <line
                x1={getX(wateredIdx, series.length)}
                y1={padding.top}
                x2={getX(wateredIdx, series.length)}
                y2={height - padding.bottom}
                stroke="hsl(var(--primary))"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              {/* Badge for watering */}
              <g transform={`translate(${getX(wateredIdx, series.length) - 48}, ${padding.top + 2})`}>
                <rect
                  width="96"
                  height="22"
                  rx="6"
                  fill="hsl(var(--card))"
                  stroke="hsl(var(--primary))"
                  strokeWidth="1"
                  className="drop-shadow-sm"
                />
                <text
                  x="48"
                  y="14"
                  textAnchor="middle"
                  className="text-[10px] font-semibold fill-primary"
                >
                  💧 Watered 110 ml
                </text>
              </g>
            </g>
          )}

          {/* Flagged Anomaly Marker at 13:05 */}
          {flaggedIdx !== -1 && (
            <g>
              <line
                x1={getX(flaggedIdx, series.length)}
                y1={padding.top + 24}
                x2={getX(flaggedIdx, series.length)}
                y2={height - padding.bottom}
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
              <g transform={`translate(${getX(flaggedIdx, series.length) - 52}, ${padding.top + 4})`}>
                <rect
                  width="104"
                  height="22"
                  rx="6"
                  fill="hsl(var(--card))"
                  stroke="#f59e0b"
                  strokeWidth="1"
                  className="drop-shadow-sm"
                />
                <text
                  x="52"
                  y="14"
                  textAnchor="middle"
                  className="text-[9.5px] font-bold fill-amber-700 dark:fill-amber-400"
                >
                  ⚠ Reading flagged
                </text>
              </g>
            </g>
          )}

          {/* Recorded Data Path */}
          <path
            d={recordedPath}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Forecast Path (dashed, labelled COMPUTED) */}
          <path
            d={forecastPath}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="5 5"
            strokeOpacity="0.75"
          />

          {/* Forecast Label Box */}
          <g transform={`translate(${getX(series.length - 3, series.length) - 30}, ${getY(36) - 24})`}>
            <rect
              width="88"
              height="20"
              rx="4"
              fill="hsl(var(--card))"
              stroke="hsl(var(--border))"
              strokeWidth="1"
            />
            <text
              x="44"
              y="13"
              textAnchor="middle"
              className="text-[9.5px] font-semibold fill-muted-foreground"
            >
              Forecast (COMPUTED)
            </text>
          </g>

          {/* Data Points */}
          {series.map((p, idx) => {
            const cx = getX(idx, series.length);
            const cy = getY(p.moisture);

            if (p.flagged) {
              return (
                <g
                  key={p.time}
                  className="cursor-pointer"
                  onMouseEnter={() =>
                    setHoveredPoint({
                      time: p.time,
                      moisture: p.moisture,
                      note: 'Anomaly: jumped 18 points in 2s (Ignored by logic)',
                      flagged: true,
                    })
                  }
                  onMouseLeave={() => setHoveredPoint(null)}
                >
                  <circle cx={cx} cy={cy} r="6" fill="#f59e0b" opacity="0.3" className="animate-ping" />
                  <circle cx={cx} cy={cy} r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
                </g>
              );
            }

            if (p.watered) {
              return (
                <g
                  key={p.time}
                  className="cursor-pointer"
                  onMouseEnter={() =>
                    setHoveredPoint({
                      time: p.time,
                      moisture: p.moisture,
                      note: 'Irrigation executed: 110 ml',
                      watered: true,
                      wateredAmount: 110,
                    })
                  }
                  onMouseLeave={() => setHoveredPoint(null)}
                >
                  <circle cx={cx} cy={cy} r="6" fill="hsl(var(--primary))" opacity="0.4" />
                  <circle cx={cx} cy={cy} r="5" fill="hsl(var(--primary))" stroke="#ffffff" strokeWidth="1.5" />
                </g>
              );
            }

            return (
              <circle
                key={p.time}
                cx={cx}
                cy={cy}
                r={p.forecast ? 3 : 3.5}
                fill={p.forecast ? 'hsl(var(--muted-foreground))' : 'hsl(var(--primary))'}
                stroke="hsl(var(--background))"
                strokeWidth="1"
                className="cursor-pointer hover:scale-150 transition-transform"
                onMouseEnter={() =>
                  setHoveredPoint({
                    time: p.time,
                    moisture: p.moisture,
                    forecast: p.forecast,
                  })
                }
                onMouseLeave={() => setHoveredPoint(null)}
              />
            );
          })}

          {/* X Axis Time Labels */}
          {series.map((p, idx) => {
            // Label every other point or key times
            if (idx % 3 !== 0 && idx !== series.length - 1) return null;
            return (
              <text
                key={`label-${p.time}`}
                x={getX(idx, series.length)}
                y={height - 12}
                textAnchor="middle"
                className="text-[10px] fill-muted-foreground font-mono"
              >
                {p.time}
              </text>
            );
          })}
        </svg>

        {/* Hover detail tooltip */}
        {hoveredPoint && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-3 py-1.5 rounded-lg shadow-lg pointer-events-none z-20 flex items-center gap-2">
            <span className="font-mono text-secondary">{hoveredPoint.time}</span>
            <span>{hoveredPoint.moisture.toFixed(1)}%</span>
            {hoveredPoint.flagged && (
              <span className="text-amber-400 font-medium">({hoveredPoint.note})</span>
            )}
            {hoveredPoint.watered && (
              <span className="text-secondary font-medium">(💧 110 ml applied)</span>
            )}
            {hoveredPoint.forecast && (
              <span className="text-background/70">(Projected)</span>
            )}
          </div>
        )}
      </div>

      {/* Chart Footer Legend / Annotations */}
      <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-5 bg-primary/20 border border-primary/40 rounded-sm inline-block" />
            <span>Target Band (35% – 50%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-5 bg-primary inline-block" />
            <span>Recorded Reading (SIMULATED)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-5 border-t-2 border-dashed border-primary inline-block" />
            <span>Forecast Curve (COMPUTED)</span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-medium">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Flagged Spike at 13:05</span>
          </div>
          <div className="flex items-center gap-1.5 text-primary font-medium">
            <Droplets className="h-3.5 w-3.5" />
            <span>Watering at 06:12 (110 ml)</span>
          </div>
        </div>

        <span className="text-[11px] text-muted-foreground/80 italic">
          Target values sourced from placeholder crop profile
        </span>
      </div>
    </div>
  );
};
