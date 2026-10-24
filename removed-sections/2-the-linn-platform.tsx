// REMOVED SECTION 2: THE LINN PLATFORM
// Heading: "A unified system for intelligent plant care." (Matching "See every growing environment. Anywhere.")
// Eyebrow: "The LINN platform"
// Feature cards: PLATFORM_FEATURES (6 capability items)
// Originally rendered in src/pages/Home.tsx (Section 7)

import React from 'react';
import { Activity, Droplets, Leaf, Smartphone, Layers, Sparkles } from 'lucide-react';
import { IconBadge } from '../src/components/IconBadge';

export const PLATFORM_FEATURES = [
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

export const TheLinnPlatformSection: React.FC = () => {
  return (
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
                tabIndex={0}
                className="interactive-card group rounded-3xl border border-border bg-card p-8 cursor-default"
              >
                <IconBadge icon={Icon} className="mb-4" />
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
  );
};
