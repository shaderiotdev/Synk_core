// REMOVED SECTION: PARTNERS
// Eyebrow: "Partners"
// Heading: "Become a LINN Distributor."
// Section ID: "distributor"
// Originally rendered in src/pages/Home.tsx as <DistributorMap />
// Source file: src/components/DistributorMap.tsx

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
import { cn } from '../src/lib/utils';
import { IconBadge } from '../src/components/IconBadge';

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
            <div className="flex items-center justify-between mb-4 text-xs text-background/60 font-mono">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
                GLOBAL PILOT & DISTRIBUTION HUBS
              </span>
              <span>8 TARGET REGIONS</span>
            </div>

            {/* SVG Map Canvas */}
            <div className="relative aspect-[16/9] w-full rounded-2xl bg-foreground/60 border border-background/10 p-4 flex items-center justify-center overflow-hidden">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                preserveAspectRatio="none"
              >
                {/* Lat/Long Grid */}
                <defs>
                  <pattern id="world-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path
                      d="M 10 0 L 0 0 0 10"
                      fill="none"
                      stroke="hsl(var(--background)/0.06)"
                      strokeWidth="0.5"
                    />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#world-grid)" />

                {/* Continental outlines (stylised poly) */}
                <path
                  d="M15,25 Q25,20 35,30 Q30,45 20,40 Z M42,20 Q55,18 58,32 Q48,36 42,28 Z M45,40 Q55,42 54,65 Q45,68 45,45 Z M62,25 Q82,22 85,45 Q70,52 64,35 Z M75,68 Q88,68 85,82 Q76,82 75,70 Z"
                  fill="hsl(var(--background)/0.04)"
                  stroke="hsl(var(--background)/0.12)"
                  strokeWidth="0.6"
                />

                {/* Hub Markers */}
                {HUBS.map((hub) => {
                  const isHovered = hoveredHub === hub.id;
                  const isHome = hub.id === 'in';

                  return (
                    <g
                      key={hub.id}
                      className="cursor-pointer transition-transform duration-300"
                      onMouseEnter={() => setHoveredHub(hub.id)}
                      onMouseLeave={() => setHoveredHub(null)}
                      transform={`translate(${hub.x}, ${hub.y})`}
                    >
                      {/* Pulse circle */}
                      <circle
                        r={isHome ? 3.5 : 2.5}
                        fill={isHome ? 'hsl(var(--secondary))' : 'hsl(var(--primary-glow))'}
                        opacity={isHovered ? 0.9 : 0.7}
                      />
                      <circle
                        r={isHome ? 6 : 4.5}
                        fill="none"
                        stroke={isHome ? 'hsl(var(--secondary))' : 'hsl(var(--primary-glow))'}
                        strokeWidth="0.6"
                        opacity={isHovered ? 0.8 : 0.4}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Tooltip on active hub */}
              {hoveredHub && (
                <div className="absolute top-4 right-4 bg-background/95 backdrop-blur-md text-foreground rounded-xl p-3 shadow-xl border border-border text-xs min-w-[140px] animate-fade-in pointer-events-none">
                  <div className="font-semibold">
                    {HUBS.find((h) => h.id === hoveredHub)?.name}
                  </div>
                  <div className="text-primary text-[11px] font-medium mt-0.5">
                    {HUBS.find((h) => h.id === hoveredHub)?.status}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-background/60">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-secondary" />
                India (HQ & Primary Manufacturing)
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary-glow" />
                Global Pilot & Distribution Inquiries Welcome
              </span>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                tabIndex={0}
                className="interactive-card group rounded-2xl border border-background/10 bg-background/5 p-6 cursor-default"
              >
                <IconBadge icon={Icon} className="mb-4" />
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
