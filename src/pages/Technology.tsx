import React from 'react';
import {
  Activity,
  Brain,
  Droplets,
  CloudSun,
  ChartLine,
  Sparkles,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PioneerProgram } from '../components/PioneerProgram';

const TECH_PILLARS = [
  {
    icon: Activity,
    title: 'Intelligent Sensing',
    desc: 'A new generation of sensing built for the realities of soil, climate and living plants.',
  },
  {
    icon: Brain,
    title: 'Environmental Intelligence',
    desc: 'An intelligence layer that interprets signals from each environment into clear guidance.',
  },
  {
    icon: Droplets,
    title: 'Precision Irrigation',
    desc: 'Watering decisions made in real time, plant by plant, drop by drop.',
  },
  {
    icon: CloudSun,
    title: 'Climate Awareness',
    desc: 'Forecast-aware adjustments that align irrigation with the natural rhythm of weather.',
  },
  {
    icon: ChartLine,
    title: 'Predictive Analytics',
    desc: 'Models that anticipate water needs and surface long-term trends.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Recommendations',
    desc: 'Plant-specific care guidance that gets smarter every season.',
  },
];

export const Technology: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="Technology"
        title={
          <>
            An intelligence layer
            <br />
            for the natural world.
          </>
        }
        description="LINN's technology pairs intelligent sensing with environmental AI to make irrigation precise, predictive and sustainable — from the home to the field."
      />

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TECH_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-border bg-card p-8 hover:border-primary/40 hover:shadow-[0_20px_60px_-30px_hsl(var(--primary)/0.4)] transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6 max-w-4xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Our approach
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-8">
            Technology that disappears into the environment.
          </h2>
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>
              We believe the best technology is the kind you forget is there. LINN
              is designed to fade into the background — quietly sensing, learning
              and acting in service of healthier plants and a healthier planet.
            </p>
            <p>
              Every layer of LINN — from sensing to intelligence to irrigation — is
              built to be reliable, secure and operate at scale, whether it lives
              in a balcony pot or across a commercial farm.
            </p>
            <p className="text-foreground font-medium">
              Less manual work. Less wasted water. Better outcomes for every plant.
            </p>
          </div>
        </div>
      </section>

      <PioneerProgram />
    </Layout>
  );
};
