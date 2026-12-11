import React, { useState } from 'react';
import { ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { ChapterSection } from '../layout/ChapterSection';
import { ACADEMIC_TIMELINE, BEYOND_CLASSROOM, CHAPTERS } from '../../data/chapters';

export const AcademicChapter: React.FC = () => {
  const meta = CHAPTERS[4];
  const [expanded, setExpanded] = useState(false);

  return (
    <ChapterSection
      id={meta.id}
      number={meta.number}
      dateRange={meta.dateRange}
      title={meta.title}
      headline={meta.headline}
      accentHex={meta.accentHex}
      transitionText="University gave me a foundation. Curiosity gave me a direction."
    >
      <div className="space-y-8">
        {/* Top Highlight Banner + Abstract Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              After four years at Assam University, I completed my scheduled B.Tech Computer Science
              and Engineering coursework. University was not just about lectures and examinations.
              It was where I learned to solve problems, work independently and discover what I wanted
              to build.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="rounded-xl border border-white/10 bg-[#111120]/85 p-3.5">
                <div className="font-display text-lg font-bold text-[#FBBF24]">2022 → 2026</div>
                <div className="font-mono text-[11px] text-[#A1A1AA] mt-0.5">Span</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#111120]/85 p-3.5">
                <div className="font-display text-lg font-bold text-[#F8FAFC]">4 Years</div>
                <div className="font-mono text-[11px] text-[#A1A1AA] mt-0.5">Duration</div>
              </div>
              <div className="col-span-2 rounded-xl border border-white/10 bg-[#111120]/85 p-3.5">
                <div className="font-display text-sm sm:text-base font-bold text-[#F8FAFC]">
                  Computer Science and Engineering
                </div>
                <div className="font-mono text-[11px] text-[#A1A1AA] mt-0.5">
                  Assam University, Silchar
                </div>
              </div>
            </div>
          </div>

          {/* Abstract Graduation & Book Geometry SVG */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative rounded-2xl border border-[#FBBF24]/25 bg-[#111120]/80 p-6 w-full max-w-sm flex flex-col items-center">
              <svg
                viewBox="0 0 240 160"
                role="img"
                aria-label="Abstract geometric graduation cap and luminous horizon illustration"
                className="w-full h-auto"
                fill="none"
              >
                <defs>
                  <linearGradient id="acadHorizon" x1="0" y1="140" x2="240" y2="140">
                    <stop stopColor="#8B5CF6" stopOpacity="0.1" />
                    <stop offset="0.5" stopColor="#FBBF24" stopOpacity="0.8" />
                    <stop offset="1" stopColor="#22D3EE" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                {/* Luminous horizon */}
                <line x1="16" y1="136" x2="224" y2="136" stroke="url(#acadHorizon)" strokeWidth="2" />
                {/* Book geometry */}
                <path d="M55 118 L120 105 L185 118" stroke="#C4B5FD" strokeWidth="1.5" opacity="0.6" />
                <path d="M68 126 L120 114 L172 126" stroke="#FBBF24" strokeWidth="1.5" opacity="0.7" />
                {/* Abstract graduation cap */}
                <polygon points="120,30 190,60 120,90 50,60" stroke="#FBBF24" strokeWidth="2" fill="#FBBF24" fillOpacity="0.08" />
                <path d="M82 74 V96 C82 104 158 104 158 96 V74" stroke="#F8FAFC" strokeWidth="1.5" opacity="0.75" />
                <line x1="185" y1="62" x2="185" y2="96" stroke="#22D3EE" strokeWidth="1.5" />
                <circle cx="185" cy="100" r="3.5" fill="#22D3EE" />
                {/* Code symbols */}
                <text x="26" y="46" fill="#A1A1AA" fontSize="13" fontFamily="JetBrains Mono, monospace">&lt;/&gt;</text>
                <text x="195" y="42" fill="#A1A1AA" fontSize="13" fontFamily="JetBrains Mono, monospace">{`{ }`}</text>
              </svg>
              <div className="mt-2 flex items-center gap-2 font-mono text-[11px] text-[#A1A1AA]">
                <GraduationCap className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>Narrative milestones, not formal academic records</span>
              </div>
            </div>
          </div>
        </div>

        {/* Academic Timeline */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {ACADEMIC_TIMELINE.map((item) => (
            <li
              key={item.year}
              className="rounded-2xl border border-white/10 bg-[#111120]/80 p-4 flex flex-col justify-between"
            >
              <span className="font-mono text-sm font-bold text-[#FBBF24]">{item.year}</span>
              <p className="text-sm text-[#F8FAFC] mt-2 leading-relaxed">{item.milestone}</p>
            </li>
          ))}
        </ol>

        {/* Expandable Beyond the Classroom */}
        <div className="rounded-2xl border border-white/10 bg-[#111120]/75 overflow-hidden">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-white/[0.02] transition"
          >
            <span className="font-display text-base sm:text-lg font-semibold text-[#F8FAFC]">
              Beyond the Classroom
            </span>
            {expanded ? (
              <ChevronUp className="h-5 w-5 text-[#FBBF24]" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-5 w-5 text-[#A1A1AA]" aria-hidden="true" />
            )}
          </button>
          {expanded && (
            <div className="px-5 pb-5 pt-1 border-t border-white/10">
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-3">
                {BEYOND_CLASSROOM.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-[#19192B]/60 px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FBBF24]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </ChapterSection>
  );
};
