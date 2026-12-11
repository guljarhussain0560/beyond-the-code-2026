import React from 'react';
import { Globe2 } from 'lucide-react';
import { ChapterSection } from '../layout/ChapterSection';
import { EvaluationChallenge } from '../interactive/EvaluationChallenge';
import { CHAPTERS, GLOBAL_EXPERIENCE_AREAS } from '../../data/chapters';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const GlobalWorkChapter: React.FC = () => {
  const meta = CHAPTERS[6];
  const reducedMotion = useReducedMotion();

  return (
    <ChapterSection
      id={meta.id}
      number={meta.number}
      dateRange={meta.dateRange}
      title={meta.title}
      headline={meta.headline}
      accentHex={meta.accentHex}
      transitionText="Working with AI taught me that intelligence is not just about generating an answer. It is also about reliability, reasoning and knowing when something is wrong."
    >
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              I gained experience working on international AI training and agent evaluation projects.
              Instead of only using AI tools, I began examining how AI systems perform, where they
              fail and how their responses can be improved.
            </p>

            {/* Four areas of experience */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {GLOBAL_EXPERIENCE_AREAS.map((area) => (
                <div
                  key={area.title}
                  className="rounded-xl border border-white/10 bg-[#111120]/85 p-4"
                >
                  <h3 className="font-display text-base font-semibold text-[#38BDF8]">
                    {area.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1.5 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Abstract Global Network SVG */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-2xl border border-[#38BDF8]/25 bg-[#111120]/80 p-6 w-full max-w-sm flex flex-col items-center">
              <svg
                viewBox="0 0 260 220"
                role="img"
                aria-label="Abstract global network with connected nodes and orbital paths"
                className="w-full h-auto"
                fill="none"
              >
                <circle cx="130" cy="110" r="76" stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="1" />
                <ellipse
                  cx="130"
                  cy="110"
                  rx="76"
                  ry="30"
                  stroke="#8B5CF6"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  className={reducedMotion ? '' : 'origin-center'}
                />
                <ellipse
                  cx="130"
                  cy="110"
                  rx="32"
                  ry="76"
                  stroke="#22D3EE"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
                {/* Connected network lines */}
                <line x1="74" y1="84" x2="182" y2="92" stroke="#38BDF8" strokeOpacity="0.45" strokeDasharray="3 3" />
                <line x1="182" y1="92" x2="142" y2="162" stroke="#C4B5FD" strokeOpacity="0.45" strokeDasharray="3 3" />
                <line x1="74" y1="84" x2="142" y2="162" stroke="#22D3EE" strokeOpacity="0.45" strokeDasharray="3 3" />
                {/* Nodes */}
                <circle cx="74" cy="84" r="5" fill="#38BDF8" />
                <circle cx="182" cy="92" r="5" fill="#8B5CF6" />
                <circle cx="142" cy="162" r="5" fill="#34D399" />
                <circle cx="130" cy="48" r="4" fill="#C4B5FD" />
              </svg>
              <div className="mt-2 flex items-center gap-2 font-mono text-[11px] text-[#A1A1AA]">
                <Globe2 className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>Global evaluation &amp; reasoning standards</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Evaluation Challenge */}
        <EvaluationChallenge />
      </div>
    </ChapterSection>
  );
};
