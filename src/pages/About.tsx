import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Wheat, Leaf, Earth, ArrowRight } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PioneerProgram } from '../components/PioneerProgram';
import { IconBadge } from '../components/IconBadge';

const GUIDING_THEMES = [
  {
    icon: Droplets,
    title: 'Water conservation',
    desc: 'Make every drop count, at every scale.',
  },
  {
    icon: Wheat,
    title: 'Sustainable agriculture',
    desc: 'Help growers do more with less.',
  },
  {
    icon: Leaf,
    title: 'Better growing outcomes',
    desc: 'Healthier plants, more resilient environments.',
  },
  {
    icon: Earth,
    title: 'Global impact',
    desc: 'A platform that serves homes and farms worldwide.',
  },
];

export const About: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="About LINN"
        title={
          <>
            Building the intelligence layer
            <br />
            for the natural world.
          </>
        }
        description="LINN exists to help every plant receive the right care at the right time — from a single home plant to global agriculture."
      />

      {/* Mission & Vision */}
      <section id="vision" className="py-12 md:py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10">
          {[
            {
              title: 'Our mission',
              body: 'Help every plant receive the right care at the right time — with intelligence, precision and respect for the resources it takes to grow.',
            },
            {
              title: 'Our vision',
              body: 'Become the intelligence layer connecting plants, growers and environments worldwide — from windowsills to commercial agriculture.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-border bg-card p-10 shadow-sm"
            >
              <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-4">
                {item.title}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why LINN exists */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/mission-BZextt7R.jpg"
            alt="Nature and plant cultivation"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40" />
        </div>

        <div className="relative container mx-auto px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Why LINN exists
            </p>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-foreground mb-8 leading-[1.05]">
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

      {/* What we stand for */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              What we stand for
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              Themes that guide every decision.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {GUIDING_THEMES.map((theme) => {
              const Icon = theme.icon;
              return (
                <div
                  key={theme.title}
                  tabIndex={0}
                  className="card-interactive group rounded-3xl border border-border bg-card p-8 shadow-sm hover:border-primary/40 transition-all cursor-default"
                >
                  <IconBadge icon={Icon} className="mb-5" />
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {theme.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {theme.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Press & Investors */}
      <section id="press" className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Press & investors
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-6">
            Partner with LINN.
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            We work with investors, distributors, retailers, commercial growers and
            strategic partners building the future of intelligent irrigation.
          </p>
          <Link
            to="/contact#partnerships"
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-base font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
          >
            Get in touch <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="py-24 md:py-32">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Careers
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-6">
            Build the future of intelligent irrigation with us.
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            We're a small, focused team working at the intersection of hardware,
            software and the natural world. If that sounds like home — we'd love to
            meet you.
          </p>
          <Link
            to="/contact"
            className="btn-nav inline-flex h-11 items-center justify-center rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            Say hello <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>

      <PioneerProgram />
    </Layout>
  );
};
