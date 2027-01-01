import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { GraduationCap, Globe, ArrowRight, Compass, HeartHandshake, Lightbulb, MousePointerClick } from 'lucide-react';
import { AHMED_CONFIG } from '../data/config';
import { LANGUAGES_DATA, EDUCATION_DATA, AHMED_PROFILE } from '../data/portfolioData';
import { BrandLogoMark } from './BrandLogoMark';
import { ImageWithSkeleton } from './ImageWithSkeleton';
import { RevealOnScroll, SectionReveal, StaggerGroup, StaggerItem } from './RevealOnScroll';
import { useLanguage } from '../context/LanguageContext';
import { getTechIconInfo } from './TechLogos';
import { PortraitDissolveEffect } from './PortraitDissolveEffect';
import { CinemaCelebrationCurtain, fireFourthWallConfetti } from './CinemaCelebrationCurtain';
import {
  AUTO_REVERT_PORTRAIT_MS,
  PORTRAIT_CELEBRATION_TAPS,
  getPortraitShatterStage,
  resolvePortraitSnapToggle,
} from '../utils/fourthWallEffects';

interface AboutSectionProps {
  avatarUrl?: string;
  onExploreExperience?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  avatarUrl,
  onExploreExperience,
}) => {
  const { lang, dir } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const aboutFieldRef = useRef<HTMLElement>(null);
  const [isPortraitRevealed, setIsPortraitRevealed] = useState(false);
  const [shatterTapCount, setShatterTapCount] = useState(0);
  const shatterTapCountRef = useRef(0);
  const isPortraitRevealedRef = useRef(false);
  const [dissolvingFrom, setDissolvingFrom] = useState<'artwork' | 'photo' | null>(null);
  const [dissolveBurstKey, setDissolveBurstKey] = useState(0);
  const [microShakeKey, setMicroShakeKey] = useState(0);
  const [eggTriggered, setEggTriggered] = useState(false);
  const [beatPulses, setBeatPulses] = useState<number[]>([]);
  const [avatarFailedRemote, setAvatarFailedRemote] = useState(false);
  const cinemaOpenDelayRef = useRef<number | null>(null);
  const eggTimerRef = useRef<number | null>(null);
  const dissolveTimerRef = useRef<number | null>(null);
  const confettiTimersRef = useRef<number[]>([]);
  const resolvedAvatarSrc = !avatarFailedRemote
    ? avatarUrl || AHMED_PROFILE.avatarUrl || AHMED_CONFIG.avatarLocal
    : AHMED_PROFILE.avatarLocalUrl || AHMED_CONFIG.avatarLocal || '/profile-avatar.jpg';
  const illustratedAvatarSrc = AHMED_CONFIG.illustratedAvatarLocal;

  useEffect(() => {
    return () => {
      if (cinemaOpenDelayRef.current) {
        window.clearTimeout(cinemaOpenDelayRef.current);
      }
      if (eggTimerRef.current) {
        window.clearTimeout(eggTimerRef.current);
      }
      if (dissolveTimerRef.current) {
        window.clearTimeout(dissolveTimerRef.current);
      }
      confettiTimersRef.current.forEach((t) => window.clearTimeout(t));
      confettiTimersRef.current = [];
    };
  }, []);

  const emitBeatPulse = () => {
    if (prefersReducedMotion) return;
    const pulseId = Date.now() + Math.random();
    setBeatPulses((prev) => [...prev.slice(-3), pulseId]);
    confettiTimersRef.current.push(
      window.setTimeout(() => {
        setBeatPulses((prev) => prev.filter((id) => id !== pulseId));
      }, 900)
    );
  };

  const triggerSnapDissolve = (fromFace: 'artwork' | 'photo') => {
    if (prefersReducedMotion) return;
    setDissolvingFrom(fromFace);
    setDissolveBurstKey((k) => k + 1);
    if (dissolveTimerRef.current) {
      window.clearTimeout(dissolveTimerRef.current);
    }
    dissolveTimerRef.current = window.setTimeout(() => {
      setDissolvingFrom(null);
    }, 1350);
  };

  // Auto-revert revealed headshot back to default artwork after idle period
  useEffect(() => {
    isPortraitRevealedRef.current = isPortraitRevealed;
    if (!isPortraitRevealed || eggTriggered) return;
    const revertTimer = window.setTimeout(() => {
      isPortraitRevealedRef.current = false;
      setIsPortraitRevealed(false);
      triggerSnapDissolve('photo');
    }, AUTO_REVERT_PORTRAIT_MS);
    return () => window.clearTimeout(revertTimer);
  }, [isPortraitRevealed, eggTriggered, dissolveBurstKey]);

  const closeAboutCinema = useCallback(() => {
    if (cinemaOpenDelayRef.current) {
      window.clearTimeout(cinemaOpenDelayRef.current);
      cinemaOpenDelayRef.current = null;
    }
    if (eggTimerRef.current) {
      window.clearTimeout(eggTimerRef.current);
      eggTimerRef.current = null;
    }
    setEggTriggered(false);
  }, []);

  const handleAboutPortraitToggle = useCallback(() => {
    emitBeatPulse();
    const currentlyRevealed = isPortraitRevealedRef.current;
    const fromFace: 'artwork' | 'photo' = currentlyRevealed ? 'photo' : 'artwork';
    const nextTapCount = shatterTapCountRef.current + 1;
    shatterTapCountRef.current = nextTapCount;
    setShatterTapCount(nextTapCount);

    const result = resolvePortraitSnapToggle(currentlyRevealed, true, nextTapCount);

    isPortraitRevealedRef.current = result.nextRevealed;
    setIsPortraitRevealed(result.nextRevealed);
    setMicroShakeKey((k) => k + 1);

    if (result.shouldDissolve) {
      triggerSnapDissolve(fromFace);
    }

    if (cinemaOpenDelayRef.current) {
      window.clearTimeout(cinemaOpenDelayRef.current);
      cinemaOpenDelayRef.current = null;
    }
    if (eggTimerRef.current) {
      window.clearTimeout(eggTimerRef.current);
      eggTimerRef.current = null;
    }

    if (result.triggerCinema) {
      const revealDelayMs = prefersReducedMotion ? 0 : 600;
      cinemaOpenDelayRef.current = window.setTimeout(async () => {
        cinemaOpenDelayRef.current = null;
        setEggTriggered(true);
        await fireFourthWallConfetti(prefersReducedMotion);
        if (eggTimerRef.current) {
          window.clearTimeout(eggTimerRef.current);
        }
        eggTimerRef.current = window.setTimeout(() => {
          eggTimerRef.current = null;
          setEggTriggered(false);
        }, 5800);
      }, revealDelayMs);
    } else {
      setEggTriggered(false);
    }
  }, [prefersReducedMotion]);

  const shatterProgress = getPortraitShatterStage(shatterTapCount);

  const humanPillars = useMemo(
    () =>
      lang === 'ar'
        ? [
            {
              icon: Compass,
              title: 'الفضول أولاً',
              desc: 'أسأل دائماً: كيف سيشعر الشخص وهو يستخدم هذا التطبيق لأول مرة؟ قبل كتابة أي سطر كود.',
            },
            {
              icon: HeartHandshake,
              title: 'المنتج للإنسان',
              desc: 'التقنية وسيلة؛ هدفي أن يشعر المستخدم بالراحة والبساطة دون أي تعقيد أو تشتيت.',
            },
            {
              icon: Lightbulb,
              title: 'تعلّم مستمر',
              desc: 'أجمع بين دراسة الذكاء الاصطناعي وتجربة أفكار جديدة في اللغات والموسيقى والرياضة.',
            },
          ]
        : [
            {
              icon: Compass,
              title: 'Curiosity First',
              desc: 'Asking “how will this actually feel in someone’s hands?” before opening the editor.',
            },
            {
              icon: HeartHandshake,
              title: 'Built for People',
              desc: 'Technology is just the medium—the real craft is removing friction from daily life.',
            },
            {
              icon: Lightbulb,
              title: 'Always Learning',
              desc: 'Blending AI university studies with reading, language drills, music, and teamwork.',
            },
          ],
    [lang]
  );

  const skillMatrixGroups = useMemo(
    () => [
      {
        domain: lang === 'ar' ? 'نواة الموبايل' : 'Mobile Core',
        items: ['Flutter', 'Dart (OOP)', 'Slivers & RTL'],
        accent: 'text-[#0369a1] dark:text-[#38bdf8]',
        dot: 'bg-[#0284ff] dark:bg-[#38bdf8]',
      },
      {
        domain: lang === 'ar' ? 'الحالة والتخزين' : 'State & Offline',
        items: ['BLoC / Cubit', 'Hive NoSQL', 'SharedPrefs'],
        accent: 'text-emerald-600 dark:text-emerald-400',
        dot: 'bg-emerald-500',
      },
      {
        domain: lang === 'ar' ? 'الشبكات والبيانات' : 'APIs & Cloud',
        items: ['Dio & Retrofit', 'REST / TMDB', 'Firebase Auth'],
        accent: 'text-amber-600 dark:text-amber-400',
        dot: 'bg-amber-500',
      },
      {
        domain: lang === 'ar' ? 'الأسس والذكاء الاصطناعي' : 'AI & CS Base',
        items: ['Clean Arch', 'Python & C++', 'Design Patterns'],
        accent: 'text-violet-600 dark:text-violet-400',
        dot: 'bg-violet-500',
      },
    ],
    [lang]
  );

  return (
    <section
      ref={aboutFieldRef}
      id="about"
      className="scroll-mt-24 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 py-14 sm:py-20 w-full"
    >
      <SectionReveal>
      {/* Clear Editorial Header */}
      <RevealOnScroll className="mb-7 sm:mb-10">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#0369a1] dark:text-[#38bdf8] mb-1.5">
          <span>{lang === 'ar' ? 'نبذة عني' : 'About Me'}</span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
          <span className="text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'الإنسان خلف التطبيقات' : 'The Person Behind the Products'}
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
          {lang === 'ar' ? 'من أنا وكيف أفكر' : 'Who I Am & How I Build'}
        </h2>
      </RevealOnScroll>

      {/* Open Architectural Identity & Spoken Languages Band (Unboxed editorial contrast) */}
      <RevealOnScroll
        delay={0}
        className="mb-8 sm:mb-10 pb-7 sm:pb-9 border-b border-slate-200/80 dark:border-white/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* 1. Headshot + Side-by-Side Brand Logo & Display Name */}
          <div className="lg:col-span-5 flex items-center gap-3.5 sm:gap-4 min-w-0">
            <div className="shrink-0 flex flex-col items-center gap-2.5">
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(2,132,255,0.22)_0%,transparent_72%)]"
                />
                <AnimatePresence>
                  {beatPulses.map((pulseId) => (
                    <React.Fragment key={pulseId}>
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0.96, opacity: 0.78 }}
                        animate={{ scale: [0.96, 1.07, 1.15], opacity: [0.78, 0.4, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none absolute -inset-2 rounded-full border-[1.5px] border-[#0284ff]/75 dark:border-[#38bdf8]/75"
                      />
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0.94, opacity: 0.62 }}
                        animate={{ scale: [0.94, 1.04, 1.11], opacity: [0.62, 0.28, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.76, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none absolute -inset-1.5 rounded-full border border-emerald-400/50"
                      />
                    </React.Fragment>
                  ))}
                </AnimatePresence>
                {/* Subtle 2nd-Tap Pre-Breakthrough Shimmer Ring before 3rd Shatter */}
                {shatterProgress.isPreBreakthroughShimmer && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-1.5 rounded-full ring-2 ring-[#38bdf8]/75 shadow-[0_0_24px_rgba(56,189,248,0.45)] ${
                      prefersReducedMotion ? '' : 'animate-pulse'
                    }`}
                  />
                )}

                <button
                  type="button"
                  onClick={handleAboutPortraitToggle}
                  aria-pressed={isPortraitRevealed}
                  data-testid="about-portrait-trigger"
                  data-shatter-stage={shatterProgress.stage}
                  className="relative group w-[88px] h-[88px] sm:w-[104px] sm:h-[104px] rounded-full shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] active:scale-95 transition-transform duration-150"
                  aria-label={
                    lang === 'ar'
                      ? isPortraitRevealed
                        ? 'صورة أحمد البيلي — اضغط للعودة إلى الرسمة التوضيحية'
                        : 'صورة أحمد البيلي — اضغط للكشف عن الصورة الاحترافية والرسالة'
                      : isPortraitRevealed
                      ? 'Ahmed El-Bialy portrait — click to snap-dissolve back to artwork'
                      : 'Ahmed El-Bialy portrait — click to snap-dissolve into real photo and message'
                  }
                >
                  <motion.div
                    key={`shake-${microShakeKey}`}
                    initial={
                      microShakeKey > 0 && !prefersReducedMotion
                        ? { x: -3, rotate: -1.8, scale: 0.97 }
                        : false
                    }
                    animate={{ x: 0, rotate: 0, scale: 1 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.12 }
                        : { type: 'spring', stiffness: 460, damping: 18 }
                    }
                    className="relative w-full h-full rounded-full"
                  >
                    {/* Base Active Portrait Face */}
                    <span
                      className={`absolute inset-0 rounded-full p-[2px] bg-gradient-to-b shadow-lg transition-colors duration-300 ${
                        shatterProgress.isPreBreakthroughShimmer
                          ? 'from-[#38bdf8] via-emerald-400/75 to-[#0284ff]/35 shadow-[#38bdf8]/40'
                          : isPortraitRevealed
                          ? 'from-emerald-400/80 via-[#0284ff]/45 to-transparent shadow-[#0284ff]/25'
                          : 'from-[#38bdf8]/75 via-[#0284ff]/35 to-transparent shadow-[#0284ff]/20'
                      }`}
                    >
                      <span className="relative block w-full h-full rounded-full overflow-hidden bg-slate-900 dark:bg-[#0f1117]">
                        {isPortraitRevealed ? (
                          <ImageWithSkeleton
                            src={resolvedAvatarSrc}
                            alt={AHMED_CONFIG.name[lang]}
                            loading="eager"
                            fetchPriority="high"
                            onLoadError={() => {
                              if (!avatarFailedRemote && (AHMED_PROFILE.avatarLocalUrl || AHMED_CONFIG.avatarLocal)) {
                                setAvatarFailedRemote(true);
                              }
                            }}
                            className="w-full h-full object-cover object-center brightness-[1.04] contrast-[1.02] group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <img
                            src={illustratedAvatarSrc}
                            alt={
                              lang === 'ar'
                                ? `${AHMED_CONFIG.name[lang]} — الرسمة التوضيحية`
                                : `${AHMED_CONFIG.name[lang]} — Illustrated Artwork`
                            }
                            loading="eager"
                            className="w-full h-full object-cover object-center brightness-[1.03] contrast-[1.02] group-hover:scale-105 transition-transform duration-300"
                          />
                        )}

                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25"
                        />
                      </span>
                    </span>

                    {/* Shattered Glass Fracture & Falling Shards Overlay */}
                    {dissolvingFrom && (
                      <PortraitDissolveEffect
                        outgoingImageSrc={
                          dissolvingFrom === 'artwork'
                            ? illustratedAvatarSrc
                            : resolvedAvatarSrc
                        }
                        burstKey={dissolveBurstKey}
                        reducedMotion={Boolean(prefersReducedMotion)}
                      />
                    )}
                  </motion.div>
                </button>
              </div>

              <button
                type="button"
                onClick={handleAboutPortraitToggle}
                data-testid="about-portrait-caption"
                className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#0284ff]/35 bg-[#0284ff]/10 hover:bg-[#0284ff]/18 hover:border-[#0284ff]/60 text-[11px] font-semibold text-[#0369a1] dark:text-[#7dd3fc] shadow-[0_0_14px_rgba(2,132,255,0.12)] transition-all duration-150 cursor-pointer"
              >
                <MousePointerClick size={11.5} className="shrink-0" />
                <span>
                  {isPortraitRevealed
                    ? lang === 'ar'
                      ? 'عرض الرسمة'
                      : 'Show artwork'
                    : lang === 'ar'
                    ? 'إظهار الصورة'
                    : 'Reveal photo'}
                </span>
              </button>

              {/* Subtle 3-Shard Progress Indicator with 2nd-Tap Shimmer Glint */}
              {shatterProgress.stage > 0 && (
                <div
                  data-testid="about-shatter-glint"
                  aria-label={
                    lang === 'ar'
                      ? `${shatterProgress.stage} من ${PORTRAIT_CELEBRATION_TAPS} — متبقي ${shatterProgress.tapsRemaining}`
                      : `${shatterProgress.stage} of ${PORTRAIT_CELEBRATION_TAPS} shatters`
                  }
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border transition-all duration-300 ${
                    shatterProgress.isPreBreakthroughShimmer
                      ? 'border-[#38bdf8]/55 bg-[#0284ff]/12 shadow-[0_0_12px_rgba(56,189,248,0.35)]'
                      : 'border-slate-200/80 dark:border-white/10 bg-white/50 dark:bg-white/[0.03]'
                  }`}
                >
                  {Array.from({ length: PORTRAIT_CELEBRATION_TAPS }, (_, idx) => {
                    const isFilled = idx < shatterProgress.stage;
                    const isNextGlint =
                      shatterProgress.isPreBreakthroughShimmer &&
                      idx === PORTRAIT_CELEBRATION_TAPS - 1;
                    return (
                      <span
                        key={idx}
                        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                          isFilled
                            ? 'bg-[#38bdf8] shadow-[0_0_6px_rgba(56,189,248,0.85)] scale-105'
                            : isNextGlint
                            ? `bg-emerald-400/85 ring-2 ring-[#38bdf8]/45 ${
                                prefersReducedMotion ? '' : 'animate-ping'
                              }`
                            : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-0.5 sm:space-y-1">
              <div className="flex items-center flex-wrap gap-3.5 sm:gap-4 min-w-0 py-1">
                <h3 className="font-display text-[19px] sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  {AHMED_CONFIG.name[lang]}
                </h3>
                <span className="inline-flex shrink-0 ms-1">
                  <BrandLogoMark
                    floatingInk={true}
                    fieldRef={aboutFieldRef}
                    sizeClassName="w-10 h-10 sm:w-12 sm:h-12"
                    className="drop-shadow-[0_0_14px_rgba(2,132,255,0.28)] shrink-0"
                    alt="Ahmed El-Bialy Personal Brand Logo"
                  />
                </span>
              </div>
              <p className="font-display text-[13px] sm:text-[15px] font-bold text-[#0369a1] dark:text-[#38bdf8] leading-snug">
                {AHMED_CONFIG.title[lang]}
              </p>
              <p className="text-[11.5px] sm:text-xs text-slate-600 dark:text-slate-400 font-medium">
                {AHMED_CONFIG.location[lang]}
              </p>
            </div>
          </div>

          {/* 2. Static Engineering Mission Statement (always preserved on portrait interaction) */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-s border-slate-200/80 dark:border-white/8 pt-4 lg:pt-0 lg:ps-6">
            <p className="text-xs sm:text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {lang === 'ar'
                ? 'تصميم وتطوير تطبيقات Flutter عالية الأداء وفق معمارية Clean Architecture، مع حلول تخزين محلي موثوقة وتوظيف مفاهيم الذكاء الاصطناعي في سير العمل الهندسي.'
                : 'Architecting high-performance Flutter apps with Clean Architecture, offline-first persistence, and AI-informed development workflows.'}
            </p>
          </div>

          {/* 3. Compact Spoken Languages Matrix */}
          <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-s border-slate-200/80 dark:border-white/8 pt-4 lg:pt-0 lg:ps-6 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <Globe size={13} className="text-[#0369a1] dark:text-[#38bdf8]" />
              <span>{lang === 'ar' ? 'اللغات' : 'Languages'}</span>
            </div>
            <div className="grid grid-cols-1 xs:grid-cols-3 lg:grid-cols-1 gap-2 lg:gap-1.5">
              {LANGUAGES_DATA.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-0.5 lg:gap-2 text-xs text-slate-600 dark:text-slate-300"
                >
                  <span className="font-medium text-slate-800 dark:text-slate-200 shrink-0 whitespace-nowrap text-[11.5px] sm:text-xs">
                    {item.flag} {item.nativeName}
                  </span>
                  <span className="font-mono text-[10.5px] sm:text-[11px] text-slate-600 dark:text-slate-400 lg:text-end leading-snug">
                    {item.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealOnScroll>

      {/* Asymmetric Editorial Split: Open Engineering Narrative (Left) + Elevated Skill Panel (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
        {/* Left: Airy Unboxed Story & 3 Human Mindset Pillars */}
        <RevealOnScroll
          delay={0.05}
          className="lg:col-span-7 flex flex-col justify-between py-1"
        >
          <div>
            <h3
              className={`font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight [text-wrap:balance] ${
                lang === 'ar' ? 'leading-[1.35]' : 'leading-tight'
              }`}
            >
              {lang === 'ar'
                ? 'هندسة تطبيقات Flutter عالية الأداء — مبنية على Clean Architecture ومنهجية الذكاء الاصطناعي.'
                : 'Production Flutter engineering built on Clean Architecture, offline reliability, and AI-driven workflows.'}
            </h3>

            <div className="mt-4 space-y-4 text-sm sm:text-[15.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                {lang === 'ar'
                  ? 'أصمم تطبيقات الموبايل بمنهجية هندسية تركز على سرعة الأداء واستقرار الحالة وسهولة الصيانة، عبر تطبيق معمارية Clean Architecture وفصل طبقات العرض والمنطق والبيانات باستخدام BLoC/Cubit. وتتكامل دراستي في كلية الذكاء الاصطناعي بجامعة كفر الشيخ مباشرة مع سير العمل البرمجي من خلال نمذجة تدفقات البيانات بوضوح، وتحسين كفاءة الخوارزميات، ومعالجة الحالات الحدية بدقة.'
                  : 'I engineer mobile applications for speed, maintainability, and predictable state—applying Clean Architecture and BLoC/Cubit to decouple presentation, domain logic, and data layers. My Artificial Intelligence studies at Kafrelsheikh University integrate directly into my development workflow through structured data modeling, algorithmic optimization, and systematic edge-case testing.'}
              </p>
              <p>
                {lang === 'ar'
                  ? 'ويمثل تطبيق Revio المنشور على متجر Google Play أبرز دراسة حالة تطبيقية لهذا النهج؛ حيث جرى بناؤه بمعمارية تعمل بالكامل بدون إنترنت عبر قاعدة بيانات Hive NoSQL، مع حركات تفاعلية ثلاثية الأبعاد مُسرّعة بالرسوميات وأنظمة اختبار ذكية، ليبرهن كيف تتحول البنية البرمجية الدقيقة إلى تجربة سريعة وموثوقة للمستخدم.'
                  : 'My flagship case study is Revio, a production active-recall study app live on Google Play. Engineered on an offline-first Hive NoSQL storage layer with GPU-accelerated 3D card transitions and adaptive quiz modes, Revio proves how disciplined architecture delivers instant, zero-latency reliability in real learners’ hands.'}
              </p>
            </div>
          </div>

          {/* 3. Concise Human Mindset Touchpoints (Clean top hairline hierarchy) */}
          <StaggerGroup
            staggerDelay={0.07}
            className="mt-8 pt-6 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-5"
          >
            {humanPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                    <span className="w-7 h-7 rounded-lg bg-[#0284ff]/10 text-[#0369a1] dark:text-[#38bdf8] flex items-center justify-center shrink-0">
                      <Icon size={14} />
                    </span>
                    <span>{pillar.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pillar.desc}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </RevealOnScroll>

        {/* Right: Core Engineering Skill Matrix & Academic Foundation */}
        <RevealOnScroll
          delay={0.08}
          className="card-shimmer overflow-hidden lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0f1117] p-4 sm:p-7 shadow-sm hover:border-[#0284ff]/35 transition-colors"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <span className="text-xs font-mono font-bold text-[#0369a1] dark:text-[#38bdf8]">
                {lang === 'ar' ? 'مصفوفة المهارات الهندسية' : 'Core Engineering Skill Matrix'}
              </span>
              <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                Flutter · Clean Arch
              </span>
            </div>

            <StaggerGroup staggerDelay={0.055} className="grid grid-cols-2 gap-3">
              {skillMatrixGroups.map((group) => (
                <StaggerItem key={group.domain} className="flex">
                  <div className="skill-shimmer-card w-full p-3.5 rounded-xl bg-slate-50/90 dark:bg-[#161b27]/75 border border-slate-200/80 dark:border-white/10 hover:border-[#0284ff]/35 transition-colors">
                    <div className={`flex items-center gap-1.5 text-[11px] font-mono font-bold mb-1.5 ${group.accent}`}>
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${group.dot}`} aria-hidden="true" />
                      <span className="truncate">{group.domain}</span>
                    </div>
                    <ul className="space-y-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                      {group.items.map((item) => {
                        const iconInfo = getTechIconInfo(item);
                        const BrandIcon = iconInfo?.component;
                        return (
                          <li key={item} className="flex items-center gap-2 min-w-0">
                            {BrandIcon ? (
                              <span className="shrink-0 w-3.5 h-3.5 flex items-center justify-center">
                                <BrandIcon size={14} />
                              </span>
                            ) : (
                              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${group.dot}`} aria-hidden="true" />
                            )}
                            <span className="truncate">{item}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Academic Foundation Strip */}
          <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-white/8 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0284ff]/10 text-[#0369a1] dark:text-[#38bdf8] flex items-center justify-center shrink-0">
                <GraduationCap size={20} />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {AHMED_CONFIG.education.degree[lang]}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  {AHMED_CONFIG.education.faculty[lang]} — {AHMED_CONFIG.education.university[lang]}
                </div>
                <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400 mt-1 tabular-nums">
                  {EDUCATION_DATA.period}
                </div>
              </div>
            </div>

            {onExploreExperience && (
              <button
                type="button"
                onClick={onExploreExperience}
                className="btn-kinetic w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#161b27] hover:border-[#0284ff] hover:text-[#0369a1] dark:hover:text-[#38bdf8] text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer whitespace-nowrap transition-colors"
              >
                <span>{lang === 'ar' ? 'المسار الأكاديمي والشهادات' : 'Full Timeline & Certs'}</span>
                <ArrowRight size={14} className={dir === 'rtl' ? 'rotate-180' : ''} />
              </button>
            )}
          </div>
        </RevealOnScroll>
      </div>
      </SectionReveal>

      {/* Theme-Aware & Bilingual Cinema Celebration Curtain */}
      <CinemaCelebrationCurtain
        isOpen={eggTriggered}
        onClose={closeAboutCinema}
      />
    </section>
  );
};
