import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { interpolateCountUp, parseCountUpTarget } from '../utils/countUp';

interface CountUpStatProps {
  value: string | number;
  ready?: boolean;
  durationMs?: number;
  startFrom?: number;
  className?: string;
}

/**
 * Smooth viewport-triggered count-up statistic:
 * - Waits until both `ready` (e.g. splash dismissed) AND IntersectionObserver viewport entry.
 * - Reserves exact final glyph width via inline-grid ghost span (zero horizontal CLS).
 * - Interpolates seamlessly when live synced values increase without resetting to zero.
 */
export const CountUpStat: React.FC<CountUpStatProps> = React.memo(
  ({ value, ready = true, durationMs = 1050, startFrom = 0, className = '' }) => {
    const prefersReducedMotion = useReducedMotion();
    const hostRef = useRef<HTMLSpanElement>(null);
    const hasAnimatedRef = useRef(false);
    const currentNumRef = useRef<number | null>(null);

    const finalRaw = typeof value === 'number' ? String(value) : String(value ?? '');
    const parsed = useMemo(() => parseCountUpTarget(finalRaw), [finalRaw]);

    const [inView, setInView] = useState(false);
    const [displayText, setDisplayText] = useState<string>(() => {
      if (prefersReducedMotion || !parsed) return finalRaw;
      return interpolateCountUp(startFrom, parsed, 0, finalRaw);
    });

    useEffect(() => {
      if (prefersReducedMotion) {
        setInView(true);
        return;
      }

      const el = hostRef.current;
      if (!el || typeof IntersectionObserver === 'undefined') {
        setInView(true);
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry && entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }, [prefersReducedMotion]);

    useEffect(() => {
      if (!parsed || prefersReducedMotion) {
        setDisplayText(finalRaw);
        if (parsed) currentNumRef.current = parsed.target;
        return;
      }

      if (!ready || !inView) {
        if (!hasAnimatedRef.current) {
          setDisplayText(interpolateCountUp(startFrom, parsed, 0, finalRaw));
        }
        return;
      }

      const fromVal =
        hasAnimatedRef.current && currentNumRef.current !== null
          ? currentNumRef.current
          : startFrom;

      if (Math.abs(fromVal - parsed.target) < 1e-6) {
        setDisplayText(finalRaw);
        currentNumRef.current = parsed.target;
        hasAnimatedRef.current = true;
        return;
      }

      hasAnimatedRef.current = true;
      let rafId = 0;
      const startTime = performance.now();
      const effectiveDuration =
        fromVal !== startFrom ? Math.min(620, durationMs) : durationMs;

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / effectiveDuration, 1);
        const text = interpolateCountUp(fromVal, parsed, progress, finalRaw);
        setDisplayText(text);

        if (progress < 1) {
          currentNumRef.current = fromVal + (parsed.target - fromVal) * progress;
          rafId = window.requestAnimationFrame(tick);
        } else {
          currentNumRef.current = parsed.target;
          setDisplayText(finalRaw);
        }
      };

      rafId = window.requestAnimationFrame(tick);
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }, [finalRaw, parsed, ready, inView, durationMs, startFrom, prefersReducedMotion]);

    return (
      <span
        ref={hostRef}
        className={`relative inline-grid items-baseline tabular-nums ${className}`}
      >
        {/* Width-reserving invisible final label prevents any horizontal jitter while counting */}
        <span aria-hidden="true" className="col-start-1 row-start-1 invisible select-none">
          {finalRaw}
        </span>
        <span className="col-start-1 row-start-1">{displayText}</span>
      </span>
    );
  }
);

CountUpStat.displayName = 'CountUpStat';
