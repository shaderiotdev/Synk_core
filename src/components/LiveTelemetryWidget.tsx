import React, { useState, useEffect } from 'react';
import { Droplets, ShieldCheck, Clock, WifiOff } from 'lucide-react';
import { SourceTag } from './SourceTag';

const STATUS_ITEMS = [
  {
    icon: Droplets,
    label: 'Soil moisture',
    detail: '41.2% inside the band',
  },
  {
    icon: ShieldCheck,
    label: 'Sensors checked',
    detail: 'Trusted',
  },
  {
    icon: Clock,
    label: 'Last decision 09:40, no watering',
    detail: 'Logged',
  },
  {
    icon: WifiOff,
    label: 'Offline: decisions continue',
    detail: 'Local',
  },
];

export const LiveTelemetryWidget: React.FC = () => {
  const [activeStatusIndex, setActiveStatusIndex] = useState(0);

  useEffect(() => {
    const statusInterval = setInterval(() => {
      setActiveStatusIndex((prev) => (prev + 1) % STATUS_ITEMS.length);
    }, 2600);

    return () => {
      clearInterval(statusInterval);
    };
  }, []);

  return (
    <div className="w-full sm:w-[20.5rem] rounded-2xl border border-border/80 bg-card/92 backdrop-blur-xl p-4 shadow-[0_24px_60px_-20px_hsl(var(--primary)/0.45)]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Synk Core Status
        </p>
        <SourceTag type="SIMULATED" />
      </div>

      <ul className="space-y-2">
        {STATUS_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          const isActive = activeStatusIndex === idx;
          return (
            <li
              key={item.label}
              style={{
                animationDelay: `${200 + idx * 120}ms`,
                animationFillMode: 'backwards',
              }}
              className={`animate-fade-in-up flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 transition-all duration-500 ${
                isActive ? 'bg-primary/10' : 'bg-transparent'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full bg-primary transition-all duration-500 shrink-0 ${
                  isActive
                    ? 'scale-150 shadow-[0_0_10px_hsl(var(--primary))]'
                    : 'opacity-60'
                }`}
              />
              <Icon className="h-3.5 w-3.5 text-primary/80 shrink-0" />
              <span className="text-[0.78rem] font-medium text-foreground leading-tight">
                {item.label}
              </span>
              {idx === 0 && (
                <span className="ml-auto text-[0.75rem] font-semibold text-primary tabular-nums whitespace-nowrap">
                  {item.detail}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
        <span>Target band: 35% – 46%</span>
        <span className="font-mono font-semibold text-foreground">41.2%</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-all duration-1000 ease-out"
          style={{ width: '41.2%' }}
        />
      </div>
    </div>
  );
};
