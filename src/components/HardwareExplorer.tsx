import React, { useState } from 'react';
import { Cpu, Droplets, Thermometer, Wind, Waves, Radio } from 'lucide-react';
import { IconBadge } from './IconBadge';
import { SourceTag } from './SourceTag';
import { type SourceType } from '../data/demoFixtures';

interface HotspotItem {
  id: string;
  icon: React.ElementType;
  label: string;
  status: string;
  tag: SourceType;
  desc: string;
  x: number;
  y: number;
}

const HOTSPOTS: HotspotItem[] = [
  {
    id: 'esp32',
    icon: Cpu,
    label: 'ESP32-S3 Controller Core',
    status: 'Prototype',
    tag: 'SIMULATED',
    desc: 'Runs the local sensor self-check, target-band comparison, pump timer guardrails, and SHA-256 event hashing directly on the device — online or offline.',
    x: 50,
    y: 36,
  },
  {
    id: 'moisture',
    icon: Droplets,
    label: 'Capacitive Soil Moisture Probe',
    status: 'Prototype',
    tag: 'SIMULATED',
    desc: 'Measures root-zone moisture continuously. Synk checks every reading for impossible jumps (like +18 points in 2 seconds) or disconnected wires before trusting it.',
    x: 24,
    y: 66,
  },
  {
    id: 'soil-temp',
    icon: Thermometer,
    label: 'DS18B20 Soil Temperature Probe',
    status: 'Prototype',
    tag: 'SIMULATED',
    desc: 'Tracks root-zone temperature alongside soil moisture so readings can be sanity-checked against thermal changes.',
    x: 38,
    y: 78,
  },
  {
    id: 'aht10',
    icon: Wind,
    label: 'AHT10 Air Temp & Humidity',
    status: 'Prototype',
    tag: 'SIMULATED',
    desc: 'Monitors ambient air temperature and relative humidity around the plant canopy.',
    x: 24,
    y: 28,
  },
  {
    id: 'pump',
    icon: Waves,
    label: 'Small Pump with Safety Limits',
    status: 'Designed',
    tag: 'SIMULATED',
    desc: 'Delivers water in measured runs governed by Designed safety limits: 60 s maximum run time, 10 min mandatory cooldown between runs, and a dry-run guard (Designed).',
    x: 76,
    y: 66,
  },
  {
    id: 'planned-io',
    icon: Radio,
    label: 'LoRa, Tank Level & Pump-Run Check',
    status: 'Planned',
    tag: 'AWAITING SENSOR',
    desc: 'Reserved expansion interfaces for a direct tank-level sensor, a hardware pump-run check to confirm water actually flowed, and LoRa radio for multi-node sites.',
    x: 76,
    y: 28,
  },
];

export const HardwareExplorer: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeHotspot = HOTSPOTS[selectedIndex];

  return (
    <section id="the-device" className="relative py-24 md:py-32 overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              The device
            </p>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
              Synk Core · Prototype
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
            What exists on the bench today — and what is planned next.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Synk Core is our single-pot prototype built around an ESP32-S3, a capacitive soil
            moisture probe, a DS18B20 soil temperature sensor, an AHT10 air temperature and
            humidity sensor, and a small pump with Designed safety limits. Nothing is deployed
            or sold yet.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          {/* Clean 3-Colour SVG Hardware Concept Diagram with Interactive Hotspots */}
          <div>
            <div className="relative rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-4 text-xs">
                <span className="font-semibold uppercase tracking-wider text-muted-foreground">
                  Synk Core Architecture Diagram
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#A9B887] text-[#2E3D28] font-semibold">
                  Concept · Prototype
                </span>
              </div>

              <div className="relative">
                <svg
                  viewBox="0 0 640 440"
                  className="w-full h-auto rounded-2xl border border-border bg-[#E8E9DF] select-none"
                  role="img"
                  aria-label="Synk Core prototype block diagram showing ESP32-S3, AHT10, capacitive soil moisture probe, DS18B20, pump with Designed limits, and planned LoRa and tank sensors"
                >
                  {/* Subtle Technical Grid */}
                  <defs>
                    <pattern id="hwGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="#2E3D28"
                        strokeOpacity="0.08"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="640" height="440" fill="url(#hwGrid)" />

                  {/* Wiring Paths */}
                  <g stroke="#2E3D28" strokeWidth="2.5" fill="none">
                    {/* AHT10 to Core */}
                    <path d="M 154 124 L 235 124 L 235 148" />
                    {/* Moisture to Core */}
                    <path d="M 154 290 L 235 290 L 235 220" />
                    {/* DS18B20 to Core */}
                    <path d="M 244 345 L 285 345 L 285 250" />
                    {/* Core to Pump */}
                    <path d="M 405 220 L 486 220 L 486 290" />
                  </g>
                  {/* Planned Dashed Wiring Path */}
                  <path
                    d="M 405 148 L 486 148 L 486 124"
                    fill="none"
                    stroke="#2E3D28"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />

                  {/* Central Synk Core Enclosure */}
                  <rect
                    x="220"
                    y="86"
                    width="200"
                    height="174"
                    rx="18"
                    fill="#2E3D28"
                    stroke="#2E3D28"
                    strokeWidth="3"
                  />
                  <rect
                    x="238"
                    y="104"
                    width="164"
                    height="94"
                    rx="10"
                    fill="#A9B887"
                  />
                  <text x="320" y="134" textAnchor="middle" fill="#2E3D28" className="text-[14px] font-bold">
                    SYNK CORE
                  </text>
                  <text x="320" y="154" textAnchor="middle" fill="#2E3D28" className="text-[11px] font-mono font-semibold">
                    ESP32-S3 Controller
                  </text>
                  <text x="320" y="176" textAnchor="middle" fill="#2E3D28" className="text-[10px]">
                    Local Checks · SHA-256 Log
                  </text>
                  <text x="320" y="232" textAnchor="middle" fill="#E8E9DF" className="text-[10.5px] font-mono">
                    USB-C Power &amp; Serial · Offline-First
                  </text>

                  {/* Left Top: AHT10 */}
                  <rect x="44" y="88" width="150" height="72" rx="12" fill="#EFF0E8" stroke="#2E3D28" strokeWidth="2" />
                  <text x="119" y="116" textAnchor="middle" fill="#2E3D28" className="text-[11.5px] font-bold">
                    AHT10 Sensor
                  </text>
                  <text x="119" y="134" textAnchor="middle" fill="#4E5D46" className="text-[10px]">
                    Air temp &amp; humidity
                  </text>
                  <text x="119" y="150" textAnchor="middle" fill="#2E3D28" className="text-[9px] font-mono font-semibold">
                    PROTOTYPE
                  </text>

                  {/* Left Bottom: Capacitive Soil Moisture */}
                  <rect x="44" y="254" width="150" height="76" rx="12" fill="#EFF0E8" stroke="#2E3D28" strokeWidth="2" />
                  <text x="119" y="282" textAnchor="middle" fill="#2E3D28" className="text-[11.5px] font-bold">
                    Soil Moisture Probe
                  </text>
                  <text x="119" y="300" textAnchor="middle" fill="#4E5D46" className="text-[10px]">
                    Capacitive root-zone
                  </text>
                  <text x="119" y="316" textAnchor="middle" fill="#2E3D28" className="text-[9px] font-mono font-semibold">
                    PROTOTYPE
                  </text>

                  {/* Bottom Center-Left: DS18B20 Soil Temp */}
                  <rect x="168" y="346" width="156" height="66" rx="12" fill="#EFF0E8" stroke="#2E3D28" strokeWidth="2" />
                  <text x="246" y="372" textAnchor="middle" fill="#2E3D28" className="text-[11.5px] font-bold">
                    DS18B20 Probe
                  </text>
                  <text x="246" y="389" textAnchor="middle" fill="#4E5D46" className="text-[10px]">
                    Soil temperature
                  </text>
                  <text x="246" y="403" textAnchor="middle" fill="#2E3D28" className="text-[9px] font-mono font-semibold">
                    PROTOTYPE
                  </text>

                  {/* Right Bottom: Small Pump with Safety Limits */}
                  <rect x="432" y="254" width="168" height="90" rx="12" fill="#A9B887" stroke="#2E3D28" strokeWidth="2" />
                  <text x="516" y="280" textAnchor="middle" fill="#2E3D28" className="text-[11.5px] font-bold">
                    Pump &amp; Safety Guard
                  </text>
                  <text x="516" y="298" textAnchor="middle" fill="#2E3D28" className="text-[10px]">
                    60 s max · 10 min cooldown
                  </text>
                  <text x="516" y="314" textAnchor="middle" fill="#2E3D28" className="text-[10px]">
                    Dry-run guard
                  </text>
                  <text x="516" y="332" textAnchor="middle" fill="#2E3D28" className="text-[9px] font-mono font-bold">
                    DESIGNED LIMITS
                  </text>

                  {/* Right Top: Planned Hardware (LoRa, Tank Level, Pump-Run Check) */}
                  <rect
                    x="432"
                    y="82"
                    width="168"
                    height="84"
                    rx="12"
                    fill="#E8E9DF"
                    stroke="#2E3D28"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                  <text x="516" y="108" textAnchor="middle" fill="#2E3D28" className="text-[11px] font-bold">
                    Planned Expansion
                  </text>
                  <text x="516" y="125" textAnchor="middle" fill="#4E5D46" className="text-[9.5px]">
                    LoRa · Tank-level sensor
                  </text>
                  <text x="516" y="140" textAnchor="middle" fill="#4E5D46" className="text-[9.5px]">
                    Pump-run check
                  </text>
                  <text x="516" y="156" textAnchor="middle" fill="#4E5D46" className="text-[9px] font-mono font-semibold">
                    PLANNED
                  </text>
                </svg>

                {/* Interactive Hotspot Pins */}
                {HOTSPOTS.map((hotspot, idx) => {
                  const isSelected = selectedIndex === idx;
                  return (
                    <button
                      key={hotspot.id}
                      type="button"
                      aria-label={hotspot.label}
                      aria-pressed={isSelected}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onFocus={() => setSelectedIndex(idx)}
                      onClick={() => setSelectedIndex(idx)}
                      style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none z-10 cursor-pointer"
                    >
                      <span className="relative flex h-7 w-7 items-center justify-center">
                        {isSelected && (
                          <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 animate-ping" />
                        )}
                        <span
                          className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                            isSelected
                              ? 'border-[#E8E9DF] bg-[#2E3D28] text-[#E8E9DF] scale-110 shadow-md'
                              : 'border-[#2E3D28] bg-[#A9B887] text-[#2E3D28] hover:scale-105'
                          }`}
                        >
                          <span className="text-[10px] font-bold font-mono">{idx + 1}</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-xs text-muted-foreground text-center">
                Illustration. Prototype photo to follow.
              </p>
            </div>
          </div>

          {/* Active Hotspot Info Card & Component Selector List */}
          <div>
            <div
              key={activeHotspot.id}
              className="animate-fade-in rounded-3xl border border-border bg-card p-8 shadow-sm mb-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <IconBadge icon={activeHotspot.icon} active={true} />
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {activeHotspot.label}
                    </h3>
                    <span className="text-xs font-medium text-primary">
                      Status: {activeHotspot.status}
                    </span>
                  </div>
                </div>
                <SourceTag type={activeHotspot.tag} />
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {activeHotspot.desc}
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 gap-px bg-border rounded-3xl overflow-hidden border border-border">
              {HOTSPOTS.map((hotspot, idx) => {
                const isSelected = selectedIndex === idx;
                const Icon = hotspot.icon;
                return (
                  <li key={hotspot.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onFocus={() => setSelectedIndex(idx)}
                      onClick={() => setSelectedIndex(idx)}
                      className={`group w-full h-full text-left px-5 py-4 flex items-center justify-between gap-3 transition-colors duration-300 cursor-pointer ${
                        isSelected ? 'bg-primary/10' : 'bg-card hover:bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <IconBadge icon={Icon} active={isSelected} size="sm" />
                        <div className="truncate">
                          <span className="text-sm font-medium text-foreground block truncate">
                            {hotspot.label}
                          </span>
                          <span className="text-[11px] text-muted-foreground">
                            {hotspot.status}
                          </span>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
