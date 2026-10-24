import React from 'react';

export const IrrigationFlow: React.FC = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg
        className="w-full h-full opacity-90"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="synk-flow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.55" />
            <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g stroke="hsl(var(--primary))" strokeOpacity="0.12" strokeWidth="1.25" fill="none">
          <path d="M-40 250 C 300 180, 520 320, 820 220 S 1240 150, 1500 260" />
          <path d="M-40 470 C 260 430, 460 560, 780 470 S 1220 400, 1500 500" />
          <path d="M-40 690 C 320 640, 560 780, 900 680 S 1260 630, 1500 720" />
          <path d="M180 -40 C 240 260, 140 520, 320 940" />
          <path d="M1080 -40 C 1020 240, 1160 520, 1000 940" />
        </g>

        <g stroke="url(#synk-flow)" strokeWidth="2" strokeLinecap="round" fill="none">
          <path className="synk-flow-line" d="M-40 250 C 300 180, 520 320, 820 220 S 1240 150, 1500 260" />
          <path className="synk-flow-line synk-flow-delay-1" d="M-40 470 C 260 430, 460 560, 780 470 S 1220 400, 1500 500" />
          <path className="synk-flow-line synk-flow-delay-2" d="M-40 690 C 320 640, 560 780, 900 680 S 1260 630, 1500 720" />
          <path className="synk-flow-line synk-flow-delay-3" d="M180 -40 C 240 260, 140 520, 320 940" />
          <path className="synk-flow-line synk-flow-delay-2" d="M1080 -40 C 1020 240, 1160 520, 1000 940" />
        </g>

        <g fill="hsl(var(--primary))">
          <circle cx="820" cy="220" r="4" className="synk-node" />
          <circle cx="320" cy="470" r="4" className="synk-node synk-flow-delay-1" />
          <circle cx="900" cy="680" r="4" className="synk-node synk-flow-delay-2" />
          <circle cx="1160" cy="520" r="4" className="synk-node synk-flow-delay-3" />
        </g>
      </svg>
    </div>
  );
};
