import React, { useState, useEffect } from 'react';
import {
  CloudSun,
  MonitorSmartphone,
  Smartphone,
  Cpu,
  Sprout,
  Waves,
  Droplets,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { cn } from '../lib/utils';

interface NodeItem {
  id: string;
  label: string;
  sub: string;
  icon: React.ElementType;
  x: number;
  y: number;
  cloud?: boolean;
}

const NODES: NodeItem[] = [
  { id: 'weather', label: 'Weather Cloud', sub: 'Forecast feed', icon: CloudSun, x: 50, y: 8, cloud: true },
  { id: 'dashboard', label: 'Cloud Dashboard', sub: 'Fleet overview', icon: MonitorSmartphone, x: 88, y: 26, cloud: true },
  { id: 'app', label: 'Mobile App', sub: 'Alerts & control', icon: Smartphone, x: 12, y: 26, cloud: true },
  { id: 'controller', label: 'LINN Controller', sub: 'Edge intelligence', icon: Cpu, x: 50, y: 48 },
  { id: 'sensors', label: 'Soil Sensors', sub: 'Moisture & temp', icon: Sprout, x: 16, y: 76 },
  { id: 'pump', label: 'Pump & Valves', sub: '24V outputs', icon: Waves, x: 50, y: 88 },
  { id: 'tank', label: 'Water Tank', sub: 'Level monitoring', icon: Droplets, x: 84, y: 76 },
];

const CONNECTIONS = [
  { from: 'weather', to: 'controller', cloud: true },
  { from: 'app', to: 'controller', cloud: true },
  { from: 'dashboard', to: 'controller', cloud: true },
  { from: 'sensors', to: 'controller' },
  { from: 'controller', to: 'pump' },
  { from: 'tank', to: 'pump' },
];

const findNode = (id: string) => NODES.find((node) => node.id === id)!;

export const EcosystemTopology: React.FC = () => {
  const [online, setOnline] = useState(true);
  const [pulseIndex, setPulseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseIndex((prev) => (prev + 1) % 4);
    }, 1600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">
              Ecosystem
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
              One connected growing system.
            </h2>
            <p className="text-lg text-muted-foreground">
              {online
                ? 'Forecasts, sensors, pumps and dashboards move as a single loop of environmental intelligence.'
                : 'Internet disconnected — LINN keeps irrigating locally using the last downloaded forecast and its onboard scheduler.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOnline((prev) => !prev)}
            className={cn(
              'inline-flex items-center justify-center rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors shrink-0',
              online
                ? 'border-border bg-background hover:bg-muted text-foreground'
                : 'border-primary bg-primary text-primary-foreground hover:bg-primary/90'
            )}
          >
            {online ? (
              <WifiOff className="mr-2 h-4 w-4" />
            ) : (
              <Wifi className="mr-2 h-4 w-4" />
            )}
            {online ? 'Simulate internet outage' : 'Restore connection'}
          </button>
        </div>

        <div
          className={cn(
            'relative rounded-3xl border p-4 md:p-8 transition-colors duration-700 overflow-hidden',
            online ? 'border-border bg-background' : 'border-primary/40 bg-primary/5'
          )}
        >
          <div className="relative w-full" style={{ paddingBottom: '72%' }}>
            {/* SVG Lines */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full pointer-events-none"
            >
              {CONNECTIONS.map((conn, idx) => {
                const source = findNode(conn.from);
                const target = findNode(conn.to);
                const isCloudDimmed = !online && conn.cloud;

                return (
                  <g key={idx}>
                    <line
                      x1={source.x}
                      y1={source.y}
                      x2={target.x}
                      y2={target.y}
                      stroke="hsl(var(--border))"
                      strokeWidth={0.4}
                      strokeDasharray={isCloudDimmed ? '1.5 1.5' : undefined}
                      className="transition-opacity duration-700"
                      opacity={isCloudDimmed ? 0.5 : 1}
                    />
                    {!isCloudDimmed && (
                      <line
                        x1={source.x}
                        y1={source.y}
                        x2={target.x}
                        y2={target.y}
                        stroke="hsl(var(--primary))"
                        strokeWidth={0.5}
                        strokeLinecap="round"
                        strokeDasharray="3 12"
                        className="animate-[linn-dash_2.4s_linear_infinite]"
                        style={{
                          animationDelay: `${idx * 0.25}s`,
                          filter: 'drop-shadow(0 0 2px hsl(var(--primary)/0.6))',
                        }}
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Nodes */}
            {NODES.map((node, idx) => {
              const isCloudDimmed = !online && node.cloud;
              const isPulsing = !isCloudDimmed && pulseIndex % 4 === idx % 4;
              const Icon = node.icon;

              return (
                <div
                  key={node.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-700"
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    opacity: isCloudDimmed ? 0.35 : 1,
                  }}
                >
                  <div className="flex flex-col items-center gap-2 text-center">
                    <div className="relative">
                      {isPulsing && (
                        <span className="absolute inset-0 rounded-2xl bg-primary/25 animate-ping" />
                      )}
                      <div
                        className={cn(
                          'relative h-11 w-11 md:h-14 md:w-14 rounded-2xl border flex items-center justify-center bg-background transition-all duration-500 shadow-sm',
                          node.id === 'controller'
                            ? 'border-primary bg-primary/10 text-primary scale-110 shadow-md ring-2 ring-primary/20'
                            : 'border-border text-foreground hover:border-primary/50'
                        )}
                      >
                        <Icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs md:text-sm font-semibold text-foreground whitespace-nowrap">
                        {node.label}
                      </p>
                      <p className="text-[10px] md:text-xs text-muted-foreground whitespace-nowrap hidden sm:block">
                        {node.sub}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
