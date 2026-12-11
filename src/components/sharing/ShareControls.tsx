import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Share2 } from 'lucide-react';
import {
  copyJourneyLink,
  getLinkedInShareUrl,
  shareJourneyNative,
} from '../../utils/sharing';

export const ShareControls: React.FC = () => {
  const [feedback, setFeedback] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleNativeShare = async () => {
    const res = await shareJourneyNative();
    setFeedback(res.message);
    if (res.method === 'clipboard' && res.ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleCopy = async () => {
    const res = await copyJourneyLink();
    setFeedback(res.message);
    if (res.ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleNativeShare}
          className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/50 bg-[#22D3EE]/15 px-5 py-2.5 font-display text-sm font-semibold text-[#22D3EE] transition hover:bg-[#22D3EE]/25"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          <span>Share This Journey</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111120] px-5 py-2.5 font-display text-sm font-semibold text-[#F8FAFC] transition hover:border-white/30"
        >
          {copied ? (
            <Check className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
        </button>

        <a
          href={getLinkedInShareUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111120] px-5 py-2.5 font-display text-sm font-semibold text-[#F8FAFC] transition hover:border-white/30"
        >
          <span>Share on LinkedIn</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div aria-live="polite" className="min-h-[20px] text-center">
        {feedback && (
          <p className="font-mono text-xs text-[#C4B5FD]">{feedback}</p>
        )}
      </div>
    </div>
  );
};
