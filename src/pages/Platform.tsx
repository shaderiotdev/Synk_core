import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ShieldCheck,
  FileText,
  Waves,
  KeyRound,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PioneerProgram } from '../components/PioneerProgram';
import { IconBadge } from '../components/IconBadge';
import { LivePlatformDashboard } from '../components/LivePlatformDashboard';
import { SourceTag } from '../components/SourceTag';

const PLATFORM_CAPABILITIES = [
  {
    id: 'readings',
    icon: Activity,
    status: 'Working in demo',
    title: 'Live & simulated readings',
    desc: 'Soil moisture, soil temperature, air temperature and humidity, each with a source tag.',
  },
  {
    id: 'self-check',
    icon: ShieldCheck,
    status: 'Working in demo',
    title: 'Sensor self-check',
    desc: 'Flags readings that jump too fast or fall outside a believable range, and holds watering until the sensor settles.',
  },
  {
    id: 'reasons',
    icon: FileText,
    status: 'Working in demo',
    title: 'Plain-language reasons',
    desc: 'Every run, skip or hold is logged with the rule and the numbers that triggered it.',
  },
  {
    id: 'pump-limits',
    icon: Waves,
    status: 'Designed',
    title: 'Pump safety limits',
    desc: '60 s maximum run, 10 min cooldown and a dry-run guard, enforced on the controller.',
  },
  {
    id: 'tamper-log',
    icon: KeyRound,
    status: 'Working in demo',
    title: 'Tamper-evident log',
    desc: 'Each decision gets a SHA-256 fingerprint, bundled into a daily record you can verify in your browser.',
  },
  {
    id: 'synk-twin',
    icon: Layers,
    status: 'Working in demo',
    title: 'Synk Twin',
    desc: 'Switch between a Terrace view and a Farm view and click any pot or plot to inspect its state.',
  },
];

const PLATFORM_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Check before acting',
    desc: 'A bad reading is worse than no reading. Synk checks the sensor before it runs the pump.',
  },
  {
    icon: FileText,
    title: 'Explain in plain words',
    desc: 'No mystery scores. Every decision names the reading and the threshold.',
  },
  {
    icon: KeyRound,
    title: 'Leave a record you can check',
    desc: 'Anyone can recompute the fingerprint and confirm the log has not been edited.',
  },
];

export const Platform: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="Platform"
        title="See every reading, every check, and every reason."
        description="The Synk view shows what the sensors read, whether the reading was trusted, what the controller decided, and the fingerprint that seals the record."
      >
        <div className="flex flex-wrap items-center gap-4">
          <Link
            to="/demo"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors"
          >
            See it run <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <a
            href="#capabilities"
            className="nav-btn-interactive inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background px-6 text-sm font-medium text-foreground"
          >
            What it shows
          </a>
        </div>
      </PageHeader>

      {/* Simulated Demo Callout Card */}
      <section className="pb-8">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto rounded-3xl border border-primary/30 bg-primary/5 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Interactive Preview
                </span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
                  SIMULATED DEMO
                </span>
                <SourceTag type="SIMULATED" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                A look inside Synk Core
              </h3>
              <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                Open the read-only demo to see how Synk watches a pot, checks root-zone
                moisture, explains each watering decision, and writes a tamper-evident
                log. All values in the demo are simulated.
              </p>
            </div>
            <Link
              to="/demo"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors shrink-0"
            >
              See it run <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Simulated Dashboard Preview (replaces old static image) */}
      <LivePlatformDashboard />

      {/* Capabilities Grid */}
      <section id="capabilities" className="py-24 md:py-32 scroll-mt-24">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              What it shows
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              Six things you can inspect on every run.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PLATFORM_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.id}
                  id={cap.id}
                  tabIndex={0}
                  className="scroll-mt-32 interactive-card group rounded-3xl border border-border bg-card p-8 cursor-default flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <IconBadge icon={Icon} />
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
                        {cap.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-foreground">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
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
                <div key={pillar.title} tabIndex={0} className="group cursor-default">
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
