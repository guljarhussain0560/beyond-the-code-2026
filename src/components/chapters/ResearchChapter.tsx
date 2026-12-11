import React from 'react';
import { ChapterSection } from '../layout/ChapterSection';
import { ResearchExplorer } from '../interactive/ResearchExplorer';
import { CHAPTERS, RESEARCH_DATA } from '../../data/chapters';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const ResearchChapter: React.FC = () => {
  const meta = CHAPTERS[1];
  const reducedMotion = useReducedMotion();

  return (
    <ChapterSection
      id={meta.id}
      number={meta.number}
      dateRange={meta.dateRange}
      title={meta.title}
      headline={meta.headline}
      accentHex={meta.accentHex}
      transitionText={RESEARCH_DATA.transition}
      className="scientific-grid"
    >
      {/* Subtle abstract rainfall streaks SVG */}
      {!reducedMotion && (
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 200"
          className="pointer-events-none absolute top-12 left-0 w-full h-40 opacity-20"
          fill="none"
        >
          {[110, 260, 410, 590, 740, 890, 1050].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1="0"
              x2={x - 18}
              y2="90"
              stroke="#22D3EE"
              strokeWidth="1"
              strokeDasharray="6 10"
              opacity={0.35 + (i % 3) * 0.2}
            />
          ))}
        </svg>
      )}

      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              {RESEARCH_DATA.story}
            </p>
          </div>
          <div className="lg:col-span-5 rounded-2xl border border-[#22D3EE]/25 bg-[#111120]/85 p-5">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#22D3EE]">
              Research Focus
            </div>
            <div className="font-display text-lg font-semibold text-[#F8FAFC] mt-1">
              {RESEARCH_DATA.projectTitle}
            </div>
            <p className="text-sm text-[#A1A1AA] mt-1">
              {RESEARCH_DATA.subtitle}
            </p>
          </div>
        </div>

        <ResearchExplorer />
      </div>
    </ChapterSection>
  );
};
