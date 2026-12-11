import React from 'react';
import { ChapterSection } from '../layout/ChapterSection';
import { AgentWorkflowDemo } from '../interactive/AgentWorkflowDemo';
import { CHAPTERS } from '../../data/chapters';
import { AGENTIC_TECH_STACK } from '../../data/technologies';

export const AgenticAIChapter: React.FC = () => {
  const meta = CHAPTERS[5];

  return (
    <ChapterSection
      id={meta.id}
      number={meta.number}
      dateRange={meta.dateRange}
      title={meta.title}
      headline={meta.headline}
      accentHex={meta.accentHex}
      transitionText="I was no longer only building applications. I was exploring how applications could reason, adapt and act."
    >
      <div className="space-y-8">
        <p className="max-w-3xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
          I began exploring AI agents, intelligent workflows and systems that could connect language
          models with practical software applications. This changed how I thought about the future
          of software engineering.
        </p>

        {/* Featured Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <article className="rounded-2xl border border-white/10 bg-[#111120]/85 p-5 sm:p-6">
            <span className="inline-block rounded-full border border-[#818CF8]/30 bg-[#818CF8]/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#C4B5FD]">
              Explored Project
            </span>
            <h3 className="font-display text-xl font-bold text-[#F8FAFC] mt-2">
              Sarvam Agentic Document Analytics
            </h3>
            <p className="text-sm text-[#A1A1AA] mt-2 leading-relaxed">
              Explored intelligent document processing using FastAPI, LangGraph and Sarvam document
              intelligence.
            </p>
          </article>

          <article className="rounded-2xl border border-amber-400/25 bg-[#111120]/85 p-5 sm:p-6">
            <span className="inline-block rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-amber-300">
              Ongoing Project
            </span>
            <h3 className="font-display text-xl font-bold text-[#F8FAFC] mt-2">
              AI Ticketing System
            </h3>
            <p className="text-sm text-[#A1A1AA] mt-2 leading-relaxed">
              An ongoing project exploring AI-assisted email-to-ticket automation with Java, Spring
              Boot, PostgreSQL, Redis and modern web technologies.
            </p>
          </article>
        </div>

        {/* Interactive Agent Demonstration */}
        <AgentWorkflowDemo />

        {/* Technology Constellation */}
        <div className="rounded-2xl border border-white/10 bg-[#111120]/70 p-5">
          <div className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA] mb-3">
            Technologies Explored in Agentic Systems
          </div>
          <div className="flex flex-wrap gap-2">
            {AGENTIC_TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#818CF8]/25 bg-[#19192B] px-3.5 py-1.5 font-mono text-xs text-[#F8FAFC]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ChapterSection>
  );
};
