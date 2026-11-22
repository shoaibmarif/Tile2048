import React from 'react';
import Link from 'next/link';
import { ALL_MODES } from '../config/seo';
import { Gamepad2, Sparkles } from 'lucide-react';

interface ModeNavProps {
  currentSlug?: string;
}

export const ModeNav: React.FC<ModeNavProps> = ({ currentSlug }) => {
  return (
    <section aria-label="Game Modes and AI Tools" className="w-full max-w-lg mx-auto mt-8 mb-6">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Gamepad2 className="w-4 h-4 text-amber-500" />
          <span>Explore Game Modes & AI Tools</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {ALL_MODES.map((mode) => {
          const isActive = currentSlug === mode.slug || (!currentSlug && mode.slug === '4x4');
          return (
            <Link
              key={mode.slug}
              href={mode.path}
              className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none ${
                isActive
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-600 dark:text-amber-400 font-bold shadow-sm'
                  : 'bg-slate-100/70 hover:bg-slate-200/70 dark:bg-slate-800/40 dark:hover:bg-slate-800/80 border-slate-200/50 dark:border-slate-700/40 text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-extrabold">{mode.shortName}</span>
                {mode.category === 'AI Tools' && <Sparkles className="w-3.5 h-3.5 text-indigo-500" />}
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-tight">
                {mode.badge} • {mode.size}x{mode.size}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
