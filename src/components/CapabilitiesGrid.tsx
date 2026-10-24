import React, { useState } from 'react';
import {
  WifiOff,
  ShieldCheck,
  Waves,
  KeyRound,
  Droplets,
  Radio,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { IconBadge } from './IconBadge';
import { SourceTag } from './SourceTag';
import { type SourceType } from '../data/demoFixtures';

const CAPABILITIES: Array<{
  id: string;
  title: string;
  status: string;
  tag: SourceType;
  icon: React.ElementType;
  short: string;
  body: string;
}> = [
  {
    id: 'offline',
    title: 'Offline operation',
    status: 'Designed · Working in demo',
    tag: 'SIMULATED',
    icon: WifiOff,
    short: 'Decisions continue when the network drops.',
    body: 'Target bands, sensor sanity checks, and pump limits run on the ESP32-S3 controller itself. When offline, decisions continue and entries are queued locally to sync later.',
  },
  {
    id: 'self-check',
    title: 'Sensor self-check',
    status: 'Working in demo',
    tag: 'COMPUTED',
    icon: ShieldCheck,
    short: 'Checks every reading before trusting it.',
    body: 'Before watering, Synk checks whether a soil moisture reading is within physical bounds and whether it jumped faster than water can move through soil (e.g., +18 points in 2 seconds). Flagged readings hold the pump off.',
  },
  {
    id: 'pump-limits',
    title: 'Pump safety limits (Designed)',
    status: 'Designed',
    tag: 'SIMULATED',
    icon: Waves,
    short: '60 s maximum run, 10 min cooldown, dry-run guard (Designed).',
    body: 'Pump control is Designed with three guardrails: a 60 s maximum continuous run time, a 10 min mandatory cooldown between runs, and a dry-run guard (Designed) to prevent runaway watering.',
  },
  {
    id: 'tamper-log',
    title: 'Tamper-evident record',
    status: 'Working in demo',
    tag: 'COMPUTED',
    icon: KeyRound,
    short: 'SHA-256 fingerprint on every decision.',
    body: 'Each decision is written with its plain-language reason and a SHA-256 fingerprint, then bundled into a daily batch fingerprint so any altered entry is immediately detectable.',
  },
  {
    id: 'tank-flow',
    title: 'Tank-level & pump-run check',
    status: 'Planned',
    tag: 'AWAITING SENSOR',
    icon: Droplets,
    short: 'Direct reservoir sensing and flow confirmation.',
    body: 'Today tank level is computed from pump run duration. A direct tank-level sensor and a hardware pump-run check to confirm water actually flowed are Planned.',
  },
  {
    id: 'lora',
    title: 'LoRa multi-node link',
    status: 'Planned',
    tag: 'AWAITING SENSOR',
    icon: Radio,
    short: 'Long-range local radio for larger sites.',
    body: 'Planned LoRa connectivity links multiple pots, beds, or field plots without relying on Wi-Fi coverage across the growing area.',
  },
];

export const CapabilitiesGrid: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>('offline');

  return (
    <section id="built-for-the-field" className="py-24 md:py-32 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                Built for the field
              </p>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
                Designed
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6 text-foreground leading-tight">
              Designed around what goes wrong in real growing setups.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Probes get bumped, Wi-Fi drops, and pumps need hard limits. Instead of assuming
              ideal conditions, Synk is designed around local autonomy, sensor sanity checks,
              and explicit pump guardrails.
            </p>
            <p className="text-sm text-muted-foreground">
              Select any capability card below to see what is working in the demo today, what
              is Designed, and what hardware is Planned.
            </p>
          </div>

          {/* Clean 3-Colour SVG Field & Safety Concept Diagram */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-3 text-xs">
                <span className="font-semibold uppercase tracking-wider text-muted-foreground">
                  Safety &amp; Autonomy Guardrails
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#A9B887] text-[#2E3D28] font-semibold">
                  Concept · Designed
                </span>
              </div>

              <svg
                viewBox="0 0 600 280"
                className="w-full h-auto rounded-2xl border border-border bg-[#E8E9DF] select-none"
                role="img"
                aria-label="Concept diagram of Synk field guardrails: sensor self-check, Designed 60 s max pump run and 10 min cooldown, and offline SHA-256 log"
              >
                {/* Three Connected Guardrail Blocks */}
                <line x1="185" y1="130" x2="225" y2="130" stroke="#2E3D28" strokeWidth="2.5" />
                <line x1="375" y1="130" x2="415" y2="130" stroke="#2E3D28" strokeWidth="2.5" />

                {/* Block 1: Sensor Check */}
                <rect x="25" y="55" width="160" height="150" rx="14" fill="#EFF0E8" stroke="#2E3D28" strokeWidth="2" />
                <rect x="42" y="72" width="126" height="24" rx="6" fill="#A9B887" />
                <text x="105" y="88" textAnchor="middle" fill="#2E3D28" className="text-[10px] font-bold uppercase">
                  1. Sensor Self-Check
                </text>
                <text x="105" y="122" textAnchor="middle" fill="#2E3D28" className="text-[11px] font-semibold">
                  Bounds &amp; jump filter
                </text>
                <text x="105" y="142" textAnchor="middle" fill="#4E5D46" className="text-[9.5px]">
                  +18 pt jump in 2 s →
                </text>
                <text x="105" y="158" textAnchor="middle" fill="#2E3D28" className="text-[9.5px] font-bold">
                  Flagged &amp; held off
                </text>
                <text x="105" y="188" textAnchor="middle" fill="#4E5D46" className="text-[9px] font-mono">
                  WORKING IN DEMO
                </text>

                {/* Block 2: Pump Guardrails (Designed) */}
                <rect x="220" y="55" width="160" height="150" rx="14" fill="#2E3D28" stroke="#2E3D28" strokeWidth="2" />
                <rect x="237" y="72" width="126" height="24" rx="6" fill="#A9B887" />
                <text x="300" y="88" textAnchor="middle" fill="#2E3D28" className="text-[10px] font-bold uppercase">
                  2. Pump Limits
                </text>
                <text x="300" y="122" textAnchor="middle" fill="#E8E9DF" className="text-[11px] font-semibold">
                  60 s maximum run
                </text>
                <text x="300" y="142" textAnchor="middle" fill="#A9B887" className="text-[10.5px] font-semibold">
                  10 min cooldown
                </text>
                <text x="300" y="160" textAnchor="middle" fill="#E8E9DF" className="text-[10px]">
                  Dry-run guard
                </text>
                <text x="300" y="188" textAnchor="middle" fill="#A9B887" className="text-[9px] font-mono font-bold">
                  DESIGNED
                </text>

                {/* Block 3: Local Signed Log */}
                <rect x="415" y="55" width="160" height="150" rx="14" fill="#EFF0E8" stroke="#2E3D28" strokeWidth="2" />
                <rect x="432" y="72" width="126" height="24" rx="6" fill="#A9B887" />
                <text x="495" y="88" textAnchor="middle" fill="#2E3D28" className="text-[10px] font-bold uppercase">
                  3. Signed Record
                </text>
                <text x="495" y="122" textAnchor="middle" fill="#2E3D28" className="text-[11px] font-semibold">
                  SHA-256 per decision
                </text>
                <text x="495" y="142" textAnchor="middle" fill="#4E5D46" className="text-[9.5px]">
                  Saved offline locally
                </text>
                <text x="495" y="158" textAnchor="middle" fill="#2E3D28" className="text-[9.5px] font-bold">
                  Verifiable batch hash
                </text>
                <text x="495" y="188" textAnchor="middle" fill="#4E5D46" className="text-[9px] font-mono">
                  WORKING IN DEMO
                </text>

                <text x="300" y="248" textAnchor="middle" fill="#4E5D46" className="text-[10.5px] font-mono">
                  Illustration. Concept diagram of Synk Core local safety loop.
                </text>
              </svg>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map(({ id, title, status, tag, icon: Icon, short, body }, idx) => {
            const isActive = activeId === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveId(isActive ? null : id)}
                style={{ animationDelay: `${idx * 60}ms` }}
                className={cn(
                  'group animate-fade-in text-left rounded-2xl border p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between',
                  isActive
                    ? 'border-primary bg-primary/5 shadow-md'
                    : 'interactive-card border-border bg-card'
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <IconBadge icon={Icon} active={isActive} />
                    <SourceTag type={tag} />
                  </div>

                  <h3 className="text-lg font-semibold mb-1 text-foreground">{title}</h3>
                  <p className="text-xs font-medium text-primary mb-2">{status}</p>
                  <p className="text-sm text-muted-foreground">{short}</p>

                  <div
                    className={cn(
                      'grid transition-all duration-500 ease-out',
                      isActive ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm leading-relaxed border-t border-border pt-4 text-foreground/85">
                        {body}
                      </p>
                    </div>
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
