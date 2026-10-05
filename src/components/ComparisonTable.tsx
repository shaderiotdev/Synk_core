import React, { useState } from 'react';
import { Droplets, Timer, Cpu, Check, X, Minus } from 'lucide-react';
import { cn } from '../lib/utils';

const CRITERIA = [
  'Responds to real soil conditions',
  'Weather-aware scheduling',
  'Works without internet',
  'Remote visibility & alerts',
  'Water savings',
  'Scales to multiple zones',
];

const COMPARISON_OPTIONS = [
  {
    id: 'traditional',
    name: 'Traditional Irrigation',
    tagline: 'Manual valves, hoses and guesswork.',
    icon: Droplets,
    waterUse: 100,
    labour: 'High — daily attention',
    yieldImpact: 'Inconsistent',
    verdicts: ['no', 'no', 'yes', 'no', 'no', 'no'],
  },
  {
    id: 'timer',
    name: 'Timer Based Irrigation',
    tagline: 'Fixed schedules that ignore the field.',
    icon: Timer,
    waterUse: 78,
    labour: 'Medium — manual resets',
    yieldImpact: 'Predictable, not optimal',
    verdicts: ['no', 'no', 'yes', 'partial', 'partial', 'partial'],
  },
  {
    id: 'linn',
    name: 'LINN Smart Irrigation',
    tagline: 'Sensor and forecast driven, offline-first.',
    icon: Cpu,
    waterUse: 45,
    labour: 'Low — runs itself',
    yieldImpact: 'Consistent, healthier growth',
    verdicts: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'],
    featured: true,
  },
];

const VERDICT_ICONS = {
  yes: Check,
  no: X,
  partial: Minus,
};

export const ComparisonTable: React.FC = () => {
  const [selectedId, setSelectedId] = useState('linn');

  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">
            Comparison
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            Three ways to water. One that thinks.
          </h2>
          <p className="text-lg text-muted-foreground">
            Select an approach to see how it performs across the things that
            actually matter in the field.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {COMPARISON_OPTIONS.map((item, idx) => {
            const isSelected = selectedId === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                onMouseEnter={() => setSelectedId(item.id)}
                style={{ animationDelay: `${idx * 90}ms` }}
                className={cn(
                  'animate-fade-in text-left rounded-2xl border p-8 transition-all duration-500 cursor-pointer',
                  isSelected
                    ? 'border-primary bg-background shadow-xl md:-translate-y-2'
                    : 'border-border bg-background/60 hover:border-primary/40',
                  item.featured && isSelected && 'ring-1 ring-primary/30'
                )}
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={cn(
                      'h-12 w-12 rounded-xl flex items-center justify-center transition-colors duration-500',
                      isSelected
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  {item.featured && (
                    <span className="text-xs uppercase tracking-wider text-primary border border-primary/30 rounded-full px-3 py-1">
                      Recommended
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-8">{item.tagline}</p>

                <div className="mb-8">
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">
                      Relative water use
                    </span>
                    <span className="text-sm font-medium tabular-nums">
                      {item.waterUse}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all duration-700 ease-out',
                        item.featured ? 'bg-primary' : 'bg-muted-foreground/50'
                      )}
                      style={{ width: isSelected ? `${item.waterUse}%` : '0%' }}
                    />
                  </div>
                </div>

                <ul className="space-y-3">
                  {CRITERIA.map((criterion, cIdx) => {
                    const verdict = item.verdicts[cIdx] as 'yes' | 'no' | 'partial';
                    const VerdictIcon = VERDICT_ICONS[verdict];

                    return (
                      <li
                        key={criterion}
                        className="flex items-center gap-3 text-sm transition-all duration-500"
                        style={{
                          opacity: isSelected ? 1 : 0.55,
                          transform: isSelected ? 'translateX(0)' : 'translateX(-4px)',
                          transitionDelay: isSelected ? `${cIdx * 60}ms` : '0ms',
                        }}
                      >
                        <span
                          className={cn(
                            'h-5 w-5 shrink-0 rounded-full flex items-center justify-center',
                            verdict === 'yes' && 'bg-primary/15 text-primary',
                            verdict === 'no' && 'bg-destructive/10 text-destructive',
                            verdict === 'partial' && 'bg-muted text-muted-foreground'
                          )}
                        >
                          <VerdictIcon className="h-3 w-3" />
                        </span>
                        <span className={verdict === 'no' ? 'text-muted-foreground' : ''}>
                          {criterion}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 pt-6 border-t border-border grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                      Labour
                    </p>
                    <p>{item.labour}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                      Outcome
                    </p>
                    <p>{item.yieldImpact}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
