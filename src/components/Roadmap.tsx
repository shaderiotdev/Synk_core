import React, { useRef, useState, useEffect } from 'react';
import { cn } from '../lib/utils';

const ROADMAP_ITEMS = [
  {
    title: 'LINN Starter',
    period: 'Shipping',
    phase: 'shipped',
    body: 'The first node — soil, light and climate sensing for home growers.',
  },
  {
    title: 'Battery Backup',
    period: 'Shipping',
    phase: 'shipped',
    body: 'Irrigation continues through power cuts with onboard energy reserve.',
  },
  {
    title: 'Local Scheduler',
    period: 'Shipping',
    phase: 'shipped',
    body: 'Schedules stored and executed on the controller, no cloud required.',
  },
  {
    title: 'Mobile App',
    period: 'In progress',
    phase: 'progress',
    body: 'Live status, manual runs and alerts from anywhere in the world.',
  },
  {
    title: 'Solar Integration',
    period: 'In progress',
    phase: 'progress',
    body: 'Off-grid deployments for remote fields and greenhouses.',
  },
  {
    title: 'LoRa Connectivity',
    period: 'Next',
    phase: 'planned',
    body: 'Long-range mesh linking dozens of zones across large sites.',
  },
  {
    title: 'LINN Pro',
    period: 'Next',
    phase: 'planned',
    body: 'Multi-zone industrial controller for nurseries and commercial farms.',
  },
  {
    title: 'AI Analytics',
    period: 'Horizon',
    phase: 'planned',
    body: 'Predictive water budgets and crop-aware irrigation intelligence.',
  },
];

const PHASE_LABELS: Record<string, string> = {
  shipped: 'Shipped',
  progress: 'In progress',
  planned: 'Planned',
};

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
            setTimeout(() => setVisibleCount(idx + 1), idx * 180);
          });
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const progressPercent = (visibleCount / ROADMAP_ITEMS.length) * 100;

  return (
    <section ref={sectionRef} className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">
            Roadmap
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            Built step by step, in the field.
          </h2>
          <p className="text-lg text-muted-foreground">
            Every release makes irrigation more resilient, scalable and intelligent.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden mb-12">
          <div
            className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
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
                  item.phase === 'shipped'
                    ? 'border-primary/40 shadow-sm'
                    : 'border-border'
                )}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-muted-foreground">
                      0{idx + 1}
                    </span>
                    <span
                      className={cn(
                        'text-xs font-medium px-2.5 py-0.5 rounded-full',
                        item.phase === 'shipped' && 'bg-primary/10 text-primary',
                        item.phase === 'progress' && 'bg-accent/20 text-accent-foreground',
                        item.phase === 'planned' && 'bg-muted text-muted-foreground'
                      )}
                    >
                      {PHASE_LABELS[item.phase]}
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
                  <p className="text-xs font-medium text-foreground/70">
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
