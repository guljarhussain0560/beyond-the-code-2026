import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Sunrise } from 'lucide-react';
import { ChapterSection } from '../layout/ChapterSection';
import { CHAPTERS, COMEBACK_STATEMENTS, GOALS_2027 } from '../../data/chapters';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const ComebackChapter: React.FC = () => {
  const meta = CHAPTERS[7];
  const reducedMotion = useReducedMotion();
  const [goalsRevealed, setGoalsRevealed] = useState(false);

  return (
    <ChapterSection
      id={meta.id}
      number={meta.number}
      dateRange={meta.dateRange}
      title={meta.title}
      headline={meta.headline}
      accentHex={meta.accentHex}
      transitionText="I may not have reached every destination, but I am no longer where I started."
    >
      {/* Subtle sunrise gradient transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#34D399]/10 via-[#FBBF24]/5 to-transparent"
      />

      <div className="relative space-y-8">
        <p className="max-w-3xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
          Not everything went according to plan. I faced academic setbacks, uncertainty and the
          challenges of entering a competitive job market. Passing my pending examination reminded
          me that progress is not defined by how quickly we succeed, but by whether we keep moving
          forward.
        </p>

        {/* Abstract Journey Path SVG (symbolic, non-numerical) */}
        <div className="rounded-2xl border border-[#34D399]/25 bg-[#111120]/85 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#34D399]">
              Symbolic Journey Path
            </span>
            <Sunrise className="h-4 w-4 text-amber-300" aria-hidden="true" />
          </div>
          <svg
            viewBox="0 0 800 160"
            role="img"
            aria-label="Abstract symbolic path showing rises, dips, and steady forward momentum"
            className="w-full h-auto"
            fill="none"
          >
            <defs>
              <linearGradient id="comebackPath" x1="0" y1="0" x2="800" y2="0">
                <stop stopColor="#8B5CF6" />
                <stop offset="0.45" stopColor="#FBBF24" />
                <stop offset="1" stopColor="#34D399" />
              </linearGradient>
            </defs>
            <path
              d="M 20 110 C 110 40, 170 50, 250 95 C 320 135, 380 130, 440 85 C 510 35, 570 95, 640 58 C 700 28, 745 32, 780 24"
              stroke="url(#comebackPath)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="20" cy="110" r="5" fill="#8B5CF6" />
            <circle cx="350" cy="126" r="5" fill="#FBBF24" />
            <circle cx="780" cy="24" r="6" fill="#34D399" />
          </svg>
        </div>

        {/* Sequential Resilience Statements */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COMEBACK_STATEMENTS.map((statement, index) => (
            <motion.div
              key={statement}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                delay: reducedMotion ? 0 : index * 0.14,
              }}
              className="rounded-2xl border border-white/10 bg-[#111120]/85 p-5"
            >
              <span className="font-mono text-xs text-[#34D399]">0{index + 1}</span>
              <p className="font-display text-xl font-semibold text-[#F8FAFC] mt-2">
                {statement}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive What Comes Next? */}
        <div>
          <button
            type="button"
            onClick={() => setGoalsRevealed((prev) => !prev)}
            aria-expanded={goalsRevealed}
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#34D399] to-[#22D3EE] px-6 py-3 font-display text-sm sm:text-base font-semibold text-[#080810] transition hover:opacity-95"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>{goalsRevealed ? 'Hide 2027 Goals' : 'What Comes Next?'}</span>
          </button>

          <div aria-live="polite">
            {goalsRevealed && (
              <div className="mt-5 rounded-2xl border border-[#34D399]/30 bg-[#111120]/90 p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold text-[#34D399] mb-3">
                  2027 Direction &amp; Goals
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {GOALS_2027.map((goal) => (
                    <li
                      key={goal}
                      className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-[#080810]/70 p-3.5 text-sm text-[#F8FAFC]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#34D399] shrink-0" aria-hidden="true" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </ChapterSection>
  );
};
