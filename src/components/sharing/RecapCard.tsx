import React, { useRef, useState } from 'react';
import { Download, Loader2, RefreshCw } from 'lucide-react';
import { exportRecapCardPng } from '../../utils/exportImage';

export const RecapCard: React.FC = () => {
  const exportRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleDownload = async () => {
    if (!exportRef.current) return;
    setStatus('loading');
    setErrorMessage('');
    try {
      await exportRecapCardPng(exportRef.current);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to generate PNG recap card in this browser.'
      );
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111120]/90 p-5 sm:p-6">
      <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
        {/* Responsive Visual Preview (4:5 aspect ratio matching 1080x1350) */}
        <div className="w-full max-w-[290px] aspect-[4/5] rounded-2xl border border-white/15 bg-[#080810] p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl shrink-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#8B5CF6]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-[#22D3EE]/20 blur-3xl"
          />

          <div className="relative z-10">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#C4B5FD]">
              GULJAR&apos;S 2026 WRAPPED
            </p>
            <h4 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] mt-1">
              BEYOND THE CODE
            </h4>
          </div>

          <div className="relative z-10 my-auto py-4">
            <div className="font-display text-6xl font-bold tracking-tighter bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
              2026
            </div>
            <p className="font-mono text-[11px] text-[#22D3EE] mt-2">
              7 Chapters. One Journey.
            </p>
            <p className="font-mono text-[10px] text-[#A1A1AA] mt-1">
              Research · Engineering · AI · Resilience
            </p>
          </div>

          <div className="relative z-10 border-t border-white/10 pt-3">
            <p className="text-xs text-[#F8FAFC] leading-snug">
              A year of ambition, resilience and transformation.
            </p>
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#A1A1AA]">
              <span>Guljar Hussain</span>
              <span className="text-[#34D399]">2026 → 2027</span>
            </div>
          </div>
        </div>

        {/* Download Controls */}
        <div className="flex-1 space-y-4 text-center lg:text-left">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
              Downloadable Social Recap Card
            </span>
            <h3 className="font-display text-2xl font-bold text-[#F8FAFC] mt-1">
              Save Your 1080 × 1350 Recap
            </h3>
            <p className="text-sm text-[#A1A1AA] mt-2 max-w-md mx-auto lg:mx-0 leading-relaxed">
              Export a high-resolution PNG summary card generated locally in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <button
              type="button"
              onClick={handleDownload}
              disabled={status === 'loading'}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] px-6 py-3 font-display text-sm font-semibold text-[#080810] transition hover:opacity-95 disabled:opacity-60"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Generating PNG...</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download My Recap</span>
                </>
              )}
            </button>

            {status === 'error' && (
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/10 px-4 py-2.5 font-mono text-xs text-rose-300 hover:bg-rose-500/20 transition"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry Export</span>
              </button>
            )}
          </div>

          <div aria-live="polite" className="min-h-[20px]">
            {status === 'success' && (
              <p className="font-mono text-xs text-[#34D399]">
                Recap card downloaded (1080 × 1350 PNG).
              </p>
            )}
            {status === 'error' && (
              <p className="font-mono text-xs text-rose-400">
                Export failed: {errorMessage}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Off-screen exact 1080x1350 export canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-[-9999px] top-0 overflow-hidden"
      >
        <div
          ref={exportRef}
          style={{
            width: '1080px',
            height: '1350px',
            backgroundColor: '#080810',
            color: '#F8FAFC',
            padding: '88px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          {/* Ambient radial glow */}
          <div
            style={{
              position: 'absolute',
              top: '-140px',
              right: '-120px',
              width: '560px',
              height: '560px',
              borderRadius: '9999px',
              background: 'radial-gradient(circle, rgba(139,92,246,0.35), transparent 70%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-140px',
              left: '-120px',
              width: '560px',
              height: '560px',
              borderRadius: '9999px',
              background: 'radial-gradient(circle, rgba(34,211,238,0.28), transparent 70%)',
            }}
          />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '22px',
                letterSpacing: '0.26em',
                color: '#C4B5FD',
                textTransform: 'uppercase',
              }}
            >
              GULJAR&apos;S 2026 WRAPPED
            </div>
            <div
              style={{
                fontFamily: 'Space Grotesk, system-ui, sans-serif',
                fontSize: '72px',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                marginTop: '18px',
              }}
            >
              BEYOND THE CODE
            </div>
          </div>

          <div style={{ position: 'relative', zIndex: 2 }}>
            <div
              style={{
                fontFamily: 'Space Grotesk, system-ui, sans-serif',
                fontSize: '230px',
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: '-0.04em',
                color: '#C4B5FD',
              }}
            >
              2026
            </div>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '30px',
                color: '#22D3EE',
                marginTop: '36px',
              }}
            >
              7 Chapters. One Journey.
            </div>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '24px',
                color: '#A1A1AA',
                marginTop: '16px',
              }}
            >
              Research. Engineering. AI. Resilience.
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              borderTop: '2px solid rgba(255,255,255,0.14)',
              paddingTop: '40px',
            }}
          >
            <div
              style={{
                fontSize: '34px',
                fontWeight: 500,
                color: '#F8FAFC',
                lineHeight: 1.35,
              }}
            >
              A year of ambition, resilience and transformation.
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '36px',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '26px',
              }}
            >
              <span style={{ color: '#F8FAFC' }}>Guljar Hussain</span>
              <span style={{ color: '#34D399' }}>2026 → 2027</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
