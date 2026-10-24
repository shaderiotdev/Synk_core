// REMOVED SECTION: OUR MISSION
// Eyebrow: "Our Mission"
// Heading: "For a planet that grows more, with less."
// Background image: /assets/mission-BZextt7R.jpg
// Originally rendered in src/pages/Home.tsx (Section 9, lines 482-518)

import React from 'react';

export const OurMissionSection: React.FC = () => {
  return (
    <section className="relative py-24 md:py-40 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/assets/mission-BZextt7R.jpg"
          alt="Nature and plant cultivation"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40" />
      </div>

      <div className="relative container mx-auto px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Our Mission
          </p>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-foreground leading-[1.05] mb-8">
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
  );
};
