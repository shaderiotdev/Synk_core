import React from 'react';
import { Link } from 'react-router-dom';
import { House, Trees, Building2, Wheat, ArrowRight, Check } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PioneerProgram } from '../components/PioneerProgram';
import { IconBadge } from '../components/IconBadge';
import { SourceTag } from '../components/SourceTag';

const PRODUCTS = [
  {
    id: 'core',
    name: 'Synk Core',
    tagline: 'Single-plant prototype',
    status: 'Prototype',
    icon: House,
    description:
      'A single-pot setup built to test the full loop on one plant: read the sensors, check the reading, water if needed, and log why.',
    features: [
      'ESP32-S3 controller running decisions on the device',
      'Capacitive soil moisture, soil temperature (DS18B20) and air temperature & humidity (AHT10) sensors',
      'Relay-driven pump with Designed safety limits: 60 s max run, 10 min cooldown, dry-run guard',
      'Plain-language reason and SHA-256 fingerprint for every decision',
      'Works without Wi-Fi; syncs when a connection is back',
    ],
    cta: { label: 'See the device', to: '/#the-device', isHash: false },
    accent: 'primary',
    hasSvgDiagram: true,
    previewText: '',
  },
  {
    id: 'home',
    name: 'Synk Home',
    tagline: 'For pots, balconies and home gardens',
    status: 'In development',
    icon: Trees,
    description:
      'Brings Synk Core to a group of pots at home, with per-pot targets and a shared water tank.',
    features: [
      'Per-pot moisture targets (Planned)',
      'Shared tank estimate and dry-run protection (Designed)',
      'Phone view for readings and decision history (Planned)',
      'Works offline on your home network (Designed)',
    ],
    cta: { label: 'Join a pilot', to: '#join-a-pilot', isHash: true },
    accent: 'neutral',
    hasSvgDiagram: false,
    previewText:
      'In development — We are finishing Synk Core first, then testing multi-pot setups in early home pilots.',
  },
  {
    id: 'grow',
    name: 'Synk Grow',
    tagline: 'For nurseries, greenhouses and beds',
    status: 'Vision',
    icon: Building2,
    description:
      'Zone-by-zone watering and records for growers managing many beds or benches.',
    features: [
      'Per-zone targets and schedules (Planned)',
      'Sensor self-check across zones (Planned)',
      'Tamper-evident watering log for each bed (Planned)',
      'CSV and JSON export of daily records (Working in demo)',
    ],
    cta: { label: 'Join a pilot', to: '#join-a-pilot', isHash: true },
    accent: 'neutral',
    hasSvgDiagram: false,
    previewText:
      'Vision — Planned for future nursery and greenhouse pilots after Synk Core and Synk Home.',
  },
  {
    id: 'field',
    name: 'Synk Field',
    tagline: 'For multi-zone farms',
    status: 'Vision',
    icon: Wheat,
    description:
      'Long-range nodes and valve control for open fields and orchards, built on the same per-zone rules and verifiable log.',
    features: [
      'LoRa link between field nodes (SX1278, Planned)',
      'Per-plot moisture targets and pump guards (Planned)',
      'Offline-first field controller with later sync (Planned)',
      'Tamper-evident season log per plot (Planned)',
    ],
    cta: { label: 'See Synk Twin', to: '/#synk-twin', isHash: false },
    accent: 'flagship',
    hasSvgDiagram: false,
    previewText:
      'Vision — Our long-term direction for multi-zone farms. Explore the Farm view in Synk Twin on the home page.',
  },
];

export const Products: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="Products"
        title="From one plant to a whole farm."
        description="Four products on one idea: give each plant what it needs, check the sensors, explain the decision, and keep a record. Only Synk Core exists as a prototype today."
      />

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-6 space-y-12">
          {PRODUCTS.map((prod) => {
            const Icon = prod.icon;
            const isFlagship = prod.accent === 'flagship';
            const isPrototype = prod.status === 'Prototype';

            return (
              <div
                key={prod.id}
                id={prod.id}
                tabIndex={0}
                className={`group scroll-mt-32 rounded-3xl border p-8 md:p-12 transition-all cursor-default ${
                  isFlagship
                    ? 'bg-[#2E3D28] dark:bg-[#263321] text-[#E8E9DF] border-[#2E3D28] dark:border-[#A9B887]/40 shadow-2xl'
                    : 'interactive-card bg-card border-border'
                }`}
              >
                <div className="grid lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 mb-4">
                      <IconBadge icon={Icon} active={isFlagship || isPrototype} />
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-semibold ${
                          isPrototype
                            ? 'bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35'
                            : isFlagship
                            ? 'bg-[#A9B887] text-[#2E3D28]'
                            : 'bg-muted text-muted-foreground border border-border'
                        }`}
                      >
                        {prod.status}
                      </span>
                    </div>

                    <h2
                      className={`text-3xl md:text-4xl font-semibold mb-2 ${
                        isFlagship ? 'text-[#E8E9DF]' : 'text-foreground'
                      }`}
                    >
                      {prod.name}
                    </h2>
                    <p
                      className={`text-lg font-medium mb-4 ${
                        isFlagship ? 'text-[#A9B887]' : 'text-primary'
                      }`}
                    >
                      {prod.tagline}
                    </p>
                    <p
                      className={`leading-relaxed mb-8 max-w-xl ${
                        isFlagship ? 'text-[#B9C0AD]' : 'text-muted-foreground'
                      }`}
                    >
                      {prod.description}
                    </p>

                    <div className="space-y-2.5 mb-8">
                      {prod.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3 text-sm">
                          <span
                            className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                              isFlagship
                                ? 'bg-[#A9B887] text-[#2E3D28]'
                                : 'bg-primary/15 text-primary'
                            }`}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          <span className={isFlagship ? 'text-[#E8E9DF]' : 'text-foreground'}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    {prod.cta.isHash ? (
                      <a
                        href={prod.cta.to}
                        className={`inline-flex h-12 items-center justify-center rounded-xl px-6 text-sm font-semibold transition-colors shadow ${
                          isFlagship
                            ? 'bg-[#A9B887] text-[#2E3D28] hover:bg-[#A9B887]/90'
                            : 'bg-primary text-primary-foreground hover:bg-primary/90'
                        }`}
                      >
                        {prod.cta.label} <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    ) : (
                      <Link
                        to={prod.cta.to}
                        className={`inline-flex h-12 items-center justify-center rounded-xl px-6 text-sm font-semibold transition-colors shadow ${
                          isFlagship
                            ? 'bg-[#A9B887] text-[#2E3D28] hover:bg-[#A9B887]/90'
                            : 'bg-primary text-primary-foreground hover:bg-primary/90'
                        }`}
                      >
                        {prod.cta.label} <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    )}
                  </div>

                  <div className="lg:col-span-5">
                    {prod.hasSvgDiagram ? (
                      <div className="rounded-2xl border border-border bg-background/70 p-4 shadow-md">
                        <div className="flex items-center justify-between gap-2 mb-3 text-xs">
                          <span className="font-semibold uppercase tracking-wider text-muted-foreground">
                            Synk Core Benchtop Loop
                          </span>
                          <SourceTag type="SIMULATED" />
                        </div>

                        <svg
                          viewBox="0 0 460 300"
                          className="w-full h-auto rounded-xl border border-border bg-[#E8E9DF] select-none"
                          role="img"
                          aria-label="Illustration of Synk Core controller connected to capacitive soil moisture probe, DS18B20, AHT10 and relay-driven pump with Designed safety limits"
                        >
                          {/* Bench surface */}
                          <rect x="0" y="0" width="460" height="225" fill="#E8E9DF" />
                          <rect x="0" y="225" width="460" height="75" fill="#D5D8C8" />
                          <line x1="0" y1="225" x2="460" y2="225" stroke="#2E3D28" strokeWidth="2" />

                          {/* ESP32-S3 Synk Core Box */}
                          <rect
                            x="24"
                            y="42"
                            width="154"
                            height="145"
                            rx="14"
                            fill="#2E3D28"
                            stroke="#2E3D28"
                            strokeWidth="2"
                          />
                          <rect x="38" y="56" width="126" height="54" rx="8" fill="#A9B887" />
                          <text x="101" y="79" textAnchor="middle" fill="#2E3D28" className="text-[11px] font-bold">
                            SYNK CORE
                          </text>
                          <text x="101" y="96" textAnchor="middle" fill="#2E3D28" className="text-[9.5px] font-mono font-semibold">
                            ESP32-S3 · PROTOTYPE
                          </text>
                          <text x="101" y="136" textAnchor="middle" fill="#E8E9DF" className="text-[9.5px] font-mono">
                            AHT10 · DS18B20 · CAP
                          </text>
                          <text x="101" y="156" textAnchor="middle" fill="#A9B887" className="text-[9px] font-mono">
                            60s MAX · 10m COOLDOWN
                          </text>
                          <text x="101" y="172" textAnchor="middle" fill="#E8E9DF" className="text-[8.5px] font-mono">
                            SHA-256 LOG ON DEVICE
                          </text>

                          {/* Plant & Pot */}
                          <line x1="274" y1="145" x2="274" y2="68" stroke="#2E3D28" strokeWidth="3.5" strokeLinecap="round" />
                          <path d="M 274 112 C 242 104, 238 80, 266 84 Z" fill="#A9B887" stroke="#2E3D28" strokeWidth="2" />
                          <path d="M 274 96 C 306 88, 310 64, 282 70 Z" fill="#2E3D28" stroke="#2E3D28" strokeWidth="1.5" />
                          <polygon
                            points="230,145 318,145 306,225 242,225"
                            fill="#EFF0E8"
                            stroke="#2E3D28"
                            strokeWidth="2.5"
                          />
                          <rect x="232" y="145" width="84" height="13" rx="3" fill="#2E3D28" />

                          {/* Sensor Wires */}
                          <path d="M 178 122 L 256 122 L 256 192" fill="none" stroke="#2E3D28" strokeWidth="2" />
                          <circle cx="256" cy="192" r="4.5" fill="#A9B887" stroke="#2E3D28" strokeWidth="2" />
                          <path
                            d="M 178 152 L 292 152 L 292 200"
                            fill="none"
                            stroke="#2E3D28"
                            strokeWidth="2"
                            strokeDasharray="4 3"
                          />

                          {/* Relay Pump & Tank */}
                          <rect
                            x="352"
                            y="108"
                            width="84"
                            height="117"
                            rx="10"
                            fill="#EFF0E8"
                            stroke="#2E3D28"
                            strokeWidth="2"
                          />
                          <rect x="358" y="148" width="72" height="71" rx="6" fill="#A9B887" />
                          <text x="394" y="128" textAnchor="middle" fill="#2E3D28" className="text-[9.5px] font-bold">
                            PUMP GUARD
                          </text>
                          <text x="394" y="182" textAnchor="middle" fill="#2E3D28" className="text-[9px] font-mono font-bold">
                            DESIGNED
                          </text>
                          <text x="394" y="198" textAnchor="middle" fill="#2E3D28" className="text-[8.5px] font-mono">
                            DRY-RUN GUARD
                          </text>

                          {/* Caption inside SVG */}
                          <text x="230" y="264" textAnchor="middle" fill="#2E3D28" className="text-[10.5px] font-mono font-semibold">
                            34.0% &lt; 35% band → Water 110 ml (22 s) · SIMULATED
                          </text>
                        </svg>

                        <p className="text-xs text-muted-foreground mt-3 text-right">
                          Illustration. Prototype photo to follow.
                        </p>
                      </div>
                    ) : (
                      <div
                        className={`rounded-2xl border p-8 flex flex-col justify-center items-center text-center min-h-[16rem] ${
                          isFlagship
                            ? 'bg-[#364630] border-[#E8E9DF]/15'
                            : 'bg-muted/40 border-border'
                        }`}
                      >
                        <IconBadge
                          icon={Icon}
                          size="lg"
                          className="mb-4"
                          active={isFlagship}
                        />
                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full mb-3 ${
                            isFlagship
                              ? 'bg-[#A9B887] text-[#2E3D28]'
                              : 'bg-background text-foreground border border-border'
                          }`}
                        >
                          {prod.status}
                        </span>
                        <h4
                          className={`text-lg font-semibold mb-2 ${
                            isFlagship ? 'text-[#E8E9DF]' : 'text-foreground'
                          }`}
                        >
                          {prod.name}
                        </h4>
                        <p
                          className={`text-sm max-w-xs leading-relaxed ${
                            isFlagship ? 'text-[#B9C0AD]' : 'text-muted-foreground'
                          }`}
                        >
                          {prod.previewText}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <PioneerProgram />
    </Layout>
  );
};
