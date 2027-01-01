export interface GlassShardSpec {
  id: number;
  polygon: string;
  cxPct: number;
  cyPct: number;
  dx: number;
  dy: number;
  rotate: number;
  delay: number;
  duration: number;
  glintAngle: number;
}

export interface GlassSplinterSpec {
  id: number;
  xPct: number;
  yPct: number;
  size: number;
  dx: number;
  dy: number;
  rotate: number;
  delay: number;
  duration: number;
  color: string;
  clipPath: string;
}

export interface GlassCrackSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface PortraitSnapToggleResult {
  nextRevealed: boolean;
  shouldDissolve: boolean;
  triggerCinema: boolean;
}

export const AUTO_REVERT_PORTRAIT_MS = 7000;
export const HERO_INTRO_PHOTO_HOLD_MS = 2300;
export const PORTRAIT_CELEBRATION_TAPS = 3;

interface ShardVertex {
  x: number;
  y: number;
}

// Impact center slightly off-center for organic radial glass fracture
const O: ShardVertex = { x: 52, y: 45 };

// Inner fracture ring (8 vertices ~ 15% radius)
const R1: readonly ShardVertex[] = [
  { x: 52, y: 30 },
  { x: 64, y: 34 },
  { x: 68, y: 46 },
  { x: 62, y: 57 },
  { x: 50, y: 61 },
  { x: 39, y: 55 },
  { x: 36, y: 43 },
  { x: 42, y: 33 },
];

// Middle fracture ring (8 vertices ~ 33% radius)
const R2: readonly ShardVertex[] = [
  { x: 53, y: 12 },
  { x: 77, y: 21 },
  { x: 86, y: 46 },
  { x: 75, y: 71 },
  { x: 49, y: 80 },
  { x: 25, y: 69 },
  { x: 18, y: 44 },
  { x: 29, y: 19 },
];

// 16 outer perimeter vertices (2 sub-sectors per radial sector -> 16 smaller outer shards)
const P: readonly ShardVertex[] = [
  { x: 50, y: 0 },
  { x: 78, y: 0 },
  { x: 100, y: 0 },
  { x: 100, y: 24 },
  { x: 100, y: 48 },
  { x: 100, y: 74 },
  { x: 100, y: 100 },
  { x: 75, y: 100 },
  { x: 50, y: 100 },
  { x: 24, y: 100 },
  { x: 0, y: 100 },
  { x: 0, y: 74 },
  { x: 0, y: 46 },
  { x: 0, y: 22 },
  { x: 0, y: 0 },
  { x: 26, y: 0 },
];

const RAW_SHARD_POLYGONS: ReadonlyArray<readonly ShardVertex[]> = (() => {
  const polys: ShardVertex[][] = [];
  const sectors = 8;

  // 1. 8 small inner triangular shards around epicenter
  for (let i = 0; i < sectors; i++) {
    const next = (i + 1) % sectors;
    polys.push([O, R1[i], R1[next]]);
  }

  // 2. 8 medium middle-ring quadrilateral shards
  for (let i = 0; i < sectors; i++) {
    const next = (i + 1) % sectors;
    polys.push([R1[i], R2[i], R2[next], R1[next]]);
  }

  // 3. 16 smaller outer-ring shards subdividing the perimeter cleanly
  for (let i = 0; i < sectors; i++) {
    const next = (i + 1) % sectors;
    const pA = P[(i * 2) % P.length];
    const pMid = P[(i * 2 + 1) % P.length];
    const pB = P[(i * 2 + 2) % P.length];
    polys.push([R2[i], pA, pMid]);
    polys.push([R2[i], pMid, pB, R2[next]]);
  }

  return polys;
})();

/**
 * 32 smaller, tighter non-overlapping polygonal glass shards covering 100%
 * of the circular portrait frame. Shards hold momentarily while the impact
 * crack web snaps across the glass, then detach and fall downward (`dy > 0`).
 */
export const GLASS_SHARDS: readonly GlassShardSpec[] = RAW_SHARD_POLYGONS.map(
  (pts, idx) => {
    const cx = pts.reduce((sum, p) => sum + p.x, 0) / pts.length;
    const cy = pts.reduce((sum, p) => sum + p.y, 0) / pts.length;
    const polygon = `polygon(${pts.map((p) => `${p.x}% ${p.y}%`).join(', ')})`;

    const offsetX = cx - O.x;
    const sideSign = offsetX >= 0 ? 1 : -1;
    const seed = (idx * 17 + 7) % 23;

    // Crack-first timing: wait 0.16s–0.31s while fractures spread before shards drop
    const distNorm = Math.min(1, Math.hypot(cx - O.x, cy - O.y) / 68);
    const delay = Number((0.16 + distNorm * 0.11 + (seed % 4) * 0.015).toFixed(3));
    const duration = Number((0.62 + (seed % 5) * 0.05).toFixed(2));

    // Smaller shards scatter gently sideways and fall crisply downward under gravity
    const dx = Number((offsetX * 0.58 + sideSign * (4 + (seed % 7))).toFixed(1));
    const dy = Number((90 + (cy / 100) * 48 + (seed % 7) * 6).toFixed(1));
    const rotate = Number((sideSign * (14 + (seed % 18)) + ((seed % 3) - 1) * 6).toFixed(1));

    return {
      id: idx,
      polygon,
      cxPct: Number(cx.toFixed(1)),
      cyPct: Number(cy.toFixed(1)),
      dx,
      dy,
      rotate,
      delay,
      duration,
      glintAngle: 108 + (idx % 6) * 20,
    };
  }
);

/**
 * Crisp multi-ring SVG glass fracture web aligned directly with the 32 shard borders.
 */
export const GLASS_CRACK_SEGMENTS: readonly GlassCrackSegment[] = (() => {
  const segs: GlassCrackSegment[] = [];
  const sectors = 8;

  for (let i = 0; i < sectors; i++) {
    const next = (i + 1) % sectors;
    const pA = P[(i * 2) % P.length];
    const pMid = P[(i * 2 + 1) % P.length];

    // Radial fractures from impact center -> inner -> middle -> perimeter
    segs.push({ x1: O.x, y1: O.y, x2: R1[i].x, y2: R1[i].y });
    segs.push({ x1: R1[i].x, y1: R1[i].y, x2: R2[i].x, y2: R2[i].y });
    segs.push({ x1: R2[i].x, y1: R2[i].y, x2: pA.x, y2: pA.y });
    segs.push({ x1: R2[i].x, y1: R2[i].y, x2: pMid.x, y2: pMid.y });

    // Concentric fracture rings connecting radial spokes
    segs.push({ x1: R1[i].x, y1: R1[i].y, x2: R1[next].x, y2: R1[next].y });
    segs.push({ x1: R2[i].x, y1: R2[i].y, x2: R2[next].x, y2: R2[next].y });
  }

  return segs;
})();

const SPLINTER_CLIP_PATHS = [
  'polygon(50% 0%, 100% 62%, 14% 100%)',
  'polygon(18% 0%, 100% 28%, 74% 100%, 0% 68%)',
  'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
  'polygon(10% 12%, 95% 0%, 62% 100%)',
] as const;

const SPLINTER_COLORS = [
  'rgba(248, 250, 252, 0.92)',
  'rgba(186, 230, 253, 0.9)',
  'rgba(56, 189, 248, 0.84)',
  'rgba(226, 232, 240, 0.88)',
] as const;

/**
 * 26 crisp crystalline glass splinters that burst from the crack lines
 * and fall downward alongside the 32 smaller glass shards.
 */
export const GLASS_SPLINTERS: readonly GlassSplinterSpec[] = Array.from(
  { length: 26 },
  (_, idx) => {
    const angle = (idx / 26) * Math.PI * 2 + 0.18;
    const radius = 10 + (idx % 4) * 10;
    const xPct = Number((O.x + Math.cos(angle) * radius).toFixed(1));
    const yPct = Number((O.y + Math.sin(angle) * radius).toFixed(1));
    const spreadX = Math.cos(angle) * (22 + (idx % 5) * 8);

    return {
      id: idx,
      xPct,
      yPct,
      size: 4.5 + (idx % 4) * 1.8,
      dx: Number(spreadX.toFixed(1)),
      dy: Number((78 + (idx % 6) * 16).toFixed(1)),
      rotate: ((idx % 2 === 0 ? 1 : -1) * (48 + idx * 11)),
      delay: Number((0.15 + (idx % 5) * 0.025).toFixed(3)),
      duration: Number((0.58 + (idx % 4) * 0.06).toFixed(2)),
      color: SPLINTER_COLORS[idx % SPLINTER_COLORS.length],
      clipPath: SPLINTER_CLIP_PATHS[idx % SPLINTER_CLIP_PATHS.length],
    };
  }
);

/**
 * 1-tap shattered glass portrait toggle shared between Hero and Who I Am portraits:
 * - Every click cracks & shatters the outgoing face into falling glass shards (`shouldDissolve: true`).
 * - Hero portrait (`allowCinema = false`) NEVER opens the welcome celebration curtain.
 * - Who I Am portrait (`allowCinema = true`) triggers the welcome celebration curtain
 *   after every 3rd shatter (`nextTapCount % 3 === 0`).
 */
export function resolvePortraitSnapToggle(
  isRevealed: boolean,
  allowCinema: boolean,
  nextTapCount: number = 1
): PortraitSnapToggleResult {
  const nextRevealed = !isRevealed;
  const safeTapCount = Math.max(1, Math.trunc(nextTapCount));
  return {
    nextRevealed,
    shouldDissolve: true,
    triggerCinema: Boolean(allowCinema && safeTapCount % PORTRAIT_CELEBRATION_TAPS === 0),
  };
}

export interface PortraitShatterStage {
  stage: number;
  tapsRemaining: number;
  isPreBreakthroughShimmer: boolean;
}

/**
 * Computes progress toward the 3-tap Fourth Wall breakthrough.
 * Returns `isPreBreakthroughShimmer: true` on the 2nd shatter (`stage === threshold - 1`),
 * enabling a subtle shimmer/glint cue right before the 3rd breakthrough tap.
 */
export function getPortraitShatterStage(
  tapCount: number,
  threshold: number = PORTRAIT_CELEBRATION_TAPS
): PortraitShatterStage {
  const safeThreshold = Math.max(2, Math.trunc(threshold));
  const safeTaps = Math.max(0, Math.trunc(tapCount));
  const stage = safeTaps % safeThreshold;
  return {
    stage,
    tapsRemaining: stage === 0 ? safeThreshold : safeThreshold - stage,
    isPreBreakthroughShimmer: stage === safeThreshold - 1,
  };
}
