import React, { useState, useEffect } from 'react';
import { Droplets, ShieldCheck, Sliders, Waves, KeyRound, Wifi, WifiOff } from 'lucide-react';
import { IconBadge } from './IconBadge';
import { SourceTag } from './SourceTag';
import { type SourceType } from '../data/demoFixtures';

const STEPS: Array<{
  icon: React.ElementType;
  title: string;
  tag: SourceType;
  desc: string;
  example: string;
}> = [
  {
    icon: Droplets,
    title: 'Read',
    tag: 'SIMULATED',
    desc: 'The soil probe, soil temperature and air conditions are read.',
    example: 'Example: 06:12, moisture 34.0%.',
  },
  {
    icon: ShieldCheck,
    title: 'Check',
    tag: 'SIMULATED',
    desc: 'Readings that do not make sense are rejected.',
    example: 'Example: 13:05, +18 points in 1 minute, held and not trusted.',
  },
  {
    icon: Sliders,
    title: 'Decide',
    tag: 'SIMULATED',
    desc: "Moisture is compared with the plant's target band of 35 to 46%, and the reason is written down.",
    example: 'Example: 34.0% is below 35%, so water.',
  },
  {
    icon: Waves,
    title: 'Water',
    tag: 'SIMULATED',
    desc: 'The pump runs only as long as needed, within a 60 s limit and a 10 min cooldown (Designed).',
    example: 'Example: 110 ml, pump ran 22 s.',
  },
  {
    icon: KeyRound,
    title: 'Record',
    tag: 'SIMULATED',
    desc: 'The decision is fingerprinted with SHA-256 and stored in a daily record.',
    example: 'Example: cb1016f3...07f2.',
  },
];

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [offlineMode, setOfflineMode] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="how-synk-decides" className="py-24 md:py-32 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              How Synk decides
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              From reading to record, in one continuous loop.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setOfflineMode((prev) => !prev)}
            aria-pressed={offlineMode}
            className={`group inline-flex items-center gap-3 rounded-full border px-5 py-3 text-sm font-medium transition-all duration-500 cursor-pointer ${
              offlineMode
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
            }`}
          >
            {offlineMode ? (
              <WifiOff className="h-4 w-4 text-primary-foreground" />
            ) : (
              <Wifi className="h-4 w-4 text-primary" />
            )}
            Simulate internet outage
          </button>
        </div>

        <div className="relative">
          <ol className="grid gap-6 lg:grid-cols-5">
            {STEPS.map((step, idx) => {
              const isCurrent = activeStep === idx;
              const isPassedOrCurrent = idx <= activeStep;
              const Icon = step.icon;

              return (
                <li key={step.title}>
                  <button
                    type="button"
                    onMouseEnter={() => {
                      setIsPaused(true);
                      setActiveStep(idx);
                    }}
                    onMouseLeave={() => setIsPaused(false)}
                    onFocus={() => {
                      setIsPaused(true);
                      setActiveStep(idx);
                    }}
                    onBlur={() => setIsPaused(false)}
                    onClick={() => setActiveStep(idx)}
                    className={`interactive-card group w-full h-full text-left rounded-3xl border p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      isCurrent
                        ? 'border-primary bg-primary/5 shadow-md'
                        : 'border-border bg-background/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <div className="flex items-center gap-2.5">
                          <IconBadge
                            icon={Icon}
                            active={isPassedOrCurrent}
                            size="md"
                          />
                          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                            Step {idx + 1}
                          </span>
                        </div>
                        <SourceTag type={step.tag} />
                      </div>

                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {idx + 1} {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground mb-3">
                        {step.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-border/60 text-xs font-mono text-foreground/90">
                      {step.example}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Online / Offline Banner */}
        <div
          className={`mt-10 rounded-3xl border p-6 md:p-8 transition-all duration-500 ${
            offlineMode
              ? 'border-primary/50 bg-primary/10'
              : 'border-border bg-muted/30'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full opacity-70 animate-ping bg-primary" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              <p className="text-base md:text-lg text-foreground leading-relaxed font-medium">
                {offlineMode
                  ? 'Offline. Decisions continue on the device. The record is kept and syncs when the connection returns.'
                  : 'Online. Decisions are made on the device and the record is synced.'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
              <span className="text-xs font-mono px-2.5 py-1 rounded-full border border-border bg-background text-foreground">
                {offlineMode ? 'Sync: Queued on device' : 'Sync: Active'}
              </span>
              <SourceTag type="SIMULATED" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
