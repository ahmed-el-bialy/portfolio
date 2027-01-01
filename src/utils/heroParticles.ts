export type AmbientIconKind =
  | 'phone'
  | 'flutter'
  | 'dart'
  | 'brand-leaf'
  | 'code-tag'
  | 'play-prism'
  | 'widget-layers';

export type ParticleZoneSide = 'left' | 'right' | 'center-bg';

export interface GutterBounds {
  viewportWidth: number;
  viewportHeight: number;
  documentHeight: number;
  contentLeft: number;
  contentRight: number;
  topSafeInset?: number;
  bottomSafeInset?: number;
}

export interface GutterCorridor {
  minX: number;
  maxX: number;
  width: number;
}

export interface GutterZones {
  left: GutterCorridor | null;
  right: GutterCorridor | null;
  center: GutterCorridor | null;
  effectiveGutterWidth: number;
}

export interface SideGutterParticle {
  /** Base horizontal anchor in viewport coordinates */
  anchorX: number;
  /** Base vertical anchor in document world coordinates (before scroll parallax) */
  anchorY: number;
  /** Current rendered horizontal position in viewport CSS px */
  x: number;
  /** Current rendered vertical position in viewport CSS px */
  y: number;
  /** Cursor deflection offset in px */
  offsetX: number;
  offsetY: number;
  vx: number;
  vy: number;
  side: ParticleZoneSide;
  size: number;
  rotation: number;
  baseRotation: number;
  orbitAmpX: number;
  orbitAmpY: number;
  swayAmp: number;
  orbitSpeed: number;
  parallaxFactor: number;
  baseOpacity: number;
  opacity: number;
  highlightBoost: number;
  colorIndex: 0 | 1 | 2;
  kind: AmbientIconKind;
  phase: number;
}

const SECTION_TOP_KINDS: readonly AmbientIconKind[] = [
  'brand-leaf',
  'flutter',
  'phone',
  'dart',
];

const SECTION_MID_KINDS: readonly AmbientIconKind[] = [
  'flutter',
  'code-tag',
  'play-prism',
  'widget-layers',
  'phone',
];

const SECTION_LOW_KINDS: readonly AmbientIconKind[] = [
  'brand-leaf',
  'phone',
  'dart',
  'flutter',
  'code-tag',
];

const MIN_USABLE_GUTTER_PX = 42;
const VIEWPORT_EDGE_CLEARANCE = 8;
const CARD_RAIL_CLEARANCE = 12;

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function pickSectionIconKind(normalizedDocY: number, slotIndex: number): AmbientIconKind {
  if (normalizedDocY < 0.34) {
    return SECTION_TOP_KINDS[slotIndex % SECTION_TOP_KINDS.length];
  }
  if (normalizedDocY < 0.72) {
    return SECTION_MID_KINDS[slotIndex % SECTION_MID_KINDS.length];
  }
  return SECTION_LOW_KINDS[slotIndex % SECTION_LOW_KINDS.length];
}

/**
 * Computes safe outer left & right gutters outside cards plus optional faint center-bg corridor.
 */
export function computeGutterZones(bounds: GutterBounds): GutterZones {
  const { viewportWidth, contentLeft, contentRight } = bounds;

  const leftUsable = contentLeft - VIEWPORT_EDGE_CLEARANCE - CARD_RAIL_CLEARANCE;
  const rightRaw = viewportWidth - contentRight;
  const rightUsable = rightRaw - VIEWPORT_EDGE_CLEARANCE - CARD_RAIL_CLEARANCE;

  const left: GutterCorridor | null =
    contentLeft >= MIN_USABLE_GUTTER_PX && leftUsable >= 24
      ? {
          minX: VIEWPORT_EDGE_CLEARANCE,
          maxX: contentLeft - CARD_RAIL_CLEARANCE,
          width: leftUsable,
        }
      : null;

  const right: GutterCorridor | null =
    rightRaw >= MIN_USABLE_GUTTER_PX && rightUsable >= 24
      ? {
          minX: contentRight + CARD_RAIL_CLEARANCE,
          maxX: viewportWidth - VIEWPORT_EDGE_CLEARANCE,
          width: rightUsable,
        }
      : null;

  const centerMinX = Math.max(VIEWPORT_EDGE_CLEARANCE + 8, contentLeft + 24);
  const centerMaxX = Math.min(viewportWidth - VIEWPORT_EDGE_CLEARANCE - 8, contentRight - 24);
  const center: GutterCorridor | null =
    centerMaxX - centerMinX >= 180
      ? {
          minX: centerMinX,
          maxX: centerMaxX,
          width: centerMaxX - centerMinX,
        }
      : null;

  const widths: number[] = [];
  if (left) widths.push(left.width);
  if (right) widths.push(right.width);

  return {
    left,
    right,
    center,
    effectiveGutterWidth: widths.length > 0 ? Math.min(...widths) : 0,
  };
}

/**
 * Spawns airy, section-paced domain icons distributed vertically across the entire
 * document height (so icons scroll & evolve naturally with sections instead of remaining
 * static along the screen frame).
 */
export function createSideGutterParticles(
  bounds: GutterBounds
): SideGutterParticle[] {
  const zones = computeGutterZones(bounds);
  const topSafe = bounds.topSafeInset ?? 96;
  const docHeight = Math.max(bounds.viewportHeight, bounds.documentHeight || bounds.viewportHeight);
  const scrollSpan = Math.max(400, docHeight - topSafe - 80);
  const particles: SideGutterParticle[] = [];

  // 1. Airy, asymmetrically staggered Side-Gutter Icons (~1 icon every ~255px per side => ~3-4 per viewport)
  if (zones.left || zones.right) {
    const minSize = zones.effectiveGutterWidth < 54 ? 17 : 20;
    const maxSize = Math.min(
      26,
      Math.max(minSize + 2, Math.round(zones.effectiveGutterWidth * 0.36))
    );
    const laneSpacingPx = 255;
    const perSideCount = Math.max(4, Math.min(28, Math.round(scrollSpan / laneSpacingPx)));

    const sides: Array<{ side: 'left' | 'right'; corridor: GutterCorridor }> = [];
    if (zones.left) sides.push({ side: 'left', corridor: zones.left });
    if (zones.right) sides.push({ side: 'right', corridor: zones.right });

    for (let sideIdx = 0; sideIdx < sides.length; sideIdx++) {
      const { side, corridor } = sides[sideIdx];
      const laneHeight = scrollSpan / perSideCount;

      for (let i = 0; i < perSideCount; i++) {
        const seed = sideIdx * 1000 + i + 1;
        const rx = pseudoRandom(seed * 3 + 1);
        const ry = pseudoRandom(seed * 3 + 2);
        const rs = pseudoRandom(seed * 3 + 3);
        const ra = pseudoRandom(seed * 5 + 4);

        const size = Math.round(minSize + rs * (maxSize - minSize));
        const halfExtent = size * 0.65;
        const orbitRoom = Math.max(3, Math.min(8, (corridor.width - size) * 0.25));
        const safeMinX = Math.min(
          (corridor.minX + corridor.maxX) / 2,
          corridor.minX + halfExtent + orbitRoom
        );
        const safeMaxX = Math.max(
          (corridor.minX + corridor.maxX) / 2,
          corridor.maxX - halfExtent - orbitRoom
        );

        // Asymmetric stagger between left and right sides (+0.45 lane offset on right)
        const staggerOffset = sideIdx === 1 ? laneHeight * 0.45 : 0;
        const anchorY =
          topSafe + staggerOffset + i * laneHeight + (0.18 + ry * 0.58) * laneHeight;
        const anchorX = safeMinX + rx * Math.max(0, safeMaxX - safeMinX);
        const normalizedY = Math.min(1, Math.max(0, (anchorY - topSafe) / scrollSpan));
        const baseRotation = (ra - 0.5) * 0.24;
        const baseOpacity = 0.27 + rs * 0.13;

        particles.push({
          anchorX,
          anchorY,
          x: anchorX,
          y: anchorY,
          offsetX: 0,
          offsetY: 0,
          vx: 0,
          vy: 0,
          side,
          size,
          rotation: baseRotation,
          baseRotation,
          orbitAmpX: orbitRoom,
          orbitAmpY: 8 + rs * 7,
          swayAmp: 0.08 + rs * 0.09,
          orbitSpeed: 0.011 + rs * 0.008,
          parallaxFactor: 0.86 + rs * 0.08,
          baseOpacity,
          opacity: baseOpacity,
          highlightBoost: 0,
          colorIndex: ((i + sideIdx) % 3) as 0 | 1 | 2,
          kind: pickSectionIconKind(normalizedY, i + sideIdx * 2),
          phase: ra * Math.PI * 2,
        });
      }
    }
  }

  // 2. Sparse, ultra-subtle Center Background Depth Icons behind section gaps & narrower blocks
  if (zones.center) {
    const centerLanePx = bounds.viewportWidth < 768 ? 440 : 380;
    const centerCount = Math.max(3, Math.min(16, Math.round(scrollSpan / centerLanePx)));
    const laneHeight = scrollSpan / centerCount;

    for (let i = 0; i < centerCount; i++) {
      const seed = 5000 + i + 1;
      const rx = pseudoRandom(seed * 3 + 1);
      const ry = pseudoRandom(seed * 3 + 2);
      const rs = pseudoRandom(seed * 3 + 3);
      const ra = pseudoRandom(seed * 5 + 4);

      const size = Math.round(17 + rs * 5);
      const halfExtent = size * 0.65;
      const safeMinX = zones.center.minX + halfExtent;
      const safeMaxX = Math.max(safeMinX, zones.center.maxX - halfExtent);
      const anchorY = topSafe + i * laneHeight + (0.2 + ry * 0.6) * laneHeight;
      const normalizedY = Math.min(1, Math.max(0, (anchorY - topSafe) / scrollSpan));
      const baseOpacity = 0.09 + rs * 0.05;

      particles.push({
        anchorX: safeMinX + rx * (safeMaxX - safeMinX),
        anchorY,
        x: safeMinX + rx * (safeMaxX - safeMinX),
        y: anchorY,
        offsetX: 0,
        offsetY: 0,
        vx: 0,
        vy: 0,
        side: 'center-bg',
        size,
        rotation: (ra - 0.5) * 0.2,
        baseRotation: (ra - 0.5) * 0.2,
        orbitAmpX: 6,
        orbitAmpY: 8,
        swayAmp: 0.06,
        orbitSpeed: 0.009 + rs * 0.006,
        parallaxFactor: 0.78 + rs * 0.06,
        baseOpacity,
        opacity: baseOpacity,
        highlightBoost: 0,
        colorIndex: (i % 3) as 0 | 1 | 2,
        kind: pickSectionIconKind(normalizedY, i + 1),
        phase: ra * Math.PI * 2,
      });
    }
  }

  return particles;
}

/**
 * Advances organic Lissajous float, scroll-synchronized section parallax, smooth spring
 * cursor deflection, and soft vertical edge fade so icons appear naturally per section.
 */
export function stepSideGutterParticle(
  p: SideGutterParticle,
  bounds: GutterBounds,
  zones: GutterZones,
  scrollY: number,
  pointerX: number | null,
  pointerY: number | null
): boolean {
  const corridor =
    p.side === 'left' ? zones.left : p.side === 'right' ? zones.right : zones.center;
  if (!corridor) return false;

  p.phase += p.orbitSpeed;

  // Smooth figure-8 Lissajous orbit around world anchor
  const orbitX = Math.sin(p.phase) * p.orbitAmpX;
  const orbitY = Math.sin(p.phase * 0.72 + 1.1) * p.orbitAmpY;

  // Smooth scroll-linked position (moves across viewport as sections scroll past!)
  const projectedY = p.anchorY - scrollY * p.parallaxFactor + orbitY;

  // Skip drawing if well outside current viewport
  if (projectedY < -48 || projectedY > bounds.viewportHeight + 48) {
    return false;
  }

  // Smooth spring cursor deflection & proximity highlight
  let targetHighlight = 0;
  const baseScreenX = p.anchorX + orbitX;

  if (pointerX !== null && pointerY !== null) {
    const dx = baseScreenX + p.offsetX - pointerX;
    const dy = projectedY + p.offsetY - pointerY;
    const distSq = dx * dx + dy * dy;
    const influenceRadius = p.side === 'center-bg' ? 90 : 120;
    if (distSq < influenceRadius * influenceRadius) {
      const dist = Math.sqrt(Math.max(1, distSq));
      const proximity = (influenceRadius - dist) / influenceRadius;
      targetHighlight = p.side === 'center-bg' ? proximity * 0.28 : proximity;
      const push = proximity * (p.side === 'center-bg' ? 0.45 : 0.95);
      p.vx += (dx / dist) * push;
      p.vy += (dy / dist) * push;
    }
  }

  // Spring back cleanly to home orbit anchor
  p.vx = (p.vx - p.offsetX * 0.04) * 0.84;
  p.vy = (p.vy - p.offsetY * 0.04) * 0.84;
  p.offsetX += p.vx;
  p.offsetY += p.vy;

  const halfExtent = p.size * 0.58;
  const minSafeX = corridor.minX + halfExtent;
  const maxSafeX = Math.max(minSafeX, corridor.maxX - halfExtent);
  p.x = Math.max(minSafeX, Math.min(maxSafeX, baseScreenX + p.offsetX));
  p.y = projectedY + p.offsetY;

  p.rotation = p.baseRotation + Math.sin(p.phase * 0.85) * p.swayAmp;
  p.highlightBoost += (targetHighlight - p.highlightBoost) * 0.14;

  // Soft fade near navbar top and bottom viewport edge + subtle breathing shimmer
  const topFade = Math.max(0, Math.min(1, (p.y - 54) / 48));
  const bottomFade = Math.max(
    0,
    Math.min(1, (bounds.viewportHeight - 10 - p.y) / 48)
  );
  const edgeFade = Math.min(topFade, bottomFade);
  const shimmer = 0.9 + 0.1 * Math.sin(p.phase * 1.3);
  p.opacity = p.baseOpacity * edgeFade * shimmer;

  return p.opacity > 0.01;
}
