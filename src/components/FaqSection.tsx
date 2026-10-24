import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const FAQS = [
  {
    q: 'What exists today, and is anything for sale?',
    a: 'Only a prototype (Synk Core) and this interactive demo exist today. The prototype runs on an ESP32-S3 with a capacitive soil moisture probe, a DS18B20 soil temperature sensor, an AHT10 air temperature and humidity sensor, and a small pump with Designed safety limits. LoRa, a tank-level sensor, a pump-run check, and the mobile app are Planned. Nothing is deployed or sold yet.',
  },
  {
    q: 'Does Synk keep working when the internet drops?',
    a: 'Yes (Designed / Working in demo). Sensor checks, target-band comparisons, and pump decisions run on the controller itself. When offline, decisions continue and every entry is signed with SHA-256 and stored locally to sync later.',
  },
  {
    q: 'How does Synk check its own sensors before watering?',
    a: 'Before acting on a reading, Synk checks whether the value is within physical bounds and whether it jumped faster than water can move through soil (for example, +18 percentage points in 2 seconds). If a reading looks faulty, Synk flags it, keeps the pump off, and records the reason in the log.',
  },
  {
    q: 'What safety limits protect against over-watering?',
    a: 'Pump control is Designed with three guardrails: a 60 s maximum continuous run time, a 10 min mandatory cooldown between runs, and a dry-run guard (Designed).',
  },
  {
    q: 'What do the four source tags mean?',
    a: 'Every reading, decision, or visual carries one of four labels: SIMULATED (sample value from a recorded demo run), COMPUTED (worked out by the controller from other values, such as estimated tank volume or SHA-256 hashes), AWAITING SENSOR (slot ready for hardware not connected yet), or LIVE (direct reading from a connected sensor — nothing is LIVE on this site today).',
  },
  {
    q: 'How do I join a pilot?',
    a: 'Use the Join a pilot form below or email info@synkcore.in directly. Pilot applications are open for early testing in India.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="questions" className="py-24 md:py-32 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-4">
              Questions
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6 text-foreground">
              Straight answers.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              What works today on the bench and in the demo, how safety limits are
              Designed, and what is Planned next.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-border border-y border-border">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div key={faq.q} className="py-6">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="flex w-full items-center justify-between text-left font-medium transition-colors hover:text-primary focus:outline-none cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg md:text-xl font-semibold text-foreground pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 text-muted-foreground transition-transform duration-300 shrink-0',
                        isOpen && 'rotate-180 text-primary'
                      )}
                    />
                  </button>

                  <div
                    className={cn(
                      'grid transition-all duration-300 ease-in-out',
                      isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-base text-muted-foreground leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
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
