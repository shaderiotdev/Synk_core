import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgePercent,
  GraduationCap,
  Headphones,
  PackageOpen,
  TrendingUp,
  Earth,
} from 'lucide-react';
import { cn } from '../lib/utils';

const HUBS = [
  { id: 'in', name: 'India', status: 'Home market', x: 70, y: 55 },
  { id: 'me', name: 'Middle East', status: 'Pilots open', x: 58, y: 48 },
  { id: 'eu', name: 'Europe', status: 'Seeking partners', x: 48, y: 32 },
  { id: 'af', name: 'Africa', status: 'Seeking partners', x: 50, y: 60 },
  { id: 'sea', name: 'Southeast Asia', status: 'Pilots open', x: 78, y: 62 },
  { id: 'us', name: 'North America', status: 'Seeking partners', x: 20, y: 36 },
  { id: 'latam', name: 'Latin America', status: 'Exploratory', x: 28, y: 68 },
  { id: 'anz', name: 'Australia & NZ', status: 'Exploratory', x: 85, y: 78 },
];

const BENEFITS = [
  {
    title: 'Partner Margins',
    body: 'Protected territory pricing with volume tiers for regional distributors.',
    icon: BadgePercent,
  },
  {
    title: 'Certification Training',
    body: 'Installer and sales certification covering irrigation design and commissioning.',
    icon: GraduationCap,
  },
  {
    title: 'Technical Support',
    body: 'Direct engineering support, spare parts and firmware assistance in your timezone.',
    icon: Headphones,
  },
  {
    title: 'Demo Kit',
    body: 'A ready-to-run controller, sensors and valve demo case for field showcases.',
    icon: PackageOpen,
  },
  {
    title: 'Co-Marketing',
    body: 'Localised assets, case studies and lead sharing for your market.',
    icon: TrendingUp,
  },
  {
    title: 'International Expansion',
    body: 'Compliance guidance and logistics support as you scale across borders.',
    icon: Earth,
  },
];

export const DistributorMap: React.FC = () => {
  const [hoveredHub, setHoveredHub] = useState<string | null>(null);

  return (
    <section
      id="distributor"
      className="py-24 md:py-32 bg-foreground text-background overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-secondary mb-4">
              Partners
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
              Become a LINN Distributor.
            </h2>
            <p className="text-lg text-background/70 mb-8 leading-relaxed">
              We are appointing regional partners to bring intelligent irrigation
              to growers worldwide — with training, support and demo hardware from
              day one.
            </p>
            <Link
              to="/contact#partnerships"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-secondary px-6 text-base font-medium text-secondary-foreground shadow hover:bg-secondary/90 transition-colors"
            >
              Apply for partnership <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {/* Interactive World Grid Map */}
          <div className="relative rounded-3xl border border-background/10 bg-background/5 p-6">
            <div className="relative w-full" style={{ paddingBottom: '56%' }}>
              <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_50%,hsl(var(--secondary)/0.18),transparent_70%)]" />

              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full opacity-20 pointer-events-none"
              >
                {Array.from({ length: 9 }).map((_, r) => (
                  <line
                    key={`h${r}`}
                    x1="0"
                    y1={r * 12.5}
                    x2="100"
                    y2={r * 12.5}
                    stroke="currentColor"
                    strokeWidth="0.2"
                  />
                ))}
                {Array.from({ length: 13 }).map((_, r) => (
                  <line
                    key={`v${r}`}
                    x1={r * 8.3}
                    y1="0"
                    x2={r * 8.3}
                    y2="100"
                    stroke="currentColor"
                    strokeWidth="0.2"
                  />
                ))}
              </svg>

              {HUBS.map((hub, idx) => {
                const isHovered = hoveredHub === hub.id;

                return (
                  <button
                    key={hub.id}
                    type="button"
                    onMouseEnter={() => setHoveredHub(hub.id)}
                    onMouseLeave={() => setHoveredHub(null)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none"
                    style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
                    aria-label={hub.name}
                  >
                    <span
                      className="absolute inset-0 -m-2 rounded-full bg-secondary/40 animate-ping"
                      style={{ animationDelay: `${idx * 0.35}s` }}
                    />
                    <span
                      className={cn(
                        'relative block h-3 w-3 rounded-full transition-transform duration-300',
                        isHovered ? 'bg-secondary scale-150' : 'bg-secondary/80'
                      )}
                    />
                    <span
                      className={cn(
                        'absolute left-1/2 -translate-x-1/2 bottom-5 whitespace-nowrap rounded-lg bg-background text-foreground px-2.5 py-1 text-[11px] shadow-lg transition-all duration-300 pointer-events-none z-10',
                        isHovered
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-1'
                      )}
                    >
                      {hub.name} · {hub.status}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-background/50 text-center mt-4">
              Hover over pins to check regional partnership status
            </p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="rounded-2xl border border-background/10 bg-background/5 p-6 hover:bg-background/10 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-background/10 flex items-center justify-center text-secondary mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-background mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-background/70 leading-relaxed">
                  {benefit.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
