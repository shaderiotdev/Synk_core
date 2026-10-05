import React from 'react';
import {
  Cpu,
  Radio,
  Cloud,
  Server,
  CloudSun,
  Usb,
  RefreshCw,
  Sparkles,
  Zap,
} from 'lucide-react';

const TECH_STACK = [
  { name: 'ESP32-S3', role: 'Controller core', icon: Cpu },
  { name: 'MQTT', role: 'Realtime messaging', icon: Radio },
  { name: 'Oracle Cloud', role: 'Secure infrastructure', icon: Cloud },
  { name: 'Node.js', role: 'Platform services', icon: Server },
  { name: 'Weather API', role: 'Forecast intelligence', icon: CloudSun },
  { name: 'USB-C', role: 'Programming & power', icon: Usb },
  { name: 'OTA Updates', role: 'Remote firmware', icon: RefreshCw },
  { name: 'AI Models', role: 'Predictive watering', icon: Sparkles },
  { name: 'Edge Computing', role: 'Offline autonomy', icon: Zap },
];

export const TechStack: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-foreground text-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-secondary mb-4">
            Technology
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            A modern stack, engineered for the field.
          </h2>
          <p className="text-lg text-background/70">
            Industrial hardware, edge intelligence and cloud services working as
            one continuous system.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
          {TECH_STACK.map(({ name, role, icon: Icon }, idx) => (
            <div
              key={name}
              style={{ animationDelay: `${idx * 70}ms` }}
              className="group animate-fade-in rounded-2xl border border-background/10 bg-background/5 p-6 transition-all duration-500 hover:bg-background/10 hover:border-secondary/40 hover:-translate-y-1"
            >
              <div className="relative mb-4">
                <div className="h-10 w-10 rounded-xl bg-background/10 flex items-center justify-center text-secondary transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-background mb-1">{name}</h3>
              <p className="text-sm text-background/60">{role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
