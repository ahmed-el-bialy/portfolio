import React, { useState, useEffect, useRef, useMemo, useCallback, Component } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowRight,
  Briefcase,
  Video,
  Youtube,
  Download,
  FolderGit2,
  Smartphone,
  RotateCcw,
  GraduationCap,
  MousePointerClick,
} from 'lucide-react';
import { DeveloperProfile, FEATURED_PROJECTS, Project } from '../data/portfolioData';
import { AHMED_CONFIG } from '../data/config';
import { WhatsAppLogo, TikTokLogo, InstagramLogo, FacebookLogo, GooglePlayLogo } from './TechLogos';
import { BrandLogoMark } from './BrandLogoMark';
import { useLanguage } from '../context/LanguageContext';
import { MagneticButton } from './MagneticButton';
import { RevioShowcaseStage } from './RevioShowcaseStage';
import { ImageWithSkeleton } from './ImageWithSkeleton';
import { usePlayStoreAppStats } from '../services/playStoreService';
import { normalizePlayStoreDownloads } from '../utils/playStoreHelpers';
import { PortraitDissolveEffect } from './PortraitDissolveEffect';
import { HeroMobileParticles } from './HeroMobileParticles';
import {
  AUTO_REVERT_PORTRAIT_MS,
  HERO_INTRO_PHOTO_HOLD_MS,
  resolvePortraitSnapToggle,
} from '../utils/fourthWallEffects';

interface HeroSectionProps {
  profile: DeveloperProfile;
  isDark?: boolean;
  entryReady?: boolean;
  onOpenContact?: () => void;
  onOpenResume: () => void;
  onExploreProjects: () => void;
  onExploreStack?: () => void;
  onOpenBooking?: () => void;
  onInspectRevio?: () => void;
  onInspectProject?: (project: Project, screenIndex?: number) => void;
  totalReposCount?: number;
  isStoreFallback?: boolean;
  onRetryStoreSync?: () => void;
}

interface HeroShowcaseBoundaryProps {
  children: React.ReactNode;
  lang: 'en' | 'ar';
  onExploreProjects: () => void;
  onRetry?: () => void;
}

interface HeroShowcaseBoundaryState {
  hasError: boolean;
}

class HeroShowcaseErrorBoundary extends Component<
  HeroShowcaseBoundaryProps,
  HeroShowcaseBoundaryState
> {
  state: HeroShowcaseBoundaryState = { hasError: false };

  static getDerivedStateFromError(): HeroShowcaseBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      const isAr = this.props.lang === 'ar';
      return (
        <div className="w-full min-h-[360px] rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0f1117] p-8 shadow-lg flex flex-col items-center justify-center text-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#0284ff]/10 border border-[#0284ff]/25 flex items-center justify-center text-[#0369a1] dark:text-[#38bdf8]">
            <Smartphone size={22} />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {isAr ? 'معاينة تطبيقات Flutter (وضع احتياطي)' : 'Flutter Apps Showcase (Fallback)'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
            {isAr
              ? 'تعذر تحميل بيانات المتجر المباشرة حالياً. يمكنك إعادة المحاولة أو استعراض جميع التطبيقات.'
              : 'Live store showcase data could not be loaded right now. You can retry or browse all apps.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                this.props.onRetry?.();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0284ff] hover:bg-[#0070e0] text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
            >
              <RotateCcw size={13} />
              <span>{isAr ? 'إعادة المحاولة' : 'Retry'}</span>
            </button>
            <button
              type="button"
              onClick={this.props.onExploreProjects}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-white/12 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer hover:border-[#0284ff]/45 transition-colors whitespace-nowrap"
            >
              <span>{isAr ? 'عرض التطبيقات' : 'View Projects'}</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const WORK_MODE_OPTIONS = {
  en: ['Full-Time', 'Freelance', 'Remote', 'Hybrid', 'Part-Time'],
  ar: ['دوام كامل', 'عمل حر', 'عن بُعد', 'نظام هجين', 'دوام جزئي'],
} as const;

const CountUpMetric: React.FC<{
  value: string;
  trigger: boolean;
  reducedMotion: boolean;
}> = ({ value, trigger, reducedMotion }) => {
  const safeValue = typeof value === 'string' ? value : String(value ?? '');
  const match = safeValue.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = useState(safeValue);

  useEffect(() => {
    if (!match || !trigger || reducedMotion) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const isFloat = numStr.includes('.');
    const decimals = isFloat ? numStr.split('.')[1]?.length || 1 : 0;

    if (!Number.isFinite(target) || target === 0) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const duration = 780;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted = isFloat ? current.toFixed(decimals) : Math.round(current).toString();
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, trigger, reducedMotion]);

  return <>{display}</>;
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  isDark = true,
  entryReady = true,
  onOpenContact,
  onOpenResume,
  onExploreProjects,
  onExploreStack,
  onOpenBooking,
  onInspectRevio,
  onInspectProject,
  totalReposCount,
  isStoreFallback = false,
  onRetryStoreSync,
}) => {
  const { lang, dir, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [rotatingWordIndex, setRotatingWordIndex] = useState(0);
  const [workModeIndex, setWorkModeIndex] = useState(0);
  const [avatarFailedRemote, setAvatarFailedRemote] = useState(false);
  const [introHoldActive, setIntroHoldActive] = useState(() => !prefersReducedMotion);
  const introHoldActiveRef = useRef(!prefersReducedMotion);
  const [isPortraitRevealed, setIsPortraitRevealed] = useState(() => !prefersReducedMotion);
  const isPortraitRevealedRef = useRef(!prefersReducedMotion);
  const [dissolvingFrom, setDissolvingFrom] = useState<'artwork' | 'photo' | null>(null);
  const [dissolveBurstKey, setDissolveBurstKey] = useState(0);
  const [beatPulses, setBeatPulses] = useState<number[]>([]);
  const pulseTimerMapRef = useRef<number[]>([]);
  const dissolveTimerRef = useRef<number | null>(null);
  const introTimerRef = useRef<number | null>(null);
  const heroFieldRef = useRef<HTMLElement>(null);
  const { data: playStats, isError: isPlayStatsError } = usePlayStoreAppStats('com.ahmed.revio');

  useEffect(() => {
    setAvatarFailedRemote(false);
  }, [profile.avatarUrl]);

  useEffect(() => {
    return () => {
      pulseTimerMapRef.current.forEach((id) => window.clearTimeout(id));
      pulseTimerMapRef.current = [];
      if (dissolveTimerRef.current) {
        window.clearTimeout(dissolveTimerRef.current);
      }
      if (introTimerRef.current) {
        window.clearTimeout(introTimerRef.current);
      }
    };
  }, []);

  const triggerSnapDissolve = useCallback((fromFace: 'artwork' | 'photo') => {
    if (prefersReducedMotion) return;
    setDissolvingFrom(fromFace);
    setDissolveBurstKey((k) => k + 1);
    if (dissolveTimerRef.current) {
      window.clearTimeout(dissolveTimerRef.current);
    }
    dissolveTimerRef.current = window.setTimeout(() => {
      setDissolvingFrom(null);
    }, 1350);
  }, [prefersReducedMotion]);

  // First-visit intro: start on professional headshot, then shatter once into default YouTube artwork
  useEffect(() => {
    if (!entryReady || !introHoldActiveRef.current) return;
    if (prefersReducedMotion) {
      introHoldActiveRef.current = false;
      setIntroHoldActive(false);
      isPortraitRevealedRef.current = false;
      setIsPortraitRevealed(false);
      return;
    }

    introTimerRef.current = window.setTimeout(() => {
      introTimerRef.current = null;
      if (!introHoldActiveRef.current) return;
      introHoldActiveRef.current = false;
      setIntroHoldActive(false);
      isPortraitRevealedRef.current = false;
      setIsPortraitRevealed(false);
      triggerSnapDissolve('photo');
    }, HERO_INTRO_PHOTO_HOLD_MS);

    return () => {
      if (introTimerRef.current) {
        window.clearTimeout(introTimerRef.current);
        introTimerRef.current = null;
      }
    };
  }, [entryReady, prefersReducedMotion, triggerSnapDissolve]);

  // Auto-revert revealed headshot back to default artwork after idle period (post-intro clicks only)
  useEffect(() => {
    isPortraitRevealedRef.current = isPortraitRevealed;
    if (!isPortraitRevealed || introHoldActive) return;
    const revertTimer = window.setTimeout(() => {
      isPortraitRevealedRef.current = false;
      setIsPortraitRevealed(false);
      triggerSnapDissolve('photo');
    }, AUTO_REVERT_PORTRAIT_MS);
    return () => window.clearTimeout(revertTimer);
  }, [isPortraitRevealed, introHoldActive, dissolveBurstKey, triggerSnapDissolve]);

  const handlePortraitFlip = useCallback(() => {
    if (introTimerRef.current) {
      window.clearTimeout(introTimerRef.current);
      introTimerRef.current = null;
    }
    if (introHoldActiveRef.current) {
      introHoldActiveRef.current = false;
      setIntroHoldActive(false);
    }

    if (!prefersReducedMotion) {
      const pulseId = Date.now() + Math.random();
      setBeatPulses((prev) => [...prev.slice(-3), pulseId]);
      const tid = window.setTimeout(() => {
        setBeatPulses((prev) => prev.filter((id) => id !== pulseId));
      }, 950);
      pulseTimerMapRef.current.push(tid);
    }

    const currentlyRevealed = isPortraitRevealedRef.current;
    const fromFace: 'artwork' | 'photo' = currentlyRevealed ? 'photo' : 'artwork';
    const result = resolvePortraitSnapToggle(currentlyRevealed, false, 1);
    isPortraitRevealedRef.current = result.nextRevealed;
    setIsPortraitRevealed(result.nextRevealed);
    if (result.shouldDissolve) {
      triggerSnapDissolve(fromFace);
    }
  }, [prefersReducedMotion, triggerSnapDissolve]);

  // Prioritize verified GitHub/original suit headshot on reveal, keeping crisp artwork on the front
  const portraitSrc = !avatarFailedRemote
    ? profile.avatarUrl || AHMED_CONFIG.avatarLocal
    : AHMED_CONFIG.avatarLocal || profile.avatarLocalUrl || '/profile-avatar.jpg';
  const illustratedPortraitSrc = AHMED_CONFIG.illustratedAvatarLocal;
  const facebookUrl = (profile.facebookUrl || AHMED_CONFIG.socials.facebook || '').trim();

  const workModes = WORK_MODE_OPTIONS[lang];
  useEffect(() => {
    setWorkModeIndex(0);
  }, [lang]);

  useEffect(() => {
    if (workModes.length <= 1) return;
    const interval = window.setInterval(() => {
      setWorkModeIndex((prev) => (prev + 1) % workModes.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [workModes.length]);

  const currentWorkMode = workModes[workModeIndex % workModes.length];

  const rotatingWords =
    Array.isArray(t?.hero?.rotatingWords) && t.hero.rotatingWords.length > 0
      ? t.hero.rotatingWords
      : ['Android & iOS Mobile Apps'];

  useEffect(() => {
    const interval = setInterval(() => {
      setRotatingWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [rotatingWords.length]);

  const displayName = AHMED_CONFIG.name[lang];

  const kpis = useMemo(() => {
    try {
      const safePlayStats = playStats && typeof playStats === 'object' ? playStats : undefined;
      const playRatingDisplay =
        typeof safePlayStats?.rating === 'string' && safePlayStats.rating.trim()
          ? `★ ${safePlayStats.rating}`
          : lang === 'ar'
          ? 'منشور'
          : 'Live';
      const playDownloadsDisplay =
        normalizePlayStoreDownloads(safePlayStats?.downloads, 'com.ahmed.revio') || '43+';
      const safeRepoTotal =
        typeof totalReposCount === 'number' && Number.isFinite(totalReposCount) && totalReposCount > 0
          ? totalReposCount
          : 13;
      const reposDisplay = `${safeRepoTotal}+`;

      const versionDisplay =
        typeof safePlayStats?.version === 'string' && safePlayStats.version.trim()
          ? ` · v${safePlayStats.version.trim()}`
          : '';

      return [
        {
          id: 'play-rating',
          icon: GooglePlayLogo,
          sourceLabel: 'Google Play',
          value: playRatingDisplay,
          suffix: lang === 'ar' ? 'تقييم Revio' : 'Revio Rating',
          label: safePlayStats?.reviewsCount
            ? lang === 'ar'
              ? `تطبيق Revio على المتجر (${safePlayStats.reviewsCount} مراجعة)`
              : `Revio verified on Google Play (${safePlayStats.reviewsCount} reviews)`
            : lang === 'ar'
            ? 'تطبيق Revio منشور رسمياً على Google Play'
            : 'Revio published & live on Google Play',
          accentClass: 'text-emerald-700 dark:text-emerald-400',
          iconClass: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
          href: AHMED_CONFIG.socials.playstore,
        },
        {
          id: 'play-downloads',
          icon: Download,
          sourceLabel: lang === 'ar' ? `المتجر${versionDisplay}` : `Store Sync${versionDisplay}`,
          value: playDownloadsDisplay,
          suffix: lang === 'ar' ? 'تحميل' : 'Downloads',
          label: lang === 'ar'
            ? 'إجمالي تثبيتات Revio من متجر Google Play'
            : 'Revio installs synced from Google Play listing',
          accentClass: 'text-[#0369a1] dark:text-[#38bdf8]',
          iconClass: 'text-[#0369a1] dark:text-[#38bdf8] bg-[#0284ff]/10 border-[#0284ff]/20',
          href: AHMED_CONFIG.socials.playstore,
        },
        {
          id: 'github-repos',
          icon: FolderGit2,
          sourceLabel: 'GitHub',
          value: reposDisplay,
          suffix: lang === 'ar' ? 'مستودع' : 'Repositories',
          label: lang === 'ar'
            ? 'مشاريع وتطبيقات موبايل مفتوحة المصدر'
            : 'Public Flutter & architecture codebases',
          accentClass: 'text-slate-900 dark:text-white',
          iconClass: 'text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-white/[0.06] border-slate-200 dark:border-white/10',
          onClick: onExploreProjects,
        },
        {
          id: 'ai-architecture',
          icon: GraduationCap,
          sourceLabel: lang === 'ar' ? 'هندسة التطبيقات' : 'Architecture',
          value: '2027',
          suffix: lang === 'ar' ? 'ذكاء اصطناعي' : 'AI Track',
          label: lang === 'ar'
            ? 'كلية الذكاء الاصطناعي · Clean Arch & BLoC'
            : 'Kafrelsheikh AI Faculty · Clean Arch & BLoC',
          accentClass: 'text-violet-700 dark:text-violet-300',
          iconClass: 'text-violet-700 dark:text-violet-300 bg-violet-500/10 border-violet-500/20',
          onClick: onExploreStack || onExploreProjects,
        },
      ];
    } catch {
      return [
        {
          id: 'play-rating',
          icon: GooglePlayLogo,
          sourceLabel: 'Google Play',
          value: lang === 'ar' ? 'منشور' : 'Live',
          suffix: lang === 'ar' ? 'تقييم Revio' : 'Revio Rating',
          label: lang === 'ar'
            ? 'تطبيق Revio منشور رسمياً على Google Play'
            : 'Revio published & live on Google Play',
          accentClass: 'text-emerald-700 dark:text-emerald-400',
          iconClass: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
          href: AHMED_CONFIG.socials.playstore,
        },
        {
          id: 'play-downloads',
          icon: Download,
          sourceLabel: lang === 'ar' ? 'إحصائيات مباشرة' : 'Store Sync',
          value: '43+',
          suffix: lang === 'ar' ? 'تحميل' : 'Downloads',
          label: lang === 'ar'
            ? 'إجمالي تثبيتات Revio من متجر Google Play'
            : 'Revio installs synced from Google Play listing',
          accentClass: 'text-[#0369a1] dark:text-[#38bdf8]',
          iconClass: 'text-[#0369a1] dark:text-[#38bdf8] bg-[#0284ff]/10 border-[#0284ff]/20',
          href: AHMED_CONFIG.socials.playstore,
        },
        {
          id: 'github-repos',
          icon: FolderGit2,
          sourceLabel: 'GitHub',
          value: `${FEATURED_PROJECTS.length}+`,
          suffix: lang === 'ar' ? 'مستودع' : 'Repositories',
          label: lang === 'ar'
            ? 'مشاريع وتطبيقات موبايل مفتوحة المصدر'
            : 'Public Flutter & architecture codebases',
          accentClass: 'text-slate-900 dark:text-white',
          iconClass: 'text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-white/[0.06] border-slate-200 dark:border-white/10',
          onClick: onExploreProjects,
        },
        {
          id: 'ai-architecture',
          icon: GraduationCap,
          sourceLabel: lang === 'ar' ? 'هندسة التطبيقات' : 'Architecture',
          value: '2027',
          suffix: lang === 'ar' ? 'ذكاء اصطناعي' : 'AI Track',
          label: lang === 'ar'
            ? 'كلية الذكاء الاصطناعي · Clean Arch & BLoC'
            : 'Kafrelsheikh AI Faculty · Clean Arch & BLoC',
          accentClass: 'text-violet-700 dark:text-violet-300',
          iconClass: 'text-violet-700 dark:text-violet-300 bg-violet-500/10 border-violet-500/20',
          onClick: onExploreStack || onExploreProjects,
        },
      ];
    }
  }, [playStats, totalReposCount, lang, onExploreProjects, onExploreStack]);

  const availabilityText =
    AHMED_CONFIG.availability === 'open'
      ? lang === 'ar'
        ? 'متاح للعمل'
        : 'Open to Work'
      : lang === 'ar'
      ? 'مشغول حالياً'
      : 'Booked';

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.04,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.42, ease: EASE_EDITORIAL },
    },
  };

  const currentRotatingWord = rotatingWords[rotatingWordIndex % rotatingWords.length];
  const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    'Flutter Mobile Developer Opportunity'
  )}`;

  const channelLinks = useMemo(
    () => [
      {
        label: lang === 'ar' ? 'البريد الإلكتروني' : 'Email',
        title: `${AHMED_CONFIG.email}`,
        href: emailHref,
        icon: Mail,
        external: false,
      },
      {
        label: lang === 'ar' ? 'اتصال هاتفي' : 'Phone Call',
        title: `${AHMED_CONFIG.phone}`,
        href: `tel:${profile.phone}`,
        icon: Phone,
        external: false,
      },
      {
        label: 'GitHub',
        title: 'GitHub (@ahmed-el-bialy)',
        href: profile.githubUrl,
        icon: Github,
        external: true,
      },
      {
        label: 'LinkedIn',
        title: 'LinkedIn (/in/ahmedel-bialy)',
        href: profile.linkedinUrl,
        icon: Linkedin,
        external: true,
      },
      {
        label: 'YouTube · Fourth Wall',
        title: 'Fourth Wall YouTube Channel (@4thWallHQ)',
        href: profile.youtubeUrl || AHMED_CONFIG.socials.youtube,
        icon: Youtube,
        external: true,
      },
    ],
    [lang, emailHref, profile.phone, profile.githubUrl, profile.linkedinUrl, profile.youtubeUrl]
  );

  return (
    <section
      ref={heroFieldRef}
      id="overview"
      className="relative px-3.5 sm:px-6 lg:px-8 pt-[76px] pb-10 sm:pt-24 sm:pb-14 lg:pb-16 overflow-x-clip w-full"
    >
      {/* Subtle Mobile App Developer Interactive Particle Canvas */}
      <HeroMobileParticles containerRef={heroFieldRef} />

      {/* Ambient Radial Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 inset-x-0 h-[520px] opacity-65 dark:opacity-100"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 50% 0%, rgba(2,132,255,0.14), rgba(56,189,248,0.04) 55%, transparent 80%)',
        }}
      />

      <div className="max-w-[1440px] mx-auto w-full space-y-5 sm:space-y-7 lg:space-y-8 relative z-10">
        {/* BAND 1: Wide Editorial Identity Card with Unified Availability Capsule & Portrait */}
        <motion.div
          variants={containerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate={entryReady ? 'visible' : 'hidden'}
          className="card-shimmer relative overflow-hidden rounded-3xl border border-slate-200/90 dark:border-white/[0.1] bg-white/82 dark:bg-[#0f1117]/72 p-5 sm:p-7 lg:p-10 shadow-xl shadow-slate-900/[0.04] dark:shadow-black/35 flex flex-col gap-5 sm:gap-7"
        >
          {/* Top Unified Availability Capsule + Location Strip */}
          <motion.div
            variants={itemVariants}
            className="w-full flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5 sm:gap-3 pb-4 sm:pb-5 border-b border-slate-200/80 dark:border-white/[0.08]"
          >
            {/* Unified single enclosure holding Open to Work + sliding work-mode label with pulsing gradient glow */}
            <div className="relative inline-flex self-center sm:self-auto max-w-full">
              <div
                aria-hidden="true"
                className="open-work-glow-halo pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-400/50 via-[#0284ff]/45 to-[#38bdf8]/50 blur-md"
              />
              <div className="relative p-[1px] rounded-full bg-gradient-to-r from-emerald-500/55 via-[#0284ff]/45 to-[#38bdf8]/55 shadow-[0_0_24px_rgba(16,185,129,0.18)] max-w-full">
                <div
                  className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 py-1.5 rounded-full bg-white/98 dark:bg-[#09121a]/96 text-xs sm:text-[13px] max-w-full"
                  aria-label={
                    lang === 'ar'
                      ? 'متاح للعمل: دوام كامل، عمل حر، عن بعد، نظام هجين، دوام جزئي'
                      : 'Open to Work: Full-Time, Freelance, Remote, Hybrid, Part-Time'
                  }
                >
                  <span className="inline-flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-300 whitespace-nowrap shrink-0">
                    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                      {!prefersReducedMotion && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                      )}
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                    </span>
                    <span>{availabilityText}</span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="h-3.5 w-px bg-emerald-500/30 dark:bg-emerald-400/30 shrink-0"
                  />

                  <span
                    aria-live="polite"
                    className="inline-grid items-center overflow-hidden min-h-[24px] py-0.5 leading-snug font-semibold text-[#0369a1] dark:text-[#38bdf8] whitespace-nowrap"
                  >
                    {/* Invisible width-stabilizer spans keep the unified pill completely steady */}
                    {workModes.map((mode) => (
                      <span
                        key={`sizer-${mode}`}
                        aria-hidden="true"
                        className="col-start-1 row-start-1 invisible pointer-events-none select-none"
                      >
                        {mode}
                      </span>
                    ))}
                    <AnimatePresence initial={false}>
                      <motion.span
                        key={`${lang}-${currentWorkMode}`}
                        initial={prefersReducedMotion ? false : { y: 6, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { y: -6, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                        className="col-start-1 row-start-1 pointer-events-none"
                      >
                        {currentWorkMode}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-medium text-slate-600 dark:text-[#94a3b8]">
              <span>{AHMED_CONFIG.location[lang]}</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <span className="font-mono text-[11px] sm:text-xs text-[#0369a1] dark:text-[#38bdf8] font-semibold">
                Flutter · Clean Arch · AI
              </span>
            </div>
          </motion.div>

          {/* Main Balanced Portrait + Editorial Intro Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            {/* Interactive 1-Tap Dust-Dissolve Portrait Medallion (No outer ring — pure volumetric aura glow) */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-4 lg:col-span-3 flex flex-col items-center md:items-start justify-center py-1 gap-6"
            >
              <motion.button
                type="button"
                onClick={handlePortraitFlip}
                aria-pressed={isPortraitRevealed}
                data-testid="hero-portrait-trigger"
                data-intro-phase={introHoldActive ? 'photo-hold' : 'default-artwork'}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.965 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                aria-label={
                  lang === 'ar'
                    ? isPortraitRevealed
                      ? `${displayName} — اضغط للعودة إلى الصورة المرسومة`
                      : `${displayName} — اضغط لعرض الصورة الحقيقية`
                    : isPortraitRevealed
                    ? `${displayName} — click to snap-dissolve back to artwork`
                    : `${displayName} — click to snap-dissolve into real photo`
                }
                className="relative group flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0f1117]"
              >
                {/* Volumetric Soft Atmospheric Multi-Hue Aura (replaces plain outer border ring) */}
                <div
                  aria-hidden="true"
                  className={`absolute -inset-6 rounded-full transition-opacity duration-300 pointer-events-none ${
                    isPortraitRevealed
                      ? 'bg-[radial-gradient(circle,rgba(16,185,129,0.26)_0%,rgba(2,132,255,0.1)_48%,transparent_72%)] opacity-90 group-hover:opacity-100'
                      : 'bg-[radial-gradient(circle,rgba(2,132,255,0.26)_0%,rgba(56,189,248,0.1)_48%,transparent_72%)] opacity-80 group-hover:opacity-100'
                  }`}
                />

                {/* Subtle Soft Specular Bloom on Hover */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18)_35%,rgba(16,185,129,0.1)_65%,transparent_78%)] opacity-55 group-hover:opacity-90 transition-opacity duration-200 pointer-events-none"
                />

                {/* Subtle Concentric Pulse Ripples on Tap */}
                <AnimatePresence>
                  {beatPulses.map((pulseId) => (
                    <React.Fragment key={pulseId}>
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0.96, opacity: 0.78 }}
                        animate={{ scale: [0.96, 1.07, 1.15], opacity: [0.78, 0.42, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none absolute -inset-2.5 rounded-full border-[1.5px] border-[#0284ff]/75 dark:border-[#38bdf8]/75 shadow-[0_0_12px_rgba(2,132,255,0.25)]"
                      />
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0.94, opacity: 0.65 }}
                        animate={{ scale: [0.94, 1.04, 1.11], opacity: [0.65, 0.3, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.78, delay: 0.13, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none absolute -inset-2 rounded-full border border-emerald-400/55 dark:border-emerald-400/50"
                      />
                    </React.Fragment>
                  ))}
                </AnimatePresence>

                <div className="relative w-44 h-44 sm:w-48 sm:h-48 lg:w-[228px] lg:h-[228px]">
                  <div
                    className={`relative w-full h-full rounded-full p-[2px] bg-gradient-to-b shadow-[0_20px_50px_-14px_rgba(2,132,255,0.34)] transition-colors duration-300 ${
                      isPortraitRevealed
                        ? 'from-emerald-400/75 via-[#0284ff]/45 to-transparent'
                        : 'from-[#38bdf8]/75 via-[#0284ff]/35 to-transparent'
                    }`}
                  >
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-900 dark:bg-[#0f1117]">
                      {isPortraitRevealed ? (
                        <ImageWithSkeleton
                          src={portraitSrc}
                          alt={displayName}
                          loading="eager"
                          onLoadError={() => {
                            if (!avatarFailedRemote && (profile.avatarUrl || profile.avatarLocalUrl)) {
                              setAvatarFailedRemote(true);
                            }
                          }}
                          className="w-full h-full object-cover object-center brightness-[1.04] contrast-[1.02] group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <img
                          src={illustratedPortraitSrc}
                          alt={
                            lang === 'ar'
                              ? `${displayName} — الرسمة التوضيحية`
                              : `${displayName} — Illustrated Avatar`
                          }
                          loading="eager"
                          fetchPriority="high"
                          decoding="async"
                          className="w-full h-full object-cover object-center brightness-[1.03] contrast-[1.02] group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25"
                      />
                    </div>
                  </div>

                  {/* Thanos-Snap Downward Dust Dissolve Layer */}
                  {dissolvingFrom && (
                    <PortraitDissolveEffect
                      outgoingImageSrc={
                        dissolvingFrom === 'artwork'
                          ? illustratedPortraitSrc
                          : portraitSrc
                      }
                      burstKey={dissolveBurstKey}
                      reducedMotion={Boolean(prefersReducedMotion)}
                    />
                  )}
                </div>
              </motion.button>

              <button
                type="button"
                onClick={handlePortraitFlip}
                data-testid="hero-portrait-caption"
                className="mt-1 md:self-center inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#0284ff]/35 bg-[#0284ff]/10 hover:bg-[#0284ff]/18 hover:border-[#0284ff]/60 text-xs font-semibold text-[#0369a1] dark:text-[#7dd3fc] shadow-[0_0_20px_rgba(2,132,255,0.14)] transition-all duration-150 cursor-pointer"
              >
                <MousePointerClick size={13.5} className="shrink-0" />
                <span>
                  {isPortraitRevealed
                    ? lang === 'ar'
                      ? 'اضغط لعرض الرسمة'
                      : 'Click to show artwork'
                    : lang === 'ar'
                    ? 'اضغط لعرض الصورة الحقيقية'
                    : 'Click to reveal photo'}
                </span>
              </button>
            </motion.div>

            {/* Right Editorial Headline, Specialty & Action Controls */}
            <div className="md:col-span-8 lg:col-span-9 space-y-3.5 sm:space-y-4 lg:space-y-5 min-w-0">
              <motion.div variants={itemVariants} className="space-y-1.5 sm:space-y-2 text-center md:text-start">
                <span
                  className={`inline-block font-meet-accent font-bold leading-snug gradient-text ${
                    lang === 'ar' ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
                  }`}
                >
                  {t.hero.thisIs}
                </span>

                <div className="flex items-center justify-center md:justify-start flex-wrap gap-2.5 sm:gap-4 min-w-0">
                  <h1 className="font-display text-[clamp(1.85rem,4.5vw,3.75rem)] font-extrabold tracking-tight leading-[1.06] text-slate-900 dark:text-[#f1f5f9] [text-wrap:balance] min-w-0">
                    {displayName}
                  </h1>
                  <span className="inline-flex shrink-0 overflow-visible items-center">
                    <BrandLogoMark
                      floatingInk={true}
                      fieldRef={heroFieldRef}
                      sizeClassName="w-9 h-9 sm:w-12 sm:h-12"
                      alt="Ahmed El-Bialy Brand Emblem"
                    />
                  </span>
                </div>

                <h2 className="font-display text-base sm:text-xl lg:text-[26px] font-bold text-[#0369a1] dark:text-[#38bdf8] [text-wrap:balance]">
                  {t.hero.headlineRole}
                </h2>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="space-y-3 text-center md:text-start max-w-3xl mx-auto md:mx-0"
              >
                <p className="text-[14.5px] sm:text-[17px] font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                  {t.hero.tagline}
                </p>

                {/* Refined, Calm & Subtly Distinct "Specialized in" Frosted Lockup */}
                <div className="flex justify-center md:justify-start pt-0.5">
                  <div className="inline-flex flex-col sm:flex-row items-center gap-x-2.5 gap-y-1 px-3.5 py-1.5 rounded-xl bg-slate-100/95 dark:bg-white/[0.045] border border-slate-200/85 dark:border-white/[0.09] shadow-[0_2px_12px_rgba(15,23,42,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] max-w-full">
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] sm:text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#0284ff] dark:bg-[#38bdf8] shadow-[0_0_8px_rgba(2,132,255,0.5)]"
                      />
                      <span>{t.hero.specializedIn}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden sm:block h-3.5 w-px bg-slate-300/80 dark:bg-white/12 shrink-0"
                    />
                    {/* Width-stabilized rotating discipline phrase */}
                    <span className="relative inline-grid items-center justify-items-center md:justify-items-start max-w-full">
                      {rotatingWords.map((word) => (
                        <span
                          key={`rot-sizer-${word}`}
                          aria-hidden="true"
                          className="col-start-1 row-start-1 invisible pointer-events-none select-none font-display font-semibold text-[13px] sm:text-[14.5px] whitespace-nowrap"
                        >
                          {word}
                        </span>
                      ))}
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={`${lang}-${currentRotatingWord}`}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -3 }}
                          transition={{ duration: 0.24, ease: 'easeOut' }}
                          className="col-start-1 row-start-1 font-display font-semibold text-[13px] sm:text-[14.5px] text-[#0369a1] dark:text-[#7dd3fc] whitespace-nowrap pointer-events-none tracking-tight"
                        >
                          {currentRotatingWord}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </div>
                </div>

                <p className="text-[13.5px] sm:text-[15px] text-slate-600 dark:text-[#94a3b8] leading-relaxed">
                  {t.hero.bio}
                </p>
              </motion.div>

              {/* Calm Primary CTA Action Strip */}
              <motion.div variants={itemVariants} className="pt-1">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center justify-center md:justify-start gap-2.5 sm:gap-3">
                  <MagneticButton
                    onClick={onExploreProjects}
                    strength={0.07}
                    className="btn-kinetic group px-5 py-2.5 rounded-xl bg-[#0284ff] hover:bg-[#0070e0] text-white font-semibold text-[13px] sm:text-sm border border-[#0284ff] cursor-pointer min-h-[46px] whitespace-nowrap shrink-0 shadow-md shadow-[#0284ff]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8fafc] dark:focus-visible:ring-offset-[#08090d]"
                  >
                    <span className="truncate">{t.hero.exploreApps}</span>
                    <ArrowRight
                      size={15}
                      className={
                        dir === 'rtl'
                          ? 'rotate-180 shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5'
                          : 'shrink-0 transition-transform duration-150 group-hover:translate-x-0.5'
                      }
                    />
                  </MagneticButton>

                  <MagneticButton
                    onClick={() => (onOpenContact ? onOpenContact() : onOpenResume())}
                    strength={0.07}
                    className="btn-kinetic group px-4 py-2.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-900 dark:text-[#f1f5f9] hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 font-semibold text-[13px] sm:text-sm cursor-pointer min-h-[46px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8fafc] dark:focus-visible:ring-offset-[#08090d]"
                  >
                    <Briefcase
                      size={15}
                      className="text-[#0369a1] dark:text-[#38bdf8] shrink-0 transition-transform duration-150 group-hover:scale-105"
                    />
                    <span className="truncate">{t.hero.hireMe}</span>
                  </MagneticButton>

                  <MagneticButton
                    onClick={() =>
                      onOpenBooking ? onOpenBooking() : onOpenContact ? onOpenContact() : undefined
                    }
                    strength={0.07}
                    className="btn-kinetic group px-4 py-2.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-900 dark:text-[#f1f5f9] hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 font-semibold text-[13px] sm:text-sm cursor-pointer min-h-[46px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8fafc] dark:focus-visible:ring-offset-[#08090d]"
                  >
                    <Video
                      size={15}
                      className="text-[#0369a1] dark:text-[#38bdf8] shrink-0 transition-transform duration-150 group-hover:scale-105"
                    />
                    <span className="truncate">{t.hero.startProject}</span>
                  </MagneticButton>

                  <MagneticButton
                    onClick={onOpenResume}
                    title={t.hero.downloadCv}
                    aria-label={t.hero.downloadCv}
                    strength={0.07}
                    className="btn-kinetic group px-4 py-2.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-900 dark:text-[#f1f5f9] hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 font-semibold text-[13px] sm:text-sm cursor-pointer min-h-[46px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8fafc] dark:focus-visible:ring-offset-[#08090d]"
                  >
                    <Download
                      size={15}
                      className="text-[#0369a1] dark:text-[#38bdf8] shrink-0 transition-transform duration-150 group-hover:translate-y-0.5"
                    />
                    <span className="truncate">
                      {lang === 'ar' ? 'السيرة الذاتية' : t.hero.resumeCv}
                    </span>
                  </MagneticButton>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Direct Contact & Verified Social Strip */}
          <motion.div
            variants={itemVariants}
            className="w-full pt-4 sm:pt-5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-2.5"
          >
            <a
              href={AHMED_CONFIG.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              title="WhatsApp (+201022121573)"
              aria-label={lang === 'ar' ? 'محادثة واتساب المباشرة' : 'Chat on WhatsApp'}
              className="group inline-flex items-center gap-1.5 min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-xl bg-emerald-500/8 dark:bg-emerald-500/12 hover:bg-emerald-500/16 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:border-emerald-500/50 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <WhatsAppLogo
                size={13}
                className="shrink-0 text-emerald-600 dark:text-emerald-400 transition-transform duration-150 group-hover:scale-105"
              />
              <span>{lang === 'ar' ? 'واتساب مباشر' : 'WhatsApp'}</span>
            </a>

            {channelLinks.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.label}
                  href={ch.href}
                  title={ch.title}
                  aria-label={ch.title}
                  target={ch.external ? '_blank' : undefined}
                  rel={ch.external ? 'noopener noreferrer' : undefined}
                  className="group inline-flex items-center gap-1.5 min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-800 dark:text-slate-200 hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff]"
                >
                  <Icon
                    size={13}
                    className="shrink-0 text-[#0369a1] dark:text-[#38bdf8] transition-transform duration-150 group-hover:scale-105"
                  />
                  <span>{ch.label}</span>
                </a>
              );
            })}

            <a
              href={profile.tiktokUrl || AHMED_CONFIG.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              title="TikTok · @4thwallhq"
              aria-label="TikTok · @4thwallhq"
              className="group inline-flex items-center gap-1.5 min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-800 dark:text-slate-200 hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff]"
            >
              <TikTokLogo
                size={12}
                className="shrink-0 text-[#0369a1] dark:text-[#38bdf8] transition-transform duration-150 group-hover:scale-105"
              />
              <span>TikTok</span>
            </a>

            <a
              href={profile.instagramUrl || AHMED_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram · @4thwallhq"
              aria-label="Instagram · @4thwallhq"
              className="group inline-flex items-center gap-1.5 min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-800 dark:text-slate-200 hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff]"
            >
              <InstagramLogo
                size={13}
                className="shrink-0 text-[#0369a1] dark:text-[#38bdf8] transition-transform duration-150 group-hover:scale-105"
              />
              <span>Instagram</span>
            </a>

            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                aria-label="Facebook"
                className="group inline-flex items-center gap-1.5 min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-800 dark:text-slate-200 hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff]"
              >
                <FacebookLogo
                  size={13}
                  className="shrink-0 text-[#0369a1] dark:text-[#38bdf8] transition-transform duration-150 group-hover:scale-105"
                />
                <span>Facebook</span>
              </a>
            )}
          </motion.div>
        </motion.div>

        {/* BAND 2: Full-Width Interactive Revio & Multi-App Showcase Stage Below Hero */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={entryReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.46, delay: 0.12, ease: EASE_EDITORIAL }}
        >
          <HeroShowcaseErrorBoundary
            lang={lang}
            onExploreProjects={onExploreProjects}
            onRetry={onRetryStoreSync}
          >
            <RevioShowcaseStage
              isDark={isDark}
              onInspectRevio={onInspectRevio}
              onInspectProject={onInspectProject}
              isStoreFallback={Boolean(isStoreFallback || isPlayStatsError)}
              onRetryStoreSync={onRetryStoreSync}
            />
          </HeroShowcaseErrorBoundary>
        </motion.div>

        {/* BAND 3: Full-Width 4-Tile Bento Proof Metric Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {kpis.map((kpi, idx) => {
            const KpiIcon = kpi.icon;
            const cardBody = (
              <div className="surface-card card-shimmer group overflow-hidden w-full h-full p-5 sm:p-6 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 active:scale-[0.985] flex flex-col justify-between gap-3.5 transition-all duration-200">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 ${kpi.iconClass}`}
                  >
                    <KpiIcon size={17} />
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {kpi.sourceLabel}
                  </span>
                </div>

                <div>
                  <div className="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
                    <span
                      className={`font-display text-2xl sm:text-[32px] font-extrabold tabular-nums tracking-tight leading-none ${kpi.accentClass}`}
                    >
                      <CountUpMetric
                        value={kpi.value}
                        trigger={entryReady}
                        reducedMotion={Boolean(prefersReducedMotion)}
                      />
                    </span>
                    <span className="font-display text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                      {kpi.suffix}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-[#94a3b8] mt-1.5 leading-relaxed">
                    {kpi.label}
                  </p>
                </div>
              </div>
            );

            return (
              <motion.div
                key={kpi.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={entryReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : 0.18 + idx * 0.05,
                  ease: EASE_EDITORIAL,
                }}
                className="flex"
              >
                {kpi.href ? (
                  <a
                    href={kpi.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] rounded-2xl"
                  >
                    {cardBody}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={kpi.onClick}
                    className="flex w-full text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] rounded-2xl"
                  >
                    {cardBody}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

    </section>
  );
};
