import React, { useRef, useState, useEffect } from 'react';
import { cn } from '../lib/utils';

const ROADMAP_ITEMS = [
  {
    title: 'Synk Core Prototype',
    period: 'Current benchtop build',
    status: 'Prototype',
    highlight: true,
    body: 'ESP32-S3 controller with capacitive soil moisture probe, DS18B20 soil temperature, AHT10 air temperature & humidity, and a small pump.',
  },
  {
    title: 'Sensor Self-Check & Decision Log',
    period: 'Interactive demo live on site',
    status: 'Working in demo',
    highlight: true,
    body: 'Flags unphysical moisture jumps, explains every decision in plain words, and seals entries with SHA-256 fingerprints.',
  },
  {
    title: 'Pump Safety Limits',
    period: 'Control guardrails',
    status: 'Designed',
    highlight: true,
    body: '60 s maximum run time, 10 min cooldown between runs, and a dry-run guard (Designed).',
  },
  {
    title: 'Pilot Testing',
    period: 'Applications open in India',
    status: 'In progress',
    highlight: false,
    body: 'Preparing early Synk Core units for controlled pilot trials with home and nursery growers.',
  },
  {
    title: 'Tank-Level & Pump-Run Check',
    period: 'Hardware verification',
    status: 'Next',
    highlight: false,
    body: 'Direct reservoir level sensing and hardware confirmation that water actually flowed when the pump ran.',
  },
  {
    title: 'Synk Home & Mobile App',
    period: 'Multi-pot terrace & garden',
    status: 'In development',
    highlight: false,
    body: 'Multi-pot support for balconies and home gardens with a companion app (App planned).',
  },
  {
    title: 'Synk Grow & LoRa Link',
    period: 'Nurseries & greenhouses',
    status: 'Vision',
    highlight: false,
    body: 'Multi-zone scheduling and long-range LoRa nodes for nurseries and controlled growing spaces.',
  },
  {
    title: 'Synk Field',
    period: 'Farm-scale coordination',
    status: 'Vision',
    highlight: false,
    body: 'Multi-plot irrigation with verifiable decision records from a single plant to a whole farm.',
  },
];

export const Roadmap: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleCount, setVisibleCount] = useState(ROADMAP_ITEMS.length);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          ROADMAP_ITEMS.forEach((_, idx) => {
            setTimeout(() => setVisibleCount(idx + 1), idx * 140);
          });
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const progressPercent = (3 / ROADMAP_ITEMS.length) * 100;

  return (
    <section
      id="where-we-are"
      ref={sectionRef}
      className="py-24 md:py-32 scroll-mt-20"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-4">
            Where we are
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6 text-foreground">
            From prototype bench to field pilots.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Nothing is deployed or sold today. Here is an honest look at what works in
            our prototype and demo, what is Designed, and what is Planned next.
          </p>
        </div>

        {/* Honest Stage Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <span className="font-semibold text-foreground">
              Current stage: Prototype &amp; Demo Verification
            </span>
            <span>Pilot applications open</span>
          </div>
          <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Grid of roadmap items */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ROADMAP_ITEMS.map((item, idx) => {
            const isRevealed = idx < visibleCount;

            return (
              <div
                key={item.title}
                style={{
                  opacity: isRevealed ? 1 : 0.4,
                  transform: isRevealed ? 'translateY(0)' : 'translateY(10px)',
                  transition: 'all 0.5s ease',
                }}
                className={cn(
                  'rounded-2xl border p-6 flex flex-col justify-between transition-all bg-card',
                  item.highlight
                    ? 'border-primary/45 shadow-sm'
                    : 'border-border'
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-semibold text-muted-foreground font-mono">
                      0{idx + 1}
                    </span>
                    <span
                      className={cn(
                        'text-xs font-semibold px-2.5 py-0.5 rounded-full',
                        item.highlight
                          ? 'bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35'
                          : 'bg-muted text-muted-foreground border border-border'
                      )}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.body}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border">
                  <p className="text-xs font-medium text-foreground/75">
                    {item.period}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
