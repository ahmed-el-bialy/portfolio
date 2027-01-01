export type MobileParticleKind = 'device' | 'diamond' | 'bracket' | 'node';

export interface HeroMobileParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  size: number;
  rotation: number;
  vRot: number;
  opacity: number;
  colorIndex: 0 | 1 | 2;
  kind: MobileParticleKind;
}

const PARTICLE_KINDS: readonly MobileParticleKind[] = [
  'device',
  'diamond',
  'bracket',
  'node',
];

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Generates subtle, evenly distributed Flutter & mobile-app-themed geometric particles
 * for the Hero background canvas.
 */
export function createHeroMobileParticles(
  width: number,
  height: number,
  isCompactViewport: boolean
): HeroMobileParticle[] {
  const safeW = Math.max(320, width);
  const safeH = Math.max(320, height);
  const count = isCompactViewport ? 18 : 34;
  const particles: HeroMobileParticle[] = [];

  for (let i = 0; i < count; i++) {
    const rx = pseudoRandom(i * 3 + 1);
    const ry = pseudoRandom(i * 3 + 2);
    const rs = pseudoRandom(i * 3 + 3);
    const ra = pseudoRandom(i * 5 + 4);

    const angle = ra * Math.PI * 2;
    const speed = 0.14 + rs * 0.22;
    const baseVx = Math.cos(angle) * speed;
    const baseVy = Math.sin(angle) * speed;

    particles.push({
      x: rx * safeW,
      y: ry * safeH,
      vx: baseVx,
      vy: baseVy,
      baseVx,
      baseVy,
      size: 7 + Math.floor(rs * 6),
      rotation: ra * Math.PI * 2,
      vRot: (rs - 0.5) * 0.008,
      opacity: 0.24 + rs * 0.18,
      colorIndex: (i % 3) as 0 | 1 | 2,
      kind: PARTICLE_KINDS[i % PARTICLE_KINDS.length],
    });
  }

  return particles;
}

/**
 * Advances a single particle one frame with gentle pointer repulsion and boundary wrapping.
 */
export function stepHeroMobileParticle(
  p: HeroMobileParticle,
  width: number,
  height: number,
  pointerX: number | null,
  pointerY: number | null
): void {
  if (pointerX !== null && pointerY !== null) {
    const dx = p.x - pointerX;
    const dy = p.y - pointerY;
    const distSq = dx * dx + dy * dy;
    const influenceRadius = 150;
    if (distSq > 1 && distSq < influenceRadius * influenceRadius) {
      const dist = Math.sqrt(distSq);
      const force = ((influenceRadius - dist) / influenceRadius) * 0.075;
      p.vx += (dx / dist) * force;
      p.vy += (dy / dist) * force;
    }
  }

  // Softly relax velocity back toward calm ambient drift
  p.vx += (p.baseVx - p.vx) * 0.03;
  p.vy += (p.baseVy - p.vy) * 0.03;

  p.x += p.vx;
  p.y += p.vy;
  p.rotation += p.vRot;

  const pad = 24;
  if (p.x < -pad) p.x = width + pad;
  else if (p.x > width + pad) p.x = -pad;

  if (p.y < -pad) p.y = height + pad;
  else if (p.y > height + pad) p.y = -pad;
}
