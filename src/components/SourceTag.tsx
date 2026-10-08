import React from 'react';
import type { SourceType } from '../data/demoFixtures';

interface SourceTagProps {
  type: SourceType;
  className?: string;
}

export const SourceTag: React.FC<SourceTagProps> = ({ type, className = '' }) => {
  switch (type) {
    case 'LIVE':
      return (
        <span
          className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 ${className}`}
          title="From connected live physical hardware"
        >
          LIVE
        </span>
      );
    case 'SIMULATED':
      return (
        <span
          className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/25 ${className}`}
          title="Demo simulated value"
        >
          SIMULATED
        </span>
      );
    case 'COMPUTED':
      return (
        <span
          className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/25 ${className}`}
          title="Derived algorithmically by Synk Core"
        >
          COMPUTED
        </span>
      );
    case 'AWAITING SENSOR':
      return (
        <span
          className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-muted/80 text-muted-foreground border border-dashed border-muted-foreground/40 ${className}`}
          title="Hardware not connected yet"
        >
          AWAITING SENSOR
        </span>
      );
    default:
      return null;
  }
};

export const SourceTagLegend: React.FC = () => {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground bg-muted/40 border border-border/80 rounded-xl px-4 py-2.5">
      <span className="font-semibold text-foreground/80 uppercase tracking-wider text-[11px]">
        Source Tags:
      </span>
      <div className="flex items-center gap-1.5">
        <SourceTag type="SIMULATED" />
        <span className="text-[11px]">Demo value</span>
      </div>
      <div className="flex items-center gap-1.5">
        <SourceTag type="COMPUTED" />
        <span className="text-[11px]">Derived by Synk</span>
      </div>
      <div className="flex items-center gap-1.5">
        <SourceTag type="AWAITING SENSOR" />
        <span className="text-[11px]">Not connected yet</span>
      </div>
      <div className="flex items-center gap-1.5 opacity-60">
        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-muted text-muted-foreground border border-border">
          LIVE
        </span>
        <span className="text-[11px] italic">(None on demo)</span>
      </div>
    </div>
  );
};
