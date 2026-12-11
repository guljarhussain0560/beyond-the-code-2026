import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';

interface ProgressIndicatorProps {
  activeIndex: number;
  scrollProgress: number;
  onNavigate: (id: string) => void;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  activeIndex,
  scrollProgress,
  onNavigate,
}) => {
  const current = CHAPTERS[activeIndex] ?? CHAPTERS[0];
  const prevChapter = activeIndex > 0 ? CHAPTERS[activeIndex - 1] : null;
  const nextChapter =
    activeIndex < CHAPTERS.length - 1 ? CHAPTERS[activeIndex + 1] : null;

  return (
    <>
      {/* Global top reading progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-[#19192B]/80"
      >
        <div
          className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#22D3EE] to-[#34D399] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Compact mobile top navigation bar */}
      <nav
        aria-label="Chapter progress navigation"
        className="fixed top-[3px] left-0 right-0 z-40 flex items-center justify-between border-b border-white/10 bg-[#080810]/85 px-4 py-2.5 backdrop-blur-md lg:hidden"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="inline-block h-2 w-2 rounded-full shrink-0"
            style={{ backgroundColor: current.accentHex }}
          />
          <span className="font-mono text-xs text-[#F8FAFC] truncate">
            {current.number === '00' ? 'INTRO' : `CH ${current.number}`} · {current.shortLabel}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="font-mono text-[11px] text-[#A1A1AA] mr-1">
            {activeIndex + 1}/{CHAPTERS.length}
          </span>
          <button
            type="button"
            onClick={() => prevChapter && onNavigate(prevChapter.id)}
            disabled={!prevChapter}
            aria-label={
              prevChapter
                ? `Previous section: ${prevChapter.title}`
                : 'No previous section'
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111120] text-[#F8FAFC] transition hover:border-white/25 disabled:opacity-35 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => nextChapter && onNavigate(nextChapter.id)}
            disabled={!nextChapter}
            aria-label={
              nextChapter ? `Next section: ${nextChapter.title}` : 'No next section'
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111120] text-[#F8FAFC] transition hover:border-white/25 disabled:opacity-35 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </nav>
    </>
  );
};
