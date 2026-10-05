import React from 'react';
import { House, Trees, Building, Sprout, Building2, Wheat } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PioneerProgram } from '../components/PioneerProgram';

const SOLUTIONS = [
  {
    icon: House,
    title: 'Home Plants',
    problem:
      'Indoor plants are easy to over- or under-water, especially when life gets busy or travel calls.',
    solution:
      'LINN Starter monitors each plant continuously and waters only when needed.',
    benefits: [
      'Healthy plants year-round',
      'Effortless care while traveling',
      'Up to 50% less water',
    ],
    outcomes: 'Thriving indoor greenery with almost zero effort.',
  },
  {
    icon: Trees,
    title: 'Balcony Gardens',
    problem:
      'Balconies face wind, sun and temperature swings — plants dry out fast and unevenly.',
    solution:
      'Per-pot intelligence with weather-aware irrigation tuned to your microclimate.',
    benefits: [
      'Adapts to weather automatically',
      'Per-plant watering',
      'Live mobile monitoring',
    ],
    outcomes: 'A beautiful balcony that looks after itself.',
  },
  {
    icon: Building,
    title: 'Rooftop Gardens',
    problem:
      'Rooftop installations are exposed and high-maintenance, with no easy way to monitor them.',
    solution:
      'Remote, multi-zone monitoring with intelligent irrigation across the rooftop.',
    benefits: [
      'Remote oversight',
      'Multi-zone control',
      'Reduced manual labor',
    ],
    outcomes: 'Resilient rooftop gardens with predictable performance.',
  },
  {
    icon: Sprout,
    title: 'Nurseries',
    problem:
      'Plant nurseries depend on labor-intensive watering with little visibility into plant health.',
    solution:
      'Operator dashboards with automated irrigation and live environmental data per zone.',
    benefits: [
      'Lower labor cost',
      'Better survival rates',
      'Operational visibility',
    ],
    outcomes: 'Scale plant care without scaling headcount.',
  },
  {
    icon: Building2,
    title: 'Greenhouses',
    problem:
      'Greenhouse climate and irrigation need tight, coordinated control to deliver consistent yields.',
    solution:
      'Climate-aware irrigation tuned to crop, season and zone — managed from one platform.',
    benefits: ['Stable conditions', 'Optimized water use', 'Higher yields'],
    outcomes: 'Predictable, repeatable greenhouse performance.',
  },
  {
    icon: Wheat,
    title: 'Commercial Agriculture',
    problem:
      'Field-scale irrigation is expensive, water-intensive and often imprecise.',
    solution:
      'LINN Agro brings field-scale environmental intelligence and AI-driven irrigation strategy.',
    benefits: ['Significant water savings', 'Climate resilience', 'Yield insights'],
    outcomes: 'More food, with measurably less water.',
  },
];

export const Solutions: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="Solutions"
        title={
          <>
            Built for wherever
            <br />
            things grow.
          </>
        }
        description="From a single windowsill to a thousand-hectare farm — LINN delivers intelligent irrigation tailored to the environment you grow in."
      />

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-6">
          {SOLUTIONS.map((sol) => {
            const Icon = sol.icon;
            return (
              <div
                key={sol.title}
                className="group rounded-3xl border border-border bg-card p-8 md:p-10 hover:border-primary/40 hover:shadow-[0_20px_60px_-30px_hsl(var(--primary)/0.4)] transition-all"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Icon className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                </div>

                <h2 className="text-2xl font-semibold text-foreground mb-6">
                  {sol.title}
                </h2>

                <div className="space-y-5 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                      Problem
                    </p>
                    <p className="text-foreground/90 leading-relaxed">
                      {sol.problem}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">
                      Solution
                    </p>
                    <p className="text-foreground/90 leading-relaxed">
                      {sol.solution}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                      Benefits
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {sol.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="text-xs px-3 py-1.5 rounded-full bg-muted text-foreground"
                        >
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                      Expected outcome
                    </p>
                    <p className="text-foreground font-medium leading-relaxed">
                      {sol.outcomes}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <PioneerProgram />
    </Layout>
  );
};
