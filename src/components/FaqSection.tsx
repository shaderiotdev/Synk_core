import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const FAQS = [
  {
    q: 'Does LINN really keep watering without internet?',
    a: 'Yes. Schedules, moisture thresholds and the most recent weather forecast are stored on the controller. If your connection drops, irrigation continues exactly as programmed and every event is logged locally, then synced when the network returns.',
  },
  {
    q: 'How difficult is installation?',
    a: 'Most installs take under an hour. LINN wires into standard 24V AC valves and pump relays, sensors plug into labelled terminals, and setup is completed over USB-C or the mobile app — no specialist tooling required.',
  },
  {
    q: 'What happens during a power cut?',
    a: 'Onboard battery backup keeps the controller, real-time clock and sensor readings alive so schedules and history survive the outage. When mains power returns, LINN resumes the plan without a manual reset.',
  },
  {
    q: 'How does weather forecasting affect irrigation?',
    a: 'LINN downloads local forecasts ahead of time. Cycles are deferred before expected rainfall and extended during heat, and because forecasts are cached, that intelligence still applies while offline.',
  },
  {
    q: 'Which sensors are supported?',
    a: 'Soil moisture and soil temperature probes, air temperature and humidity, water tank level and flow sensing. Additional probes can be added per zone as your site grows.',
  },
  {
    q: 'Can irrigation be fully automated across multiple zones?',
    a: 'Yes. Each zone gets its own schedule, moisture guardrails and priority. LINN sequences zones to respect pump capacity, and you can override or run any zone manually.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">
              FAQ
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
              Questions, answered.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Everything growers ask before deploying LINN in the field.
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
                    className="flex w-full items-center justify-between text-left font-medium transition-colors hover:text-primary focus:outline-none"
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
