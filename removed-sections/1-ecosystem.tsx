// REMOVED SECTION 1: ECOSYSTEM
// Heading: "One connected growing system."
// Eyebrow: "Ecosystem"
// Feature: "Simulate internet outage" interactive button
// Originally rendered as <EcosystemTopology /> in src/pages/Home.tsx
// Component source: src/components/EcosystemTopology.tsx

import React, { useState } from 'react';
import {
  Cpu,
  Wifi,
  Radio,
  Server,
  CloudRain,
  Database,
  Smartphone,
  Gauge,
  WifiOff,
  RefreshCw,
  Sliders,
  ShieldCheck,
  MonitorSmartphone,
  CheckCircle2,
} from 'lucide-react';
import { IconBadge } from '../src/components/IconBadge';

interface NodeData {
  id: string;
  label: string;
  sub: string;
  icon: React.ElementType;
  x: number;
  y: number;
  cloud?: boolean;
}

const NODES: NodeData[] = [
  { id: 'forecast', label: 'Weather Forecast', sub: '7-day rain budget', icon: CloudRain, x: 12, y: 26, cloud: true },
  { id: 'cloud', label: 'Cloud Intelligence', sub: 'Model & telemetry sync', icon: Server, x: 50, y: 16, cloud: true },
  { id: 'dashboard', label: 'Cloud Dashboard', sub: 'Fleet overview', icon: MonitorSmartphone, x: 88, y: 26, cloud: true },
  { id: 'controller', label: 'LINN Controller', sub: 'Local logic engine', icon: Cpu, x: 50, y: 55 },
  { id: 'sensor', label: 'Soil Sensor Node', sub: 'RS-485 Modbus', icon: Gauge, x: 18, y: 84 },
  { id: 'valves', label: 'Relay & 24V Valve', sub: 'Local execution', icon: Sliders, x: 50, y: 88 },
  { id: 'app', label: 'Field Mobile App', sub: 'Direct BLE link', icon: Smartphone, x: 82, y: 84 },
];

const CONNECTIONS = [
  { from: 'forecast', to: 'cloud', cloud: true },
  { from: 'dashboard', to: 'controller', cloud: true },
  { from: 'cloud', to: 'controller', cloud: true },
  { from: 'sensor', to: 'controller', cloud: false },
  { from: 'controller', to: 'valves', cloud: false },
  { from: 'app', to: 'controller', cloud: false },
];

export const EcosystemTopology: React.FC = () => {
  const [online, setOnline] = useState(true);

  return (
    <section className="py-24 md:py-32 bg-muted/20 border-b border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Ecosystem
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-6">
            One connected growing system.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            LINN coordinates weather forecasts, local sensors, relays and cloud
            dashboards. Even if the upstream link drops, the local loop continues
            running without disruption.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setOnline(!online)}
              className="nav-btn-interactive inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground cursor-pointer shadow-sm"
            >
              {online ? (
                <>
                  <WifiOff className="h-4 w-4 text-destructive" />
                  Simulate internet outage
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 text-primary animate-spin" />
                  Restore connection
                </>
              )}
            </button>
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold ${
                online
                  ? 'bg-primary/10 text-primary border border-primary/25'
                  : 'bg-[#A9B887] text-[#2E3D28] border border-dashed border-[#2E3D28]'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${online ? 'bg-primary' : 'bg-[#2E3D28] animate-pulse'}`} />
              {online ? 'Cloud synchronization active' : 'Offline local-first mode active'}
            </span>
          </div>
        </div>

        <div className="relative max-w-5xl mx-auto rounded-3xl border border-border bg-card p-6 md:p-12 shadow-sm overflow-hidden">
          {/* Background grid */}
          <div className="absolute inset-0 opacity-[0.03] [background-image:radial-gradient(hsl(var(--foreground))_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

          {/* Cloud border indicator */}
          <div
            className={`transition-all duration-700 rounded-2xl p-4 mb-8 border border-dashed ${
              online
                ? 'border-primary/40 bg-primary/[0.03]'
                : 'border-destructive/40 bg-destructive/[0.03]'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono text-muted-foreground mb-2">
              <span className="flex items-center gap-2">
                <Wifi className={`h-3.5 w-3.5 ${online ? 'text-primary' : 'text-destructive'}`} />
                UPSTREAM LAYER (CLOUD & WEATHER FUSION)
              </span>
              <span className={online ? 'text-primary font-semibold' : 'text-destructive font-semibold'}>
                {online ? 'LINK ACTIVE · LATENCY 42ms' : 'LINK DROPPED · FALLBACK ENGAGED'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {NODES.filter((n) => n.cloud).map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.id}
                    className={`rounded-xl border p-4 transition-all duration-500 ${
                      online
                        ? 'border-border bg-background shadow-xs'
                        : 'border-border/40 bg-background/40 opacity-40 grayscale'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <IconBadge icon={Icon} size="sm" active={online} />
                      <div>
                        <div className="text-sm font-semibold text-foreground">{node.label}</div>
                        <div className="text-xs text-muted-foreground">{node.sub}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Local Loop Section */}
          <div className="rounded-2xl border-2 border-primary/30 bg-primary/[0.02] p-5 md:p-6 relative">
            <div className="flex items-center justify-between text-xs font-mono text-primary font-semibold mb-4">
              <span className="flex items-center gap-2">
                <Radio className="h-3.5 w-3.5" />
                LOCAL AUTONOMOUS CONTROL LOOP (RS-485 + RELAYS)
              </span>
              <span className="bg-primary/10 px-2 py-0.5 rounded text-[10px] uppercase">
                100% Offline Resilience
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              {/* Controller Node - Featured */}
              <div className="md:col-span-2 rounded-2xl border border-primary bg-background p-5 shadow-md">
                <div className="flex items-start gap-4">
                  <IconBadge icon={Cpu} size="md" active={true} />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-foreground">LINN Controller Rev-B</span>
                      <span className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Runs onboard RTC schedules and closed-loop soil moisture evaluation.
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-[11px] text-primary font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      <span>{online ? 'Syncing audit log' : 'Holding local SQLite cache'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sensor Node */}
              <div className="rounded-xl border border-border bg-background p-4 shadow-xs">
                <div className="flex items-center gap-3">
                  <IconBadge icon={Gauge} size="sm" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">Soil Node</div>
                    <div className="text-xs text-muted-foreground">Direct probe bus</div>
                  </div>
                </div>
              </div>

              {/* Actuator Node */}
              <div className="rounded-xl border border-border bg-background p-4 shadow-xs">
                <div className="flex items-center gap-3">
                  <IconBadge icon={Sliders} size="sm" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">24V Solenoid</div>
                    <div className="text-xs text-muted-foreground">Fail-safe relay</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground pt-4 border-t border-border">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Guaranteed failsafe shutoff if wire disconnects
            </span>
            <span>Local schedules cached for 365 days without cellular link</span>
          </div>
        </div>
      </div>
    </section>
  );
};
