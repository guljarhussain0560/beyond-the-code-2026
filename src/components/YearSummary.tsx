import React from 'react';
import { ChapterSection } from './layout/ChapterSection';
import { CHAPTERS } from '../data/chapters';
import { YEAR_TECH_CONSTELLATION } from '../data/technologies';

export const YearSummary: React.FC = () => {
  const meta = CHAPTERS[8];

  return (
    <ChapterSection
      id={meta.id}
      number={meta.number}
      dateRange={meta.dateRange}
      title={meta.title}
      headline={meta.headline}
      accentHex={meta.accentHex}
    >
      <div className="space-y-8">
        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#111120]/85 p-6">
            <div className="font-display text-5xl font-bold text-[#8B5CF6]">7</div>
            <div className="font-display text-lg font-semibold text-[#F8FAFC] mt-2">
              Selected Chapters
            </div>
            <p className="text-xs text-[#A1A1AA] mt-1">
              Chronological milestones from January through December 2026.
            </p>
          </div>

          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#111120]/85 p-6">
            <div className="font-display text-5xl font-bold text-[#22D3EE]">4</div>
            <div className="font-display text-lg font-semibold text-[#F8FAFC] mt-2">
              Rainfall Research Locations
            </div>
            <p className="text-xs text-[#A1A1AA] mt-1">
              Silchar, Imphal, Lengpui &amp; Shillong across Northeast India.
            </p>
          </div>

          <div className="lg:col-span-2 rounded-2xl border border-[#22D3EE]/30 bg-[#111120]/85 p-6">
            <div className="font-display text-4xl sm:text-5xl font-bold text-[#22D3EE] tabular-nums">
              0.9868
            </div>
            <div className="font-display text-lg font-semibold text-[#F8FAFC] mt-2">
              Highest Reported Daily R²
            </div>
            <p className="text-xs text-[#A1A1AA] mt-1">
              Among the supplied SDNE research results (Lengpui station).
            </p>
          </div>

          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#111120]/85 p-6">
            <div className="font-display text-5xl font-bold text-[#FBBF24]">4</div>
            <div className="font-display text-lg font-semibold text-[#F8FAFC] mt-2">
              Year University Journey
            </div>
            <p className="text-xs text-[#A1A1AA] mt-1">
              B.Tech Computer Science &amp; Engineering at Assam University, Silchar.
            </p>
          </div>

          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#111120]/85 p-6">
            <div className="font-display text-5xl font-bold text-[#C4B5FD]">2</div>
            <div className="font-display text-lg font-semibold text-[#F8FAFC] mt-2">
              Professional Directions
            </div>
            <p className="text-xs text-[#A1A1AA] mt-1">
              Software engineering and artificial intelligence.
            </p>
          </div>

          <div className="lg:col-span-2 rounded-2xl border border-[#34D399]/30 bg-[#111120]/85 p-6">
            <div className="font-display text-5xl font-bold text-[#34D399]">1</div>
            <div className="font-display text-lg font-semibold text-[#F8FAFC] mt-2">
              Continuing Journey
            </div>
            <p className="text-xs text-[#A1A1AA] mt-1">
              Curiosity → Experimentation → Opportunity → Transformation → Resilience → Ambition.
            </p>
          </div>
        </div>

        {/* Technology Constellation */}
        <div className="rounded-2xl border border-white/10 bg-[#111120]/85 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
              Technology Constellation
            </h3>
            <span className="font-mono text-xs text-[#A1A1AA]">
              Technologies explored or used across projects and coursework
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {YEAR_TECH_CONSTELLATION.map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#080810]/80 px-3.5 py-1.5 font-mono text-xs text-[#F8FAFC]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
                <span>{tech.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </ChapterSection>
  );
};
