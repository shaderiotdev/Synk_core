import React, { useState } from 'react';
import { Sprout, Droplets, Waves, Cpu, Radio, CheckCircle2, AlertTriangle } from 'lucide-react';
import { IconBadge } from './IconBadge';
import { SourceTag } from './SourceTag';
import { type SourceType } from '../data/demoFixtures';

type SceneMode = 'terrace' | 'farm';

interface TwinNode {
  id: string;
  label: string;
  role: string;
  status: string;
  tag: SourceType;
  reading: string;
  target: string;
  checkNote: string;
  lastDecision: string;
}

const TERRACE_NODES: Record<string, TwinNode> = {
  'pot-a': {
    id: 'pot-a',
    label: 'Pot A · Tomato (seedling)',
    role: 'Capacitive soil moisture + DS18B20 soil temp',
    status: 'Working in demo',
    tag: 'SIMULATED',
    reading: '41.8% moisture · 21.4°C soil',
    target: '35% – 50% band',
    checkNote: 'Trusted — steady curve after 13:05 spike was ignored',
    lastDecision: '13:20 · Automation resumed (Watered 110 ml at 06:12)',
  },
  'pot-b': {
    id: 'pot-b',
    label: 'Pot B · Basil (vegetative)',
    role: 'Capacitive soil moisture probe',
    status: 'Working in demo',
    tag: 'SIMULATED',
    reading: '44.0% moisture · 24.8°C air',
    target: '40% – 55% band',
    checkNote: 'Trusted — within physical range and rate-of-change limit',
    lastDecision: '09:40 · No watering (moisture inside 40% – 55% band)',
  },
  'pot-c': {
    id: 'pot-c',
    label: 'Pot C · Chilli (flowering)',
    role: 'Capacitive soil moisture probe',
    status: 'Working in demo',
    tag: 'SIMULATED',
    reading: '59.8% raw jump (Flagged)',
    target: '30% – 45% band',
    checkNote: 'Reading flagged — jumped +18 points in 2 s; held pump off',
    lastDecision: '13:05 · Held (unphysical jump ignored, pump kept off)',
  },
  tank: {
    id: 'tank',
    label: 'Terrace Reservoir · 5 L Tank',
    role: 'Volume estimated from pump run duration',
    status: 'Prototype · Sensor planned',
    tag: 'COMPUTED',
    reading: '84% (4,200 ml estimated)',
    target: 'Dry-run guard > 500 ml (Designed)',
    checkNote: 'Worked out from pumped volume; ultrasonic level sensor is AWAITING SENSOR',
    lastDecision: '06:12 · Subtracted 110 ml after 48 s pump run',
  },
  controller: {
    id: 'controller',
    label: 'Synk Core · ESP32-S3 Node',
    role: 'On-device scheduler, AHT10 climate & pump guardrails',
    status: 'Prototype',
    tag: 'SIMULATED',
    reading: '24.8°C air · 62.0% RH · Pump Idle',
    target: '60 s max run · 10 min cooldown (Designed)',
    checkNote: 'All 4 demo-day decisions signed with SHA-256 locally',
    lastDecision: '13:20 · Local chain valid (4 signed entries)',
  },
};

const FARM_NODES: Record<string, TwinNode> = {
  'plot-1': {
    id: 'plot-1',
    label: 'Plot 01 · Drip Bed North',
    role: 'Root-zone moisture + soil temperature node',
    status: 'Vision · Simulated twin',
    tag: 'SIMULATED',
    reading: '39.4% moisture · 22.1°C soil',
    target: '35% – 50% band',
    checkNote: 'Trusted — multi-depth probe check passed',
    lastDecision: '06:12 · Watered within Designed run & cooldown limits',
  },
  'plot-2': {
    id: 'plot-2',
    label: 'Plot 02 · Nursery Frame',
    role: 'Canopy AHT10 + root-zone capacitive probe',
    status: 'Vision · Simulated twin',
    tag: 'SIMULATED',
    reading: '46.2% moisture · 64.0% RH',
    target: '40% – 55% band',
    checkNote: 'Trusted — steady root-zone moisture',
    lastDecision: '09:40 · No watering (moisture inside target band)',
  },
  'plot-3': {
    id: 'plot-3',
    label: 'Plot 03 · Orchard Row East',
    role: 'Planned LoRa field node',
    status: 'Planned',
    tag: 'AWAITING SENSOR',
    reading: 'Awaiting LoRa field node',
    target: '30% – 45% band (Designed)',
    checkNote: 'Slot reserved for long-range LoRa soil & flow node',
    lastDecision: 'No decision — awaiting field sensor connection',
  },
  'farm-tank': {
    id: 'farm-tank',
    label: 'Header Tank & Pump Manifold',
    role: 'Calculated balance + planned level & pump-run sensor',
    status: 'Designed · Sensor planned',
    tag: 'COMPUTED',
    reading: '78% estimated reserve',
    target: '60 s max run · 10 min cooldown · dry-run guard (Designed)',
    checkNote: 'Volume computed from run times; direct level & flow check AWAITING SENSOR',
    lastDecision: 'Pump Idle · Cooldown & dry-run guard active (Designed)',
  },
};

export const SynkTwinSection: React.FC = () => {
  const [scene, setScene] = useState<SceneMode>('terrace');
  const [selectedTerraceId, setSelectedTerraceId] = useState<string>('pot-a');
  const [selectedFarmId, setSelectedFarmId] = useState<string>('plot-1');

  const activeNode =
    scene === 'terrace'
      ? TERRACE_NODES[selectedTerraceId] ?? TERRACE_NODES['pot-a']
      : FARM_NODES[selectedFarmId] ?? FARM_NODES['plot-1'];

  const nodeList =
    scene === 'terrace' ? Object.values(TERRACE_NODES) : Object.values(FARM_NODES);

  const handleSelect = (id: string) => {
    if (scene === 'terrace') {
      setSelectedTerraceId(id);
    } else {
      setSelectedFarmId(id);
    }
  };

  return (
    <section id="synk-twin" className="py-24 md:py-32 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">
                Synk Twin
              </p>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
                Working in demo
              </span>
              <SourceTag type="SIMULATED" />
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              Every pot or plot, mapped to its own decisions.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Synk Twin pairs each physical plant, tank, and sensor with a live spatial view.
              Click any marker in the terrace or farm scene to inspect its sensor check, target
              band, and decision log.
            </p>
          </div>

          {/* Scene Switcher */}
          <div
            className="inline-flex p-1.5 rounded-2xl bg-card border border-border self-start lg:self-auto"
            role="tablist"
            aria-label="Synk Twin scene selector"
          >
            <button
              type="button"
              role="tab"
              aria-selected={scene === 'terrace'}
              onClick={() => setScene('terrace')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                scene === 'terrace'
                  ? 'bg-[#2E3D28] text-[#E8E9DF] shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Terrace scene (Synk Core / Home)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scene === 'farm'}
              onClick={() => setScene('farm')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                scene === 'farm'
                  ? 'bg-[#2E3D28] text-[#E8E9DF] shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Farm scene (Synk Grow / Field)
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Interactive 3-Colour SVG Spatial Twin Canvas */}
          <div className="lg:col-span-8 rounded-3xl border border-border bg-card p-4 md:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-border text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">
                  {scene === 'terrace'
                    ? 'Terrace Twin — 3 Pots, 5 L Reservoir & Synk Core Node'
                    : 'Farm Twin — Multi-Plot Layout, Header Tank & Planned LoRa Node'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <SourceTag type="SIMULATED" />
                <SourceTag type="COMPUTED" />
              </div>
            </div>

            {scene === 'terrace' ? (
              <svg
                viewBox="0 0 800 430"
                className="w-full h-auto rounded-2xl border border-border select-none"
                role="img"
                aria-label="Interactive Synk Twin terrace scene with clickable pots, water tank, and Synk Core controller"
              >
                {/* Sky & Background */}
                <rect x="0" y="0" width="800" height="270" fill="#E8E9DF" />
                <rect x="0" y="270" width="800" height="160" fill="#D5D8C8" />
                {/* Terrace Wall & Parapet */}
                <rect x="0" y="235" width="800" height="35" fill="#C6CAC0" />
                <line x1="0" y1="235" x2="800" y2="235" stroke="#2E3D28" strokeWidth="2" />
                <line x1="0" y1="270" x2="800" y2="270" stroke="#2E3D28" strokeWidth="1.5" strokeOpacity="0.4" />

                {/* Subtle Sun/Atmosphere Disc in Sage */}
                <circle cx="690" cy="74" r="38" fill="#A9B887" fillOpacity="0.45" stroke="#2E3D28" strokeWidth="1" strokeDasharray="3 3" />

                {/* Irrigation Tubing Lines (Animated Water Flow) */}
                <path
                  d="M 135 280 L 235 280 L 235 245"
                  fill="none"
                  stroke="#2E3D28"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M 235 280 L 645 280"
                  fill="none"
                  stroke="#2E3D28"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 235 280 L 645 280"
                  fill="none"
                  stroke="#A9B887"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                  className="animate-[synk-dash_2.4s_linear_infinite]"
                />
                <line x1="365" y1="280" x2="365" y2="255" stroke="#2E3D28" strokeWidth="3" />
                <line x1="505" y1="280" x2="505" y2="255" stroke="#2E3D28" strokeWidth="3" />
                <line x1="645" y1="280" x2="645" y2="255" stroke="#2E3D28" strokeWidth="3" />

                {/* WATER TANK (Clickable) */}
                <g
                  onClick={() => handleSelect('tank')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Inspect Terrace Water Tank"
                >
                  {/* Shadow */}
                  <ellipse cx="105" cy="340" rx="58" ry="12" fill="#2E3D28" fillOpacity="0.18" />
                  {/* Selected Outline */}
                  {selectedTerraceId === 'tank' && (
                    <rect
                      x="42"
                      y="132"
                      width="126"
                      height="210"
                      rx="16"
                      fill="none"
                      stroke="#2E3D28"
                      strokeWidth="3"
                      strokeDasharray="6 4"
                    />
                  )}
                  {/* Tank Shell */}
                  <rect
                    x="50"
                    y="140"
                    width="110"
                    height="194"
                    rx="12"
                    fill="#E8E9DF"
                    stroke="#2E3D28"
                    strokeWidth="2.5"
                  />
                  {/* Water Body (84% level — reads as water via wave crest, highlight lines & bubbles) */}
                  <path
                    d="M 53 176 Q 78 170, 105 176 T 157 176 L 157 331 L 53 331 Z"
                    fill="#A9B887"
                    fillOpacity="0.78"
                  />
                  <path
                    d="M 53 176 Q 78 170, 105 176 T 157 176"
                    fill="none"
                    stroke="#2E3D28"
                    strokeWidth="2"
                  />
                  {/* Water surface ripples & vertical reflection highlight */}
                  <line x1="66" y1="192" x2="112" y2="192" stroke="#E8E9DF" strokeWidth="2" strokeLinecap="round" />
                  <line x1="82" y1="208" x2="138" y2="208" stroke="#E8E9DF" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="62" y1="186" x2="62" y2="318" stroke="#E8E9DF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
                  {/* Tank Label Badge */}
                  <rect x="60" y="236" width="90" height="38" rx="6" fill="#2E3D28" />
                  <text x="105" y="253" textAnchor="middle" fill="#E8E9DF" className="text-[11px] font-bold">
                    TANK · 84%
                  </text>
                  <text x="105" y="267" textAnchor="middle" fill="#A9B887" className="text-[9px] font-mono">
                    COMPUTED
                  </text>
                </g>

                {/* SYNK CORE CONTROLLER (Clickable) */}
                <g
                  onClick={() => handleSelect('controller')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Inspect Synk Core Controller"
                >
                  {selectedTerraceId === 'controller' && (
                    <rect
                      x="187"
                      y="157"
                      width="96"
                      height="112"
                      rx="14"
                      fill="none"
                      stroke="#2E3D28"
                      strokeWidth="3"
                      strokeDasharray="6 4"
                    />
                  )}
                  <rect
                    x="195"
                    y="165"
                    width="80"
                    height="96"
                    rx="10"
                    fill="#2E3D28"
                    stroke="#A9B887"
                    strokeWidth="2"
                  />
                  <rect x="207" y="177" width="56" height="28" rx="4" fill="#A9B887" />
                  <text x="235" y="195" textAnchor="middle" fill="#2E3D28" className="text-[10px] font-bold font-mono">
                    ESP32-S3
                  </text>
                  <text x="235" y="224" textAnchor="middle" fill="#E8E9DF" className="text-[10px] font-semibold">
                    Synk Core
                  </text>
                  <text x="235" y="238" textAnchor="middle" fill="#A9B887" className="text-[8.5px] font-mono">
                    PROTOTYPE
                  </text>
                </g>

                {/* THREE TERRACE POTS (Pot A, Pot B, Pot C) */}
                {[
                  { id: 'pot-a', x: 365, name: 'Pot A · Tomato', val: '41.8%', flagged: false },
                  { id: 'pot-b', x: 505, name: 'Pot B · Basil', val: '44.0%', flagged: false },
                  { id: 'pot-c', x: 645, name: 'Pot C · Chilli', val: 'Flagged', flagged: true },
                ].map((pot) => {
                  const isSelected = selectedTerraceId === pot.id;
                  return (
                    <g
                      key={pot.id}
                      onClick={() => handleSelect(pot.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${pot.name}`}
                    >
                      {/* Shadow */}
                      <ellipse cx={pot.x} cy="340" rx="52" ry="11" fill="#2E3D28" fillOpacity="0.18" />

                      {/* Selected Outline */}
                      {isSelected && (
                        <rect
                          x={pot.x - 58}
                          y="120"
                          width="116"
                          height="226"
                          rx="16"
                          fill="none"
                          stroke="#2E3D28"
                          strokeWidth="3"
                          strokeDasharray="6 4"
                        />
                      )}

                      {/* Plant Stem & Leaves */}
                      <line x1={pot.x} y1="230" x2={pot.x} y2="155" stroke="#2E3D28" strokeWidth="3.5" strokeLinecap="round" />
                      <path
                        d={`M ${pot.x} 195 C ${pot.x - 32} 185, ${pot.x - 36} 160, ${pot.x - 10} 165 Z`}
                        fill="#A9B887"
                        stroke="#2E3D28"
                        strokeWidth="2"
                      />
                      <path
                        d={`M ${pot.x} 180 C ${pot.x + 32} 170, ${pot.x + 36} 145, ${pot.x + 10} 150 Z`}
                        fill="#2E3D28"
                        stroke="#2E3D28"
                        strokeWidth="1.5"
                      />
                      <circle cx={pot.x} cy="150" r="8" fill="#A9B887" stroke="#2E3D28" strokeWidth="2" />

                      {/* Pot Body */}
                      <polygon
                        points={`${pot.x - 44},230 ${pot.x + 44},230 ${pot.x + 34},332 ${pot.x - 34},332`}
                        fill="#DFE1D4"
                        stroke="#2E3D28"
                        strokeWidth="2.5"
                      />
                      {/* Soil Band */}
                      <rect
                        x={pot.x - 42}
                        y="230"
                        width="84"
                        height="16"
                        rx="3"
                        fill="#2E3D28"
                      />

                      {/* Sensor Marker Pin */}
                      <line x1={pot.x + 18} y1="210" x2={pot.x + 18} y2="275" stroke="#2E3D28" strokeWidth="2.5" />
                      <circle
                        cx={pot.x + 18}
                        cy="208"
                        r="9"
                        fill={pot.flagged ? '#A9B887' : '#2E3D28'}
                        stroke="#2E3D28"
                        strokeWidth="2"
                        strokeDasharray={pot.flagged ? '3 2' : undefined}
                      />

                      {/* Reading Pill on Pot */}
                      <rect
                        x={pot.x - 38}
                        y="265"
                        width="76"
                        height="42"
                        rx="6"
                        fill={pot.flagged ? '#A9B887' : '#2E3D28'}
                        stroke="#2E3D28"
                        strokeWidth="1.5"
                        strokeDasharray={pot.flagged ? '4 2' : undefined}
                      />
                      <text
                        x={pot.x}
                        y="283"
                        textAnchor="middle"
                        fill={pot.flagged ? '#2E3D28' : '#E8E9DF'}
                        className="text-[11px] font-bold font-mono"
                      >
                        {pot.val}
                      </text>
                      <text
                        x={pot.x}
                        y="298"
                        textAnchor="middle"
                        fill={pot.flagged ? '#2E3D28' : '#A9B887'}
                        className="text-[8.5px] font-semibold uppercase"
                      >
                        {pot.id.toUpperCase()}
                      </text>
                    </g>
                  );
                })}

                {/* Bottom Legend Bar inside SVG */}
                <rect x="24" y="370" width="752" height="42" rx="10" fill="#E8E9DF" stroke="#2E3D28" strokeWidth="1.5" />
                <text x="44" y="395" fill="#2E3D28" className="text-[11px] font-semibold">
                  Click any pot, sensor pin, controller, or water tank to inspect its live check &amp; source tag.
                </text>
                <text x="756" y="395" textAnchor="end" fill="#4E5D46" className="text-[11px] font-mono">
                  3-Colour Spatial Twin · SIMULATED
                </text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 800 430"
                className="w-full h-auto rounded-2xl border border-border select-none"
                role="img"
                aria-label="Interactive Synk Twin farm scene with clickable field plots and header tank"
              >
                {/* Sky & Horizon */}
                <rect x="0" y="0" width="800" height="145" fill="#E8E9DF" />
                {/* Distant Hills in Olive/Sage Lightness Steps */}
                <path d="M 0 145 Q 190 90, 410 135 T 800 115 L 800 145 Z" fill="#C6CAC0" />
                <rect x="0" y="145" width="800" height="285" fill="#D5D8C8" />

                {/* Main Irrigation Distribution Line */}
                <path
                  d="M 175 245 L 720 245"
                  fill="none"
                  stroke="#2E3D28"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M 175 245 L 520 245"
                  fill="none"
                  stroke="#A9B887"
                  strokeWidth="2.5"
                  strokeDasharray="8 8"
                  className="animate-[synk-dash_2.4s_linear_infinite]"
                />

                {/* FARM HEADER TANK (Clickable) */}
                <g
                  onClick={() => handleSelect('farm-tank')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Inspect Farm Header Tank"
                >
                  {selectedFarmId === 'farm-tank' && (
                    <rect
                      x="34"
                      y="152"
                      width="148"
                      height="186"
                      rx="14"
                      fill="none"
                      stroke="#2E3D28"
                      strokeWidth="3"
                      strokeDasharray="6 4"
                    />
                  )}
                  <rect
                    x="44"
                    y="162"
                    width="128"
                    height="166"
                    rx="10"
                    fill="#E8E9DF"
                    stroke="#2E3D28"
                    strokeWidth="2.5"
                  />
                  {/* Water fill */}
                  <path
                    d="M 47 202 Q 78 195, 108 202 T 169 202 L 169 325 L 47 325 Z"
                    fill="#A9B887"
                    fillOpacity="0.8"
                  />
                  <path d="M 47 202 Q 78 195, 108 202 T 169 202" fill="none" stroke="#2E3D28" strokeWidth="2" />
                  <line x1="64" y1="220" x2="132" y2="220" stroke="#E8E9DF" strokeWidth="2" strokeLinecap="round" />
                  <rect x="56" y="246" width="104" height="44" rx="6" fill="#2E3D28" />
                  <text x="108" y="264" textAnchor="middle" fill="#E8E9DF" className="text-[11px] font-bold">
                    HEADER TANK
                  </text>
                  <text x="108" y="280" textAnchor="middle" fill="#A9B887" className="text-[9.5px] font-mono">
                    78% · COMPUTED
                  </text>
                </g>

                {/* THREE FIELD PLOTS */}
                {[
                  { id: 'plot-1', x: 225, title: 'Plot 01 · Drip Bed', sub: '39.4% · SIMULATED', awaiting: false },
                  { id: 'plot-2', x: 410, title: 'Plot 02 · Nursery', sub: '46.2% · SIMULATED', awaiting: false },
                  { id: 'plot-3', x: 595, title: 'Plot 03 · Orchard', sub: 'AWAITING SENSOR', awaiting: true },
                ].map((plot) => {
                  const isSelected = selectedFarmId === plot.id;
                  return (
                    <g
                      key={plot.id}
                      onClick={() => handleSelect(plot.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${plot.title}`}
                    >
                      {isSelected && (
                        <rect
                          x={plot.x - 8}
                          y="154"
                          width="176"
                          height="184"
                          rx="14"
                          fill="none"
                          stroke="#2E3D28"
                          strokeWidth="3"
                          strokeDasharray="6 4"
                        />
                      )}
                      <rect
                        x={plot.x}
                        y="162"
                        width="160"
                        height="168"
                        rx="10"
                        fill={plot.awaiting ? '#E8E9DF' : '#A9B887'}
                        fillOpacity={plot.awaiting ? '0.75' : '0.45'}
                        stroke="#2E3D28"
                        strokeWidth="2"
                        strokeDasharray={plot.awaiting ? '4 4' : undefined}
                      />
                      {/* Crop rows */}
                      {[190, 218, 246].map((ry) => (
                        <g key={ry}>
                          <line
                            x1={plot.x + 18}
                            y1={ry}
                            x2={plot.x + 142}
                            y2={ry}
                            stroke="#2E3D28"
                            strokeWidth="2"
                            strokeOpacity="0.55"
                          />
                          {[34, 66, 98, 126].map((cx) => (
                            <circle
                              key={cx}
                              cx={plot.x + cx}
                              cy={ry}
                              r="5"
                              fill={plot.awaiting ? '#C6CAC0' : '#2E3D28'}
                            />
                          ))}
                        </g>
                      ))}
                      {/* Plot Label Box */}
                      <rect
                        x={plot.x + 12}
                        y="272"
                        width="136"
                        height="44"
                        rx="6"
                        fill="#2E3D28"
                      />
                      <text
                        x={plot.x + 80}
                        y="290"
                        textAnchor="middle"
                        fill="#E8E9DF"
                        className="text-[10.5px] font-bold"
                      >
                        {plot.title}
                      </text>
                      <text
                        x={plot.x + 80}
                        y="306"
                        textAnchor="middle"
                        fill="#A9B887"
                        className="text-[9px] font-mono"
                      >
                        {plot.sub}
                      </text>
                    </g>
                  );
                })}

                <rect x="24" y="370" width="752" height="42" rx="10" fill="#E8E9DF" stroke="#2E3D28" strokeWidth="1.5" />
                <text x="44" y="395" fill="#2E3D28" className="text-[11px] font-semibold">
                  Farm Twin (Vision / Planned LoRa multi-node view) — click any plot or header tank to inspect.
                </text>
                <text x="756" y="395" textAnchor="end" fill="#4E5D46" className="text-[11px] font-mono">
                  SIMULATED &amp; AWAITING SENSOR
                </text>
              </svg>
            )}
          </div>

          {/* Right Inspection Panel */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Selected Twin Node
                </span>
                <SourceTag type={activeNode.tag} />
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-1">
                {activeNode.label}
              </h3>
              <p className="text-xs text-muted-foreground mb-5">{activeNode.role}</p>

              <div className="space-y-3 text-sm border-t border-border pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-muted-foreground">Status</span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-foreground">
                    {activeNode.status}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-muted-foreground block mb-0.5">
                    Current reading
                  </span>
                  <span className="font-mono font-semibold text-foreground">
                    {activeNode.reading}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-muted-foreground block mb-0.5">
                    Target / Guardrail
                  </span>
                  <span className="text-xs font-medium text-foreground">
                    {activeNode.target}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-muted/50 border border-border">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground block mb-1">
                    Sensor self-check
                  </span>
                  <p className="text-xs text-foreground leading-relaxed">
                    {activeNode.checkNote}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-background border border-border">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground block mb-1">
                    Last logged decision
                  </span>
                  <p className="text-xs font-medium text-foreground leading-relaxed">
                    {activeNode.lastDecision}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Node Selector List */}
            <div className="rounded-3xl border border-border bg-card p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Jump to node
              </p>
              <div className="space-y-1.5">
                {nodeList.map((n) => {
                  const isCurrent = n.id === activeNode.id;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => handleSelect(n.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-primary text-primary-foreground font-semibold'
                          : 'bg-background hover:bg-muted text-foreground border border-border/60'
                      }`}
                    >
                      <span className="truncate">{n.label}</span>
                      <SourceTag type={n.tag} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
