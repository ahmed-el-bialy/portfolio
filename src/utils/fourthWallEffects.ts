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
export const PORTRAIT_CELEBRATION_TAPS = 5;

interface ShardVertex {
  x: number;
  y: number;
}

// Impact center slightly off-center for organic radial fracture geometry
const O: ShardVertex = { x: 52, y: 46 };

// Inner fracture ring vertices
const A0: ShardVertex = { x: 52, y: 20 };
const A1: ShardVertex = { x: 76, y: 33 };
const A2: ShardVertex = { x: 74, y: 61 };
const A3: ShardVertex = { x: 49, y: 74 };
const A4: ShardVertex = { x: 26, y: 59 };
const A5: ShardVertex = { x: 29, y: 31 };

// Outer boundary perimeter vertices (corners & edge midpoints)
const B0: ShardVertex = { x: 50, y: 0 };
const B1: ShardVertex = { x: 100, y: 0 };
const B2: ShardVertex = { x: 100, y: 48 };
const B3: ShardVertex = { x: 100, y: 100 };
const B4: ShardVertex = { x: 51, y: 100 };
const B5: ShardVertex = { x: 0, y: 100 };
const B6: ShardVertex = { x: 0, y: 47 };
const B7: ShardVertex = { x: 0, y: 0 };

const RAW_SHARD_POLYGONS: ReadonlyArray<readonly ShardVertex[]> = [
  // 6 large inner shards radiating from impact center
  [O, A0, A1],
  [O, A1, A2],
  [O, A2, A3],
  [O, A3, A4],
  [O, A4, A5],
  [O, A5, A0],
  // 8 large outer shards completely partitioning the remaining circular face
  [A0, B0, B1, A1],
  [A1, B1, B2],
  [A1, B2, B3, A2],
  [A2, B3, B4, A3],
  [A3, B4, B5, A4],
  [A4, B5, B6],
  [A4, B6, B7, A5],
  [A5, B7, B0, A0],
];

/**
 * 14 full-coverage Voronoi-like radial glass shard polygons covering 100%
 * of the circular portrait frame. Each large shard bursts outward slightly
 * and plummets downward under gravity (`dy > 0`) on tap.
 */
export const GLASS_SHARDS: readonly GlassShardSpec[] = RAW_SHARD_POLYGONS.map(
  (pts, idx) => {
    const cx = pts.reduce((sum, p) => sum + p.x, 0) / pts.length;
    const cy = pts.reduce((sum, p) => sum + p.y, 0) / pts.length;
    const polygon = `polygon(${pts.map((p) => `${p.x}% ${p.y}%`).join(', ')})`;

    const offsetX = cx - O.x;
    const sideSign = offsetX >= 0 ? 1 : -1;
    const seed = (idx * 13 + 5) % 19;

    // Lower shards detach first, upper shards cascade right behind under gravity
    const lowerBias = Math.max(0, 1 - cy / 100);
    const delay = Number((lowerBias * 0.08 + (seed % 4) * 0.015).toFixed(3));
    const duration = Number((0.64 + (seed % 5) * 0.045).toFixed(2));

    // Large glass pieces spread gently sideways and drop cleanly downward
    const dx = Number((offsetX * 0.52 + sideSign * (4 + (seed % 5))).toFixed(1));
    const dy = Number((92 + (cy / 100) * 46 + (seed % 6) * 7).toFixed(1));
    const rotate = Number((sideSign * (11 + (seed % 14)) + ((seed % 3) - 1) * 4).toFixed(1));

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
      glintAngle: 112 + (idx % 5) * 18,
    };
  }
);

/**
 * Crisp radial & concentric SVG glass fracture lines flashed briefly upon impact.
 */
export const GLASS_CRACK_SEGMENTS: readonly GlassCrackSegment[] = [
  // Radial primary fractures from epicenter
  { x1: O.x, y1: O.y, x2: A0.x, y2: A0.y },
  { x1: O.x, y1: O.y, x2: A1.x, y2: A1.y },
  { x1: O.x, y1: O.y, x2: A2.x, y2: A2.y },
  { x1: O.x, y1: O.y, x2: A3.x, y2: A3.y },
  { x1: O.x, y1: O.y, x2: A4.x, y2: A4.y },
  { x1: O.x, y1: O.y, x2: A5.x, y2: A5.y },
  // Outer radial fractures
  { x1: A0.x, y1: A0.y, x2: B0.x, y2: B0.y },
  { x1: A1.x, y1: A1.y, x2: B1.x, y2: B1.y },
  { x1: A1.x, y1: A1.y, x2: B2.x, y2: B2.y },
  { x1: A2.x, y1: A2.y, x2: B3.x, y2: B3.y },
  { x1: A3.x, y1: A3.y, x2: B4.x, y2: B4.y },
  { x1: A4.x, y1: A4.y, x2: B5.x, y2: B5.y },
  { x1: A4.x, y1: A4.y, x2: B6.x, y2: B6.y },
  { x1: A5.x, y1: A5.y, x2: B7.x, y2: B7.y },
  // Inner concentric fracture ring
  { x1: A0.x, y1: A0.y, x2: A1.x, y2: A1.y },
  { x1: A1.x, y1: A1.y, x2: A2.x, y2: A2.y },
  { x1: A2.x, y1: A2.y, x2: A3.x, y2: A3.y },
  { x1: A3.x, y1: A3.y, x2: A4.x, y2: A4.y },
  { x1: A4.x, y1: A4.y, x2: A5.x, y2: A5.y },
  { x1: A5.x, y1: A5.y, x2: A0.x, y2: A0.y },
];

const SPLINTER_CLIP_PATHS = [
  'polygon(50% 0%, 100% 62%, 14% 100%)',
  'polygon(18% 0%, 100% 28%, 74% 100%, 0% 68%)',
  'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
] as const;

const SPLINTER_COLORS = [
  'rgba(248, 250, 252, 0.9)',
  'rgba(186, 230, 253, 0.88)',
  'rgba(56, 189, 248, 0.82)',
  'rgba(226, 232, 240, 0.85)',
] as const;

/**
 * 14 crisp crystalline glass splinters that scatter slightly and fall downward
 * alongside the large shattered portrait panes.
 */
export const GLASS_SPLINTERS: readonly GlassSplinterSpec[] = Array.from(
  { length: 14 },
  (_, idx) => {
    const angle = (idx / 14) * Math.PI * 2 + 0.25;
    const radius = 14 + (idx % 3) * 11;
    const xPct = Number((O.x + Math.cos(angle) * radius).toFixed(1));
    const yPct = Number((O.y + Math.sin(angle) * radius).toFixed(1));
    const spreadX = Math.cos(angle) * (20 + (idx % 4) * 9);

    return {
      id: idx,
      xPct,
      yPct,
      size: 6 + (idx % 4) * 2.2,
      dx: Number(spreadX.toFixed(1)),
      dy: Number((74 + (idx % 5) * 18).toFixed(1)),
      rotate: ((idx % 2 === 0 ? 1 : -1) * (42 + idx * 14)),
      delay: Number(((idx % 4) * 0.024).toFixed(3)),
      duration: Number((0.56 + (idx % 4) * 0.06).toFixed(2)),
      color: SPLINTER_COLORS[idx % SPLINTER_COLORS.length],
      clipPath: SPLINTER_CLIP_PATHS[idx % SPLINTER_CLIP_PATHS.length],
    };
  }
);

/**
 * 1-tap shattered glass portrait toggle shared between Hero and Who I Am portraits:
 * - Every click shatters the outgoing face into falling glass shards (`shouldDissolve: true`).
 * - Hero portrait (`allowCinema = false`) NEVER opens the welcome celebration curtain.
 * - Who I Am portrait (`allowCinema = true`) triggers the welcome celebration curtain
 *   after every 5th shatter (`nextTapCount % 5 === 0`).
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
