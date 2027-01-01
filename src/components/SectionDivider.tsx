import React, { useState, useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BrandLogoMark } from './BrandLogoMark';

interface SectionDividerProps {
  className?: string;
}

const CALLIGRAPHY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SectionDivider: React.FC<SectionDividerProps> = ({ className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  const [drawIteration, setDrawIteration] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const gradientId = useId();

  const triggerReplay = () => {
    if (prefersReducedMotion) return;
    setDrawIteration((n) => n + 1);
  };

  return (
    <div
      className={`relative w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 my-2.5 sm:my-4 ${className}`}
      aria-hidden="true"
    >
      <div className="relative flex items-center justify-center py-2">
        {/* Animated Horizontal Gradient Divider Beam */}
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0.25, opacity: 0.25 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.75, ease: CALLIGRAPHY_EASE }}
          className="w-full h-[1px] origin-center bg-gradient-to-r from-transparent via-slate-300 dark:via-[#0284ff]/35 to-transparent"
        />

        {/* Animated Calligraphy Leaf Emblem Centerpiece */}
        <div className="absolute flex items-center justify-center px-3 bg-[#f8fafc] dark:bg-[#08090d]">
          <motion.button
            type="button"
            tabIndex={-1}
            initial={prefersReducedMotion ? false : { scale: 0.88, opacity: 0.6 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.14 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 340, damping: 22 }}
            onPointerEnter={() => {
              setIsHovered(true);
              triggerReplay();
            }}
            onPointerLeave={() => setIsHovered(false)}
            onClick={triggerReplay}
            className="group relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-300/95 dark:border-[#38bdf8]/45 bg-white dark:bg-[#0d1320] shadow-[0_2px_12px_rgba(2,132,255,0.16)] dark:shadow-[0_0_20px_rgba(2,132,255,0.28)] hover:border-[#0284ff]/75 hover:shadow-[0_0_26px_rgba(2,132,255,0.42)] transition-colors duration-300 cursor-pointer"
          >
            {/* Ambient Luminous Aura Ring */}
            <span
              className={`pointer-events-none absolute -inset-1.5 rounded-full transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-45'
              }`}
              style={{
                background:
                  'radial-gradient(circle, rgba(2,132,255,0.28) 0%, rgba(56,189,248,0.12) 55%, transparent 75%)',
              }}
            />

            {/* Crisp Base Leaf Brand Mark */}
            <BrandLogoMark
              sizeClassName="w-[22px] h-[22px] sm:w-6 sm:h-6"
              alt=""
              className={`relative z-10 brightness-110 contrast-110 drop-shadow-[0_0_7px_rgba(56,189,248,0.45)] transition-transform duration-300 ${
                isHovered ? 'scale-105' : 'scale-100'
              }`}
            />

            {/* Self-Drawing Vector Calligraphy Overlay (replays on scroll-in, hover, and click) */}
            {!prefersReducedMotion && (
              <svg
                key={drawIteration}
                viewBox="0 0 100 100"
                fill="none"
                className="pointer-events-none absolute inset-0 w-full h-full p-1.5 z-20"
              >
                <defs>
                  <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0284ff" />
                    <stop offset="55%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#00c7ff" />
                  </linearGradient>
                </defs>
                {/* Stroke 1: Inner spiral curve */}
                <motion.path
                  d="M 56 54 C 58 46, 50 41, 44 45 C 38 50, 40 62, 51 64 C 62 66, 69 57, 67 45"
                  stroke={`url(#${gradientId})`}
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.95 }}
                  whileInView={{ pathLength: 1, opacity: [0.95, 0.85, 0] }}
                  viewport={{ once: true, amount: 0.4 }}
                  animate={isHovered || drawIteration > 0 ? { pathLength: 1, opacity: [0.95, 0.85, 0] } : undefined}
                  transition={{
                    pathLength: { duration: 0.42, ease: CALLIGRAPHY_EASE },
                    opacity: { duration: 0.78, times: [0, 0.55, 1] },
                  }}
                />
                {/* Stroke 2: Outer arch & base */}
                <motion.path
                  d="M 67 45 C 63 32, 45 27, 34 39 C 28 46, 23 60, 19 73 L 57 73"
                  stroke={`url(#${gradientId})`}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.95 }}
                  whileInView={{ pathLength: 1, opacity: [0.95, 0.9, 0] }}
                  viewport={{ once: true, amount: 0.4 }}
                  animate={isHovered || drawIteration > 0 ? { pathLength: 1, opacity: [0.95, 0.9, 0] } : undefined}
                  transition={{
                    pathLength: { duration: 0.5, delay: 0.22, ease: CALLIGRAPHY_EASE },
                    opacity: { duration: 1.15, delay: 0.22, times: [0, 0.65, 1] },
                  }}
                />
                {/* Stroke 3: Tip leaf flick */}
                <motion.path
                  d="M 64 33 L 73 39 L 83 28"
                  stroke={`url(#${gradientId})`}
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.95 }}
                  whileInView={{ pathLength: 1, opacity: [0.95, 0.9, 0] }}
                  viewport={{ once: true, amount: 0.4 }}
                  animate={isHovered || drawIteration > 0 ? { pathLength: 1, opacity: [0.95, 0.9, 0] } : undefined}
                  transition={{
                    pathLength: { duration: 0.35, delay: 0.48, ease: CALLIGRAPHY_EASE },
                    opacity: { duration: 0.95, delay: 0.48, times: [0, 0.65, 1] },
                  }}
                />
              </svg>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
};
