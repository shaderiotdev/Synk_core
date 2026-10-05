import React, { useState, useEffect } from 'react';
import { CloudSun, Cpu, Droplets, Waves, Sprout, Wifi, WifiOff } from 'lucide-react';

const STEPS = [
  {
    icon: CloudSun,
    title: 'Weather Forecast',
    desc: 'Rain and temperature outlooks are pulled in and cached locally.',
    offline: 'Uses the last synced forecast — no connection required.',
  },
  {
    icon: Cpu,
    title: 'LINN Controller',
    desc: 'On-device intelligence turns data into an irrigation decision.',
    offline: 'Decisions run entirely on the controller.',
  },
  {
    icon: Droplets,
    title: 'Soil Moisture Sensor',
    desc: 'Live readings confirm what the ground actually needs.',
    offline: 'Sensors keep reporting over the local wired link.',
  },
  {
    icon: Waves,
    title: 'Pump & Valves',
    desc: 'Water is released precisely — the right amount, the right moment.',
    offline: 'Schedules execute exactly as planned.',
  },
  {
    icon: Sprout,
    title: 'Healthy Crops',
    desc: 'Consistent growing conditions, season after season.',
    offline: 'Growth never pauses when the network does.',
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
    }, 2400);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="how-it-works" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              How It Works
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              From forecast to field,
              <br />
              in one continuous loop.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setOfflineMode((prev) => !prev)}
            aria-pressed={offlineMode}
            className={`group inline-flex items-center gap-3 rounded-full border px-5 py-3 text-sm font-medium transition-all duration-500 ${
              offlineMode
                ? 'border-accent bg-accent/15 text-foreground'
                : 'border-border bg-background text-muted-foreground hover:border-primary/50'
            }`}
          >
            {offlineMode ? (
              <WifiOff className="h-4 w-4 text-accent-foreground" />
            ) : (
              <Wifi className="h-4 w-4 text-primary" />
            )}
            {offlineMode
              ? 'Internet disconnected — still running'
              : 'Simulate internet outage'}
          </button>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute left-0 right-0 top-[3.25rem] h-px bg-border">
            <div
              className={`h-px transition-all duration-700 ease-out ${
                offlineMode ? 'bg-accent' : 'bg-primary'
              }`}
              style={{ width: `${((activeStep + 1) / STEPS.length) * 100}%` }}
            />
          </div>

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
                    className={`w-full text-left rounded-3xl border p-6 transition-all duration-500 ${
                      isCurrent
                        ? 'border-primary/40 bg-background shadow-[0_24px_60px_-30px_hsl(var(--primary)/0.6)] -translate-y-1'
                        : 'border-border bg-background/60 hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <span
                        className={`relative flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-500 ${
                          isPassedOrCurrent
                            ? offlineMode
                              ? 'bg-accent/20 text-foreground'
                              : 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        {isCurrent && (
                          <span
                            className={`absolute inset-0 rounded-2xl animate-ping opacity-40 ${
                              offlineMode ? 'bg-accent' : 'bg-primary'
                            }`}
                          />
                        )}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        Step {idx + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {offlineMode ? step.offline : step.desc}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Live Network State Explanation Card */}
        <div
          className={`mt-10 rounded-3xl border p-6 md:p-8 transition-all duration-500 ${
            offlineMode
              ? 'border-accent/50 bg-accent/10'
              : 'border-border bg-muted/30'
          }`}
        >
          <div className="flex items-start gap-4">
            <span className="relative mt-1 flex h-2.5 w-2.5 flex-shrink-0">
              <span
                className={`absolute inline-flex h-full w-full rounded-full opacity-70 animate-ping ${
                  offlineMode ? 'bg-accent' : 'bg-primary'
                }`}
              />
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                  offlineMode ? 'bg-accent' : 'bg-primary'
                }`}
              />
            </span>
            <p className="text-base md:text-lg text-foreground leading-relaxed">
              {offlineMode ? (
                <>
                  <span className="font-semibold">Offline mode active.</span> Cloud
                  sync is down, yet LINN keeps sensing, deciding and irrigating on its
                  own. Every event is logged locally and uploaded the moment
                  connectivity returns.
                </>
              ) : (
                <>
                  <span className="font-semibold">Online and synced.</span> Forecasts,
                  sensor history and remote controls stay live across every site in
                  your dashboard.
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
