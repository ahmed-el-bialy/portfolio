import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  createHeroMobileParticles,
  HeroMobileParticle,
  stepHeroMobileParticle,
} from '../utils/heroParticles';

interface HeroMobileParticlesProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

const DARK_PALETTE = [
  '56, 189, 248', // Sky
  '2, 132, 255',  // Flutter Blue
  '16, 185, 129', // Emerald
] as const;

const LIGHT_PALETTE = [
  '3, 105, 161',  // Deep Sky
  '2, 132, 255',  // Flutter Blue
  '5, 150, 105',  // Emerald
] as const;

function drawParticleGlyph(
  ctx: CanvasRenderingContext2D,
  p: HeroMobileParticle,
  rgb: string
) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.strokeStyle = `rgba(${rgb}, ${p.opacity})`;
  ctx.fillStyle = `rgba(${rgb}, ${p.opacity * 0.65})`;
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const s = p.size;

  if (p.kind === 'device') {
    // Micro mobile wireframe outline with top speaker notch
    const w = s * 0.85;
    const h = s * 1.38;
    const r = 2;
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, r);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-w * 0.22, -h / 2 + 2.2);
    ctx.lineTo(w * 0.22, -h / 2 + 2.2);
    ctx.stroke();
  } else if (p.kind === 'diamond') {
    // Clean Flutter-inspired diamond prism
    const d = s * 0.62;
    ctx.beginPath();
    ctx.moveTo(0, -d);
    ctx.lineTo(d, 0);
    ctx.lineTo(0, d);
    ctx.lineTo(-d, 0);
    ctx.closePath();
    ctx.stroke();
  } else if (p.kind === 'bracket') {
    // Minimalist code chevron pair < >
    const b = s * 0.45;
    ctx.beginPath();
    ctx.moveTo(-b * 0.45, -b * 0.65);
    ctx.lineTo(-b, 0);
    ctx.lineTo(-b * 0.45, b * 0.65);
    ctx.moveTo(b * 0.45, -b * 0.65);
    ctx.lineTo(b, 0);
    ctx.lineTo(b * 0.45, b * 0.65);
    ctx.stroke();
  } else {
    // Widget tree node ring + core dot
    const r = s * 0.44;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export const HeroMobileParticles: React.FC<HeroMobileParticlesProps> = React.memo(
  ({ containerRef }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
      if (prefersReducedMotion) return;
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let width = container.clientWidth || window.innerWidth;
      let height = container.clientHeight || 720;
      let rectCache = container.getBoundingClientRect();
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      let particles = createHeroMobileParticles(
        width,
        height,
        width < 768
      );

      let pointerX: number | null = null;
      let pointerY: number | null = null;
      let isInViewport = true;
      let isDark = document.documentElement.classList.contains('dark');
      let rafId = 0;

      const resizeCanvas = () => {
        rectCache = container.getBoundingClientRect();
        width = Math.max(320, Math.round(rectCache.width));
        height = Math.max(320, Math.round(rectCache.height));
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        particles = createHeroMobileParticles(width, height, width < 768);
      };

      resizeCanvas();

      const themeObserver = new MutationObserver(() => {
        isDark = document.documentElement.classList.contains('dark');
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class'],
      });

      const resizeObserver = new ResizeObserver(() => {
        resizeCanvas();
      });
      resizeObserver.observe(container);

      const intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          isInViewport = entry ? entry.isIntersecting : true;
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(container);

      const handlePointerMove = (e: PointerEvent) => {
        pointerX = e.clientX - rectCache.left;
        pointerY = e.clientY - rectCache.top;
      };

      const handlePointerLeave = () => {
        pointerX = null;
        pointerY = null;
      };

      const handleScroll = () => {
        rectCache = container.getBoundingClientRect();
      };

      container.addEventListener('pointermove', handlePointerMove, { passive: true });
      container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
      window.addEventListener('scroll', handleScroll, { passive: true });

      let lastFrameTs = 0;
      const renderFrame = (now: number) => {
        rafId = window.requestAnimationFrame(renderFrame);
        if (!isInViewport || document.hidden) return;
        if (now - lastFrameTs < 32) return;
        lastFrameTs = now;

        ctx.clearRect(0, 0, width, height);
        const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
        const linkBaseOpacity = isDark ? 0.16 : 0.12;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          stepHeroMobileParticle(p, width, height, pointerX, pointerY);
          const rgb = palette[p.colorIndex];
          drawParticleGlyph(ctx, p, rgb);

          // Draw subtle reactive hairline blueprint links near pointer
          if (pointerX !== null && pointerY !== null) {
            const dx = p.x - pointerX;
            const dy = p.y - pointerY;
            const distSq = dx * dx + dy * dy;
            if (distSq < 135 * 135) {
              const alpha = (1 - Math.sqrt(distSq) / 135) * linkBaseOpacity;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(pointerX, pointerY);
              ctx.strokeStyle = `rgba(${palette[1]}, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      };

      rafId = window.requestAnimationFrame(renderFrame);

      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        themeObserver.disconnect();
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        container.removeEventListener('pointermove', handlePointerMove);
        container.removeEventListener('pointerleave', handlePointerLeave);
        window.removeEventListener('scroll', handleScroll);
      };
    }, [containerRef, prefersReducedMotion]);

    if (prefersReducedMotion) return null;

    return (
      <canvas
        ref={canvasRef}
        data-testid="hero-mobile-particles"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
      />
    );
  }
);

HeroMobileParticles.displayName = 'HeroMobileParticles';
