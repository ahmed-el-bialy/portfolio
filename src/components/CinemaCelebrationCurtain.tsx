import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, ArrowRight, X } from 'lucide-react';
import { BrandLogoMark } from './BrandLogoMark';
import { useLanguage } from '../context/LanguageContext';
import { PORTRAIT_CELEBRATION_TAPS } from '../utils/fourthWallEffects';

interface CinemaCelebrationCurtainProps {
  isOpen: boolean;
  onClose: () => void;
}

export async function fireFourthWallConfetti(reducedMotion?: boolean | null) {
  if (reducedMotion) return;
  try {
    const { default: confetti } = await import('canvas-confetti');
    const palette = ['#0284ff', '#38bdf8', '#10B981', '#F59E0B', '#ffffff'];

    confetti({
      particleCount: 60,
      spread: 105,
      startVelocity: 44,
      scalar: 1,
      origin: { x: 0.5, y: 0.28 },
      colors: palette,
      zIndex: 10060,
    });
    confetti({
      particleCount: 40,
      angle: 60,
      spread: 70,
      startVelocity: 46,
      origin: { x: 0.1, y: 0.55 },
      colors: palette,
      zIndex: 10060,
    });
    confetti({
      particleCount: 40,
      angle: 120,
      spread: 70,
      startVelocity: 46,
      origin: { x: 0.9, y: 0.55 },
      colors: palette,
      zIndex: 10060,
    });
  } catch {
    // Ignore if confetti fails to load
  }
}

function useDocumentDarkTheme(): boolean {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const sync = () => setIsDark(root.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return isDark;
}

export const CinemaCelebrationCurtain: React.FC<CinemaCelebrationCurtainProps> = ({
  isOpen,
  onClose,
}) => {
  const { lang, dir } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const isDark = useDocumentDarkTheme();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock background page scroll while celebration curtain is visible
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyTouchAction = body.style.touchAction;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.style.touchAction = 'none';

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.touchAction = prevBodyTouchAction;
    };
  }, [isOpen]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          dir={dir}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className={`fixed inset-0 z-[10050] flex flex-col justify-between overscroll-none ${
            isDark
              ? 'bg-[#04060b]/97 text-white'
              : 'bg-slate-50/97 text-slate-900'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={
            lang === 'ar'
              ? 'شاشة الاحتفال باختراق الجدار الرابع'
              : 'Fourth Wall breakthrough cinema curtain'
          }
        >
          {/* Top Cinema Letterbox Matte Bar */}
          <motion.div
            initial={prefersReducedMotion ? false : { y: -48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { y: -48, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full h-12 sm:h-14 px-4 sm:px-8 border-b flex items-center justify-between shrink-0 ${
              isDark
                ? 'bg-black/95 border-white/[0.08]'
                : 'bg-white/95 border-slate-200/90'
            }`}
          >
            <span
              className={`inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-xs font-semibold ${
                lang === 'ar' ? '' : 'tracking-[0.14em] uppercase'
              } ${isDark ? 'text-[#38bdf8]' : 'text-[#0369a1]'}`}
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"
                aria-hidden="true"
              />
              <span>
                {lang === 'ar'
                  ? `الجدار الرابع · اختراق ${PORTRAIT_CELEBRATION_TAPS.toLocaleString('ar-EG')}×`
                  : `FOURTH WALL // ${PORTRAIT_CELEBRATION_TAPS}X BREAKTHROUGH`}
              </span>
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'ar' ? 'إغلاق شاشة العرض' : 'Close cinema curtain'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${
                isDark
                  ? 'bg-white/[0.08] hover:bg-white/[0.16] text-slate-200 hover:text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <span>{lang === 'ar' ? 'إغلاق · ESC' : 'ESC'}</span>
              <X size={13} />
            </button>
          </motion.div>

          {/* Center Cinema Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 flex flex-col items-center justify-center px-5 sm:px-8 py-8 text-center overflow-hidden"
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 ${
                isDark
                  ? 'bg-[radial-gradient(ellipse_58%_48%_at_50%_50%,rgba(2,132,255,0.16),rgba(56,189,248,0.04)_52%,transparent_76%)]'
                  : 'bg-[radial-gradient(ellipse_58%_48%_at_50%_50%,rgba(2,132,255,0.10),rgba(56,189,248,0.03)_52%,transparent_76%)]'
              }`}
            />

            {/* Theme-Calibrated Luminous Emblem Container */}
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className={`relative mb-6 w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl flex items-center justify-center ${
                isDark
                  ? 'bg-white/[0.08] border border-white/[0.2] shadow-[0_0_36px_rgba(56,189,248,0.28)]'
                  : 'bg-white border border-slate-200/90 shadow-[0_14px_32px_rgba(2,132,255,0.16)]'
              }`}
            >
              <BrandLogoMark
                sizeClassName="w-10 h-10 sm:w-11 sm:h-11"
                className="relative z-10"
                alt=""
              />
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs sm:text-sm font-semibold mb-5 ${
                isDark
                  ? 'bg-white/[0.07] border-white/[0.14] text-[#7dd3fc]'
                  : 'bg-[#0284ff]/[0.08] border-[#0284ff]/20 text-[#0369a1]'
              }`}
            >
              <Sparkles size={13} className="text-emerald-500 shrink-0" />
              <span>
                {lang === 'ar'
                  ? 'أهلاً بك — يسعدني استكشافك للمعرض!'
                  : 'Welcome in — Glad you’re exploring!'}
              </span>
            </motion.div>

            {/* GPU-Composited Oversized Centerpiece Headline: THE FOURTH WALL IS BROKEN */}
            <div className="relative inline-block max-w-4xl">
              <motion.h3
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.38,
                  delay: prefersReducedMotion ? 0 : 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`font-display text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] font-black tracking-tight leading-[1.08] px-2 [text-wrap:balance] ${
                  isDark
                    ? 'text-white drop-shadow-[0_6px_30px_rgba(2,132,255,0.28)]'
                    : 'text-slate-900 drop-shadow-[0_6px_22px_rgba(2,132,255,0.14)]'
                }`}
              >
                {lang === 'ar' ? (
                  <>
                    تم كسر{' '}
                    <span className="bg-gradient-to-r from-[#0284ff] via-[#38bdf8] to-emerald-400 bg-clip-text text-transparent">
                      الجدار الرابع
                    </span>
                  </>
                ) : (
                  <>
                    THE FOURTH WALL{' '}
                    <span className="bg-gradient-to-r from-[#0284ff] via-[#38bdf8] to-emerald-400 bg-clip-text text-transparent">
                      IS BROKEN
                    </span>
                  </>
                )}
              </motion.h3>

              {/* Calligraphic SVG Underline Drawn Beneath Headline */}
              <svg
                viewBox="0 0 360 18"
                fill="none"
                aria-hidden="true"
                className="w-56 sm:w-80 h-4 mx-auto mt-3.5"
              >
                <motion.path
                  d="M 8 12 Q 180 2 352 10"
                  stroke="url(#cinemaFlourishGrad)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.5 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.52,
                    delay: prefersReducedMotion ? 0 : 0.22,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
                <defs>
                  <linearGradient id="cinemaFlourishGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0284ff" />
                    <stop offset="55%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: prefersReducedMotion ? 0 : 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`max-w-xl text-sm sm:text-base mt-4 leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {lang === 'ar'
                ? 'يسعدني دائماً بناء تطبيقات Flutter سريعة ونظيفة بأسلوب هندسي يجمع بين جودة البنية ومتعة التجربة.'
                : 'Always excited to engineer fast, Clean Architecture Flutter apps crafted with precision and character.'}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.28,
                delay: prefersReducedMotion ? 0 : 0.36,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-wrap items-center justify-center gap-3 mt-7"
            >
              <a
                href="#contact"
                onClick={onClose}
                className="btn-kinetic inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0284ff] hover:bg-[#0070e0] text-white text-xs sm:text-sm font-bold shadow-[0_12px_32px_rgba(2,132,255,0.36)] transition-colors"
              >
                <span>{lang === 'ar' ? 'تواصل معي' : 'Get in Touch'}</span>
                <ArrowRight size={15} className={dir === 'rtl' ? 'rotate-180' : ''} />
              </a>
              <button
                type="button"
                onClick={onClose}
                className={`btn-kinetic px-5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                  isDark
                    ? 'bg-white/[0.08] hover:bg-white/[0.15] border-white/[0.14] text-slate-100'
                    : 'bg-white hover:bg-slate-100 border-slate-300 text-slate-800 shadow-xs'
                }`}
              >
                {lang === 'ar' ? 'متابعة التصفح' : 'Continue Exploring'}
              </button>
            </motion.div>
          </div>

          {/* Clean Bottom Cinema Letterbox Matte Bar (No noisy timer strip) */}
          <motion.div
            initial={prefersReducedMotion ? false : { y: 48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { y: 48, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full h-12 sm:h-14 px-4 sm:px-8 border-t flex items-center justify-between shrink-0 ${
              isDark
                ? 'bg-black/95 border-white/[0.08]'
                : 'bg-white/95 border-slate-200/90'
            }`}
          >
            <span
              className={`font-mono text-[10px] sm:text-[11px] font-medium ${
                lang === 'ar' ? '' : 'tracking-[0.14em] uppercase'
              } ${isDark ? 'text-slate-400' : 'text-slate-600'}`}
            >
              {lang === 'ar'
                ? 'أحمد البيالي · مطور تطبيقات Flutter'
                : 'AHMED EL-BIALY · FLUTTER ENGINEER'}
            </span>
            <span
              className={`font-mono text-[10px] sm:text-[11px] ${
                isDark ? 'text-slate-500' : 'text-slate-500'
              }`}
            >
              {lang === 'ar'
                ? 'اضغط بالخارج أو ESC للإغلاق'
                : 'CLICK BACKDROP OR PRESS ESC'}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
