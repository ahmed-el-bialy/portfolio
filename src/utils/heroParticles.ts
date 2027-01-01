export type AmbientIconKind =
  | 'brand-leaf'
  | 'phone'
  | 'flutter'
  | 'dart'
  | 'clean-arch'
  | 'bloc'
  | 'cubit'
  | 'hive'
  | 'dio'
  | 'retrofit'
  | 'firebase'
  | 'supabase'
  | 'sqlite'
  | 'sharedprefs'
  | 'restapi'
  | 'python'
  | 'cpp'
  | 'tensorflow'
  | 'ai'
  | 'git'
  | 'github'
  | 'android-studio'
  | 'vscode'
  | 'postman'
  | 'figma'
  | 'google-play';

export type ParticleZoneSide = 'left' | 'right';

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

export const ALL_TECH_STACK_AMBIENT_KINDS: readonly AmbientIconKind[] = [
  'flutter',
  'dart',
  'clean-arch',
  'bloc',
  'cubit',
  'hive',
  'dio',
  'retrofit',
  'firebase',
  'supabase',
  'sqlite',
  'sharedprefs',
  'restapi',
  'python',
  'cpp',
  'tensorflow',
  'ai',
  'git',
  'github',
  'android-studio',
  'vscode',
  'postman',
  'figma',
  'google-play',
] as const;

const SECTION_TOP_KINDS: readonly AmbientIconKind[] = [
  'brand-leaf',
  'flutter',
  'dart',
  'phone',
  'clean-arch',
  'bloc',
  'cubit',
  'hive',
  'google-play',
  'figma',
  'firebase',
  'vscode',
];

const SECTION_MID_KINDS: readonly AmbientIconKind[] = [
  'flutter',
  'dart',
  'hive',
  'dio',
  'retrofit',
  'firebase',
  'supabase',
  'sqlite',
  'sharedprefs',
  'restapi',
  'bloc',
  'cubit',
  'clean-arch',
  'vscode',
  'android-studio',
  'postman',
  'figma',
  'git',
  'phone',
];

const SECTION_LOW_KINDS: readonly AmbientIconKind[] = [
  'brand-leaf',
  'python',
  'cpp',
  'tensorflow',
  'ai',
  'git',
  'github',
  'android-studio',
  'vscode',
  'postman',
  'google-play',
  'supabase',
  'sqlite',
  'sharedprefs',
  'restapi',
  'flutter',
  'phone',
];

const MIN_USABLE_GUTTER_PX = 40;
const VIEWPORT_EDGE_CLEARANCE = 6;
const CARD_RAIL_CLEARANCE = 10;

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Computes strictly non-overlapping outer left & right side gutters outside central cards.
 * Returns null corridors whenever side space is too narrow (e.g. mobile/narrow tablets),
 * guaranteeing floating icons never enter central content.
 */
export function computeGutterZones(bounds: GutterBounds): GutterZones {
  const { viewportWidth, contentLeft, contentRight } = bounds;

  const leftUsable = contentLeft - VIEWPORT_EDGE_CLEARANCE - CARD_RAIL_CLEARANCE;
  const rightRaw = viewportWidth - contentRight;
  const rightUsable = rightRaw - VIEWPORT_EDGE_CLEARANCE - CARD_RAIL_CLEARANCE;

  const left: GutterCorridor | null =
    contentLeft >= MIN_USABLE_GUTTER_PX && leftUsable >= 22
      ? {
          minX: VIEWPORT_EDGE_CLEARANCE,
          maxX: contentLeft - CARD_RAIL_CLEARANCE,
          width: leftUsable,
        }
      : null;

  const right: GutterCorridor | null =
    rightRaw >= MIN_USABLE_GUTTER_PX && rightUsable >= 22
      ? {
          minX: contentRight + CARD_RAIL_CLEARANCE,
          maxX: viewportWidth - VIEWPORT_EDGE_CLEARANCE,
          width: rightUsable,
        }
      : null;

  const widths: number[] = [];
  if (left) widths.push(left.width);
  if (right) widths.push(right.width);

  return {
    left,
    right,
    effectiveGutterWidth: widths.length > 0 ? Math.min(...widths) : 0,
  };
}

function resolveLaneSpacingForGutterWidth(gutterWidth: number): number {
  if (gutterWidth >= 105) return 116; // Wide monitors (1536px–1920px+): generous ~7–9 per side/screen
  if (gutterWidth >= 54) return 146;  // Standard laptops (1440px): lively ~6–7 per side/screen
  return 205;                         // Compact laptops (1280px–1366px): clean ~4–5 per side/screen
}

/**
 * Spawns buoyant, section-paced icons using the full Tech Stack icon catalog + Brand Leaf + Mobile,
 * strictly confined inside available outer side gutters and scaled proportionally to available space.
 */
export function createSideGutterParticles(
  bounds: GutterBounds
): SideGutterParticle[] {
  const zones = computeGutterZones(bounds);
  if (!zones.left && !zones.right) return [];

  const topSafe = bounds.topSafeInset ?? 88;
  const docHeight = Math.max(
    bounds.viewportHeight,
    bounds.documentHeight || bounds.viewportHeight
  );
  const scrollSpan = Math.max(400, docHeight - topSafe - 72);
  const particles: SideGutterParticle[] = [];

  const sides: Array<{ side: ParticleZoneSide; corridor: GutterCorridor }> = [];
  if (zones.left) sides.push({ side: 'left', corridor: zones.left });
  if (zones.right) sides.push({ side: 'right', corridor: zones.right });

  let topCursor = 0;
  let midCursor = 0;
  let lowCursor = 0;

  const pickNextKind = (normalizedY: number): AmbientIconKind => {
    if (normalizedY < 0.34) {
      return SECTION_TOP_KINDS[topCursor++ % SECTION_TOP_KINDS.length];
    }
    if (normalizedY < 0.72) {
      return SECTION_MID_KINDS[midCursor++ % SECTION_MID_KINDS.length];
    }
    return SECTION_LOW_KINDS[lowCursor++ % SECTION_LOW_KINDS.length];
  };

  for (let sideIdx = 0; sideIdx < sides.length; sideIdx++) {
    const { side, corridor } = sides[sideIdx];
    const minSize = corridor.width < 46 ? 16 : corridor.width < 68 ? 19 : 21;
    const maxSize = Math.min(
      28,
      Math.max(minSize + 3, Math.round(corridor.width * 0.38))
    );

    const laneSpacingPx = resolveLaneSpacingForGutterWidth(corridor.width);
    const perSideCount = Math.max(5, Math.min(54, Math.round(scrollSpan / laneSpacingPx)));
    const laneHeight = scrollSpan / perSideCount;

    for (let i = 0; i < perSideCount; i++) {
      const seed = sideIdx * 1000 + i + 1;
      const rx = pseudoRandom(seed * 3 + 1);
      const ry = pseudoRandom(seed * 3 + 2);
      const rs = pseudoRandom(seed * 3 + 3);
      const ra = pseudoRandom(seed * 5 + 4);

      const size = Math.round(minSize + rs * (maxSize - minSize));
      const halfExtent = size * 0.66;

      // Safe horizontal bounds keeping rotating/hovering icon outside viewport edge & card borders
      const safeMinX = Math.min(
        (corridor.minX + corridor.maxX) / 2,
        corridor.minX + halfExtent
      );
      const safeMaxX = Math.max(
        (corridor.minX + corridor.maxX) / 2,
        corridor.maxX - halfExtent
      );
      const usableSpanX = Math.max(0, safeMaxX - safeMinX);

      // Dedicated floating headroom so buoyant horizontal drift stays naturally inside gutter
      const orbitAmpX = Math.max(3, Math.min(24, usableSpanX * 0.42));
      const anchorMinX = Math.min((safeMinX + safeMaxX) / 2, safeMinX + orbitAmpX * 0.65);
      const anchorMaxX = Math.max((safeMinX + safeMaxX) / 2, safeMaxX - orbitAmpX * 0.65);

      // When gutter is wide enough (>= 96px), alternate inner/outer sub-lanes for depth
      const laneBias =
        corridor.width >= 96 ? (i % 2 === 0 ? 0.22 + rx * 0.32 : 0.48 + rx * 0.34) : rx;
      const anchorX = anchorMinX + laneBias * Math.max(0, anchorMaxX - anchorMinX);

      // Asymmetric stagger between left and right sides (+0.45 lane offset on right)
      const staggerOffset = sideIdx === 1 ? laneHeight * 0.45 : 0;
      const anchorY =
        topSafe + staggerOffset + i * laneHeight + (0.14 + ry * 0.64) * laneHeight;
      const normalizedY = Math.min(1, Math.max(0, (anchorY - topSafe) / scrollSpan));
      const baseRotation = (ra - 0.5) * 0.32;
      const baseOpacity = 0.35 + rs * 0.16;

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
        orbitAmpX,
        orbitAmpY: 16 + rs * 16,
        swayAmp: 0.17 + rs * 0.14,
        orbitSpeed: 0.026 + rs * 0.018,
        parallaxFactor: 0.85 + rs * 0.09,
        baseOpacity,
        opacity: baseOpacity,
        highlightBoost: 0,
        colorIndex: ((i + sideIdx) % 3) as 0 | 1 | 2,
        kind: pickNextKind(normalizedY),
        phase: ra * Math.PI * 2,
      });
    }
  }

  return particles;
}

/**
 * Advances buoyant compound floating motion, scroll-synchronized section parallax, smooth
 * spring cursor repulsion, and strict outer-gutter clamping (zero central content overlap).
 */
export function stepSideGutterParticle(
  p: SideGutterParticle,
  bounds: GutterBounds,
  zones: GutterZones,
  scrollY: number,
  pointerX: number | null,
  pointerY: number | null,
  dtScale = 1
): boolean {
  const corridor = p.side === 'left' ? zones.left : zones.right;
  if (!corridor) return false;

  const dt = Math.min(2.2, Math.max(0.25, dtScale));
  p.phase += p.orbitSpeed * dt;

  // Dual-harmonic buoyant Lissajous motion (gentle underwater / zero-G float feel)
  const orbitX =
    Math.sin(p.phase) * p.orbitAmpX * 0.72 +
    Math.cos(p.phase * 0.57 + 0.8) * p.orbitAmpX * 0.28;
  const orbitY =
    Math.sin(p.phase * 0.78 + 1.1) * p.orbitAmpY * 0.72 +
    Math.sin(p.phase * 1.45 - 0.5) * p.orbitAmpY * 0.28;

  // Smooth scroll-linked position across sections
  const projectedY = p.anchorY - scrollY * p.parallaxFactor + orbitY;

  // Skip offscreen icons
  if (projectedY < -56 || projectedY > bounds.viewportHeight + 56) {
    return false;
  }

  // Fluid cursor repulsion & proximity highlight
  let targetHighlight = 0;
  const baseScreenX = p.anchorX + orbitX;

  if (pointerX !== null && pointerY !== null) {
    const dx = baseScreenX + p.offsetX - pointerX;
    const dy = projectedY + p.offsetY - pointerY;
    const distSq = dx * dx + dy * dy;
    const influenceRadius = 136;
    if (distSq < influenceRadius * influenceRadius) {
      const dist = Math.sqrt(Math.max(1, distSq));
      const proximity = (influenceRadius - dist) / influenceRadius;
      targetHighlight = proximity;
      const push = proximity * 1.35 * dt;
      p.vx += (dx / dist) * push;
      p.vy += (dy / dist) * push;
    }
  }

  // Soft buoyant spring return with smooth glide damping
  const damping = Math.pow(0.89, dt);
  p.vx = (p.vx - p.offsetX * 0.028 * dt) * damping;
  p.vy = (p.vy - p.offsetY * 0.028 * dt) * damping;
  p.offsetX += p.vx * dt;
  p.offsetY += p.vy * dt;

  // Strict hard clamp inside side corridor so floating icons never encroach on cards or edge
  const halfExtent = p.size * 0.64;
  const minSafeX = Math.min((corridor.minX + corridor.maxX) / 2, corridor.minX + halfExtent);
  const maxSafeX = Math.max((corridor.minX + corridor.maxX) / 2, corridor.maxX - halfExtent);
  p.x = Math.max(minSafeX, Math.min(maxSafeX, baseScreenX + p.offsetX));
  p.y = projectedY + p.offsetY;

  p.rotation = p.baseRotation + Math.sin(p.phase * 0.85) * p.swayAmp;
  p.highlightBoost += (targetHighlight - p.highlightBoost) * Math.min(1, 0.16 * dt);

  // Soft edge fade near sticky navbar & bottom viewport border + gentle shimmer
  const topFade = Math.max(0, Math.min(1, (p.y - 52) / 52));
  const bottomFade = Math.max(
    0,
    Math.min(1, (bounds.viewportHeight - 8 - p.y) / 52)
  );
  const edgeFade = Math.min(topFade, bottomFade);
  const shimmer = 0.88 + 0.12 * Math.sin(p.phase * 1.35);
  p.opacity = p.baseOpacity * edgeFade * shimmer;

  return p.opacity > 0.01;
}
