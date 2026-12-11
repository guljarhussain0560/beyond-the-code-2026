import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Info, MapPin } from 'lucide-react';
import { RESEARCH_DATA, ResearchLocation } from '../../data/chapters';

export const ResearchExplorer: React.FC = () => {
  const [selected, setSelected] = useState<ResearchLocation>(RESEARCH_DATA.locations[2]); // Lengpui (0.9868)
  const [learnedOpen, setLearnedOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Interactive Location Selector & Readout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Location Cards */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3" role="group" aria-label="Select research location">
          {RESEARCH_DATA.locations.map((loc) => {
            const isSelected = loc.id === selected.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setSelected(loc)}
                aria-pressed={isSelected}
                className={`group text-left rounded-2xl border p-4 transition-all ${
                  isSelected
                    ? 'border-[#22D3EE] bg-[#22D3EE]/10 shadow-[0_0_25px_rgba(34,211,238,0.15)]'
                    : 'border-white/10 bg-[#111120]/80 hover:border-white/25 hover:bg-[#19192B]/80'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <MapPin
                    className={`h-4 w-4 ${
                      isSelected ? 'text-[#22D3EE]' : 'text-[#A1A1AA]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] text-[#A1A1AA]">
                    {loc.coordinatesLabel}
                  </span>
                </div>
                <div className="font-display text-lg font-semibold text-[#F8FAFC]">
                  {loc.name}
                </div>
                <div className="text-xs text-[#A1A1AA] mt-0.5">{loc.region}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Station Readout + Responsive SVG Comparison Chart */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#111120]/90 p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#22D3EE]">
                Selected Station · Reported Best Daily R²
              </span>
              <h3 className="font-display text-2xl font-bold text-[#F8FAFC] mt-1">
                {selected.name} — {selected.region}
              </h3>
            </div>
            <div className="text-right">
              <div
                aria-live="polite"
                className="font-display text-3xl sm:text-4xl font-bold text-[#22D3EE] tabular-nums"
              >
                {selected.r2.toFixed(4)}
              </div>
              <span className="font-mono text-[11px] text-[#A1A1AA]">
                Reported R² Score
              </span>
            </div>
          </div>

          {/* Responsive SVG Bar Comparison Chart */}
          <div className="mt-5">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs text-[#A1A1AA]">
                Comparison across 4 stations (0.95 – 1.00 scale)
              </span>
            </div>
            <svg
              viewBox="0 0 480 150"
              role="img"
              aria-label="Bar chart comparing reported best daily R squared values for Silchar 0.9836, Imphal 0.9728, Lengpui 0.9868, and Shillong 0.9740"
              className="w-full h-auto"
            >
              {RESEARCH_DATA.locations.map((loc, idx) => {
                const y = 12 + idx * 34;
                // Scale 0.95 -> 1.00 across 260px width for clear visual comparison
                const normalized = Math.max(0, Math.min(1, (loc.r2 - 0.95) / 0.05));
                const barWidth = Math.max(12, normalized * 270);
                const isSelected = loc.id === selected.id;
                return (
                  <g key={loc.id}>
                    <text
                      x="0"
                      y={y + 15}
                      fill={isSelected ? '#F8FAFC' : '#A1A1AA'}
                      fontSize="12"
                      fontFamily="Inter, sans-serif"
                      fontWeight={isSelected ? '600' : '400'}
                    >
                      {loc.name}
                    </text>
                    <rect
                      x="85"
                      y={y + 3}
                      width="270"
                      height="16"
                      rx="8"
                      fill="#19192B"
                    />
                    <rect
                      x="85"
                      y={y + 3}
                      width={barWidth}
                      height="16"
                      rx="8"
                      fill={isSelected ? '#22D3EE' : '#8B5CF6'}
                      opacity={isSelected ? 1 : 0.55}
                    />
                    <text
                      x="368"
                      y={y + 15}
                      fill={isSelected ? '#22D3EE' : '#C4B5FD'}
                      fontSize="12"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                    >
                      {loc.r2.toFixed(4)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* R² explanation & disclaimer */}
          <div className="mt-4 rounded-xl bg-[#080810]/70 border border-white/5 p-3.5 text-xs text-[#A1A1AA] space-y-1.5">
            <p className="flex items-start gap-2">
              <Info className="h-4 w-4 text-[#22D3EE] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{RESEARCH_DATA.r2Explanation}</span>
            </p>
            <p className="font-mono text-[11px] text-[#A1A1AA]/80 pl-6">
              Note: {RESEARCH_DATA.disclaimer}
            </p>
          </div>
        </div>
      </div>

      {/* Expandable What I Learned */}
      <div className="rounded-2xl border border-white/10 bg-[#111120]/70 overflow-hidden">
        <button
          type="button"
          onClick={() => setLearnedOpen((prev) => !prev)}
          aria-expanded={learnedOpen}
          className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-white/[0.02] transition"
        >
          <span className="font-display text-base sm:text-lg font-semibold text-[#F8FAFC]">
            What I Learned
          </span>
          {learnedOpen ? (
            <ChevronUp className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-5 w-5 text-[#A1A1AA]" aria-hidden="true" />
          )}
        </button>
        {learnedOpen && (
          <div className="px-5 pb-5 pt-1 border-t border-white/10">
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-3">
              {RESEARCH_DATA.lessons.map((lesson) => (
                <li
                  key={lesson}
                  className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-[#19192B]/60 px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
