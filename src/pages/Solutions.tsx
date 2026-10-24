import React from 'react';
import { House, Trees, Building2, Wheat } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PioneerProgram } from '../components/PioneerProgram';
import { IconBadge } from '../components/IconBadge';

const SOLUTIONS = [
  {
    icon: House,
    title: 'Single plants & indoor pots',
    productStatus: 'Synk Core · Prototype',
    problem:
      'Indoor pots are easy to over-water or forget, and cheap moisture probes often drift or corrode without warning.',
    howSynkHelps:
      'Synk Core reads capacitive soil moisture, soil temperature and air conditions, checks whether the reading makes sense, waters within Designed pump limits, and logs the reason.',
    tags: [
      'Per-pot target band',
      'Sensor self-check',
      'Designed 60 s pump limit',
    ],
    whatToExpect:
      'A clear record of when the plant was watered, why, and when a reading was held.',
  },
  {
    icon: Trees,
    title: 'Balconies & terrace gardens',
    productStatus: 'Synk Home · In development',
    problem:
      'Sun and wind dry balcony pots at different speeds. A single timer leaves some pots dry and others waterlogged.',
    howSynkHelps:
      'Synk Home is being designed to give each pot or group of pots its own target band while sharing a water tank and dry-run guard.',
    tags: [
      'Per-pot targets (Planned)',
      'Shared tank estimate (Designed)',
      'Offline local decisions (Designed)',
    ],
    whatToExpect:
      'Each pot watered on its own readings, with a shared log you can check from your phone.',
  },
  {
    icon: Building2,
    title: 'Nurseries & greenhouses',
    productStatus: 'Synk Grow · Vision',
    problem:
      'Different beds hold different crops and stages, and manual watering leaves no record of what was watered, when, or why.',
    howSynkHelps:
      'Synk Grow is planned to run per-zone rules, flag faulty probes before a bed is over-watered, and keep a tamper-evident daily log for each bench or bed.',
    tags: [
      'Zone-by-zone rules (Planned)',
      'Sensor self-check (Planned)',
      'Verifiable daily log (Working in demo)',
    ],
    whatToExpect:
      'An inspectable watering record for every bed, exportable as CSV or JSON.',
  },
  {
    icon: Wheat,
    title: 'Farms & orchards',
    productStatus: 'Synk Field · Vision',
    problem:
      'Across open plots, connectivity is patchy, sensors get knocked or fail, and stuck valves go unnoticed until crops suffer.',
    howSynkHelps:
      'Synk Field is our long-term vision: offline-first controllers linked over LoRa, checking sensors per plot and sealing a season-long watering record.',
    tags: [
      'LoRa link SX1278 (Planned)',
      'Offline-first control (Designed)',
      'Tamper-evident log (Working in demo)',
    ],
    whatToExpect:
      'Plot-by-plot decisions that keep running without internet and sync when a link returns.',
  },
];

export const Solutions: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="Where Synk fits"
        title="Same rules, different scales."
        description="Whether it is one pot on a desk or beds in a nursery, the problem is the same: give each plant what it needs, catch bad readings, and keep a record."
      />

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-6">
          {SOLUTIONS.map((sol) => {
            const Icon = sol.icon;
            const isPrototype = sol.productStatus.includes('Prototype');

            return (
              <div
                key={sol.title}
                tabIndex={0}
                className="interactive-card group rounded-3xl border border-border bg-card p-8 md:p-10 cursor-default flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <IconBadge icon={Icon} active={isPrototype} />
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        isPrototype
                          ? 'bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35'
                          : 'bg-muted text-muted-foreground border border-border'
                      }`}
                    >
                      {sol.productStatus}
                    </span>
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
                        How Synk helps
                      </p>
                      <p className="text-foreground/90 leading-relaxed">
                        {sol.howSynkHelps}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                        Tags
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {sol.tags.map((tag) => (
                          <li
                            key={tag}
                            className="text-xs px-3 py-1.5 rounded-full bg-muted text-foreground"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-border text-sm">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                    What to expect
                  </p>
                  <p className="text-foreground font-medium leading-relaxed">
                    {sol.whatToExpect}
                  </p>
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
