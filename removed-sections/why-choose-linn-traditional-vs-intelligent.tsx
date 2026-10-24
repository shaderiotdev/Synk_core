// REMOVED SECTION: WHY CHOOSE LINN
// Eyebrow: "Why choose LINN"
// Heading: "Traditional care vs. intelligent care."
// Originally rendered in src/pages/Home.tsx (Section 8, lines 424-480)

import React from 'react';
import { Check, X } from 'lucide-react';

export const WhyChooseLinnSection: React.FC = () => {
  return (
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
  );
};
