// REMOVED SECTION 5: THE LINN APP
// Heading: "Your garden in your pocket." (Matching "Every plant, in your pocket.")
// Eyebrow: "The LINN app"
// Features: Phone photo lifestyle image, live sensor / smart alerts bullets, "Explore the Platform" CTA
// Originally rendered in src/pages/Home.tsx (Section 10, lines 593-643)

import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';

export const TheLinnAppSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              The LINN app
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-6">
              Your garden in your pocket.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Monitor conditions, receive gentle reminders and check in on your
              plants from anywhere in the world. Simple for beginners, powerful for
              enthusiasts.
            </p>
            <div className="space-y-3 mb-8">
              {[
                'Live moisture, temperature and ambient light readings',
                'Historical charts and watering trend records',
                'Custom alerts and threshold adjustments per zone',
              ].map((bullet) => (
                <div key={bullet} className="flex items-center gap-3 text-sm text-foreground/85">
                  <span className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
            <Link
              to="/platform"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              Explore the Platform <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 bg-gradient-to-br from-primary/15 via-secondary/15 to-transparent rounded-[3rem] blur-3xl pointer-events-none" />
            <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-2xl">
              <img
                src="/assets/app-lifestyle-CYmZeR4Q.jpg"
                alt="Using the LINN mobile app to monitor home plants"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
