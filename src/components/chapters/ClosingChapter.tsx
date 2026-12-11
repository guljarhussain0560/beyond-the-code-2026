import React from 'react';
import { ExternalLink, RotateCcw } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { RecapCard } from '../sharing/RecapCard';
import { ShareControls } from '../sharing/ShareControls';

interface ClosingChapterProps {
  onReplay: () => void;
}

export const ClosingChapter: React.FC<ClosingChapterProps> = ({ onReplay }) => {
  return (
    <section
      id="closing"
      aria-labelledby="closing-heading"
      className="relative min-h-screen w-full px-5 py-24 sm:px-8 md:px-14 lg:px-20 flex flex-col justify-center overflow-hidden"
    >
      {/* Cinematic Animated Horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#8B5CF6]/15 via-[#22D3EE]/8 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-1/2 -translate-x-1/2 h-[2px] w-[85%] max-w-4xl bg-gradient-to-r from-transparent via-[#22D3EE]/60 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl space-y-12">
        {/* Closing Statement */}
        <header className="text-center space-y-5">
          <div className="inline-block rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-4 py-1 font-mono text-xs tracking-widest uppercase text-[#22D3EE]">
            2027 — Loading...
          </div>

          <h2
            id="closing-heading"
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F8FAFC] leading-[1.08]"
          >
            2026 WAS NOT THE FINISH LINE.
            <span className="block bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#22D3EE] bg-clip-text text-transparent mt-2">
              IT WAS THE FOUNDATION.
            </span>
          </h2>

          <p className="text-base sm:text-xl text-[#A1A1AA] max-w-xl mx-auto">
            Thank you for being part of my journey.
          </p>

          <div className="pt-2 space-y-1">
            <p className="font-display text-xl font-semibold text-[#F8FAFC]">
              {PROFILE.name}
            </p>
            <p className="font-mono text-xs sm:text-sm text-[#C4B5FD]">
              Software Engineering · Artificial Intelligence · Continuous Learning
            </p>
            <p className="text-sm text-[#A1A1AA] italic pt-1">
              {PROFILE.closingMessage}
            </p>
          </div>
        </header>

        {/* Downloadable Recap Card */}
        <RecapCard />

        {/* Actions: Replay + Share + GitHub */}
        <div className="flex flex-col items-center gap-6 pt-2">
          <ShareControls />

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#19192B] px-6 py-3 font-display text-sm font-semibold text-[#F8FAFC] transition hover:border-[#8B5CF6]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Replay My Year</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111120] px-6 py-3 font-mono text-xs sm:text-sm text-[#C4B5FD] transition hover:border-[#22D3EE] hover:text-[#F8FAFC]"
            >
              <span>GitHub: @guljarhussain0560</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
