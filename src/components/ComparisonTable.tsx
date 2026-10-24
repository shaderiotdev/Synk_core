import React, { useState } from 'react';
import { Droplets, Timer, Cpu, Check, X, Minus } from 'lucide-react';
import { cn } from '../lib/utils';
import { IconBadge } from './IconBadge';
import { SourceTag } from './SourceTag';

const CRITERIA = [
  'Responds to the soil',
  'Explains its decisions',
  'Checks its own sensors',
  'Keeps a tamper-evident record',
  'Works without internet',
  'Works per plant',
];

const COMPARISON_OPTIONS = [
  {
    id: 'manual',
    name: 'Manual watering',
    status: 'Approach 1',
    tagline: 'Hoses, valves and judgment.',
    note: '',
    icon: Droplets,
    whenWrong: 'Missed days and over-watering',
    seeAfterwards: 'Only the state of the plant',
    verdicts: ['partial', 'no', 'no', 'no', 'yes', 'partial'],
  },
  {
    id: 'timer',
    name: 'Timer-based',
    status: 'Approach 2',
    tagline: "Fixed schedules that don't look at the soil.",
    note: '',
    icon: Timer,
    whenWrong: 'Rain and heat are ignored',
    seeAfterwards: 'Only the state of the plant',
    verdicts: ['no', 'no', 'no', 'no', 'yes', 'no'],
  },
  {
    id: 'synk',
    name: 'Synk',
    status: 'Our approach',
    tagline: 'Soil-driven, checks itself, shows its work.',
    note: 'Prototype. Shown working in simulation. Real readings in progress.',
    icon: Cpu,
    whenWrong: 'A bad reading is rejected',
    seeAfterwards: 'A reason and a record for each decision',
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
  const [selectedId, setSelectedId] = useState('synk');

  return (
    <section id="the-quiet-failure" className="py-24 md:py-32 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              The quiet failure
            </p>
            <SourceTag type="COMPUTED" />
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6 text-foreground">
            Three ways to water. One can show its work.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Most irrigation fails silently: a stuck valve, a drifting sensor, a missed run.
            Select an approach to see what it can tell you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {COMPARISON_OPTIONS.map((item, idx) => {
            const isSelected = selectedId === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                onMouseEnter={() => setSelectedId(item.id)}
                style={{ animationDelay: `${idx * 90}ms` }}
                className={cn(
                  'group animate-fade-in text-left rounded-2xl border p-8 transition-all duration-300 cursor-pointer flex flex-col justify-between',
                  isSelected
                    ? 'border-primary bg-primary/5 shadow-md'
                    : 'interactive-card border-border bg-background/60',
                  item.featured && isSelected && 'ring-1 ring-primary/30'
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <IconBadge icon={Icon} active={isSelected} />
                    <span
                      className={cn(
                        'text-xs uppercase tracking-wider rounded-full px-3 py-1 font-medium',
                        item.featured
                          ? 'bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35 font-semibold'
                          : 'text-muted-foreground border border-border bg-muted/50'
                      )}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold mb-1.5 text-foreground">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {item.tagline}
                  </p>
                  {item.note && (
                    <p className="text-xs font-medium text-primary bg-primary/10 border border-primary/25 rounded-xl px-3 py-2 mb-6">
                      {item.note}
                    </p>
                  )}

                  <ul className="space-y-3 mt-4">
                    {CRITERIA.map((criterion, cIdx) => {
                      const verdict = item.verdicts[cIdx] as 'yes' | 'no' | 'partial';
                      const VerdictIcon = VERDICT_ICONS[verdict];

                      return (
                        <li
                          key={criterion}
                          className="flex items-start gap-3 text-sm transition-all duration-500"
                          style={{
                            opacity: isSelected ? 1 : 0.65,
                            transform: isSelected ? 'translateX(0)' : 'translateX(-4px)',
                            transitionDelay: isSelected ? `${cIdx * 50}ms` : '0ms',
                          }}
                        >
                          <span
                            className={cn(
                              'h-5 w-5 shrink-0 rounded-full flex items-center justify-center mt-0.5',
                              verdict === 'yes' &&
                                'bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35',
                              verdict === 'no' &&
                                'bg-muted text-muted-foreground border border-dashed border-border',
                              verdict === 'partial' &&
                                'bg-muted text-foreground border border-border'
                            )}
                          >
                            <VerdictIcon className="h-3 w-3" />
                          </span>
                          <span
                            className={
                              verdict === 'no' ? 'text-muted-foreground' : 'text-foreground'
                            }
                          >
                            {criterion}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-border space-y-3 text-xs">
                  <div>
                    <p className="uppercase tracking-wider text-muted-foreground font-semibold mb-0.5">
                      When it goes wrong
                    </p>
                    <p className="text-foreground/90 leading-relaxed">{item.whenWrong}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wider text-muted-foreground font-semibold mb-0.5">
                      What you can see afterwards
                    </p>
                    <p className="text-foreground/90 leading-relaxed">{item.seeAfterwards}</p>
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
