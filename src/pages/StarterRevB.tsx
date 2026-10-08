import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Sliders,
  Monitor,
  Cable,
  WifiOff,
  BatteryCharging,
  Radio,
  Sprout,
  Warehouse,
  Leaf,
  Droplets,
  Factory,
  CloudSun,
  Sun,
  Shield,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { cn } from '../lib/utils';
import { IconBadge } from '../components/IconBadge';

interface ProductView {
  label: string;
  src: string;
  alt: string;
}

const PRODUCT_VIEWS: ProductView[] = [
  {
    label: 'Front',
    src: '/assets/controller-3d-DuKdRCH_.png',
    alt: 'Front view of the LINN STARTER Rev-B irrigation controller',
  },
  {
    label: 'Installed',
    src: '/assets/hero-controller-m3XORkc5.jpg',
    alt: 'LINN STARTER Rev-B installed beside irrigation equipment in field',
  },
  {
    label: 'System',
    src: '/assets/linn-starter-Bs0uN2rg.jpg',
    alt: 'LINN STARTER controller unit with connected cables',
  },
  {
    label: 'Dashboard',
    src: '/assets/dashboard-UhseBmnc.jpg',
    alt: 'LINN cloud and edge dashboard overview',
  },
  {
    label: 'Internal',
    src: '/assets/real-world-IlemMV0j.jpg',
    alt: 'Internal service view of the LINN STARTER Rev-B controller',
  },
  {
    label: 'Lifestyle',
    src: '/assets/app-lifestyle-CYmZeR4Q.jpg',
    alt: 'Using LINN platform in greenhouse environment',
  },
];

const DESIGN_DETAILS = [
  {
    id: 'status',
    title: 'At-a-glance status',
    description:
      'A discreet light bar communicates operating state across a plant room or equipment bay.',
    icon: Sliders,
  },
  {
    id: 'display',
    title: 'Protected local display',
    description:
      'Essential zone, schedule and system information remains available directly at the controller.',
    icon: Monitor,
  },
  {
    id: 'entry',
    title: 'Clean cable entry',
    description:
      'Bottom-only field wiring keeps water paths controlled and installations visually ordered.',
    icon: Cable,
  },
  {
    id: 'offline',
    title: 'Offline-first control',
    description:
      'Local schedules and irrigation decisions continue when a network connection is unavailable.',
    icon: WifiOff,
  },
  {
    id: 'power',
    title: 'Backup-ready',
    description:
      'A separated expansion area supports future backup power without compromising service access.',
    icon: BatteryCharging,
  },
  {
    id: 'expand',
    title: 'Built to expand',
    description:
      'Reserved paths prepare the platform for longer-range connectivity, fieldbus and solar integration.',
    icon: Radio,
  },
];

const APPLICATIONS = [
  {
    title: 'Agriculture',
    description: 'Reliable zone and pump control for field installations.',
    icon: Sprout,
  },
  {
    title: 'Greenhouses',
    description: 'Consistent irrigation across controlled growing zones.',
    icon: Warehouse,
  },
  {
    title: 'Landscape',
    description: 'Weather-aware operation for campuses and estates.',
    icon: Leaf,
  },
  {
    title: 'Water systems',
    description: 'Local oversight for tanks, pumps and distribution.',
    icon: Droplets,
  },
];

const SPECIFICATIONS = [
  ['258 × 228 × 78 mm', 'Enclosure'],
  ['210 × 180 mm', 'Controller board'],
  ['IP65', 'Sealing target'],
  ['4 × M3', 'Board mounts'],
  ['Bottom', 'Cable entry'],
  ['Wall', 'Primary mount'],
];

export const StarterRevB: React.FC = () => {
  const [activeViewIndex, setActiveViewIndex] = useState(0);
  const [activeDetailIndex, setActiveDetailIndex] = useState(0);

  const activeView = PRODUCT_VIEWS[activeViewIndex];
  const activeDetail = DESIGN_DETAILS[activeDetailIndex];

  const handleCycleView = (offset: number) => {
    setActiveViewIndex(
      (prev) => (prev + offset + PRODUCT_VIEWS.length) % PRODUCT_VIEWS.length
    );
  };

  return (
    <Layout>
      {/* 1. INDUSTRIAL HERO */}
      <section className="relative min-h-[92vh] overflow-hidden border-b border-border bg-foreground pt-28 text-background">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(hsl(var(--background)/0.08)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--background)/0.08)_1px,transparent_1px)] [background-size:64px_64px]" />

        <div className="relative container mx-auto grid min-h-[calc(92vh-7rem)] items-center gap-12 px-6 pb-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="z-10 max-w-xl animate-fade-in">
            <div className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-secondary">
              <span className="h-px w-9 bg-secondary" />
              Commercial irrigation control
            </div>

            <h1 className="mb-7 text-5xl font-semibold leading-[1.02] tracking-normal text-background md:text-7xl">
              LINN STARTER
              <br />
              <span className="text-secondary">Rev-B</span>
            </h1>

            <p className="mb-4 text-xl leading-relaxed text-background/85 md:text-2xl">
              Intelligent irrigation that keeps working.
            </p>
            <p className="mb-9 max-w-lg leading-relaxed text-background/60">
              A field-ready controller for farms, greenhouses, landscapes and
              water-management systems—built for dependable local operation and
              connected oversight.
            </p>

            <div className="mb-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact#partnerships"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-secondary px-6 text-sm font-semibold text-secondary-foreground shadow hover:bg-secondary/90 transition-colors"
              >
                Request product briefing <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <a
                href="#product-views"
                className="btn-nav inline-flex h-12 items-center justify-center rounded-xl border border-background/25 bg-transparent px-6 text-sm font-medium text-background hover:bg-background/10 transition-colors"
              >
                Explore the product <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-3 border-y border-background/15 py-5 text-sm">
              <div>
                <strong className="block text-xl text-background">IP65</strong>
                <span className="text-background/50">Design target</span>
              </div>
              <div>
                <strong className="block text-xl text-background">24V</strong>
                <span className="text-background/50">Field power</span>
              </div>
              <div>
                <strong className="block text-xl text-background">Offline</strong>
                <span className="text-background/50">Local control</span>
              </div>
            </div>
          </div>

          <div className="relative self-end lg:self-center">
            <div className="absolute inset-x-16 bottom-8 h-20 rounded-full bg-primary/40 blur-3xl pointer-events-none" />
            <img
              src="/assets/controller-3d-DuKdRCH_.png"
              alt="LINN STARTER Rev-B industrial irrigation controller"
              className="relative w-full rounded-2xl object-cover drop-shadow-[0_40px_70px_hsl(var(--primary)/0.4)]"
            />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-md border border-background/15 bg-foreground/80 px-3 py-2 text-xs text-background backdrop-blur-lg">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
              </span>
              Local control active
            </div>
          </div>
        </div>
      </section>

      {/* 2. SUB-BAR */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto grid grid-cols-2 gap-px bg-border px-0 md:grid-cols-4">
          {[
            'Wall-mounted',
            'Bottom cable entry',
            'Weather-aware',
            'Expansion-ready',
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 bg-card px-6 py-5 text-sm font-medium text-foreground"
            >
              <Check className="h-4 w-4 text-primary" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* 3. PRODUCT STUDY GALLERY */}
      <section id="product-views" className="scroll-mt-20 py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
                Product study
              </p>
              <h2 className="text-4xl font-semibold leading-tight tracking-normal text-foreground md:text-6xl">
                Designed from every angle.
              </h2>
            </div>
            <p className="max-w-md leading-relaxed text-muted-foreground">
              A compact wall-mounted architecture with clear service access,
              protected controls and disciplined field wiring.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_11rem]">
            {/* Main Stage */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg flex items-center justify-center p-4 min-h-[22rem] md:min-h-[30rem]">
              <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-border/70 bg-background/85 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {activeView.label} view
              </div>

              <img
                src={activeView.src}
                alt={activeView.alt}
                className="max-h-[28rem] w-full object-contain animate-fade-in"
              />

              <div className="absolute bottom-4 right-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleCycleView(-1)}
                  aria-label="Previous product view"
                  className="h-9 w-9 rounded-lg border border-border bg-background/85 flex items-center justify-center text-foreground hover:bg-background transition-colors backdrop-blur-md cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCycleView(1)}
                  aria-label="Next product view"
                  className="h-9 w-9 rounded-lg border border-border bg-background/85 flex items-center justify-center text-foreground hover:bg-background transition-colors backdrop-blur-md cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <a
                  href={activeView.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${activeView.label} view full size`}
                  className="h-9 w-9 rounded-lg border border-border bg-background/85 flex items-center justify-center text-foreground hover:bg-background transition-colors backdrop-blur-md"
                >
                  <Maximize2 className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* View Selector Tabs */}
            <div
              className="grid grid-cols-3 gap-2 lg:grid-cols-1"
              role="tablist"
              aria-label="Product views"
            >
              {PRODUCT_VIEWS.map((view, idx) => {
                const isSelected = activeViewIndex === idx;
                return (
                  <button
                    key={view.label}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveViewIndex(idx)}
                    className={cn(
                      'h-auto min-h-14 justify-start rounded-xl border px-3 py-2 text-left transition-all cursor-pointer flex flex-col lg:flex-row items-start lg:items-center gap-2',
                      isSelected
                        ? 'border-primary bg-primary/10 text-primary font-semibold shadow-sm'
                        : 'border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40'
                    )}
                  >
                    <span className="hidden text-[10px] font-semibold text-muted-foreground lg:block">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-medium">
                      {view.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICE ARCHITECTURE DETAILS */}
      <section className="border-y border-border bg-muted/30 py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
              <img
                src="/assets/real-world-IlemMV0j.jpg"
                alt="Internal service architecture of LINN STARTER Rev-B"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/90 to-transparent p-6 pt-24 text-background">
                <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                  Service architecture
                </p>
                <p className="mt-2 text-sm text-background/70">
                  Separated control, wiring and expansion areas.
                </p>
              </div>
            </div>

            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
                Purposeful by design
              </p>
              <h2 className="mb-7 text-4xl font-semibold leading-tight tracking-normal text-foreground md:text-5xl">
                Field clarity without visual noise.
              </h2>

              <div
                className="grid grid-cols-2 gap-2"
                role="tablist"
                aria-label="Product design details"
              >
                {DESIGN_DETAILS.map((detail, idx) => {
                  const isSelected = activeDetailIndex === idx;
                  const Icon = detail.icon;

                  return (
                    <button
                      key={detail.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveDetailIndex(idx)}
                      className={cn(
                        'group h-auto min-h-20 justify-start whitespace-normal rounded-xl border p-4 text-left transition-all cursor-pointer flex flex-col gap-2',
                        isSelected
                          ? 'border-primary bg-primary/10 shadow-sm'
                          : 'border-border bg-card hover:border-primary/40'
                      )}
                    >
                      <IconBadge icon={Icon} active={isSelected} size="md" />
                      <span className="text-sm font-semibold text-foreground">
                        {detail.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                key={activeDetail.id}
                className="mt-6 rounded-2xl border-l-4 border-primary bg-card p-6 border border-border animate-fade-in shadow-sm"
              >
                <p className="text-lg font-semibold text-foreground">
                  {activeDetail.title}
                </p>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {activeDetail.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. APPLICATIONS */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
                One controller. Many environments.
              </p>
              <h2 className="text-4xl font-semibold leading-tight tracking-normal text-foreground md:text-5xl">
                Built for the places water matters.
              </h2>
            </div>

            <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {APPLICATIONS.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  tabIndex={0}
                  className="card-interactive group bg-card p-7 transition-colors hover:bg-muted/40 cursor-default"
                >
                  <IconBadge icon={Icon} className="mb-8" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. INSTALLATION-READY CONCEPT */}
      <section className="relative min-h-[70vh] overflow-hidden bg-foreground">
        <img
          src="/assets/hero-controller-m3XORkc5.jpg"
          alt="LINN STARTER Rev-B installed in an agricultural irrigation system"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/80 to-transparent" />

        <div className="relative container mx-auto flex min-h-[70vh] items-center px-6 py-24">
          <div className="max-w-xl text-background">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-secondary">
              Installation-ready concept
            </p>
            <h2 className="mb-6 text-4xl font-semibold leading-tight tracking-normal md:text-6xl">
              Engineered to belong in the field.
            </h2>
            <p className="mb-9 text-lg leading-relaxed text-background/70">
              Wall mounting, concealed cable routing and a matte enclosure create
              an installation that feels deliberate—not improvised.
            </p>

            <div className="grid grid-cols-3 gap-5 border-y border-background/20 py-6">
              <div tabIndex={0} className="group cursor-default">
                <IconBadge icon={Factory} className="mb-2" />
                <span className="text-sm text-background/70">Industrial sites</span>
              </div>
              <div tabIndex={0} className="group cursor-default">
                <IconBadge icon={CloudSun} className="mb-2" />
                <span className="text-sm text-background/70">Outdoor-ready</span>
              </div>
              <div tabIndex={0} className="group cursor-default">
                <IconBadge icon={Sun} className="mb-2" />
                <span className="text-sm text-background/70">Solar-ready path</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PHYSICAL SPECIFICATIONS */}
      <section className="border-b border-border bg-muted/30 py-24 md:py-28">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
                Product envelope
              </p>
              <h2 className="text-4xl font-semibold tracking-normal text-foreground md:text-5xl">
                Made around the real system.
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
                The enclosure is designed around the full 210 × 180 mm Rev-B
                board—without shrinking the product or relocating field connections.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
              {SPECIFICATIONS.map(([spec, label]) => (
                <div key={label} className="bg-card p-5">
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="mt-2 text-lg font-semibold text-foreground">
                    {spec}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 8. BRING LINN STARTER TO YOUR MARKET CTA */}
      <section className="py-24 text-center md:py-32">
        <div className="container mx-auto max-w-3xl px-6">
          <IconBadge icon={Shield} size="lg" className="mx-auto mb-6" />
          <h2 className="text-4xl font-semibold leading-tight tracking-normal text-foreground md:text-6xl">
            Bring LINN STARTER Rev-B to your market.
          </h2>
          <p className="mx-auto mb-9 mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            We’re opening conversations with pilot customers, installation
            partners and distributors across agricultural and water-management
            markets.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/contact#partnerships"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              Discuss a pilot <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="btn-nav inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background px-7 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              Contact LINN
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};
