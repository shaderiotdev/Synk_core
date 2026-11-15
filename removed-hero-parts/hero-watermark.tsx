import React from 'react';

// Archived copy of the faded architectural hero watermark removed from src/pages/Home.tsx
export const HeroWatermark: React.FC = () => (
  <>
    {/* Subtle Architectural Synk Node Watermark in the Editorial Bridge */}
    <div
      className="pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 md:-translate-x-[38%] select-none opacity-[0.055]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 320 320" className="h-[260px] w-[260px] md:h-[340px] md:w-[340px]">
        <rect x="20" y="20" width="96" height="96" rx="22" fill="#2E3D28" />
        <rect x="204" y="20" width="96" height="96" rx="22" fill="#2E3D28" />
        <rect x="20" y="204" width="96" height="96" rx="22" fill="#2E3D28" />
        <rect x="204" y="204" width="96" height="96" rx="22" fill="#2E3D28" />
        <rect x="96" y="96" width="128" height="128" rx="24" fill="#2E3D28" />
      </svg>
    </div>
  </>
);
