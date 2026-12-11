import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { CHAPTERS } from './data/chapters';
import { useActiveChapter } from './hooks/useActiveChapter';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ProgressIndicator } from './components/layout/ProgressIndicator';
import { TimelineNavigation } from './components/layout/TimelineNavigation';
import { Hero } from './components/chapters/Hero';
import { ResearchChapter } from './components/chapters/ResearchChapter';
import { EngineeringChapter } from './components/chapters/EngineeringChapter';
import { InterviewChapter } from './components/chapters/InterviewChapter';
import { AcademicChapter } from './components/chapters/AcademicChapter';
import { AgenticAIChapter } from './components/chapters/AgenticAIChapter';
import { GlobalWorkChapter } from './components/chapters/GlobalWorkChapter';
import { ComebackChapter } from './components/chapters/ComebackChapter';
import { YearSummary } from './components/YearSummary';
import { ClosingChapter } from './components/chapters/ClosingChapter';

export function App() {
  const { activeId, activeIndex, scrollProgress, scrollToChapter } = useActiveChapter();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'Home') {
        event.preventDefault();
        scrollToChapter(CHAPTERS[0].id);
      } else if (event.key === 'End') {
        event.preventDefault();
        scrollToChapter(CHAPTERS[CHAPTERS.length - 1].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scrollToChapter]);

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="relative min-h-screen bg-[#080810] text-[#F8FAFC]">
        {/* Skip to content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-[#22D3EE] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#080810]"
        >
          Skip to main content
        </a>

        {/* Subtle editorial film grain */}
        <div aria-hidden="true" className="film-grain fixed inset-0 z-50" />

        <ProgressIndicator
          activeIndex={activeIndex}
          scrollProgress={scrollProgress}
          onNavigate={scrollToChapter}
        />

        <TimelineNavigation activeId={activeId} onNavigate={scrollToChapter} />

        <main id="main-content">
          <Hero onExplore={() => scrollToChapter('chapter-01')} />
          <ResearchChapter />
          <EngineeringChapter />
          <InterviewChapter />
          <AcademicChapter />
          <AgenticAIChapter />
          <GlobalWorkChapter />
          <ComebackChapter />
          <YearSummary />
          <ClosingChapter onReplay={() => scrollToChapter('hero')} />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
