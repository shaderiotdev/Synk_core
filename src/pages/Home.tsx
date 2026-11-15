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
  { code: '01', icon: WifiOff, label: 'Offline operation' },
  { code: '02', icon: ShieldCheck, label: 'Sensor self-check' },
  { code: '03', icon: FileText, label: 'Explained decisions' },
  { code: '04', icon: KeyRound, label: 'Tamper-evident log' },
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
      {/* 1. HOME — Asymmetric Editorial Canvas + Wide-Span Interactive System Stage */}
      <section
        id="home"
        className="hero-full-viewport relative flex flex-col justify-between overflow-hidden scroll-mt-20 bg-background"
      >
        <div className="container mx-auto px-6 relative z-10 pt-20 pb-4 xl:pt-24 xl:pb-5 shrink-0">
          {/* ZONE A: Upper Editorial Split */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left Context Rail (Cols 1-4): Identity, Status & 4 Core Guarantees */}
            <div className="lg:col-span-4 lg:pt-2 border-l-2 border-primary/30 pl-5">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="dm-11 uppercase text-primary">Home</span>
                <span className="text-muted-foreground/40">·</span>
                <span className="dm-11 uppercase text-muted-foreground">India</span>
              </div>

              <h2 className="tanker-h3 text-foreground mb-2.5">
                What is Synk?
              </h2>

              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
                Synk builds offline-first hardware and open verification records
                for plant watering in India, designed to check every sensor
                reading before a pump ever turns on.
              </p>

              {/* Indexed 4 Core System Guarantees */}
              <div className="grid grid-cols-2 gap-2.5 mb-6">
                {HERO_PILLS.map((pill) => {
                  const Icon = pill.icon;
                  return (
                    <div
                      key={pill.label}
                      className="rounded-xl border border-border bg-card/70 px-3 py-2.5 flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="dm-11 text-primary">{pill.code}</span>
                        <Icon className="h-3.5 w-3.5 text-primary" />
                      </div>
                      <span className="dm-11 text-foreground">{pill.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Live Stage Status Dots */}
              <div className="flex flex-col gap-2 pt-3 border-t border-border/70 dm-11 text-muted-foreground">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Prototype in progress (Synk Core)
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                  Pilot applications open in India
                </span>
              </div>
            </div>

            {/* Offset Right Display Column (Cols 6-12): Commanding Tanker Headline & CTAs */}
            <div className="lg:col-span-7 lg:col-start-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/80 px-3 py-1.5 mb-5">
                  <span className="dm-11 uppercase text-primary">
                    Synk Core · ESP32-S3 Prototype
                  </span>
                  <span className="text-muted-foreground/40">|</span>
                  <SourceTag type="SIMULATED" />
                </div>

                <h1 className="tanker-h1 text-foreground mb-6">
                  Irrigation you can verify
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-8">
                  An irrigation system that gives each plant what it needs,
                  checks its own sensors, explains every decision and keeps a
                  tamper-evident record, online or off, from a single plant to a
                  whole farm.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <a
                  href="#see-it-run"
                  className="dm-16 inline-flex h-12 items-center justify-center rounded-xl bg-primary px-7 text-primary-foreground shadow transition-colors hover:bg-primary/90"
                >
                  See it run <ArrowRight className="ml-2 h-4 w-4" />
                </a>
                <a
                  href="#join-a-pilot"
                  className="dm-16 nav-btn-interactive inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background px-7 text-foreground"
                >
                  Join a pilot
                </a>
                <a
                  href="#the-device"
                  className="dm-11 uppercase text-muted-foreground hover:text-foreground transition-colors sm:ml-2 py-2"
                >
                  Inspect hardware →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Edge-to-Edge Hero Photo Band + Glass Status Card */}
        <div className="relative w-full min-[1100px]:flex-1 min-[1100px]:min-h-[280px] grid grid-cols-1 min-[1100px]:grid-rows-[minmax(auto,1fr)]">
          {/* Photo + Bottom-Left Synk Logo Mark & Label */}
          <div className="relative w-full h-[240px] min-[1100px]:h-full min-[1100px]:col-start-1 min-[1100px]:row-start-1 overflow-hidden">
            <img
              src="/assets/aistudio/Geometric_Green_Crop_Rows_3ee831f6.png"
              alt="Aerial view of crop rows with a sprayer tractor"
              width={2054}
              height={766}
              loading="eager"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-cover object-[50%_55%] block"
            />

            <div className="relative z-10 container mx-auto px-6 h-full flex items-end pb-5 min-[1100px]:pb-8 pointer-events-none">
              <div className="flex items-center gap-3 text-[#E8E9DF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                <svg
                  className="w-11 h-11 shrink-0"
                  viewBox="0 0 512 512"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="13"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M 297.02 248.5 L 208.97 160.45 L 251.39 118.03 L 385.08 248.5 Z" />
                  <path d="M 297.02 263.5 L 385.08 263.5 L 251.39 393.97 L 208.97 351.55 Z" />
                  <path d="M 284.05 256.0 L 207.69 179.64 L 165.26 222.06 L 199.2 256.0 L 165.26 289.94 L 207.69 332.36 Z" />
                </svg>
                <span className="dm-11 text-[#E8E9DF]">
                  Illustrative field photo
                </span>
              </div>
            </div>
          </div>

          {/* Glass Synk Core Status Card: bottom-right inside photo band at >= 1100px, stacked below photo < 1100px */}
          <div className="container mx-auto px-6 py-5 min-[1100px]:col-start-1 min-[1100px]:row-start-1 min-[1100px]:z-10 min-[1100px]:self-end min-[1100px]:py-8 min-[1100px]:flex min-[1100px]:justify-end min-[1100px]:pointer-events-none">
            <div className="w-full min-[1100px]:w-[min(360px,100%)] pointer-events-auto rounded-[20px] bg-[#E8E9DF]/90 min-[1100px]:bg-[#E8E9DF]/72 backdrop-blur-[16px] border border-[#2E3D28]/15 min-[1100px]:border-white/60 shadow-[0_12px_32px_rgba(18,26,14,0.22)] p-4 text-[#2E3D28]">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="dm-11 uppercase text-[#2E3D28]">
                  SYNK CORE STATUS
                </span>
                <SourceTag type="SIMULATED" className="bg-[#E8E9DF]/90 shrink-0" />
              </div>

              <ul className="space-y-1">
                <li className="flex items-center gap-2.5 px-2 py-1 rounded-lg min-w-0">
                  <span className="w-[7px] h-[7px] rounded-full border-[1.5px] border-[#2E3D28] shrink-0" />
                  <span className="text-[13px] font-medium text-[#2E3D28] leading-tight min-w-0">
                    Soil moisture
                  </span>
                  <span className="dm-11 text-[#2E3D28] ml-auto text-right">
                    41.2% inside the band
                  </span>
                </li>
                <li className="flex items-center gap-2.5 px-2 py-1 rounded-lg min-w-0">
                  <span className="w-[7px] h-[7px] rounded-full border-[1.5px] border-[#2E3D28] shrink-0" />
                  <span className="text-[13px] font-medium text-[#2E3D28] leading-tight min-w-0">
                    Sensors checked
                  </span>
                </li>
                <li className="flex items-center gap-2.5 px-2 py-1 rounded-lg min-w-0">
                  <span className="w-[7px] h-[7px] rounded-full border-[1.5px] border-[#2E3D28] shrink-0" />
                  <span className="text-[13px] font-medium text-[#2E3D28] leading-tight min-w-0">
                    Last decision 09:40, no watering
                  </span>
                </li>
                <li className="flex items-center gap-2.5 px-2 py-1 rounded-lg bg-[#EFF0E8]/90 min-w-0">
                  <span className="w-[7px] h-[7px] rounded-full bg-[#2E3D28] shrink-0" />
                  <span className="text-[13px] font-medium text-[#2E3D28] leading-tight min-w-0">
                    Offline: decisions continue
                  </span>
                </li>
              </ul>

              <div className="mt-2.5 pt-2.5 border-t border-[#2E3D28]/20">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="dm-11 text-[#2E3D28]">
                    Target band: 35% - 46%
                  </span>
                  <span className="dm-22 text-[#2E3D28]">41.2%</span>
                </div>
                <div className="mt-1.5 h-[5px] w-full rounded-full bg-[#2E3D28]/20 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#2E3D28]"
                    style={{ width: '45%' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL SPECIFICATION & TRUST LEDGER */}
      <section className="border-y border-border bg-card/50">
        <div className="container mx-auto px-6">
          {/* Top Row: 4 Foundational Trust Markers */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-7 border-b border-border/70">
            {TRUST_STRIP.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  tabIndex={0}
                  className="group flex items-center gap-3 cursor-default"
                >
                  <IconBadge icon={Icon} size="md" />
                  <span className="dm-16 text-foreground">{item.label}</span>
                </div>
              );
            })}
          </div>

          {/* Bottom Row: 4 Technical Specification Counters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8">
            {STATS.map((item, idx) => (
              <div
                key={item.label}
                className="flex flex-col border-l border-border pl-4"
              >
                <span className="dm-11 uppercase text-muted-foreground mb-1">
                  Spec 0{idx + 1}
                </span>
                <div className="dm-22 text-foreground">{item.stat}</div>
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
        <div className="py-24 md:py-32 bg-[#2E3D28] text-[#E8E9DF] relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 30%, #A9B887 1px, transparent 1px), radial-gradient(circle at 80% 70%, #A9B887 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
          <div className="relative container mx-auto px-6 max-w-4xl text-center">
            <p className="dm-11 uppercase text-[#A9B887] mb-4">
              Our mission
            </p>
            <h2 className="tanker-h2 mb-6 text-[#E8E9DF]">
              Give each plant what it needs.
            </h2>
            <p className="text-lg md:text-xl text-[#B9C0AD] leading-relaxed mb-8 max-w-2xl mx-auto">
              Irrigation should answer one question: what does this plant need right
              now? Saving water follows from getting that right. Synk answers it plant
              by plant, shows how it decided, and keeps a record anyone can check.
            </p>
            <a
              href="#how-synk-decides"
              className="dm-16 nav-btn-interactive inline-flex h-12 items-center justify-center rounded-xl border border-transparent bg-[#E8E9DF] px-7 text-[#2E3D28] shadow"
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
                    <span className="inline-block dm-11 text-primary mb-3">
                      {card.num}
                    </span>
                    <h4 className="dm-22 text-foreground mb-2">
                      {card.title}
                    </h4>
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
            <p className="dm-11 uppercase text-primary mb-4">
              The Synk family
            </p>
            <h2 className="tanker-h2 text-foreground">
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
                      ? 'bg-[#2E3D28] text-[#E8E9DF] border-[#2E3D28]'
                      : 'interactive-card bg-card border-border'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <IconBadge icon={Icon} active={tier.flagship} />
                      <span
                        className={`dm-11 px-2.5 py-0.5 rounded-full ${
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

                    <h4
                      className={`dm-22 mb-2 ${
                        tier.flagship ? 'text-[#E8E9DF]' : 'text-foreground'
                      }`}
                    >
                      {tier.name}
                    </h4>
                    <p
                      className={`text-sm mb-6 leading-relaxed ${
                        tier.flagship ? 'text-[#B9C0AD]' : 'text-muted-foreground'
                      }`}
                    >
                      {tier.for}
                    </p>
                  </div>

                  <div>
                    <div className="pt-4 border-t border-border/40 flex justify-between items-center mb-4">
                      <span
                        className={`dm-11 ${
                          tier.flagship ? 'text-[#B9C0AD]' : 'text-muted-foreground'
                        }`}
                      >
                        Target scale
                      </span>
                      <span
                        className={`dm-11 ${
                          tier.flagship ? 'text-[#E8E9DF]' : 'text-foreground'
                        }`}
                      >
                        {tier.scale}
                      </span>
                    </div>

                    <a
                      href={tier.anchor}
                      className={`dm-11 inline-flex items-center ${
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
                <p className="dm-11 uppercase text-primary">
                  Behind Synk
                </p>
                <span className="dm-11 px-2.5 py-0.5 rounded-full bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
                  Prototype
                </span>
              </div>
              <h2 className="tanker-h2 text-foreground mb-6">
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
                  <span className="dm-11 uppercase text-muted-foreground">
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
                <h3 className="tanker-h3 text-foreground">
                  Project facts today
                </h3>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <IconBadge icon={FlaskConical} size="sm" />
                    <div>
                      <p className="dm-16 text-foreground">Current hardware</p>
                      <p className="text-muted-foreground mt-0.5">
                        Synk Core prototype only (ESP32-S3, capacitive soil moisture,
                        DS18B20 soil temperature, AHT10 air temperature &amp; humidity,
                        small pump with Designed limits). Nothing is deployed or sold.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <IconBadge icon={MapPin} size="sm" />
                    <div>
                      <p className="dm-16 text-foreground">Location</p>
                      <p className="text-muted-foreground mt-0.5">India</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <IconBadge icon={Globe} size="sm" />
                    <div>
                      <p className="dm-16 text-foreground">Domain</p>
                      <p className="dm-16 text-muted-foreground mt-0.5">synkcore.in</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <IconBadge icon={Mail} size="sm" />
                    <div>
                      <p className="dm-16 text-foreground">Contact</p>
                      <a
                        href="mailto:info@synkcore.in"
                        className="dm-16 text-primary hover:underline block mt-0.5"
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
