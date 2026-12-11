import React from 'react';
import { CHAPTERS } from '../../data/chapters';

interface TimelineNavigationProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

export const TimelineNavigation: React.FC<TimelineNavigationProps> = ({
  activeId,
  onNavigate,
}) => {
  return (
    <aside
      aria-label="Timeline chapter navigation"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:flex flex-col items-end gap-2"
    >
      <div className="rounded-2xl border border-white/10 bg-[#080810]/75 px-2.5 py-3 backdrop-blur-md">
        <ul className="flex flex-col gap-2">
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeId;
            return (
              <li key={chapter.id} className="group relative flex items-center justify-end">
                {/* Tooltip */}
                <span
                  role="tooltip"
                  className="pointer-events-none mr-3 hidden whitespace-nowrap rounded-md border border-white/10 bg-[#111120] px-2.5 py-1 font-mono text-[11px] text-[#F8FAFC] shadow-lg group-hover:block group-focus-within:block"
                >
                  <span style={{ color: chapter.accentHex }}>{chapter.number}</span>{' '}
                  {chapter.title}{' '}
                  <span className="text-[#A1A1AA]">({chapter.dateRange})</span>
                </span>

                <button
                  type="button"
                  onClick={() => onNavigate(chapter.id)}
                  aria-label={`Jump to ${chapter.title} (${chapter.dateRange})`}
                  aria-current={isActive ? 'step' : undefined}
                  className="flex items-center gap-2 rounded-full px-1.5 py-1 transition focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
                >
                  <span
                    className={`font-mono text-[10px] transition-colors ${
                      isActive ? 'text-[#F8FAFC] font-semibold' : 'text-[#A1A1AA]/70 group-hover:text-[#F8FAFC]'
                    }`}
                  >
                    {chapter.number}
                  </span>
                  <span
                    className="block rounded-full transition-all duration-200"
                    style={{
                      width: isActive ? '18px' : '7px',
                      height: '7px',
                      backgroundColor: isActive ? chapter.accentHex : 'rgba(255,255,255,0.22)',
                      boxShadow: isActive ? `0 0 10px ${chapter.accentHex}` : 'none',
                    }}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};
