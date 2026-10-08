import React from 'react';
import { Link } from 'react-router-dom';
import {
  Brain,
  Activity,
  Bell,
  Droplets,
  CloudSun,
  Sparkles,
  ChartLine,
  Layers,
  Sliders,
  Smartphone,
  ArrowRight,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PioneerProgram } from '../components/PioneerProgram';
import { IconBadge } from '../components/IconBadge';

const PLATFORM_CAPABILITIES = [
  {
    id: 'intelligence',
    icon: Brain,
    title: 'Environmental Intelligence',
    desc: 'Continuously interpret soil, climate and growth signals into clear, actionable guidance.',
  },
  {
    id: 'monitoring',
    icon: Activity,
    title: 'Real-Time Monitoring',
    desc: 'Live moisture, temperature and humidity insights across every plant, zone and site.',
  },
  {
    id: 'alerts',
    icon: Bell,
    title: 'Smart Alerts',
    desc: 'Quiet, meaningful notifications — only when something needs your attention.',
  },
  {
    id: 'predictive',
    icon: Droplets,
    title: 'Predictive Watering',
    desc: 'Anticipates needs before plants show stress, balancing water use and plant health.',
  },
  {
    id: 'weather',
    icon: CloudSun,
    title: 'Weather Awareness',
    desc: 'Adapts irrigation to forecasts — skipping watering when rain is on the way.',
  },
  {
    id: 'ai',
    icon: Sparkles,
    title: 'AI Recommendations',
    desc: 'Personalized care guidance that learns each plant, season and environment.',
  },
  {
    id: 'history',
    icon: ChartLine,
    title: 'Historical Insights',
    desc: 'Understand long-term trends in water, climate and plant performance.',
  },
  {
    id: 'multi',
    icon: Layers,
    title: 'Multi-Site Management',
    desc: 'One dashboard for one balcony or a network of farms across geographies.',
  },
];

const PLATFORM_PILLARS = [
  {
    icon: Sliders,
    title: 'Precision',
    desc: 'Every decision tied to live, plant-specific data.',
  },
  {
    icon: Smartphone,
    title: 'Simplicity',
    desc: 'An interface that disappears — until you need it.',
  },
  {
    icon: Layers,
    title: 'Scale',
    desc: 'From a single plant to a global operation, on one platform.',
  },
];

export const Platform: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="Platform"
        title={
          <>
            Environmental
            <br />
            Intelligence Platform.
          </>
        }
        description="Bring together monitoring, automation and intelligent insights through a unified platform designed for modern growers."
      >
        <div className="flex flex-wrap items-center gap-4">
          <Link
            to="/demo"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors"
          >
            Launch Live Demo <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <a
            href="#capabilities"
            className="btn-nav inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background px-6 text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            View Capabilities
          </a>
        </div>
      </PageHeader>

      {/* Live Demo Callout Card */}
      <section className="pb-8">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto rounded-3xl border border-primary/30 bg-primary/5 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Interactive Preview
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25">
                  LIVE DEMO
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                A look inside Synk Core
              </h3>
              <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                Experience our read-only live demo dashboard. See how Synk watches a pot, evaluates root-zone moisture, explains every watering decision, and records a tamper-evident audit log.
              </p>
            </div>
            <Link
              to="/demo"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors shrink-0"
            >
              Open Live Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Dashboard Graphic Showcase */}
      <section className="pb-12">
        <div className="container mx-auto px-6">
          <div className="relative max-w-6xl mx-auto">
            <div className="absolute -inset-10 bg-gradient-to-br from-primary/15 via-secondary/10 to-transparent rounded-[3rem] blur-3xl pointer-events-none" />
            <div className="relative rounded-[2rem] overflow-hidden shadow-[0_40px_100px_-20px_hsl(var(--primary)/0.3)] border border-border">
              <img
                src="/assets/dashboard-UhseBmnc.jpg"
                alt="LINN platform dashboard overview"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Capabilities
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              Built to make better decisions about water.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLATFORM_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.id}
                  id={cap.id}
                  tabIndex={0}
                  className="card-interactive scroll-mt-32 group rounded-3xl border border-border bg-card p-8 hover:border-primary/40 hover:shadow-[0_20px_60px_-30px_hsl(var(--primary)/0.4)] transition-all cursor-default"
                >
                  <IconBadge icon={Icon} className="mb-6" />
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            {PLATFORM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} tabIndex={0} className="card-interactive group rounded-3xl border border-transparent p-6 transition-all cursor-default">
                  <IconBadge icon={Icon} className="mb-5" />
                  <h3 className="text-2xl font-semibold mb-3 text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PioneerProgram />
    </Layout>
  );
};
