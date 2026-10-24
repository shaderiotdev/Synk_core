import React from 'react';
import {
  FlaskConical,
  Clock,
  MapPin,
  Mail,
  ArrowRight,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PioneerProgram } from '../components/PioneerProgram';
import { IconBadge } from '../components/IconBadge';

const SIX_RULES = [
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
];

const STAGE_CARDS = [
  {
    icon: FlaskConical,
    title: 'What exists today',
    body: 'Synk Core single-plant prototype (ESP32-S3, capacitive soil moisture sensor, DS18B20 soil temperature, AHT10 air temperature & humidity, and a relay-driven pump with Designed safety limits) and the interactive simulated demo on this site.',
  },
  {
    icon: Clock,
    title: 'What does not exist yet',
    body: 'Nothing is deployed or sold today. Multi-pot setups (Synk Home, In development), nursery beds (Synk Grow, Vision), farm plots (Synk Field, Vision), LoRa links, tank-level sensors, and the mobile app are not built yet.',
  },
  {
    icon: MapPin,
    title: 'Where',
    body: 'India',
  },
  {
    icon: Mail,
    title: 'Contact',
    body: 'info@synkcore.in · synkcore.in',
  },
];

export const About: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="About Synk"
        title="Why Synk exists, and the rules it follows."
        description="Synk is built in India. Here is what it is for, how it is built, and what we won't do."
      />

      {/* Mission & Direction */}
      <section id="vision" className="py-12 md:py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div className="rounded-3xl border border-border bg-card p-10 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Our mission
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground mb-4">
              Give each plant what it needs, and show how the decision was made.
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Irrigation should answer one question: what does this plant need right
              now? Saving water follows from getting that right. Synk answers it plant
              by plant, checks its own sensors before acting, explains every decision
              in plain words, and keeps a record anyone can check.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-card p-10 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Where we are going
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground mb-4">
              From one pot on a bench to multi-pot gardens, nurseries, and farms.
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              We are starting with a single-plant prototype (Synk Core) in India. Once
              sensor self-checks, Designed pump limits, and tamper-evident records are
              proven on real plants in pilot runs, we will bring the same loop to Synk
              Home, Synk Grow, and Synk Field.
            </p>
          </div>
        </div>
      </section>

      {/* Six Rules We Build By */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Six rules we build by
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              Same rules on the bench and in the field.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SIX_RULES.map((rule) => (
              <div
                key={rule.num}
                tabIndex={0}
                className="interactive-card rounded-3xl border border-border bg-card p-8 cursor-default flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-mono font-semibold text-primary mb-3">
                    {rule.num}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {rule.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {rule.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stage Today: Four Honesty Cards */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Stage today
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              What exists today, and what does not.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STAGE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  tabIndex={0}
                  className="interactive-card rounded-3xl border border-border bg-card p-7 cursor-default flex flex-col justify-between"
                >
                  <div>
                    <IconBadge icon={Icon} className="mb-5" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collaborate (replaces Press & Investors and Careers) */}
      <section id="collaborate" className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Collaborate
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-6">
            Test with us or talk to us.
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            We are preparing small, collaborative pilot runs in India. If you grow
            plants at home, run a nursery, or research irrigation and want to test a
            prototype or share feedback, we would be glad to hear from you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#join-a-pilot"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-base font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              Join a pilot <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="mailto:info@synkcore.in"
              className="nav-btn-interactive inline-flex h-12 items-center justify-center rounded-full border border-border bg-background px-6 text-base font-medium text-foreground"
            >
              Email info@synkcore.in
            </a>
          </div>
        </div>
      </section>

      <PioneerProgram />
    </Layout>
  );
};
