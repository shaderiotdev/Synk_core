import React, { useState } from 'react';
import {
  WifiOff,
  CloudSun,
  BatteryCharging,
  Gauge,
  CalendarClock,
  Sun,
  Smartphone,
} from 'lucide-react';
import { cn } from '../lib/utils';

const CAPABILITIES = [
  {
    id: 'offline',
    title: 'Offline Operation',
    icon: WifiOff,
    short: 'Keeps watering when the network drops.',
    body: 'Schedules, sensor logic and the latest forecast live on the controller. If connectivity fails, irrigation continues exactly as planned and syncs history once you are back online.',
  },
  {
    id: 'weather',
    title: 'Weather Intelligence',
    icon: CloudSun,
    short: 'Skips watering before rain arrives.',
    body: 'LINN downloads local forecasts in advance and adjusts run times automatically — deferring cycles ahead of rainfall and extending them through heat waves.',
  },
  {
    id: 'battery',
    title: 'Battery Backup',
    icon: BatteryCharging,
    short: 'Rides through power outages.',
    body: 'An onboard reserve keeps the controller, clock and sensor readings alive during outages so no cycle is missed and no schedule is lost.',
  },
  {
    id: 'industrial',
    title: 'Industrial 24V Design',
    icon: Gauge,
    short: 'Standard valves, farm-grade build.',
    body: '24V AC solenoid outputs, protected terminals and a sealed enclosure make LINN a drop-in upgrade for existing agricultural and greenhouse infrastructure.',
  },
  {
    id: 'scheduler',
    title: 'Local Scheduler',
    icon: CalendarClock,
    short: 'Runs on the device, not the cloud.',
    body: 'Zone-by-zone programs execute locally with soil-moisture thresholds as guardrails, so watering is driven by real conditions rather than a fixed clock.',
  },
  {
    id: 'solar',
    title: 'Future Solar Ready',
    icon: Sun,
    short: 'Built for off-grid deployment.',
    body: 'Low idle draw and a solar input path let LINN operate in remote fields where mains power is unreliable or unavailable.',
  },
  {
    id: 'remote',
    title: 'Remote Monitoring',
    icon: Smartphone,
    short: 'Every zone, in your pocket.',
    body: 'Live moisture, pump state, tank level and alerts stream to the dashboard and mobile app the moment a connection is available.',
  },
];

export const CapabilitiesGrid: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>('offline');

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">
            Capabilities
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            Engineered for real growing conditions.
          </h2>
          <p className="text-lg text-muted-foreground">
            Select a capability to see how it behaves in the field.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map(({ id, title, icon: Icon, short, body }, idx) => {
            const isActive = activeId === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveId(isActive ? null : id)}
                style={{ animationDelay: `${idx * 60}ms` }}
                className={cn(
                  'animate-fade-in text-left rounded-2xl border p-7 transition-all duration-500 cursor-pointer',
                  isActive
                    ? 'border-primary bg-primary/5 shadow-lg'
                    : 'border-border bg-background hover:border-primary/40 hover:-translate-y-1'
                )}
              >
                <div
                  className={cn(
                    'h-12 w-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-500',
                    isActive
                      ? 'bg-primary text-primary-foreground scale-105'
                      : 'bg-muted text-muted-foreground'
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-lg font-semibold mb-2 text-foreground">{title}</h3>
                <p className="text-sm text-muted-foreground">{short}</p>

                <div
                  className={cn(
                    'grid transition-all duration-500 ease-out',
                    isActive ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm leading-relaxed border-t border-border pt-4 text-foreground/80">
                      {body}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
