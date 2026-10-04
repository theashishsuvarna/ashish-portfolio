import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 sm:px-8 max-w-7xl mx-auto border-t border-zinc-200/80 dark:border-zinc-800/80 font-mono text-xs text-zinc-500 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-zinc-900 dark:text-zinc-100 font-semibold tracking-tight font-sans text-sm">
            {PERSONAL_INFO.name}
          </div>
          <div className="text-[11px] text-zinc-500">
            {PERSONAL_INFO.title}
          </div>
        </div>

        <div className="flex items-center gap-6 text-[11px]">
          <div>Navi Mumbai · © 2026</div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
};
