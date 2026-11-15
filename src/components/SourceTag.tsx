import React from 'react';
import { type SourceType } from '../data/demoFixtures';

interface SourceTagProps {
  type: SourceType;
  className?: string;
}

export const SourceTag: React.FC<SourceTagProps> = ({ type, className = '' }) => {
  switch (type) {
    case 'LIVE':
      return (
        <span
          className={`dm-11 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md uppercase bg-[#2E3D28] text-[#E8E9DF] border border-[#A9B887]/75 ${className}`}
          title="Live reading from a connected sensor"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#A9B887] shrink-0" aria-hidden="true" />
          LIVE
        </span>
      );
    case 'SIMULATED':
      return (
        <span
          className={`dm-11 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md uppercase bg-transparent text-[#2E3D28] border-[1.5px] border-dashed border-[#2E3D28] ${className}`}
          title="Sample value from a recorded demo run"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#2E3D28] shrink-0" aria-hidden="true" />
          SIMULATED
        </span>
      );
    case 'COMPUTED':
      return (
        <span
          className={`dm-11 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md uppercase bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/60 ${className}`}
          title="Worked out by the controller from other values"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#2E3D28] shrink-0" aria-hidden="true" />
          COMPUTED
        </span>
      );
    case 'AWAITING SENSOR':
      return (
        <span
          className={`dm-11 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md uppercase bg-transparent text-[#4E5D46] border-[1.5px] border-dotted border-[#4E5D46] ${className}`}
          title="Slot ready for hardware that is not connected yet"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#4E5D46] shrink-0" aria-hidden="true" />
          AWAITING SENSOR
        </span>
      );
  }
};

export const SourceTagLegend: React.FC = () => {
  const items: Array<{ type: SourceType; desc: string }> = [
    { type: 'SIMULATED', desc: 'Sample value from a recorded demo run' },
    { type: 'COMPUTED', desc: 'Worked out by the controller from other values' },
    { type: 'LIVE', desc: 'Direct reading from a connected sensor (unused in demo)' },
    { type: 'AWAITING SENSOR', desc: 'Slot ready for hardware not connected yet' },
  ];

  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <span className="dm-11 uppercase text-muted-foreground">
          Source tags:
        </span>
        {items.map((item) => (
          <div key={item.type} className="flex items-center gap-2">
            <SourceTag type={item.type} />
            <span className="text-sm text-muted-foreground">{item.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
