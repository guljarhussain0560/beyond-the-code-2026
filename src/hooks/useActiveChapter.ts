import { useCallback, useEffect, useState } from 'react';
import { CHAPTERS } from '../data/chapters';

export function useActiveChapter() {
  const [activeId, setActiveId] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hashId = window.location.hash.replace('#', '');
      if (CHAPTERS.some((c) => c.id === hashId)) {
        return hashId;
      }
    }
    return CHAPTERS[0].id;
  });

  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const progress = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setScrollProgress(progress);
    };

    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', updateScrollProgress);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.intersectionRatio);
        });

        let bestId = activeId;
        let bestRatio = -1;

        for (const chapter of CHAPTERS) {
          const r = ratios.get(chapter.id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = chapter.id;
          }
        }

        if (bestRatio > 0.05) {
          setActiveId(bestId);
        }
      },
      {
        threshold: [0, 0.15, 0.35, 0.55, 0.75],
        rootMargin: '-10% 0px -15% 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToChapter = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveId(id);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }
  }, []);

  const activeIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeId)
  );

  return {
    activeId,
    activeIndex,
    scrollProgress,
    scrollToChapter,
  };
}
