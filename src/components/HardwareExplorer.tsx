import React, { useState, useEffect } from 'react';
import { Zap, Plug, MonitorSmartphone, Usb, Cpu } from 'lucide-react';

const HOTSPOTS = [
  {
    id: 'power',
    icon: Zap,
    label: '24V Industrial Power',
    desc: 'Standard 24V DC input with surge protection and battery backup — the same power class used across professional irrigation infrastructure.',
    x: 28,
    y: 20,
  },
  {
    id: 'sensors',
    icon: Plug,
    label: 'Sensor Connections',
    desc: 'Multi-channel inputs for soil moisture, temperature and flow sensors, wired directly so readings never depend on the network.',
    x: 41,
    y: 22,
  },
  {
    id: 'oled',
    icon: MonitorSmartphone,
    label: 'OLED Display',
    desc: 'On-device zone status, live moisture and next irrigation window — readable in the field without opening an app.',
    x: 75,
    y: 41,
  },
  {
    id: 'usbc',
    icon: Usb,
    label: 'USB-C Programming',
    desc: 'Configure, update firmware and export logs over a single reversible USB-C port. No proprietary cables, no service tools.',
    x: 37,
    y: 64,
  },
  {
    id: 'relays',
    icon: Cpu,
    label: 'Relay Outputs',
    desc: 'Independently switched outputs drive pumps and solenoid valves across multiple zones, with screw terminals rated for the field.',
    x: 53,
    y: 82,
  },
];

export const HardwareExplorer: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % HOTSPOTS.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isPaused]);

  const activeHotspot = HOTSPOTS[selectedIndex];

  return (
    <section id="hardware" className="relative py-24 md:py-32 overflow-hidden bg-muted/30">
      <div className="absolute inset-0 -z-10 opacity-[0.6] bg-[radial-gradient(hsl(var(--primary)/0.10)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            The Hardware
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
            Engineered like
            <br />
            industrial equipment.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Every port, output and interface exists for one reason — to keep water
            flowing precisely, with or without a connection.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          {/* Interactive 3D Controller Image with Hotspots */}
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="absolute inset-x-8 top-1/4 bottom-8 rounded-[3rem] bg-gradient-to-br from-primary/20 via-secondary/10 to-transparent blur-3xl pointer-events-none" />

            <div className="relative animate-float">
              <img
                src="/assets/controller-3d-DuKdRCH_.png"
                alt="LINN industrial smart irrigation controller with OLED display, USB-C port and relay outputs"
                width={1024}
                height={1024}
                loading="lazy"
                className="relative w-full h-auto drop-shadow-[0_40px_70px_hsl(var(--primary)/0.28)]"
              />

              {HOTSPOTS.map((hotspot, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <button
                    key={hotspot.id}
                    type="button"
                    aria-label={hotspot.label}
                    aria-pressed={isSelected}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onFocus={() => {
                      setIsPaused(true);
                      setSelectedIndex(idx);
                    }}
                    onBlur={() => setIsPaused(false)}
                    onClick={() => setSelectedIndex(idx)}
                    style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none z-10"
                  >
                    <span className="relative flex h-6 w-6 items-center justify-center">
                      {isSelected && (
                        <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 animate-ping" />
                      )}
                      <span
                        className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all duration-500 ${
                          isSelected
                            ? 'border-primary bg-primary scale-110 shadow-[0_0_24px_hsl(var(--primary)/0.7)]'
                            : 'border-primary/50 bg-background/80 backdrop-blur-sm hover:border-primary'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                            isSelected ? 'bg-primary-foreground' : 'bg-primary'
                          }`}
                        />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Hotspot Info Card & Grid List */}
          <div>
            <div
              key={activeHotspot.id}
              className="animate-fade-in rounded-3xl border border-border bg-background p-8 shadow-[0_30px_70px_-40px_hsl(var(--primary)/0.5)] mb-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <activeHotspot.icon className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-semibold text-foreground">
                  {activeHotspot.label}
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {activeHotspot.desc}
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 gap-px bg-border rounded-3xl overflow-hidden">
              {HOTSPOTS.map((hotspot, idx) => {
                const isSelected = selectedIndex === idx;
                const Icon = hotspot.icon;
                return (
                  <li key={hotspot.id}>
                    <button
                      type="button"
                      onMouseEnter={() => {
                        setIsPaused(true);
                        setSelectedIndex(idx);
                      }}
                      onMouseLeave={() => setIsPaused(false)}
                      onFocus={() => {
                        setIsPaused(true);
                        setSelectedIndex(idx);
                      }}
                      onBlur={() => setIsPaused(false)}
                      onClick={() => setSelectedIndex(idx)}
                      className={`w-full h-full text-left px-5 py-4 flex items-center gap-3 transition-colors duration-300 ${
                        isSelected ? 'bg-primary/10' : 'bg-background hover:bg-muted/50'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 flex-shrink-0 transition-colors ${
                          isSelected ? 'text-primary' : 'text-muted-foreground'
                        }`}
                      />
                      <span className="text-sm font-medium text-foreground">
                        {hotspot.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
