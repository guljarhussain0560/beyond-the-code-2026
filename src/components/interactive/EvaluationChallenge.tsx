import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';

interface Option {
  id: 'A' | 'B' | 'C';
  text: string;
}

const OPTIONS: Option[] = [
  { id: 'A', text: 'The function cannot add integers.' },
  { id: 'B', text: 'An empty list causes division by zero.' },
  { id: 'C', text: 'Python does not support division.' },
];

export const EvaluationChallenge: React.FC = () => {
  const [selected, setSelected] = useState<'A' | 'B' | 'C' | null>(null);

  const isCorrect = selected === 'B';

  return (
    <div className="rounded-2xl border border-[#38BDF8]/30 bg-[#111120]/90 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="inline-block rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
          Original Educational Example · Not a Real Evaluation Task
        </span>
        {selected && (
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] hover:text-[#F8FAFC] transition"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry</span>
          </button>
        )}
      </div>

      <h3 className="font-display text-xl font-bold text-[#F8FAFC] mb-3">
        Interactive Evaluation Challenge
      </h3>

      <pre className="rounded-xl border border-white/10 bg-[#080810] p-4 font-mono text-xs sm:text-sm text-[#C4B5FD] overflow-x-auto mb-4">
        <code>{`def average(numbers):\n    return sum(numbers) / len(numbers)`}</code>
      </pre>

      <p className="text-sm sm:text-base font-medium text-[#F8FAFC] mb-3">
        What important edge case is missing?
      </p>

      <div className="space-y-2.5" role="radiogroup" aria-label="Edge case options">
        {OPTIONS.map((option) => {
          const isChosen = selected === option.id;
          const isRightOption = option.id === 'B';
          let borderStyle = 'border-white/10 bg-[#080810]/70 hover:border-white/25';
          if (selected) {
            if (isChosen && isRightOption) {
              borderStyle = 'border-[#34D399] bg-[#34D399]/15';
            } else if (isChosen && !isRightOption) {
              borderStyle = 'border-rose-400 bg-rose-500/15';
            } else if (isRightOption) {
              borderStyle = 'border-[#34D399]/40 bg-[#34D399]/5';
            }
          }

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelected(option.id)}
              aria-pressed={isChosen}
              className={`w-full flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${borderStyle}`}
            >
              <span className="font-mono text-xs font-bold text-[#38BDF8] shrink-0">
                {option.id}.
              </span>
              <span className="text-[#F8FAFC]">{option.text}</span>
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      <div aria-live="polite" className="mt-4">
        {selected && (
          <div
            className={`rounded-xl border p-4 text-sm flex items-start gap-3 ${
              isCorrect
                ? 'border-[#34D399]/40 bg-[#34D399]/10 text-[#F8FAFC]'
                : 'border-rose-400/40 bg-rose-500/10 text-[#F8FAFC]'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="h-5 w-5 text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <XCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div>
              <p className="font-semibold">
                {isCorrect
                  ? 'Correct — Option B!'
                  : 'Not quite — try reviewing what happens when numbers = [].'}
              </p>
              <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 leading-relaxed">
                When <code className="text-[#C4B5FD]">numbers</code> is an empty list,{' '}
                <code className="text-[#C4B5FD]">len(numbers)</code> evaluates to{' '}
                <code className="text-[#C4B5FD]">0</code>, raising a{' '}
                <code className="text-[#C4B5FD]">ZeroDivisionError</code>. Production-ready code
                and reliable AI evaluations must explicitly guard against empty inputs.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
