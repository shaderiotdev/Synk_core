// REMOVED SECTION 7: PARTNERS
// Heading: "Pilot Programs & Partnerships."
// Eyebrow: "Collaborate with LINN"
// Features: 3 partnership cards (Pilot deployments, Commercial partnerships, Distribution program), "Discuss a Partnership" CTA
// Originally rendered in src/pages/Home.tsx (Section 14, lines 783-852)

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, Handshake, Earth } from 'lucide-react';
import { IconBadge } from '../src/components/IconBadge';

export const PARTNERSHIP_AREAS = [
  {
    icon: FlaskConical,
    title: 'Pilot deployments',
    desc: 'Home gardens, nurseries and controlled growing environments.',
  },
  {
    icon: Handshake,
    title: 'Commercial partnerships',
    desc: 'Agricultural, retail and channel collaborations.',
  },
  {
    icon: Earth,
    title: 'Distribution program',
    desc: 'Bring LINN to new regions and markets.',
  },
];

export const PartnersSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Collaborate with LINN
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-6 leading-[1.05]">
              Pilot Programs
              <br />
              & Partnerships.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-5">
              LINN is currently collaborating with early adopters, growers and
              technology partners to help shape the future of intelligent irrigation.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              We welcome discussions around pilot deployments, commercial
              partnerships and distribution opportunities.
            </p>
            <Link
              to="/contact#partnerships"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-base font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              Discuss a Partnership <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 gap-4">
            {PARTNERSHIP_AREAS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  tabIndex={0}
                  className="interactive-card group rounded-2xl border border-border bg-card p-5 flex items-start gap-4 cursor-default"
                >
                  <IconBadge icon={Icon} className="shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

// NAVBAR NOTE:
// The Navbar (src/components/Navbar.tsx) was verified and contains NO "Partners" link:
// Current NAV_LINKS: Products (/products), Platform (/platform), Solutions (/solutions), Technology (/technology), About (/about), Contact (/contact).
// No navbar modification was required.
