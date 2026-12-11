import React from 'react';
import { ChapterSection } from '../layout/ChapterSection';
import { TechnologyConstellation } from '../interactive/TechnologyConstellation';
import { CHAPTERS, ENGINEERING_PROJECTS } from '../../data/chapters';

export const EngineeringChapter: React.FC = () => {
  const meta = CHAPTERS[2];

  return (
    <ChapterSection
      id={meta.id}
      number={meta.number}
      dateRange={meta.dateRange}
      title={meta.title}
      headline={meta.headline}
      accentHex={meta.accentHex}
      transitionText="The real challenge was not just making AI work. It was making the entire system work together."
    >
      <div className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            I continued exploring how software engineering and artificial intelligence could work
            together. My projects helped me understand that building intelligent applications requires
            more than a model — it requires reliable APIs, thoughtful architecture and a complete user
            experience.
          </p>
          <p className="font-mono text-xs text-[#A1A1AA]/85">
            These projects span my broader development journey, including work begun prior to 2026
            and carried forward.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {ENGINEERING_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-white/10 bg-[#111120]/85 p-5 sm:p-6 flex flex-col justify-between hover:border-[#8B5CF6]/40 transition"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#C4B5FD]">
                  {project.context}
                </span>
                <h3 className="font-display text-xl font-bold text-[#F8FAFC] mt-1.5">
                  {project.name}
                </h3>
                <p className="text-sm text-[#A1A1AA] mt-2.5 leading-relaxed">
                  {project.description}
                </p>

                {project.capabilities && (
                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
                    {project.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2 text-xs text-[#F8FAFC]/90"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[#19192B] px-2.5 py-1 font-mono text-[11px] text-[#C4B5FD]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <TechnologyConstellation />
      </div>
    </ChapterSection>
  );
};
