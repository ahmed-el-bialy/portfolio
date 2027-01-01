import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  computeGutterZones,
  createSideGutterParticles,
  GutterBounds,
  GutterZones,
  SideGutterParticle,
  stepSideGutterParticle,
} from '../utils/heroParticles';
import { loadThemeInkAssets } from './BrandLogoMark';

const DARK_PALETTE = [
  '56, 189, 248', // Sky (#38bdf8)
  '2, 132, 255',  // Flutter Blue (#0284ff)
  '16, 185, 129', // Emerald (#10b981)
] as const;

const LIGHT_PALETTE = [
  '3, 105, 161', // Deep Sky (#0369a1)
  '2, 132, 255', // Flutter Blue (#0284ff)
  '5, 150, 105', // Emerald (#059669)
] as const;

interface BrandLeafStamps {
  dark: HTMLImageElement | null;
  light: HTMLImageElement | null;
}

function loadBrandLeafStamps(target: BrandLeafStamps): void {
  loadThemeInkAssets()
    .then((assets) => {
      const darkImg = new Image();
      darkImg.onload = () => {
        target.dark = darkImg;
      };
      darkImg.src = assets.dark.primarySrc;

      const lightImg = new Image();
      lightImg.onload = () => {
        target.light = lightImg;
      };
      lightImg.src = assets.light.primarySrc;
    })
    .catch(() => {});
}

function drawVectorLeafFallback(ctx: CanvasRenderingContext2D, s: number) {
  const k = s / 24;
  ctx.beginPath();
  ctx.moveTo(-6.5 * k, 7.5 * k);
  ctx.bezierCurveTo(-5 * k, -3 * k, 2 * k, -9 * k, 8 * k, -8 * k);
  ctx.bezierCurveTo(6 * k, -1 * k, 1 * k, 5.5 * k, -6.5 * k, 7.5 * k);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-7.5 * k, 9 * k);
  ctx.lineTo(5 * k, -4.5 * k);
  ctx.stroke();
}

function drawAmbientIcon(
  ctx: CanvasRenderingContext2D,
  p: SideGutterParticle,
  rgb: string,
  isDark: boolean,
  stamps: BrandLeafStamps
) {
  const alpha = Math.min(0.78, p.opacity + p.highlightBoost * 0.24);
  const fillAlpha = alpha * (isDark ? 0.2 : 0.14);
  const deepFillAlpha = alpha * (isDark ? 0.34 : 0.24);
  const s = p.size;
  const hoverScale = 1 + p.highlightBoost * 0.14;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.scale(hoverScale, hoverScale);
  ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
  ctx.fillStyle = `rgba(${rgb}, ${fillAlpha.toFixed(3)})`;
  ctx.lineWidth = p.side === 'center-bg' ? 1.15 : s >= 23 ? 1.55 : 1.35;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (p.kind === 'brand-leaf') {
    const stamp = isDark ? stamps.dark : stamps.light;
    if (stamp && stamp.complete && stamp.naturalWidth > 0) {
      ctx.globalAlpha = Math.min(0.86, alpha * (isDark ? 1.15 : 1.05));
      const drawSize = s * 1.16;
      ctx.drawImage(stamp, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
    } else {
      drawVectorLeafFallback(ctx, s);
    }
    ctx.restore();
    return;
  }

  if (p.kind === 'flutter') {
    // Two-tone Flutter wing chevron with deeper shaded underside facet
    const k = s / 22;

    // Upper light wing
    ctx.beginPath();
    ctx.moveTo(2.1 * k, -10 * k);
    ctx.lineTo(-8.2 * k, 0.2 * k);
    ctx.lineTo(-5.0 * k, 3.4 * k);
    ctx.lineTo(8.2 * k, -10 * k);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lower folded shadow triangle
    ctx.save();
    ctx.fillStyle = `rgba(${rgb}, ${deepFillAlpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(2.1 * k, -0.6 * k);
    ctx.lineTo(-3.4 * k, 4.9 * k);
    ctx.lineTo(2.1 * k, 10 * k);
    ctx.lineTo(8.2 * k, 10 * k);
    ctx.lineTo(2.9 * k, 4.7 * k);
    ctx.lineTo(8.2 * k, -0.6 * k);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (p.kind === 'phone') {
    // Sleek rounded smartphone frame + screen card + bottom home bar
    const w = s * 0.62;
    const h = s * 1.06;
    const r = Math.max(2.6, s * 0.15);

    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, r);
    ctx.fill();
    ctx.stroke();

    // Dynamic Island pill
    ctx.beginPath();
    ctx.moveTo(-w * 0.18, -h / 2 + s * 0.13);
    ctx.lineTo(w * 0.18, -h / 2 + s * 0.13);
    ctx.stroke();

    // App screen card + bottom navigation bar inside screen
    ctx.save();
    ctx.globalAlpha = 0.78;
    ctx.fillStyle = `rgba(${rgb}, ${deepFillAlpha.toFixed(3)})`;
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.roundRect(-w * 0.3, -h * 0.2, w * 0.6, h * 0.38, 1.8);
    ctx.fill();
    ctx.stroke();

    // Home indicator bar
    ctx.beginPath();
    ctx.moveTo(-w * 0.22, h / 2 - s * 0.12);
    ctx.lineTo(w * 0.22, h / 2 - s * 0.12);
    ctx.stroke();
    ctx.restore();
  } else if (p.kind === 'dart') {
    // Dual-facet geometric Dart kite prism
    const k = s / 22;

    // Upper left facet
    ctx.beginPath();
    ctx.moveTo(-2.5 * k, -8.8 * k);
    ctx.lineTo(6.6 * k, -4.8 * k);
    ctx.lineTo(4.2 * k, 4.4 * k);
    ctx.lineTo(-8.2 * k, 2.2 * k);
    ctx.lineTo(-8.2 * k, -3.2 * k);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lower folded wing facet
    ctx.save();
    ctx.fillStyle = `rgba(${rgb}, ${deepFillAlpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(6.6 * k, -4.8 * k);
    ctx.lineTo(8.8 * k, 3.2 * k);
    ctx.lineTo(3.6 * k, 8.6 * k);
    ctx.lineTo(-3.2 * k, 8.6 * k);
    ctx.lineTo(-8.2 * k, 2.2 * k);
    ctx.lineTo(4.2 * k, 4.4 * k);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (p.kind === 'code-tag') {
    // Crisp < /> developer chevron brackets
    const k = s / 22;
    ctx.beginPath();
    ctx.moveTo(-4.6 * k, -5 * k);
    ctx.lineTo(-9.4 * k, 0);
    ctx.lineTo(-4.6 * k, 5 * k);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(2.1 * k, -6.5 * k);
    ctx.lineTo(-2.1 * k, 6.5 * k);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(4.6 * k, -5 * k);
    ctx.lineTo(9.4 * k, 0);
    ctx.lineTo(4.6 * k, 5 * k);
    ctx.stroke();
  } else if (p.kind === 'play-prism') {
    // Rounded Google Play store faceted prism (Revio live release homage)
    const k = s / 22;
    ctx.beginPath();
    ctx.moveTo(-6.8 * k, -8.2 * k);
    ctx.quadraticCurveTo(-7.2 * k, -8.8 * k, -6.0 * k, -8.2 * k);
    ctx.lineTo(8.2 * k, -0.4 * k);
    ctx.quadraticCurveTo(9.0 * k, 0, 8.2 * k, 0.4 * k);
    ctx.lineTo(-6.0 * k, 8.2 * k);
    ctx.quadraticCurveTo(-7.2 * k, 8.8 * k, -6.8 * k, 8.0 * k);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Faceted inner diagonal folds
    ctx.save();
    ctx.globalAlpha = 0.74;
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(-6.6 * k, -8.1 * k);
    ctx.lineTo(2.4 * k, 3.6 * k);
    ctx.moveTo(-6.6 * k, 8.1 * k);
    ctx.lineTo(2.4 * k, -3.6 * k);
    ctx.stroke();
    ctx.restore();
  } else {
    // Sleek stacked Clean Architecture / Flutter widget diamond layers
    const k = s / 22;
    ctx.save();
    ctx.fillStyle = `rgba(${rgb}, ${deepFillAlpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(0, -8.8 * k);
    ctx.lineTo(8 * k, -3.8 * k);
    ctx.lineTo(0, 1.2 * k);
    ctx.lineTo(-8 * k, -3.8 * k);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(-7.8 * k, 1.6 * k);
    ctx.lineTo(0, 6.2 * k);
    ctx.lineTo(7.8 * k, 1.6 * k);
    ctx.stroke();

    ctx.save();
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(-6.6 * k, 5.4 * k);
    ctx.lineTo(0, 9.4 * k);
    ctx.lineTo(6.6 * k, 5.4 * k);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

function measureContentGutterBounds(): GutterBounds {
  const vw = Math.max(320, window.innerWidth);
  const vh = Math.max(320, window.innerHeight);
  const docHeight = Math.max(
    vh,
    document.documentElement?.scrollHeight || 0,
    document.body?.scrollHeight || 0
  );

  const railEl = document.querySelector<HTMLElement>('[data-ambient-rail="true"]');
  if (railEl) {
    const rect = railEl.getBoundingClientRect();
    if (rect.width > 300) {
      return {
        viewportWidth: vw,
        viewportHeight: vh,
        documentHeight: docHeight,
        contentLeft: Math.max(0, Math.round(rect.left)),
        contentRight: Math.min(vw, Math.round(rect.right)),
        topSafeInset: 88,
        bottomSafeInset: 28,
      };
    }
  }

  // Symmetric fallback matching max-w-[1360px] with lg:px-12
  const innerWidth = Math.min(vw - 96, 1264);
  const sideMargin = Math.max(0, Math.round((vw - innerWidth) / 2));
  return {
    viewportWidth: vw,
    viewportHeight: vh,
    documentHeight: docHeight,
    contentLeft: sideMargin,
    contentRight: vw - sideMargin,
    topSafeInset: 88,
    bottomSafeInset: 28,
  };
}

export const GlobalAmbientDevIcons: React.FC = React.memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stamps: BrandLeafStamps = { dark: null, light: null };
    loadBrandLeafStamps(stamps);

    let bounds: GutterBounds = measureContentGutterBounds();
    let zones: GutterZones = computeGutterZones(bounds);
    let particles: SideGutterParticle[] = createSideGutterParticles(bounds);

    let scrollY = window.scrollY || 0;
    let pointerX: number | null = null;
    let pointerY: number | null = null;
    let isDark = document.documentElement.classList.contains('dark');
    let rafId = 0;

    const syncCanvasLayout = (forceRebuild = false) => {
      const next = measureContentGutterBounds();
      const horizontalChanged =
        next.viewportWidth !== bounds.viewportWidth ||
        next.viewportHeight !== bounds.viewportHeight ||
        Math.abs(next.contentLeft - bounds.contentLeft) > 4 ||
        Math.abs(next.contentRight - bounds.contentRight) > 4;
      const majorDocShift = Math.abs(next.documentHeight - bounds.documentHeight) > 180;

      bounds = next;
      zones = computeGutterZones(bounds);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.floor(bounds.viewportWidth * dpr);
      const targetH = Math.floor(bounds.viewportHeight * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        canvas.style.width = `${bounds.viewportWidth}px`;
        canvas.style.height = `${bounds.viewportHeight}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (forceRebuild || horizontalChanged || majorDocShift) {
        particles = createSideGutterParticles(bounds);
      }
    };

    syncCanvasLayout(true);

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasLayout(false);
    });
    resizeObserver.observe(document.documentElement);
    if (document.body) resizeObserver.observe(document.body);
    const railEl = document.querySelector<HTMLElement>('[data-ambient-rail="true"]');
    if (railEl) resizeObserver.observe(railEl);

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const handleResize = () => {
      syncCanvasLayout(false);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const handlePointerLeave = () => {
      pointerX = null;
      pointerY = null;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave, { passive: true });

    let lastFrameTs = 0;
    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (document.hidden) return;
      if (now - lastFrameTs < 32) return;
      lastFrameTs = now;

      ctx.clearRect(0, 0, bounds.viewportWidth, bounds.viewportHeight);
      if (particles.length === 0) return;

      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const visible = stepSideGutterParticle(
          p,
          bounds,
          zones,
          scrollY,
          pointerX,
          pointerY
        );
        if (!visible) continue;
        drawAmbientIcon(ctx, p, palette[p.colorIndex], isDark, stamps);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      data-testid="global-ambient-dev-icons"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
});

GlobalAmbientDevIcons.displayName = 'GlobalAmbientDevIcons';
