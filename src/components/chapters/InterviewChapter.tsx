import React, { useState } from 'react';
import { Lightbulb, Terminal } from 'lucide-react';
import { ChapterSection } from '../layout/ChapterSection';
import { CHAPTERS, HIRING_MILESTONES } from '../../data/chapters';

export const InterviewChapter: React.FC = () => {
  const meta = CHAPTERS[3];
  const [lessonRevealed, setLessonRevealed] = useState(false);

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
        <p className="max-w-3xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
          After clearing TCS CodeVita Round 1, I continued through technical hiring assessments and
          reached the TCS Digital interview stage. These experiences challenged my problem-solving
          abilities and helped me understand the expectations of the software industry.
        </p>

        {/* Terminal-inspired interface */}
        <div className="rounded-2xl border border-[#34D399]/30 bg-[#0B0B14] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          {/* Terminal Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#111120] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]/80" aria-hidden="true" />
              <span className="ml-2 font-mono text-xs text-[#A1A1AA]">
                assessment-log.sh
              </span>
            </div>
            <Terminal className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            {/* Chronological Hiring Journey */}
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {HIRING_MILESTONES.map((item) => (
                <li
                  key={item.step}
                  className="rounded-xl border border-white/10 bg-[#111120]/80 p-4 flex items-start gap-3.5"
                >
                  <span className="font-mono text-xs font-bold text-[#34D399] bg-[#34D399]/10 border border-[#34D399]/30 rounded-lg px-2 py-1 shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                      {item.timing}
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#F8FAFC] mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Terminal Mantra */}
            <div className="rounded-xl border border-white/10 bg-[#080810] p-4 font-mono text-xs sm:text-sm text-[#34D399] space-y-1">
              <p><span className="text-[#A1A1AA]">$</span> Challenge accepted.</p>
              <p><span className="text-[#A1A1AA]">&gt;</span> Keep learning.</p>
              <p><span className="text-[#A1A1AA]">&gt;</span> Keep building.</p>
              <p><span className="text-[#A1A1AA]">&gt;</span> Keep moving forward.</p>
            </div>

            {/* Interactive Lesson Reveal */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setLessonRevealed((prev) => !prev)}
                aria-expanded={lessonRevealed}
                className="inline-flex items-center gap-2 rounded-full border border-[#34D399]/50 bg-[#34D399]/15 px-5 py-2.5 font-display text-sm font-semibold text-[#34D399] transition hover:bg-[#34D399]/25"
              >
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
                <span>{lessonRevealed ? 'Hide the Lesson' : 'Reveal the Lesson'}</span>
              </button>

              <div aria-live="polite">
                {lessonRevealed && (
                  <div className="mt-4 rounded-xl border border-[#34D399]/30 bg-[#34D399]/10 p-4 sm:p-5">
                    <p className="font-display text-base sm:text-lg text-[#F8FAFC] leading-relaxed">
                      “Technical knowledge opens the door, but communication, consistency and
                      preparation determine how far you can go.”
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
};
