import React, { useEffect, useRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { useReducedMotion } from 'framer-motion';
import {
  AmbientIconKind,
  computeGutterZones,
  createSideGutterParticles,
  GutterBounds,
  GutterZones,
  SideGutterParticle,
  stepSideGutterParticle,
} from '../utils/heroParticles';
import { loadThemeInkAssets } from './BrandLogoMark';
import {
  AiLogo,
  AndroidStudioLogo,
  BlocLogo,
  CleanArchLogo,
  CppLogo,
  CubitLogo,
  DartLogo,
  DioLogo,
  FigmaLogo,
  FirebaseLogo,
  FlutterLogo,
  GitHubLogo,
  GitLogo,
  GooglePlayLogo,
  HiveLogo,
  PostmanLogo,
  PythonLogo,
  RestApiLogo,
  RetrofitLogo,
  SharedPrefsLogo,
  SQLiteLogo,
  SupabaseLogo,
  TensorFlowLogo,
  VSCodeLogo,
} from './TechLogos';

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

interface AmbientSpriteCache {
  darkLeaf: HTMLImageElement | null;
  lightLeaf: HTMLImageElement | null;
  githubDark: HTMLImageElement | null;
  githubLight: HTMLImageElement | null;
  techSprites: Partial<Record<AmbientIconKind, HTMLImageElement>>;
}

function svgElementToImage(
  element: React.ReactElement,
  replaceCurrentColorHex?: string
): HTMLImageElement {
  let markup = renderToStaticMarkup(element);
  if (!markup.includes('xmlns=')) {
    markup = markup.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  }
  if (replaceCurrentColorHex) {
    markup = markup.replace(/currentColor/g, replaceCurrentColorHex);
  }
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
  return img;
}

function loadAmbientSprites(cache: AmbientSpriteCache): void {
  loadThemeInkAssets()
    .then((assets) => {
      const darkImg = new Image();
      darkImg.onload = () => {
        cache.darkLeaf = darkImg;
      };
      darkImg.src = assets.dark.primarySrc;

      const lightImg = new Image();
      lightImg.onload = () => {
        cache.lightLeaf = lightImg;
      };
      lightImg.src = assets.light.primarySrc;
    })
    .catch(() => {});

  const techComponents: Partial<Record<AmbientIconKind, React.ReactElement>> = {
    flutter: <FlutterLogo size={64} />,
    dart: <DartLogo size={64} />,
    'clean-arch': <CleanArchLogo size={64} />,
    bloc: <BlocLogo size={64} />,
    cubit: <CubitLogo size={64} />,
    hive: <HiveLogo size={64} />,
    dio: <DioLogo size={64} />,
    retrofit: <RetrofitLogo size={64} />,
    firebase: <FirebaseLogo size={64} />,
    supabase: <SupabaseLogo size={64} />,
    sqlite: <SQLiteLogo size={64} />,
    sharedprefs: <SharedPrefsLogo size={64} />,
    restapi: <RestApiLogo size={64} />,
    python: <PythonLogo size={64} />,
    cpp: <CppLogo size={64} />,
    tensorflow: <TensorFlowLogo size={64} />,
    ai: <AiLogo size={64} />,
    git: <GitLogo size={64} />,
    'android-studio': <AndroidStudioLogo size={64} />,
    vscode: <VSCodeLogo size={64} />,
    postman: <PostmanLogo size={64} />,
    figma: <FigmaLogo size={64} />,
    'google-play': <GooglePlayLogo size={64} />,
  };

  for (const [kind, el] of Object.entries(techComponents)) {
    if (!el) continue;
    cache.techSprites[kind as AmbientIconKind] = svgElementToImage(el);
  }

  cache.githubDark = svgElementToImage(<GitHubLogo size={64} />, '#cbd5e1');
  cache.githubLight = svgElementToImage(<GitHubLogo size={64} />, '#334155');
}

function drawPhoneIcon(
  ctx: CanvasRenderingContext2D,
  s: number,
  rgb: string,
  deepFillAlpha: number
) {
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

  // App screen card + home indicator bar
  ctx.save();
  ctx.globalAlpha = 0.8;
  ctx.fillStyle = `rgba(${rgb}, ${deepFillAlpha.toFixed(3)})`;
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.roundRect(-w * 0.3, -h * 0.2, w * 0.6, h * 0.38, 1.8);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-w * 0.22, h / 2 - s * 0.12);
  ctx.lineTo(w * 0.22, h / 2 - s * 0.12);
  ctx.stroke();
  ctx.restore();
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

function drawFallbackTechGlyph(
  ctx: CanvasRenderingContext2D,
  s: number
) {
  const k = s / 22;
  ctx.beginPath();
  ctx.moveTo(-4.6 * k, -5 * k);
  ctx.lineTo(-9.4 * k, 0);
  ctx.lineTo(-4.6 * k, 5 * k);
  ctx.moveTo(2.1 * k, -6.5 * k);
  ctx.lineTo(-2.1 * k, 6.5 * k);
  ctx.moveTo(4.6 * k, -5 * k);
  ctx.lineTo(9.4 * k, 0);
  ctx.lineTo(4.6 * k, 5 * k);
  ctx.stroke();
}

function drawAmbientIcon(
  ctx: CanvasRenderingContext2D,
  p: SideGutterParticle,
  rgb: string,
  isDark: boolean,
  sprites: AmbientSpriteCache
) {
  const alpha = Math.min(0.84, p.opacity + p.highlightBoost * 0.28);
  const fillAlpha = alpha * (isDark ? 0.2 : 0.14);
  const deepFillAlpha = alpha * (isDark ? 0.34 : 0.24);
  const s = p.size;
  const breatheScale = 1 + Math.sin(p.phase * 0.9) * 0.055;
  const totalScale = breatheScale + p.highlightBoost * 0.16;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.scale(totalScale, totalScale);

  if (p.kind === 'brand-leaf') {
    const stamp = isDark ? sprites.darkLeaf : sprites.lightLeaf;
    if (stamp && stamp.complete && stamp.naturalWidth > 0) {
      ctx.globalAlpha = Math.min(0.88, alpha * (isDark ? 1.15 : 1.05));
      const drawSize = s * 1.16;
      ctx.drawImage(stamp, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
    } else {
      ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.fillStyle = `rgba(${rgb}, ${fillAlpha.toFixed(3)})`;
      ctx.lineWidth = s >= 23 ? 1.55 : 1.35;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      drawVectorLeafFallback(ctx, s);
    }
    ctx.restore();
    return;
  }

  if (p.kind === 'phone') {
    ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
    ctx.fillStyle = `rgba(${rgb}, ${fillAlpha.toFixed(3)})`;
    ctx.lineWidth = s >= 23 ? 1.55 : 1.35;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    drawPhoneIcon(ctx, s, rgb, deepFillAlpha);
    ctx.restore();
    return;
  }

  const techImg =
    p.kind === 'github'
      ? isDark
        ? sprites.githubDark
        : sprites.githubLight
      : sprites.techSprites[p.kind];

  if (techImg && techImg.complete && techImg.naturalWidth > 0) {
    ctx.globalAlpha = Math.min(0.88, alpha * (isDark ? 1.08 : 0.96));
    const drawSize = s * 1.06;
    ctx.drawImage(techImg, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
    ctx.restore();
    return;
  }

  ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
  ctx.fillStyle = `rgba(${rgb}, ${fillAlpha.toFixed(3)})`;
  ctx.lineWidth = s >= 23 ? 1.55 : 1.35;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  drawFallbackTechGlyph(ctx, s);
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

    const sprites: AmbientSpriteCache = {
      darkLeaf: null,
      lightLeaf: null,
      githubDark: null,
      githubLight: null,
      techSprites: {},
    };
    loadAmbientSprites(sprites);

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
      const elapsed = lastFrameTs === 0 ? 16.6 : now - lastFrameTs;
      if (elapsed < 15) return;
      lastFrameTs = now;
      const dtScale = Math.min(2.0, Math.max(0.25, elapsed / 33.333));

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
          pointerY,
          dtScale
        );
        if (!visible) continue;
        drawAmbientIcon(ctx, p, palette[p.colorIndex], isDark, sprites);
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
