import React, { useState } from 'react';
import {
  Droplets,
  ShieldCheck,
  Sliders,
  Gauge,
  KeyRound,
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  WifiOff,
} from 'lucide-react';
import { SourceTag } from '../../src/components/SourceTag';

type ScenarioId = 'hold' | 'water' | 'spike';

interface ScenarioData {
  id: ScenarioId;
  time: string;
  title: string;
  moisture: string;
  soilTemp: string;
  airTempRh: string;
  deltaRate: string;
  sanityStatus: string;
  bandRule: string;
  pumpAction: string;
  pumpLimitNote: string;
  reason: string;
  sha256: string;
  appSummary: string;
  isAnomaly?: boolean;
}

const SCENARIOS: Record<ScenarioId, ScenarioData> = {
  hold: {
    id: 'hold',
    time: '09:40',
    title: '09:40 · Hold inside band (41.2%)',
    moisture: '41.2%',
    soilTemp: '24.2 °C',
    airTempRh: '26.8 °C · 64% RH',
    deltaRate: '+0.3 pts/min',
    sanityStatus: 'Passed · Smooth change',
    bandRule: '41.2% is inside 35%–46% band',
    pumpAction: 'Pump OFF · Hold',
    pumpLimitNote: '60 s max · 10 min cooldown (Designed)',
    reason:
      'Soil moisture 41.2% is inside the 35%–46% target band; sensor check passed (+0.3 pts/min). No watering needed.',
    sha256: '8f4a2c19e0b7d314a6c82109f5e3b772c4d1908a6b5e2f11c9a0d4e8b7123c90',
    appSummary: '09:40 · Hold (41.2%)',
  },
  water: {
    id: 'water',
    time: '14:20',
    title: '14:20 · Water below band (34.0%)',
    moisture: '34.0%',
    soilTemp: '25.8 °C',
    airTempRh: '29.1 °C · 54% RH',
    deltaRate: '-0.4 pts/min',
    sanityStatus: 'Passed · Gradual dry-down',
    bandRule: '34.0% is below 35% minimum',
    pumpAction: 'Water pulse · Guarded',
    pumpLimitNote: 'Capped at 60 s max · 10 min cooldown (Designed)',
    reason:
      'Soil moisture 34.0% fell below the 35% lower threshold; sensor self-check passed. Watering run started under Designed 60 s cap.',
    sha256: 'ef2c973b4a18d905c6e71230a4f8b912d3c6701e9a84b523f10c8e7d8d41a09b',
    appSummary: '14:20 · Water (34.0%)',
  },
  spike: {
    id: 'spike',
    time: '11:05',
    title: '11:05 · Implausible jump held (+18%/min)',
    moisture: '59.2%',
    soilTemp: '24.7 °C',
    airTempRh: '27.5 °C · 60% RH',
    deltaRate: '+18.0 pts/min',
    sanityStatus: 'Flagged · Implausible jump',
    bandRule: 'Rule bypassed · Reading quarantined',
    pumpAction: 'Pump LOCKED · Hold',
    pumpLimitNote: 'Dry-run & fault guard active (Designed)',
    reason:
      'Moisture jumped +18.0 points in one minute without a pump run. Reading flagged as implausible; watering held and logged.',
    sha256: '3c91d04f7e28a615b9c04382d1f7e509a8b4216c7d30e914f5a2b8c6e1904d7a',
    appSummary: '11:05 · Held (Spike)',
    isAnomaly: true,
  },
};

interface PipelineNode {
  index: string;
  id: number;
  title: string;
  chip: string;
  sourceTag: 'SIMULATED' | 'COMPUTED';
  icon: React.ElementType;
  getPrimaryValue: (s: ScenarioData) => string;
  getSubValue: (s: ScenarioData) => string;
  detailHeading: string;
  getDetailBody: (s: ScenarioData) => string;
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    index: '01',
    id: 0,
    title: 'Root-Zone Probes',
    chip: 'Prototype',
    sourceTag: 'SIMULATED',
    icon: Droplets,
    getPrimaryValue: (s) => `${s.moisture} Soil`,
    getSubValue: (s) => `${s.soilTemp} · ${s.airTempRh}`,
    detailHeading: 'Capacitive soil moisture, DS18B20 & AHT10',
    getDetailBody: (s) =>
      `At ${s.time}, the capacitive probe reads ${s.moisture} soil moisture alongside ${s.soilTemp} root-zone temperature and ${s.airTempRh} ambient air. Capacitive sensing avoids the exposed-metal corrosion of resistive probes.`,
  },
  {
    index: '02',
    id: 1,
    title: 'Sensor Self-Check',
    chip: 'Working in demo',
    sourceTag: 'SIMULATED',
    icon: ShieldCheck,
    getPrimaryValue: (s) => s.deltaRate,
    getSubValue: (s) => s.sanityStatus,
    detailHeading: 'Plausibility & rate-of-change filter on ESP32-S3',
    getDetailBody: (s) =>
      `Before any rule is evaluated, Synk Core checks whether the reading is physically plausible (${s.deltaRate}). Status at ${s.time}: ${s.sanityStatus}.`,
  },
  {
    index: '03',
    id: 2,
    title: 'Target Band Rule',
    chip: 'Working in demo',
    sourceTag: 'SIMULATED',
    icon: Sliders,
    getPrimaryValue: () => '35% – 46% Band',
    getSubValue: (s) => s.bandRule,
    detailHeading: 'Readable threshold logic — no black box',
    getDetailBody: (s) =>
      `Decisions come from readable rules rather than opaque models. At ${s.time}: ${s.bandRule}. Every threshold comparison is stored with the decision.`,
  },
  {
    index: '04',
    id: 3,
    title: 'Pump Safety Guard',
    chip: 'Designed',
    sourceTag: 'SIMULATED',
    icon: Gauge,
    getPrimaryValue: (s) => s.pumpAction,
    getSubValue: (s) => s.pumpLimitNote,
    detailHeading: 'Hardware & firmware safety envelope (Designed)',
    getDetailBody: () =>
      `Even when watering is called for, the pump relay is governed by three Designed limits: a 60 s maximum single run, a mandatory 10 min cooldown so water can soak through the soil, and a dry-run guard if moisture does not respond.`,
  },
  {
    index: '05',
    id: 4,
    title: 'SHA-256 Record',
    chip: 'Working in demo',
    sourceTag: 'COMPUTED',
    icon: KeyRound,
    getPrimaryValue: (s) => `${s.sha256.slice(0, 10)}…`,
    getSubValue: () => 'Plain-language reason + hash',
    detailHeading: 'Tamper-evident local decision log',
    getDetailBody: (s) =>
      `The reading, rule, action, and timestamp at ${s.time} are written in plain language and hashed with SHA-256 (${s.sha256.slice(0, 16)}…). Changing a single digit changes the fingerprint.`,
  },
];

export const SynkHeroStage: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('hold');
  const [selectedNode, setSelectedNode] = useState<number>(0);

  const scenario = SCENARIOS[scenarioId];
  const activeNode = PIPELINE_NODES[selectedNode];

  return (
    <div className="relative w-full overflow-hidden rounded-[1.75rem] border border-[#2E3D28]/25 bg-[#2E3D28] text-[#E8E9DF] shadow-[0_32px_90px_-24px_rgba(46,61,40,0.45)]">
      {/* Architectural Field-Row & Isometric Grid Backdrop (Synk interpretation of the reference field canvas) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(125deg, rgba(169,184,135,0.22) 0px, rgba(169,184,135,0.22) 1px, transparent 1px, transparent 22px), radial-gradient(circle at 75% 25%, rgba(169,184,135,0.28), transparent 55%)',
        }}
      />

      {/* Top HUD Bar */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#A9B887]/20 bg-[#2E3D28]/90 px-5 py-4 md:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 dm-11 uppercase text-[#A9B887]">
            <span className="h-2 w-2 rounded-full bg-[#A9B887]" />
            Synk Core Field-to-Record Schematic
          </span>
          <span className="text-[#A9B887]/40">·</span>
          <span className="inline-flex items-center gap-1.5 dm-11 text-[#E8E9DF]/85">
            <WifiOff className="h-3.5 w-3.5 text-[#A9B887]" />
            ESP32-S3 Local Execution
          </span>
          <SourceTag type="SIMULATED" />
          <SourceTag type="COMPUTED" />
        </div>

        {/* Interactive Demo-Day Scenario Selector */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select simulated demo scenario">
          <span className="dm-11 uppercase text-[#A9B887]/80 mr-1.5">Scenario:</span>
          {(Object.keys(SCENARIOS) as ScenarioId[]).map((key) => {
            const item = SCENARIOS[key];
            const isSelected = scenarioId === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setScenarioId(key)}
                className={`dm-11 rounded-lg px-3 py-1.5 transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#A9B887] text-[#2E3D28] border-[#A9B887]'
                    : 'bg-[#2E3D28]/60 text-[#E8E9DF]/80 border-[#A9B887]/25 hover:border-[#A9B887]/60 hover:text-[#E8E9DF]'
                }`}
              >
                {item.time} · {key === 'hold' ? 'Hold (41.2%)' : key === 'water' ? 'Water (34.0%)' : 'Spike Held'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Center Wide-Span Schematic SVG + Interactive Pipeline */}
      <div className="relative z-10 px-5 pt-6 pb-5 md:px-8 md:pt-8">
        {/* Visual Hardware & Plant Schematic Canvas (3-colour SVG with App Planned outline & no cloud) */}
        <div className="mb-6 rounded-2xl border border-[#A9B887]/25 bg-[#E8E9DF] p-3 md:p-5 text-[#2E3D28]">
          <svg
            viewBox="0 0 1080 270"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Wide-span schematic of Synk Core connecting root-zone probes, ESP32-S3 self-check, target band rule, Designed pump guard, SHA-256 record, and a planned app view"
          >
            {/* Background & Soil Bench Horizon */}
            <rect x="0" y="0" width="1080" height="196" rx="12" fill="#E8E9DF" />
            <rect x="0" y="196" width="1080" height="74" fill="#D5D8C8" />
            <line x1="0" y1="196" x2="1080" y2="196" stroke="#2E3D28" strokeWidth="2" />

            {/* Subtle Diagonal Crop-Row Lines in Soil Layer */}
            <g stroke="#2E3D28" strokeWidth="1" opacity="0.16">
              <line x1="40" y1="196" x2="10" y2="270" />
              <line x1="120" y1="196" x2="90" y2="270" />
              <line x1="200" y1="196" x2="170" y2="270" />
              <line x1="280" y1="196" x2="250" y2="270" />
              <line x1="360" y1="196" x2="330" y2="270" />
              <line x1="440" y1="196" x2="410" y2="270" />
              <line x1="520" y1="196" x2="490" y2="270" />
              <line x1="600" y1="196" x2="570" y2="270" />
              <line x1="680" y1="196" x2="650" y2="270" />
              <line x1="760" y1="196" x2="730" y2="270" />
              <line x1="840" y1="196" x2="810" y2="270" />
              <line x1="920" y1="196" x2="890" y2="270" />
              <line x1="1000" y1="196" x2="970" y2="270" />
            </g>

            {/* STAGE 1: Potted Plant & Root-Zone Sensors (Left) */}
            <g
              onClick={() => setSelectedNode(0)}
              className="cursor-pointer"
            >
              <rect
                x="24"
                y="20"
                width="190"
                height="226"
                rx="14"
                fill={selectedNode === 0 ? '#A9B887' : 'transparent'}
                fillOpacity={selectedNode === 0 ? '0.22' : '0'}
                stroke="#2E3D28"
                strokeWidth={selectedNode === 0 ? '2.5' : '1.2'}
                strokeDasharray={selectedNode === 0 ? 'none' : '4 4'}
              />
              <text x="40" y="42" fill="#2E3D28" className="dm-11 uppercase">
                01 · ROOT ZONE
              </text>
              {/* Plant stem & leaves */}
              <line x1="118" y1="132" x2="118" y2="66" stroke="#2E3D28" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 118 104 C 86 96, 84 72, 110 76 Z" fill="#A9B887" stroke="#2E3D28" strokeWidth="2" />
              <path d="M 118 90 C 150 82, 152 58, 126 64 Z" fill="#2E3D28" />
              <circle cx="118" cy="60" r="6" fill="#A9B887" stroke="#2E3D28" strokeWidth="2" />
              {/* Pot */}
              <polygon points="74,132 162,132 150,196 86,196" fill="#EFF0E8" stroke="#2E3D28" strokeWidth="2.5" />
              <rect x="72" y="132" width="92" height="12" rx="3" fill="#2E3D28" />
              {/* Capacitive & DS18B20 Probes */}
              <line x1="102" y1="144" x2="102" y2="184" stroke="#2E3D28" strokeWidth="3" />
              <circle cx="102" cy="184" r="4.5" fill="#A9B887" stroke="#2E3D28" strokeWidth="1.5" />
              <line x1="134" y1="144" x2="134" y2="184" stroke="#2E3D28" strokeWidth="2.5" strokeDasharray="3 2" />
              <text x="118" y="220" textAnchor="middle" fill="#2E3D28" className="dm-16">
                {scenario.moisture}
              </text>
              <text x="118" y="236" textAnchor="middle" fill="#2E3D28" className="dm-11">
                {scenario.soilTemp} · SIMULATED
              </text>
            </g>

            {/* Wiring from Probes to Synk Core Controller */}
            <path d="M 214 115 L 266 115" fill="none" stroke="#2E3D28" strokeWidth="2.5" />
            <circle cx="240" cy="115" r="4" fill="#A9B887" stroke="#2E3D28" strokeWidth="1.5" />

            {/* STAGE 2 & 3: Synk Core ESP32-S3 Controller (Self-Check + Target Band) */}
            <g
              onClick={() => setSelectedNode(1)}
              className="cursor-pointer"
            >
              <rect
                x="266"
                y="24"
                width="236"
                height="160"
                rx="16"
                fill="#2E3D28"
                stroke="#2E3D28"
                strokeWidth="2.5"
              />
              <rect x="282" y="40" width="204" height="64" rx="8" fill="#A9B887" />
              <text x="384" y="64" textAnchor="middle" fill="#2E3D28" className="dm-16">
                SYNK CORE · ESP32-S3
              </text>
              <text x="384" y="86" textAnchor="middle" fill="#2E3D28" className="dm-11">
                {scenario.sanityStatus.toUpperCase()}
              </text>
              <text x="384" y="130" textAnchor="middle" fill="#E8E9DF" className="dm-11">
                BAND: 35%–46% · NOW: {scenario.moisture}
              </text>
              <text x="384" y="152" textAnchor="middle" fill="#A9B887" className="dm-11">
                OFFLINE FIRST · NO CLOUD REQUIRED
              </text>
            </g>

            {/* Wiring from Controller to Pump Guard & Water Line */}
            <path
              d="M 502 104 L 556 104"
              fill="none"
              stroke="#2E3D28"
              strokeWidth="2.5"
              strokeDasharray={scenario.id === 'water' ? 'none' : '5 4'}
            />

            {/* STAGE 4: Pump Safety Guard & Reservoir (Center-Right) */}
            <g
              onClick={() => setSelectedNode(3)}
              className="cursor-pointer"
            >
              <rect
                x="556"
                y="24"
                width="196"
                height="160"
                rx="14"
                fill="#EFF0E8"
                stroke="#2E3D28"
                strokeWidth={selectedNode === 3 ? '2.5' : '2'}
              />
              <rect x="572" y="40" width="164" height="24" rx="5" fill="#A9B887" />
              <text x="654" y="56" textAnchor="middle" fill="#2E3D28" className="dm-11 uppercase">
                04 · PUMP GUARD (DESIGNED)
              </text>
              <text x="654" y="92" textAnchor="middle" fill="#2E3D28" className="dm-16">
                {scenario.pumpAction}
              </text>
              <text x="654" y="116" textAnchor="middle" fill="#2E3D28" className="dm-11">
                60 s MAX RUN (DESIGNED)
              </text>
              <text x="654" y="136" textAnchor="middle" fill="#2E3D28" className="dm-11">
                10 min COOLDOWN (DESIGNED)
              </text>
              <text x="654" y="156" textAnchor="middle" fill="#2E3D28" className="dm-11">
                DRY-RUN GUARD (DESIGNED)
              </text>
            </g>

            {/* Wiring from Pump/Controller to Signed Record & App Planned */}
            <path d="M 752 104 L 804 104" fill="none" stroke="#2E3D28" strokeWidth="2.5" />

            {/* STAGE 5: SHA-256 Decision Log & Planned App View (Right) */}
            <g
              onClick={() => setSelectedNode(4)}
              className="cursor-pointer"
            >
              {/* Phone / Inspector Outline Explicitly Labelled "App planned" */}
              <rect
                x="804"
                y="20"
                width="252"
                height="226"
                rx="16"
                fill="#EFF0E8"
                stroke="#2E3D28"
                strokeWidth="2"
                strokeDasharray="6 3"
              />
              <rect x="820" y="34" width="220" height="24" rx="6" fill="#A9B887" />
              <text x="930" y="50" textAnchor="middle" fill="#2E3D28" className="dm-11 uppercase">
                App planned · SHA-256 Record
              </text>
              <text x="930" y="84" textAnchor="middle" fill="#2E3D28" className="dm-16">
                {scenario.appSummary}
              </text>
              <text x="930" y="106" textAnchor="middle" fill="#2E3D28" className="dm-11">
                TARGET BAND: 35% – 46%
              </text>
              <rect x="822" y="122" width="216" height="46" rx="6" fill="#2E3D28" />
              <text x="930" y="142" textAnchor="middle" fill="#A9B887" className="dm-11">
                SHA-256 · COMPUTED
              </text>
              <text x="930" y="158" textAnchor="middle" fill="#E8E9DF" className="dm-11">
                {scenario.sha256.slice(0, 22)}…
              </text>
              <text x="930" y="192" textAnchor="middle" fill="#2E3D28" className="dm-11">
                LOCAL LOG · TAMPER-EVIDENT
              </text>
              <text x="930" y="212" textAnchor="middle" fill="#2E3D28" className="dm-11">
                SIMULATED DEMO DAY
              </text>
            </g>

            {/* Bottom Soil Conduit Line Connecting All Stages */}
            <text x="384" y="226" textAnchor="middle" fill="#2E3D28" className="dm-11">
              CLICK ANY STAGE NODE BELOW TO INSPECT HOW SYNK VERIFIES THIS DECISION
            </text>
          </svg>
        </div>

        {/* 5-Node Interactive Pipeline Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          {PIPELINE_NODES.map((node) => {
            const Icon = node.icon;
            const isSelected = selectedNode === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNode(node.id)}
                className={`text-left rounded-xl p-3.5 transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#E8E9DF] text-[#2E3D28] border-[#A9B887] shadow-sm'
                    : 'bg-[#2E3D28]/70 text-[#E8E9DF] border-[#A9B887]/25 hover:border-[#A9B887]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`dm-11 uppercase ${
                      isSelected ? 'text-[#2E3D28]' : 'text-[#A9B887]'
                    }`}
                  >
                    {node.index} // {node.chip}
                  </span>
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? 'text-[#2E3D28]' : 'text-[#A9B887]'
                    }`}
                  />
                </div>
                <div className="dm-16 mb-1">{node.title}</div>
                <div
                  className={`dm-11 truncate ${
                    isSelected ? 'text-[#2E3D28]/80' : 'text-[#E8E9DF]/80'
                  }`}
                >
                  {node.getPrimaryValue(scenario)}
                </div>
                <div
                  className={`dm-11 truncate mt-0.5 ${
                    isSelected ? 'text-[#2E3D28]/65' : 'text-[#A9B887]/80'
                  }`}
                >
                  {node.getSubValue(scenario)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Node Live Inspector + Plain-Language Decision Log Strip */}
        <div className="grid lg:grid-cols-12 gap-4 rounded-2xl border border-[#A9B887]/30 bg-[#2E3D28]/95 p-4 md:p-6">
          {/* Left: Selected Node Explanation */}
          <div className="lg:col-span-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#A9B887]/20 pb-4 lg:pb-0 lg:pr-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="dm-11 uppercase px-2.5 py-0.5 rounded bg-[#A9B887] text-[#2E3D28]">
                  Stage {activeNode.index} · {activeNode.title}
                </span>
                <span className="dm-11 uppercase px-2.5 py-0.5 rounded border border-[#A9B887]/40 text-[#A9B887]">
                  {activeNode.chip}
                </span>
                <SourceTag type={activeNode.sourceTag} />
              </div>
              <h2 className="tanker-h3 text-[#E8E9DF] mb-2">
                {activeNode.detailHeading}
              </h2>
              <p className="text-sm md:text-base text-[#E8E9DF]/85 leading-relaxed">
                {activeNode.getDetailBody(scenario)}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#A9B887]/15 flex flex-wrap items-center justify-between gap-2 dm-11 text-[#A9B887]">
              <span>Target band: 35% – 46%</span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5" />
                Mobile view shown above: App planned
              </span>
            </div>
          </div>

          {/* Right: Plain-Language Decision & SHA-256 Record */}
          <div className="lg:col-span-6 flex flex-col justify-between lg:pl-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="dm-11 uppercase text-[#A9B887] flex items-center gap-1.5">
                  {scenario.isAnomaly ? (
                    <AlertTriangle className="h-3.5 w-3.5 text-[#A9B887]" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#A9B887]" />
                  )}
                  Plain-Language Decision Record ({scenario.time})
                </span>
                <SourceTag type="COMPUTED" />
              </div>

              <p className="text-sm md:text-base text-[#E8E9DF] leading-relaxed bg-[#E8E9DF]/10 rounded-xl p-3.5 border border-[#A9B887]/20 mb-3">
                “{scenario.reason}”
              </p>
            </div>

            <div className="rounded-xl bg-[#E8E9DF] text-[#2E3D28] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="dm-11 uppercase text-[#2E3D28]/70">
                  SHA-256 Decision Fingerprint (COMPUTED)
                </div>
                <div className="dm-11 truncate text-[#2E3D28]">
                  {scenario.sha256}
                </div>
              </div>
              <a
                href="#proof"
                className="dm-11 uppercase shrink-0 rounded-lg bg-[#2E3D28] text-[#E8E9DF] px-3 py-2 hover:bg-[#2E3D28]/90 transition-colors text-center"
              >
                Tamper-test hash →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Stage Footer with Corner Synk Geometric Emblem (Reference Homage) & Honesty Caption */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#A9B887]/20 bg-[#2E3D28] px-5 py-4 md:px-8">
        <div className="flex items-center gap-3.5">
          {/* Corner Architectural Synk Node Mark (Inspired by the reference bottom-left mark) */}
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8E9DF] text-[#2E3D28]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 36 36" className="h-6 w-6">
              <rect x="3" y="3" width="11" height="11" rx="2.5" fill="#2E3D28" />
              <rect x="22" y="3" width="11" height="11" rx="2.5" fill="#2E3D28" />
              <rect x="3" y="22" width="11" height="11" rx="2.5" fill="#2E3D28" />
              <rect x="22" y="22" width="11" height="11" rx="2.5" fill="#2E3D28" />
              <rect x="12.5" y="12.5" width="11" height="11" rx="2" fill="#A9B887" stroke="#2E3D28" strokeWidth="1.5" />
            </svg>
          </div>
          <div>
            <div className="dm-11 uppercase text-[#E8E9DF]">
              Synk Core · Benchtop Prototype Architecture
            </div>
            <p className="text-xs text-[#A9B887]">
              Illustration. Prototype photo to follow. Nothing is LIVE today.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 dm-11 text-[#E8E9DF]/85">
          <span>Core = Prototype</span>
          <span className="text-[#A9B887]/40">·</span>
          <span>Home = In development</span>
          <span className="text-[#A9B887]/40">·</span>
          <span>Grow = Vision</span>
          <span className="text-[#A9B887]/40">·</span>
          <span>Field = Vision</span>
        </div>
      </div>
    </div>
  );
};
