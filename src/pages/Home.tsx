import React from 'react';
import {
  WifiOff,
  ShieldCheck,
  FileText,
  KeyRound,
  MapPin,
  ArrowRight,
  House,
  Trees,
  Building2,
  Wheat,
  Globe,
  Mail,
  FlaskConical,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { IconBadge } from '../components/IconBadge';
import { IrrigationFlow } from '../components/IrrigationFlow';
import { LiveTelemetryWidget } from '../components/LiveTelemetryWidget';
import { ComparisonTable } from '../components/ComparisonTable';
import { HowItWorks } from '../components/HowItWorks';
import { LivePlatformDashboard } from '../components/LivePlatformDashboard';
import { SynkTwinSection } from '../components/SynkTwinSection';
import { HardwareExplorer } from '../components/HardwareExplorer';
import { TechStack } from '../components/TechStack';
import { ProofSection } from '../components/ProofSection';
import { CapabilitiesGrid } from '../components/CapabilitiesGrid';
import { Roadmap } from '../components/Roadmap';
import { FaqSection } from '../components/FaqSection';
import { PioneerProgram } from '../components/PioneerProgram';
import { SourceTag } from '../components/SourceTag';

const HERO_PILLS = [
  { icon: WifiOff, label: 'Offline operation' },
  { icon: ShieldCheck, label: 'Sensor self-check' },
  { icon: FileText, label: 'Explained decisions' },
  { icon: KeyRound, label: 'Tamper-evident log' },
];

const TRUST_STRIP = [
  { icon: MapPin, label: 'Designed in India' },
  { icon: WifiOff, label: 'Offline first' },
  { icon: FileText, label: 'Every decision explained' },
  { icon: KeyRound, label: 'Tamper-evident record' },
];

const STATS = [
  { stat: '60 s', label: 'maximum pump run (Designed)' },
  { stat: '10 min', label: 'cooldown between runs (Designed)' },
  { stat: 'SHA-256', label: 'fingerprint on every decision' },
  { stat: '4', label: 'data labels' },
];

const SYNK_FAMILY_TIERS = [
  {
    name: 'Synk Core',
    tag: 'Prototype',
    for: 'Single-plant and benchtop prototype: ESP32-S3, capacitive soil moisture probe, DS18B20 soil temperature, AHT10 air temperature & humidity, and a small pump with Designed safety limits.',
    icon: House,
    scale: 'Single plants',
    active: true,
    flagship: false,
    anchor: '#the-device',
  },
  {
    name: 'Synk Home',
    tag: 'In development',
    for: 'Multi-pot irrigation for balconies, terraces, and home gardens — checking each pot’s sensors and logging every decision locally.',
    icon: Trees,
    scale: 'Pots & gardens',
    active: false,
    flagship: false,
    anchor: '#join-a-pilot',
  },
  {
    name: 'Synk Grow',
    tag: 'Vision',
    for: 'Multi-zone control for nurseries, greenhouses, and controlled growing spaces with per-zone target bands and verifiable records.',
    icon: Building2,
    scale: 'Nurseries & beds',
    active: false,
    flagship: false,
    anchor: '#join-a-pilot',
  },
  {
    name: 'Synk Field',
    tag: 'Vision',
    for: 'Long-range LoRa nodes and multi-plot coordination for open fields and orchards, keeping a tamper-evident record from plot to harvest.',
    icon: Wheat,
    scale: 'Fields & farms',
    active: false,
    flagship: true,
    anchor: '#synk-twin',
  },
];

export const Home: React.FC = () => {
  return (
    <Layout>
      {/* 1. HOME */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden scroll-mt-20"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-muted/50 via-background to-background" />
        <IrrigationFlow />

        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
                Home
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {HERO_PILLS.map((pill) => {
                  const Icon = pill.icon;
                  return (
                    <span
                      key={pill.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-foreground/85 backdrop-blur-sm"
                    >
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      {pill.label}
                    </span>
                  );
                })}
              </div>

              {/* Main Headline */}
              <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-foreground leading-[1.05] mb-6">
                Irrigation you can verify
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-8">
                An irrigation system that gives each plant what it needs, checks
                its own sensors, explains every decision and keeps a
                tamper-evident record, online or off, from a single plant to a
                whole farm.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href="#see-it-run"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-7 text-base font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                >
                  See it run <ArrowRight className="ml-2 h-4 w-4" />
                </a>
                <a
                  href="#join-a-pilot"
                  className="nav-btn-interactive inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background px-7 text-base font-medium text-foreground"
                >
                  Join a pilot
                </a>
              </div>

              {/* Status Line */}
              <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Prototype in progress
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                  Pilot applications open
                </span>
              </div>
            </div>

            {/* Right Hero Visual with 3-Colour SVG Illustration (No Cloud, Phone Labelled App Planned) & Status Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_40px_100px_-20px_hsl(var(--primary)/0.35)] border border-border bg-card p-5">
                <svg
                  viewBox="0 0 560 440"
                  className="w-full h-auto rounded-2xl border border-border bg-[#E8E9DF] select-none"
                  role="img"
                  aria-label="Illustration of Synk Core controller connected to a potted plant, sensors, water reservoir and pump, with a planned app view"
                >
                  {/* Ground & Bench Surface */}
                  <rect x="0" y="0" width="560" height="310" fill="#E8E9DF" />
                  <rect x="0" y="310" width="560" height="130" fill="#D5D8C8" />
                  <line x1="0" y1="310" x2="560" y2="310" stroke="#2E3D28" strokeWidth="2" />

                  {/* Synk Core Device (Left-Center) */}
                  <rect
                    x="36"
                    y="96"
                    width="156"
                    height="154"
                    rx="16"
                    fill="#2E3D28"
                    stroke="#2E3D28"
                    strokeWidth="2.5"
                  />
                  <rect x="52" y="112" width="124" height="66" rx="8" fill="#A9B887" />
                  <text x="114" y="138" textAnchor="middle" fill="#2E3D28" className="text-[12px] font-bold">
                    SYNK CORE
                  </text>
                  <text x="114" y="156" textAnchor="middle" fill="#2E3D28" className="text-[10px] font-mono font-semibold">
                    ESP32-S3 · OFFLINE OK
                  </text>
                  <text x="114" y="206" textAnchor="middle" fill="#E8E9DF" className="text-[10px] font-mono">
                    SHA-256 LOG ACTIVE
                  </text>
                  <text x="114" y="226" textAnchor="middle" fill="#A9B887" className="text-[9.5px] font-mono">
                    60s MAX · 10m COOLDOWN
                  </text>

                  {/* Potted Plant with Soil Moisture & DS18B20 Probes (Center-Right) */}
                  <line x1="310" y1="210" x2="310" y2="115" stroke="#2E3D28" strokeWidth="4" strokeLinecap="round" />
                  <path d="M 310 165 C 270 155, 265 125, 298 130 Z" fill="#A9B887" stroke="#2E3D28" strokeWidth="2" />
                  <path d="M 310 145 C 350 135, 355 105, 322 112 Z" fill="#2E3D28" stroke="#2E3D28" strokeWidth="1.5" />
                  <circle cx="310" cy="108" r="8" fill="#A9B887" stroke="#2E3D28" strokeWidth="2" />

                  {/* Pot */}
                  <polygon
                    points="256,210 364,210 350,310 270,310"
                    fill="#EFF0E8"
                    stroke="#2E3D28"
                    strokeWidth="2.5"
                  />
                  <rect x="258" y="210" width="104" height="16" rx="3" fill="#2E3D28" />

                  {/* Probes wired from Controller to Pot */}
                  <path d="M 192 185 L 288 185 L 288 265" fill="none" stroke="#2E3D28" strokeWidth="2.5" />
                  <circle cx="288" cy="265" r="5" fill="#A9B887" stroke="#2E3D28" strokeWidth="2" />
                  <path
                    d="M 192 215 L 332 215 L 332 275"
                    fill="none"
                    stroke="#2E3D28"
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />

                  {/* Phone Outline Explicitly Labelled "App planned" (Top Right) */}
                  <rect
                    x="412"
                    y="68"
                    width="116"
                    height="172"
                    rx="16"
                    fill="#EFF0E8"
                    stroke="#2E3D28"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                  />
                  <rect x="424" y="84" width="92" height="22" rx="5" fill="#A9B887" />
                  <text x="470" y="99" textAnchor="middle" fill="#2E3D28" className="text-[9.5px] font-bold uppercase">
                    App planned
                  </text>
                  <text x="470" y="130" textAnchor="middle" fill="#2E3D28" className="text-[11px] font-bold font-mono">
                    41.2%
                  </text>
                  <text x="470" y="146" textAnchor="middle" fill="#4E5D46" className="text-[9px]">
                    Inside 35–46% band
                  </text>
                  <text x="470" y="172" textAnchor="middle" fill="#2E3D28" className="text-[9px] font-mono">
                    09:40 · No watering
                  </text>
                  <text x="470" y="192" textAnchor="middle" fill="#4E5D46" className="text-[8.5px] font-mono">
                    SIMULATED
                  </text>
                </svg>

                {/* Status Card Overlay */}
                <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <LiveTelemetryWidget />
                  <p className="text-xs text-muted-foreground font-medium sm:text-right">
                    Illustration. Prototype photo to follow.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-border bg-background">
        <div className="container mx-auto px-6 py-10 md:py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
            {TRUST_STRIP.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} tabIndex={0} className="group flex items-center gap-3 cursor-default">
                  <IconBadge icon={Icon} size="md" />
                  <span className="text-sm font-semibold text-foreground">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((item) => (
              <div key={item.label} className="flex flex-col">
                <div className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
                  {item.stat}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OUR MISSION (Moved dark philosophy band here + six principle cards below) */}
      <section id="our-mission" className="scroll-mt-20">
        <div className="py-24 md:py-32 bg-[#2E3D28] dark:bg-[#263321] text-[#E8E9DF] relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 30%, #A9B887 1px, transparent 1px), radial-gradient(circle at 80% 70%, #A9B887 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
          <div className="relative container mx-auto px-6 max-w-4xl text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-[#A9B887] mb-4">
              Our mission
            </p>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-6 text-[#E8E9DF]">
              Give each plant what it needs.
            </h2>
            <p className="text-lg md:text-xl text-[#B9C0AD] leading-relaxed mb-8 max-w-2xl mx-auto">
              Irrigation should answer one question: what does this plant need right
              now? Saving water follows from getting that right. Synk answers it plant
              by plant, shows how it decided, and keeps a record anyone can check.
            </p>
            <a
              href="#how-synk-decides"
              className="nav-btn-interactive inline-flex h-12 items-center justify-center rounded-xl border border-transparent bg-[#E8E9DF] px-7 text-base font-medium text-[#2E3D28] shadow"
            >
              See how Synk decides <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Six Principle Cards below the band */}
        <div className="py-20 md:py-24 bg-background border-b border-border">
          <div className="container mx-auto px-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  num: '01',
                  title: 'Each plant gets what it needs',
                  desc: 'Targets are set per plant, not per field.',
                },
                {
                  num: '02',
                  title: 'It checks its own sensors',
                  desc: 'A reading that makes no sense is rejected, not obeyed.',
                },
                {
                  num: '03',
                  title: 'It explains every decision',
                  desc: 'Every run or skip comes with a reason.',
                },
                {
                  num: '04',
                  title: 'A record no one can quietly edit',
                  desc: 'Each decision gets a SHA-256 fingerprint.',
                },
                {
                  num: '05',
                  title: 'It keeps working offline',
                  desc: 'Decisions happen on the device, and the record syncs later.',
                },
                {
                  num: '06',
                  title: 'It starts with one plant',
                  desc: 'The same logic is built to scale from a pot to a farm. One plant today.',
                },
              ].map((card) => (
                <div
                  key={card.num}
                  tabIndex={0}
                  className="interactive-card rounded-3xl border border-border bg-card p-7 flex flex-col justify-between cursor-default"
                >
                  <div>
                    <span className="inline-block text-xs font-mono font-semibold text-primary mb-3">
                      {card.num}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE QUIET FAILURE */}
      <ComparisonTable />

      {/* 4. HOW SYNK DECIDES */}
      <HowItWorks />

      {/* 5. SEE IT RUN */}
      <LivePlatformDashboard />

      {/* 6. SYNK TWIN */}
      <SynkTwinSection />

      {/* 7. THE DEVICE */}
      <HardwareExplorer />

      {/* 8. UNDER THE HOOD */}
      <TechStack />

      {/* 9. PROOF YOU CAN CHECK */}
      <ProofSection />

      {/* 10. BUILT FOR THE FIELD */}
      <CapabilitiesGrid />

      {/* 11. THE SYNK FAMILY */}
      <section id="the-synk-family" className="py-24 md:py-32 bg-muted/30 scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              The Synk family
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              From a single plant to a whole farm.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Only Synk Core exists as a prototype today. Synk Home, Synk Grow, and
              Synk Field extend the same sensor self-check and verifiable record as we
              grow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SYNK_FAMILY_TIERS.map((tier) => {
              const Icon = tier.icon;
              return (
                <div
                  key={tier.name}
                  tabIndex={0}
                  className={`group rounded-3xl border p-8 flex flex-col justify-between transition-all cursor-default ${
                    tier.flagship
                      ? 'bg-[#2E3D28] dark:bg-[#263321] text-[#E8E9DF] border-[#2E3D28]'
                      : 'interactive-card bg-card border-border'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <IconBadge icon={Icon} active={tier.flagship} />
                      <span
                        className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                          tier.active
                            ? 'bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35'
                            : tier.flagship
                            ? 'bg-[#A9B887] text-[#2E3D28]'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {tier.tag}
                      </span>
                    </div>

                    <h3
                      className={`text-xl font-semibold mb-2 ${
                        tier.flagship ? 'text-[#E8E9DF]' : 'text-foreground'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <p
                      className={`text-sm mb-6 leading-relaxed ${
                        tier.flagship ? 'text-[#B9C0AD]' : 'text-muted-foreground'
                      }`}
                    >
                      {tier.for}
                    </p>
                  </div>

                  <div>
                    <div className="pt-4 border-t border-border/40 text-xs flex justify-between items-center mb-4">
                      <span
                        className={
                          tier.flagship ? 'text-[#B9C0AD]' : 'text-muted-foreground'
                        }
                      >
                        Target scale
                      </span>
                      <span
                        className={`font-semibold ${
                          tier.flagship ? 'text-[#E8E9DF]' : 'text-foreground'
                        }`}
                      >
                        {tier.scale}
                      </span>
                    </div>

                    <a
                      href={tier.anchor}
                      className={`inline-flex items-center text-xs font-semibold ${
                        tier.flagship
                          ? 'text-[#A9B887] hover:underline'
                          : 'text-primary hover:underline'
                      }`}
                    >
                      {tier.active ? 'Inspect the device' : 'Join a pilot'}{' '}
                      <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. WHERE WE ARE */}
      <Roadmap />

      {/* 13. BEHIND SYNK */}
      <section id="behind-synk" className="py-24 md:py-32 bg-muted/30 scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <p className="text-sm font-medium uppercase tracking-widest text-primary">
                  Behind Synk
                </p>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
                  Prototype
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-6">
                Built openly, one verified decision at a time.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Synk started with a simple observation: irrigation controllers either
                run blindly on a timer or trust low-cost soil sensors without checking
                whether a reading is physically possible. We are building Synk in India
                to give each plant what it needs, check every sensor reading before
                acting, explain every decision in plain words, and keep a tamper-evident
                record online or off.
              </p>

              <div className="rounded-2xl border border-dashed border-border bg-card p-6 mb-6">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Builder notes &amp; bench log
                  </span>
                  <SourceTag type="AWAITING SENSOR" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  [Placeholder: Builder notes, benchtop test photographs, and hardware
                  revision notes to be supplied.]
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-card p-8 shadow-sm space-y-6">
                <h3 className="text-xl font-semibold text-foreground">
                  Project facts today
                </h3>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <IconBadge icon={FlaskConical} size="sm" />
                    <div>
                      <p className="font-semibold text-foreground">Current hardware</p>
                      <p className="text-muted-foreground">
                        Synk Core prototype only (ESP32-S3, capacitive soil moisture,
                        DS18B20 soil temperature, AHT10 air temperature &amp; humidity,
                        small pump with Designed limits). Nothing is deployed or sold.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <IconBadge icon={MapPin} size="sm" />
                    <div>
                      <p className="font-semibold text-foreground">Location</p>
                      <p className="text-muted-foreground">India</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <IconBadge icon={Globe} size="sm" />
                    <div>
                      <p className="font-semibold text-foreground">Domain</p>
                      <p className="text-muted-foreground">synkcore.in</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <IconBadge icon={Mail} size="sm" />
                    <div>
                      <p className="font-semibold text-foreground">Contact</p>
                      <a
                        href="mailto:info@synkcore.in"
                        className="text-primary hover:underline font-medium"
                      >
                        info@synkcore.in
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. QUESTIONS */}
      <FaqSection />

      {/* 15. JOIN A PILOT */}
      <PioneerProgram />
    </Layout>
  );
};
