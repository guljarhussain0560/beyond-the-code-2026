import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ChapterSectionProps {
  id: string;
  number: string;
  dateRange: string;
  title: string;
  headline: string;
  accentHex?: string;
  children: React.ReactNode;
  transitionText?: string;
  className?: string;
}

export const ChapterSection: React.FC<ChapterSectionProps> = ({
  id,
  number,
  dateRange,
  title,
  headline,
  accentHex = '#8B5CF6',
  children,
  transitionText,
  className = '',
}) => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative min-h-screen w-full px-5 py-20 sm:px-8 md:px-14 lg:px-20 lg:py-28 flex flex-col justify-center overflow-hidden ${className}`}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[640px] rounded-full opacity-[0.09] blur-[120px]"
        style={{ background: accentHex }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Chapter Header */}
        <motion.header
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 md:mb-14"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs tracking-widest uppercase"
              style={{
                borderColor: `${accentHex}44`,
                backgroundColor: `${accentHex}14`,
                color: accentHex,
              }}
            >
              <span>Chapter {number}</span>
              <span aria-hidden="true" className="opacity-50">·</span>
              <span>{title}</span>
            </span>
            <span className="font-mono text-xs tracking-wider uppercase text-[#A1A1AA]">
              {dateRange}
            </span>
          </div>

          <h2
            id={`${id}-heading`}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F8FAFC] leading-[1.08] max-w-4xl"
          >
            {headline}
          </h2>
        </motion.header>

        {/* Chapter Body */}
        <div className="w-full">{children}</div>

        {/* Transition Quote */}
        {transitionText && (
          <motion.footer
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
            className="mt-14 md:mt-20 border-l-2 pl-5 py-1 max-w-2xl"
            style={{ borderColor: accentHex }}
          >
            <p className="font-display text-lg sm:text-xl text-[#C4B5FD] leading-relaxed italic">
              “{transitionText}”
            </p>
          </motion.footer>
        )}
      </div>
    </section>
  );
};
