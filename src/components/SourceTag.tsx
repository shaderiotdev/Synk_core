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
          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#2E3D28] text-[#E8E9DF] border border-[#2E3D28] dark:border-[#A9B887]/60 ${className}`}
          title="Live reading from a connected sensor"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#A9B887] shrink-0" aria-hidden="true" />
          LIVE
        </span>
      );
    case 'SIMULATED':
      return (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-transparent text-[#2E3D28] dark:text-[#E8E9DF] border-[1.5px] border-dashed border-[#2E3D28] dark:border-[#A9B887] ${className}`}
          title="Sample value from a recorded demo run"
        >
          SIMULATED
        </span>
      );
    case 'COMPUTED':
      return (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35 ${className}`}
          title="Worked out by the controller from other values"
        >
          COMPUTED
        </span>
      );
    case 'AWAITING SENSOR':
      return (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-transparent text-[#4E5D46] dark:text-[#B9C0AD] border-[1.5px] border-dotted border-[#4E5D46] dark:border-[#B9C0AD] ${className}`}
          title="Slot ready for hardware that is not connected yet"
        >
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
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs">
        <span className="font-semibold uppercase tracking-wider text-muted-foreground">
          Source tags:
        </span>
        {items.map((item) => (
          <div key={item.type} className="flex items-center gap-2">
            <SourceTag type={item.type} />
            <span className="text-muted-foreground">{item.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
