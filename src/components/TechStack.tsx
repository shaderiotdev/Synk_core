import React from 'react';
import {
  Cpu,
  Droplets,
  Thermometer,
  Wind,
  ShieldCheck,
  Waves,
  KeyRound,
  WifiOff,
  Radio,
  Flag,
} from 'lucide-react';
import { IconBadge } from './IconBadge';

const TECH_STACK = [
  {
    name: 'ESP32-S3',
    role: 'Controller core · Runs sensor checks, decisions & hashing on device',
    status: 'Prototype',
    icon: Cpu,
  },
  {
    name: 'Capacitive Soil Probe',
    role: 'Root-zone moisture sensing with jump & range sanity checks',
    status: 'Prototype',
    icon: Droplets,
  },
  {
    name: 'DS18B20 Probe',
    role: 'Digital soil temperature probe in the root zone',
    status: 'Prototype',
    icon: Thermometer,
  },
  {
    name: 'AHT10 Sensor',
    role: 'Ambient air temperature and relative humidity sensing',
    status: 'Prototype',
    icon: Wind,
  },
  {
    name: 'Flagsmith',
    role: 'Feature flags pick the watering strategy, a kill switch stops every pump, and A/B experiments prove what saves water',
    status: 'Working',
    icon: Flag,
  },
  {
    name: 'Sensor Self-Check',
    role: 'Flags unphysical jumps (+18 pts in 2 s) and holds the pump off',
    status: 'Working in demo',
    icon: ShieldCheck,
  },
  {
    name: 'Pump Safety Limits',
    role: '60 s maximum run, 10 min cooldown, and dry-run guard (Designed)',
    status: 'Designed',
    icon: Waves,
  },
  {
    name: 'SHA-256 Event Log',
    role: 'Every decision is hashed and bundled into a verifiable daily fingerprint',
    status: 'Working in demo',
    icon: KeyRound,
  },
  {
    name: 'Offline Local Store',
    role: 'Decisions continue without internet and sync when connectivity returns',
    status: 'Designed',
    icon: WifiOff,
  },
  {
    name: 'LoRa, Tank & Flow Checks',
    role: 'Long-range field radio, tank-level sensor, and pump-run check',
    status: 'Planned',
    icon: Radio,
  },
];

export const TechStack: React.FC = () => {
  return (
    <section
      id="under-the-hood"
      className="py-24 md:py-32 bg-[#2E3D28] text-[#E8E9DF] overflow-hidden scroll-mt-20"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="dm-11 uppercase text-[#A9B887] mb-4">
            Under the hood
          </p>
          <h2 className="tanker-h2 mb-6 text-[#E8E9DF]">
            Simple, inspectable parts — no black boxes.
          </h2>
          <p className="text-lg text-[#B9C0AD] leading-relaxed">
            Every sensor, safety limit, and log format in Synk is chosen so you can see
            what is connected today, what is computed, and what is planned next.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TECH_STACK.map(({ name, role, status, icon: Icon }, idx) => (
            <div
              key={name}
              tabIndex={0}
              style={{ animationDelay: `${idx * 70}ms` }}
              className="interactive-card group animate-fade-in rounded-2xl border border-[#E8E9DF]/15 bg-[#364630] p-6 transition-all duration-300 cursor-default flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <IconBadge icon={Icon} size="sm" />
                  <span className="dm-11 px-2.5 py-0.5 rounded-full bg-[#2E3D28] text-[#A9B887] border border-[#A9B887]/40">
                    {status}
                  </span>
                </div>
                <h4 className="dm-22 text-[#E8E9DF] mb-1.5">{name}</h4>
                <p className="text-sm text-[#B9C0AD] leading-relaxed">{role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
