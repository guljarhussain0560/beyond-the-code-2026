export interface ShareResult {
  ok: boolean;
  method: 'native' | 'clipboard' | 'linkedin';
  message: string;
}

export function getCurrentShareUrl(): string {
  if (typeof window === 'undefined') return '';
  return window.location.href.split('#')[0];
}

export async function shareJourneyNative(
  title = 'Beyond the Code — Guljar Hussain’s 2026 Wrapped',
  text = 'Explore Beyond the Code — an interactive year-in-review of ambition, resilience, and transformation in 2026.'
): Promise<ShareResult> {
  const url = getCurrentShareUrl();
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return {
        ok: true,
        method: 'native',
        message: 'Shared successfully.',
      };
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return {
          ok: false,
          method: 'native',
          message: 'Share cancelled.',
        };
      }
    }
  }
  return copyJourneyLink();
}

export async function copyJourneyLink(): Promise<ShareResult> {
  const url = getCurrentShareUrl();
  if (!url) {
    return {
      ok: false,
      method: 'clipboard',
      message: 'Unable to determine page URL.',
    };
  }

  try {
    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      await navigator.clipboard.writeText(url);
      return {
        ok: true,
        method: 'clipboard',
        message: 'Link copied to clipboard.',
      };
    }

    const textarea = document.createElement('textarea');
    textarea.value = url;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);

    if (copied) {
      return {
        ok: true,
        method: 'clipboard',
        message: 'Link copied to clipboard.',
      };
    }
    throw new Error('Clipboard copy failed');
  } catch {
    return {
      ok: false,
      method: 'clipboard',
      message: 'Could not copy link automatically. Please copy the URL from your browser address bar.',
    };
  }
}

export function getLinkedInShareUrl(): string {
  const url = getCurrentShareUrl();
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
}
