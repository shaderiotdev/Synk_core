import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Flag, X, ArrowRight } from 'lucide-react';

const KEY = 'synk-flagsmith-badge-closed';

/** Small floating link so anyone browsing the site can find the Flagsmith work in one click. */
export const FlagsmithBadge: React.FC = () => {
  const { pathname } = useLocation();
  const [closed, setClosed] = useState(() => {
    try {
      return sessionStorage.getItem(KEY) === '1';
    } catch {
      return false;
    }
  });

  if (closed || pathname === '/field-test') return null;

  const close = () => {
    setClosed(true);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* storage unavailable: just hide for this view */
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-2rem)] animate-fade-in">
      <div className="flex items-center gap-2 rounded-full border border-[#A9B887]/60 bg-[#2E3D28] text-[#E8E9DF] shadow-lg pl-4 pr-2 py-2">
        <Flag className="h-4 w-4 text-[#A9B887] shrink-0" />
        <Link to="/field-test" className="dm-11 flex items-center gap-1.5 hover:underline underline-offset-2">
          <span className="text-[#A9B887] hidden sm:inline">Toggle Wars × Flagsmith ·</span>
          <span>See how Synk uses feature flags</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <button
          type="button"
          onClick={close}
          aria-label="Hide"
          className="ml-1 rounded-full p-1 text-[#B9C0AD] hover:text-[#E8E9DF] hover:bg-white/10 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
