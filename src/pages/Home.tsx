import React from 'react';
import { Link } from 'react-router-dom';
import {
  WifiOff,
  CloudSun,
  BatteryCharging,
  Zap,
  Usb,
  MapPin,
  ShieldCheck,
  BrainCircuit,
  Droplets,
  Leaf,
  Activity,
  Smartphone,
  Plug,
  Layers,
  Sparkles,
  ArrowRight,
  Wheat,
  Earth,
  Check,
  X,
  Sliders,
  Trees,
  House,
  Building2,
  Building,
  FlaskConical,
  Handshake,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { IrrigationFlow } from '../components/IrrigationFlow';
import { LiveTelemetryWidget } from '../components/LiveTelemetryWidget';
import { HowItWorks } from '../components/HowItWorks';
import { HardwareExplorer } from '../components/HardwareExplorer';
import { LivePlatformDashboard } from '../components/LivePlatformDashboard';
import { EcosystemTopology } from '../components/EcosystemTopology';
import { ComparisonTable } from '../components/ComparisonTable';
import { CapabilitiesGrid } from '../components/CapabilitiesGrid';
import { Roadmap } from '../components/Roadmap';
import { TechStack } from '../components/TechStack';
import { DistributorMap } from '../components/DistributorMap';
import { FaqSection } from '../components/FaqSection';
import { PioneerProgram } from '../components/PioneerProgram';

const HERO_PILLS = [
  { icon: WifiOff, label: 'Offline Operation' },
  { icon: CloudSun, label: 'Weather-Aware' },
  { icon: BatteryCharging, label: 'Battery Backup' },
  { icon: Zap, label: '24V Industrial Design' },
  { icon: Usb, label: 'USB-C Programming' },
];

const STATS = [
  { stat: '50%', label: 'Less water waste' },
  { stat: '24/7', label: 'Live monitoring' },
  { stat: '5 min', label: 'Setup time' },
  { stat: '∞', label: 'Scale from home to farm' },
];

const WHY_LINN_POINTS = [
  {
    icon: Droplets,
    title: 'Save Water',
    desc: 'Water only when soil truly needs it. Up to 50% less waste.',
  },
  {
    icon: Leaf,
    title: 'Healthy Plants',
    desc: 'Optimal moisture keeps your plants thriving year-round.',
  },
  {
    icon: Activity,
    title: 'Automatic Watering',
    desc: 'Set thresholds once. LINN takes care of the rest.',
  },
  {
    icon: Smartphone,
    title: 'Remote Monitoring',
    desc: 'Check on every plant from anywhere in the world.',
  },
  {
    icon: Plug,
    title: 'Easy Setup',
    desc: 'Plug in, pair, place. Up and running in under 5 minutes.',
  },
  {
    icon: ShieldCheck,
    title: 'Peace of Mind',
    desc: 'Leave for a week. Your plants will be perfectly cared for.',
  },
];

const PLATFORM_FEATURES = [
  {
    icon: Activity,
    title: 'Smart Monitoring',
    desc: 'Track moisture, temperature and environmental conditions in real time.',
  },
  {
    icon: Droplets,
    title: 'Automated Irrigation',
    desc: 'Reduce manual effort with intelligent watering recommendations.',
  },
  {
    icon: Leaf,
    title: 'Water Efficiency',
    desc: 'Use water more responsibly while maintaining plant health.',
  },
  {
    icon: Smartphone,
    title: 'Remote Visibility',
    desc: 'Monitor your growing environment from anywhere.',
  },
  {
    icon: Layers,
    title: 'Scalable Platform',
    desc: 'Start with one plant and grow to multiple locations.',
  },
  {
    icon: Sparkles,
    title: 'Future Intelligence',
    desc: 'Built for AI-powered insights and predictive irrigation.',
  },
];

const ECOSYSTEM_TIERS = [
  {
    name: 'LINN Starter',
    tag: 'Available now',
    for: 'Perfect for homes, balconies and indoor plants.',
    icon: House,
    scale: 'Single plants',
    active: true,
    flagship: false,
    link: '/products/starter-rev-b',
  },
  {
    name: 'LINN Home',
    tag: 'Coming 2026',
    for: 'Designed for gardens and outdoor spaces.',
    icon: Trees,
    scale: 'Households',
    active: false,
    flagship: false,
    link: '/products#home',
  },
  {
    name: 'LINN Pro',
    tag: 'In development',
    for: 'Built for nurseries and greenhouse operators.',
    icon: Building2,
    scale: 'Operations',
    active: false,
    flagship: false,
    link: '/products#pro',
  },
  {
    name: 'LINN Agro',
    tag: 'Flagship platform',
    for: 'Future-ready intelligence for commercial agriculture.',
    icon: Wheat,
    scale: 'Fields & farms',
    active: false,
    flagship: true,
    link: '/products#agro',
  },
];

const SECTOR_APPLICATIONS = [
  { title: 'Home Plants' },
  { title: 'Balcony Gardens' },
  { title: 'Rooftop Gardens' },
  { title: 'Nurseries' },
  { title: 'Greenhouses' },
  { title: 'Commercial Agriculture' },
];

export const Home: React.FC = () => {
  return (
    <Layout>
      {/* 1. HERO SECTION */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-muted/50 via-background to-background" />
        <IrrigationFlow />
        <div className="absolute -z-10 -top-48 -left-32 w-[42rem] h-[42rem] rounded-full bg-primary/10 blur-3xl animate-float pointer-events-none" />
        <div className="absolute -z-10 top-1/3 -right-40 w-[38rem] h-[38rem] rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              {/* Feature Pills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {HERO_PILLS.map((pill) => {
                  const Icon = pill.icon;
                  return (
                    <span
                      key={pill.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-foreground/80 backdrop-blur-sm"
                    >
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      {pill.label}
                    </span>
                  );
                })}
              </div>

              {/* Main Headline */}
              <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-foreground leading-[1.05] mb-6">
                Reliable Irrigation,
                <br />
                <span className="text-primary">Even Without Internet</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-8">
                AI-assisted irrigation controller for farms, greenhouses and
                agriculture. Works online or completely offline using weather
                forecasts, intelligent scheduling and local automation.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  to="/products/starter-rev-b"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-7 text-base font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                >
                  Explore LINN Starter <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/contact#pioneer-program"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background px-7 text-base font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Join Pioneer Program
                </Link>
              </div>

              <div className="flex items-center gap-6 text-xs text-muted-foreground">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Pre-orders open
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                  Shipping worldwide
                </span>
              </div>
            </div>

            {/* Right Hero Visual with Interactive Telemetry Widget */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_40px_100px_-20px_hsl(var(--primary)/0.35)] border border-border bg-card">
                <img
                  src="/assets/hero-controller-m3XORkc5.jpg"
                  alt="LINN intelligent irrigation controller deployed in the field"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between pointer-events-auto">
                  <LiveTelemetryWidget />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BADGES BAR */}
      <section className="border-y border-border bg-background">
        <div className="container mx-auto px-6 py-10 md:py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
            {[
              { icon: MapPin, label: 'Designed in India' },
              { icon: ShieldCheck, label: 'Industrial Grade' },
              { icon: WifiOff, label: 'Offline First' },
              { icon: BrainCircuit, label: 'Future Ready' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. KEY STATS */}
      <section className="border-y border-border bg-muted/30">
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

      {/* 4. WHERE THE ECOSYSTEM BEGINS - LINN STARTER */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-8 bg-gradient-to-br from-primary/15 to-secondary/15 rounded-[3rem] blur-3xl pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-2xl">
                <img
                  src="/assets/linn-starter-Bs0uN2rg.jpg"
                  alt="LINN Starter smart irrigation device"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
                Where the Ecosystem Begins
              </p>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-6">
                LINN Starter.
                <br />
                The entry point into smart plant care.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                LINN Starter is the entry point into the LINN platform — designed for
                homes, balconies and indoor gardens. One environment today, an entire
                ecosystem tomorrow, all from a single intelligent app.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Monitor conditions, track trends and receive intelligent
                recommendations through the LINN platform.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products/starter-rev-b"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-base font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
                >
                  Explore LINN Starter Rev-B <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/contact#pioneer-program"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background px-6 text-base font-medium text-foreground hover:bg-muted transition-colors"
                >
                  Join Pioneer Program
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY LINN - PLANT CARE, PERFECTED */}
      <section className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Why LINN
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
              Plant care, perfected.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_LINN_POINTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-border bg-card p-8 hover:border-primary/40 hover:shadow-md transition-all"
                >
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. REAL WORLD TESTING SHOWCASE */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-10 bg-gradient-to-br from-secondary/20 to-primary/10 rounded-[3rem] blur-3xl pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-2xl">
                <img
                  src="/assets/real-world-IlemMV0j.jpg"
                  alt="LINN controllers undergoing field testing in greenhouse environments"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
                Field Tested
              </p>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-6">
                Proven under real heat,
                <br />
                dust and weather.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We test LINN controllers under real agricultural and greenhouse
                conditions. Unreliable power, dropped cellular links, sudden rain and
                scorching heatwaves — LINN is built to outlast them all.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Sealed enclosure protects delicate logic from moisture & dust',
                  'Failsafe relay circuits prevent overflow during power interruption',
                  'Self-healing scheduler reboots and recovers without technician intervention',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-foreground/80">
                    <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/technology"
                className="inline-flex items-center text-sm font-medium text-primary hover:underline"
              >
                Learn more about our technology architecture <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. THE LINN PLATFORM */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              The LINN platform
            </p>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-foreground mb-6">
              A unified system for
              <br />
              intelligent plant care.
            </h2>
            <p className="text-lg text-muted-foreground">
              LINN connects your plants, controllers and growing data into a single,
              powerful intelligence layer.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PLATFORM_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-3xl border border-border bg-card p-8 hover:border-primary/40 hover:shadow-sm transition-all"
                >
                  <Icon className="h-6 w-6 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE LINN - TRADITIONAL VS INTELLIGENT */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Why choose LINN
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              Traditional care vs. intelligent care.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
              <h3 className="text-2xl font-semibold text-foreground mb-6">
                Traditional Care
              </h3>
              <ul className="space-y-4 text-muted-foreground">
                {[
                  'Guesswork — over or under watering',
                  'Wasted water, higher bills',
                  'Plants suffer when you travel',
                  'No insight into plant health',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded-full bg-destructive/10 text-destructive flex items-center justify-center shrink-0">
                      <X className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-primary/40 bg-primary/5 p-8 md:p-10 shadow-lg">
              <h3 className="text-2xl font-semibold text-foreground mb-6">
                Intelligent Care with LINN
              </h3>
              <ul className="space-y-4 text-foreground">
                {[
                  'Precise watering at the right moment',
                  'Up to 50% less water waste',
                  'Peace of mind wherever you are',
                  'Live data and AI-assisted care insights',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. MISSION BANNER */}
      <section className="relative py-24 md:py-40 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/mission-BZextt7R.jpg"
            alt="Nature and plant cultivation"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40" />
        </div>

        <div className="relative container mx-auto px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Our Mission
            </p>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-foreground leading-[1.05] mb-8">
              For a planet that grows more,
              <br />
              with less.
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                Water is the world's most precious resource. The way we use it to
                grow food, plants and life around us deserves to be intentional,
                intelligent and sustainable.
              </p>
              <p>
                LINN began with a simple personal challenge — and evolved into a
                long-term vision for how plants, water and people connect at every
                scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. THE LINN APP */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
                The LINN app
              </p>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-6">
                Your garden in your pocket.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Monitor conditions, receive gentle reminders and check in on your
                plants from anywhere in the world. Simple for beginners, powerful for
                enthusiasts.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'Live moisture, temperature and ambient light readings',
                  'Historical charts and watering trend records',
                  'Custom alerts and threshold adjustments per zone',
                ].map((bullet) => (
                  <div key={bullet} className="flex items-center gap-3 text-sm text-foreground/85">
                    <span className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/platform"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
              >
                Explore the Platform <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="relative">
              <div className="absolute -inset-8 bg-gradient-to-br from-primary/15 via-secondary/15 to-transparent rounded-[3rem] blur-3xl pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-2xl">
                <img
                  src="/assets/app-lifestyle-CYmZeR4Q.jpg"
                  alt="Using the LINN mobile app to monitor home plants"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. THE LINN ECOSYSTEM TIERS */}
      <section className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              The LINN ecosystem
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              From window boxes to commercial fields.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ECOSYSTEM_TIERS.map((tier) => {
              const Icon = tier.icon;
              return (
                <div
                  key={tier.name}
                  className={`rounded-3xl border p-8 flex flex-col justify-between transition-all ${
                    tier.flagship
                      ? 'bg-foreground text-background border-foreground'
                      : 'bg-card border-border hover:border-primary/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Icon className={`h-6 w-6 ${tier.flagship ? 'text-secondary' : 'text-primary'}`} />
                      <span
                        className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                          tier.active
                            ? 'bg-primary/15 text-primary'
                            : tier.flagship
                            ? 'bg-background/20 text-background'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {tier.tag}
                      </span>
                    </div>

                    <h3 className={`text-xl font-semibold mb-2 ${tier.flagship ? 'text-background' : 'text-foreground'}`}>
                      {tier.name}
                    </h3>
                    <p className={`text-sm mb-6 ${tier.flagship ? 'text-background/70' : 'text-muted-foreground'}`}>
                      {tier.for}
                    </p>
                  </div>

                  <div>
                    <div className="pt-4 border-t border-border/40 text-xs flex justify-between items-center mb-4">
                      <span className={tier.flagship ? 'text-background/60' : 'text-muted-foreground'}>
                        Target scale
                      </span>
                      <span className={`font-semibold ${tier.flagship ? 'text-background' : 'text-foreground'}`}>
                        {tier.scale}
                      </span>
                    </div>

                    <Link
                      to={tier.link}
                      className={`inline-flex items-center text-xs font-semibold ${
                        tier.flagship ? 'text-secondary hover:underline' : 'text-primary hover:underline'
                      }`}
                    >
                      Learn more <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. TECHNOLOGY THAT DISAPPEARS BANNER */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative container mx-auto px-6 max-w-4xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-foreground/70 mb-4">
            Our Philosophy
          </p>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-6">
            Technology that disappears into the environment.
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed mb-8 max-w-2xl mx-auto">
            We believe the best technology is the kind you forget is there. LINN is
            designed to fade into the background — quietly sensing, learning and
            acting in service of healthier plants and a healthier planet.
          </p>
          <Link
            to="/technology"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-background px-7 text-base font-medium text-foreground shadow hover:bg-background/90 transition-colors"
          >
            Explore our technology <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 13. INDUSTRY APPLICATIONS */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Industry applications
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
              Wherever things grow.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SECTOR_APPLICATIONS.map((sector, idx) => (
              <Link
                key={sector.title}
                to="/solutions"
                className="group rounded-3xl bg-muted/40 hover:bg-primary hover:text-primary-foreground transition-all duration-300 p-8 cursor-pointer"
              >
                <div className="text-3xl font-mono text-primary group-hover:text-primary-foreground/70 mb-6">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-semibold mb-2">{sector.title}</h3>
                <div className="inline-flex items-center text-sm opacity-70 group-hover:opacity-100">
                  Explore solution <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 14. COLLABORATE WITH LINN */}
      <section className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3">
              <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
                Collaborate with LINN
              </p>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-6 leading-[1.05]">
                Pilot Programs
                <br />
                & Partnerships.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-5">
                LINN is currently collaborating with early adopters, growers and
                technology partners to help shape the future of intelligent irrigation.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We welcome discussions around pilot deployments, commercial
                partnerships and distribution opportunities.
              </p>
              <Link
                to="/contact#partnerships"
                className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-base font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
              >
                Discuss a Partnership <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 gap-4">
              {[
                {
                  icon: FlaskConical,
                  title: 'Pilot deployments',
                  desc: 'Home gardens, nurseries and controlled growing environments.',
                },
                {
                  icon: Handshake,
                  title: 'Commercial partnerships',
                  desc: 'Agricultural, retail and channel collaborations.',
                },
                {
                  icon: Earth,
                  title: 'Distribution program',
                  desc: 'Bring LINN to new regions and markets.',
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-border bg-card p-5 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 15. INTERACTIVE HOW IT WORKS */}
      <HowItWorks />

      {/* 16. HARDWARE 3D EXPLORER */}
      <HardwareExplorer />

      {/* 17. LIVE PLATFORM SIMULATOR */}
      <LivePlatformDashboard />

      {/* 18. ECOSYSTEM TOPOLOGY */}
      <EcosystemTopology />

      {/* 19. COMPARISON TABLE */}
      <ComparisonTable />

      {/* 20. CAPABILITIES GRID */}
      <CapabilitiesGrid />

      {/* 21. ROADMAP */}
      <Roadmap />

      {/* 22. TECH STACK */}
      <TechStack />

      {/* 23. DISTRIBUTOR MAP */}
      <DistributorMap />

      {/* 24. FAQ ACCORDION */}
      <FaqSection />

      {/* 25. PIONEER PROGRAM */}
      <PioneerProgram />
    </Layout>
  );
};
