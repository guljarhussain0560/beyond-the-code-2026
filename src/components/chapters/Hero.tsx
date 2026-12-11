import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { PROFILE } from '../../data/profile';

interface HeroProps {
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  const reducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="hero"
      aria-label="Opening Experience"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 pt-24 pb-16 sm:px-8 overflow-hidden"
    >
      {/* Atmospheric gradient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] sm:h-[720px] sm:w-[720px] rounded-full bg-gradient-to-tr from-[#8B5CF6]/20 via-[#22D3EE]/12 to-transparent blur-[130px]"
      />

      {/* Orbital rings SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 800"
        className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[780px] sm:h-[780px] opacity-40 ${
          reducedMotion ? '' : 'animate-[spin_90s_linear_infinite]'
        }`}
        fill="none"
      >
        <circle
          cx="400"
          cy="400"
          r="260"
          stroke="url(#heroRing1)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <circle
          cx="400"
          cy="400"
          r="340"
          stroke="url(#heroRing2)"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        <circle cx="400" cy="140" r="4" fill="#22D3EE" />
        <circle cx="660" cy="400" r="3.5" fill="#8B5CF6" />
        <circle cx="140" cy="400" r="3" fill="#C4B5FD" />
        <defs>
          <linearGradient id="heroRing1" x1="0" y1="0" x2="800" y2="800">
            <stop stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
          <linearGradient id="heroRing2" x1="800" y1="0" x2="0" y2="800">
            <stop stopColor="#22D3EE" stopOpacity="0.6" />
            <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center max-w-4xl"
      >
        <motion.p
          variants={itemVariants}
          className="font-mono text-xs sm:text-sm tracking-[0.28em] uppercase text-[#C4B5FD] mb-4"
        >
          {PROFILE.name.toUpperCase()} PRESENTS
        </motion.p>

        {/* Enormous animated 2026 typography */}
        <motion.div variants={itemVariants} className="relative my-2 select-none">
          <span
            aria-label="2026"
            className="block font-display text-[5.5rem] sm:text-[9.5rem] md:text-[12rem] font-bold leading-none tracking-tighter bg-gradient-to-b from-[#F8FAFC] via-[#C4B5FD] to-[#8B5CF6]/60 bg-clip-text text-transparent drop-shadow-[0_0_45px_rgba(139,92,246,0.28)]"
          >
            2026
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-[0.12em] uppercase text-[#F8FAFC] mt-2"
        >
          BEYOND THE CODE
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-5 text-base sm:text-xl text-[#A1A1AA] max-w-xl leading-relaxed"
        >
          {PROFILE.mainTagline}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111120]/80 px-4 py-1.5 font-mono text-xs text-[#22D3EE]"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>7 Chapters. One Journey.</span>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <button
            type="button"
            onClick={onExplore}
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] px-7 py-3.5 font-display text-sm sm:text-base font-semibold text-[#080810] shadow-[0_0_30px_rgba(139,92,246,0.35)] transition hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(34,211,238,0.45)] active:scale-[0.99]"
          >
            <span>Explore My Year</span>
            <ArrowDown
              className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#A1A1AA]/70"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <span
          className={`block h-6 w-[1px] bg-gradient-to-b from-[#22D3EE] to-transparent ${
            reducedMotion ? '' : 'animate-pulse'
          }`}
        />
      </div>
    </section>
  );
};
