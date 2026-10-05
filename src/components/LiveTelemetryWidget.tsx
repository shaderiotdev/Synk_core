import React, { useState, useEffect } from 'react';
import { Waves, Droplets, CloudSun, WifiOff } from 'lucide-react';

const STATUS_ITEMS = [
  { icon: Waves, label: 'Pump Ready' },
  { icon: Droplets, label: 'Soil Moisture' },
  { icon: CloudSun, label: 'Weather Forecast Loaded' },
  { icon: WifiOff, label: 'Offline Mode Active' },
];

export const LiveTelemetryWidget: React.FC = () => {
  const [moisture, setMoisture] = useState(38);
  const [activeStatusIndex, setActiveStatusIndex] = useState(0);

  useEffect(() => {
    const statusInterval = setInterval(() => {
      setActiveStatusIndex((prev) => (prev + 1) % STATUS_ITEMS.length);
    }, 2200);

    const moistureInterval = setInterval(() => {
      setMoisture((prev) =>
        Math.min(42, Math.max(35, prev + (Math.random() > 0.5 ? 1 : -1)))
      );
    }, 3400);

    return () => {
      clearInterval(statusInterval);
      clearInterval(moistureInterval);
    };
  }, []);

  return (
    <div className="w-[16.5rem] rounded-2xl border border-border/70 bg-card/85 backdrop-blur-xl p-4 shadow-[0_24px_60px_-20px_hsl(var(--primary)/0.45)]">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          System Status
        </p>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-70 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
      </div>

      <ul className="space-y-2.5">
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
              className={`animate-fade-in-up flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition-all duration-500 ${
                isActive ? 'bg-primary/10' : 'bg-transparent'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full bg-primary transition-all duration-500 ${
                  isActive
                    ? 'scale-150 shadow-[0_0_10px_hsl(var(--primary))]'
                    : 'opacity-60'
                }`}
              />
              <Icon className="h-3.5 w-3.5 text-primary/80 flex-shrink-0" />
              <span className="text-[0.8rem] font-medium text-foreground leading-tight">
                {item.label}
              </span>
              {item.label === 'Soil Moisture' && (
                <span className="ml-auto text-[0.8rem] font-semibold text-primary tabular-nums transition-all duration-500">
                  {moisture}%
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-3 h-1 w-full rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-all duration-1000 ease-out"
          style={{ width: `${moisture * 2}%` }}
        />
      </div>
    </div>
  );
};
