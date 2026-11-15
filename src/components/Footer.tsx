import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Globe } from 'lucide-react';
import { IconBadge } from './IconBadge';
import { SourceTag } from './SourceTag';
import { type SourceType } from '../data/demoFixtures';

const FOOTER_COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'Our mission', to: '/#our-mission' },
      { label: 'Behind Synk', to: '/#behind-synk' },
      { label: 'Where we are', to: '/#where-we-are' },
    ],
  },
  {
    title: 'Products',
    links: [
      { label: 'Synk Core (Prototype)', to: '/#the-device' },
      { label: 'Synk Home (In development)', to: '/products#home' },
      { label: 'Synk Grow (Vision)', to: '/products#grow' },
      { label: 'Synk Field (Vision)', to: '/products#field' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'See it run', to: '/demo' },
      { label: 'Synk Twin', to: '/#synk-twin' },
      { label: 'Proof you can check', to: '/#proof-you-can-check' },
      { label: 'Under the hood', to: '/#under-the-hood' },
    ],
  },
  {
    title: 'Get involved',
    links: [
      { label: 'Join a pilot', to: '/#join-a-pilot' },
      { label: 'Questions', to: '/#questions' },
      {
        label: 'Partnership enquiries by email',
        href: 'mailto:info@synkcore.in?subject=Synk%20Enquiry',
      },
    ],
  },
];

const TAG_LEGEND_ITEMS: Array<{ type: SourceType; desc: string }> = [
  { type: 'SIMULATED', desc: 'Demo-day sample value' },
  { type: 'COMPUTED', desc: 'Worked out from other values' },
  { type: 'LIVE', desc: 'Real sensor reading (none yet)' },
  { type: 'AWAITING SENSOR', desc: 'Hardware not connected yet' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2E3D28] text-[#E8E9DF] border-t border-[#E8E9DF]/15 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 pb-14 border-b border-[#E8E9DF]/15">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2.5 mb-6 group">
              <div className="w-9 h-9 rounded-xl bg-[#2E3D28] border border-[#A9B887]/50 flex items-center justify-center transition-transform group-hover:scale-105 text-[#E8E9DF] shadow-sm">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 512 512"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="13"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  <path d="M 297.02 248.5 L 208.97 160.45 L 251.39 118.03 L 385.08 248.5 Z" />
                  <path d="M 297.02 263.5 L 385.08 263.5 L 251.39 393.97 L 208.97 351.55 Z" />
                  <path d="M 284.05 256.0 L 207.69 179.64 L 165.26 222.06 L 199.2 256.0 L 165.26 289.94 L 207.69 332.36 Z" />
                </svg>
              </div>
              <span className="dm-22 uppercase text-[#E8E9DF]">
                SYNK
              </span>
            </Link>

            <p className="text-[#E8E9DF] leading-relaxed mb-3 max-w-md font-medium">
              Irrigation you can verify.
            </p>
            <p className="text-[#B9C0AD] text-sm leading-relaxed max-w-md mb-8">
              An irrigation system that gives each plant what it needs, checks its
              own sensors, explains every decision and keeps a tamper-evident record,
              online or off, from a single plant to a whole farm.
            </p>

            <div className="space-y-2.5 text-sm text-[#B9C0AD]">
              <div className="flex items-center gap-2.5 group">
                <IconBadge icon={MapPin} size="sm" />
                <span>India</span>
              </div>
              <div className="flex items-center gap-2.5 group">
                <IconBadge icon={Mail} size="sm" />
                <a
                  href="mailto:info@synkcore.in"
                  className="hover:text-[#E8E9DF] transition-colors"
                >
                  info@synkcore.in
                </a>
              </div>
              <div className="flex items-center gap-2.5 group">
                <IconBadge icon={Globe} size="sm" />
                <span>synkcore.in</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((group) => (
              <div key={group.title}>
                <h4 className="dm-11 uppercase text-[#A9B887] mb-4">
                  {group.title}
                </h4>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      {'href' in link && link.href ? (
                        <a
                          href={link.href}
                          className="text-sm text-[#B9C0AD] hover:text-[#E8E9DF] transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.to!}
                          className="text-sm text-[#B9C0AD] hover:text-[#E8E9DF] transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Compact 4-tag Source Legend Strip above Copyright Bar */}
        <div className="py-5 border-b border-[#E8E9DF]/15 flex flex-wrap items-center justify-between gap-4 text-sm">
          <span className="dm-11 uppercase text-[#A9B887]">
            How to read this site:
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {TAG_LEGEND_ITEMS.map((item) => (
              <div key={item.type} className="flex items-center gap-2">
                <SourceTag
                  type={item.type}
                  className={
                    item.type === 'SIMULATED'
                      ? '!text-[#E8E9DF] !border-[#E8E9DF]/70 [&>span]:!bg-[#E8E9DF]'
                      : item.type === 'AWAITING SENSOR'
                      ? '!text-[#B9C0AD] !border-[#B9C0AD]/70 [&>span]:!bg-[#B9C0AD]'
                      : item.type === 'LIVE'
                      ? '!border-[#A9B887]'
                      : ''
                  }
                />
                <span className="text-sm text-[#B9C0AD]">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 dm-11 text-[#B9C0AD]">
          <p>© 2026 Synk · synkcore.in · India</p>
          <p>
            Prototype in progress · Nothing is deployed or sold today ·{' '}
            <Link
              to="/#join-a-pilot"
              className="dm-11 text-[#A9B887] hover:underline"
            >
              Join a pilot
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};
