import React from 'react';
import {
  GLASS_SHARDS,
  GLASS_SPLINTERS,
  GLASS_CRACK_SEGMENTS,
} from '../utils/fourthWallEffects';

interface PortraitDissolveEffectProps {
  outgoingImageSrc: string;
  burstKey: number;
  reducedMotion?: boolean;
}

/**
 * GPU-composited shattered glass break overlay:
 * - Splits the outgoing portrait into 14 large Voronoi polygonal glass shards
 *   clipped to the circular avatar frame (`rounded-full overflow-hidden` + `clipPath`).
 * - Brief impact crack web flashes for 340ms, then all large shards and crystal
 *   splinters fall downward under gravity via GPU-only `transform` + `opacity` keyframes.
 */
export const PortraitDissolveEffect: React.FC<PortraitDissolveEffectProps> = React.memo(
  ({ outgoingImageSrc, burstKey, reducedMotion = false }) => {
    if (reducedMotion) return null;

    return (
      <span
        key={burstKey}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-visible z-20"
      >
        {/* 14 Large Falling Portrait Glass Shards */}
        {GLASS_SHARDS.map((shard) => (
          <span
            key={shard.id}
            style={
              {
                clipPath: shard.polygon,
                transformOrigin: `${shard.cxPct}% ${shard.cyPct}%`,
                animation: `glassShardFall ${shard.duration}s cubic-bezier(0.32, 0.04, 0.72, 0.96) ${shard.delay}s both`,
                '--dx': `${shard.dx}px`,
                '--dy': `${shard.dy}px`,
                '--rot': `${shard.rotate}deg`,
              } as React.CSSProperties
            }
            className="glass-shard-fall absolute inset-0 rounded-full overflow-hidden"
          >
            <img
              src={outgoingImageSrc}
              alt=""
              className="w-full h-full object-cover object-center brightness-105 contrast-105"
            />
            {/* Specular bevel catchlight across the breaking glass pane */}
            <span
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `linear-gradient(${shard.glintAngle}deg, rgba(255,255,255,0.28) 0%, rgba(125,211,252,0.14) 38%, rgba(255,255,255,0.02) 72%)`,
              }}
            />
          </span>
        ))}

        {/* Crisp Initial Glass Impact Fracture Web */}
        <svg
          viewBox="0 0 100 100"
          className="glass-crack-flash relative z-10 w-full h-full rounded-full overflow-hidden pointer-events-none block"
        >
          {GLASS_CRACK_SEGMENTS.map((seg, i) => (
            <line
              key={i}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              stroke="rgba(224, 242, 254, 0.94)"
              strokeWidth={i % 6 < 3 ? 1.15 : 0.75}
              strokeLinecap="round"
            />
          ))}
          <circle
            cx={52}
            cy={45}
            r={3.2}
            fill="rgba(255, 255, 255, 0.92)"
          />
        </svg>

        {/* Fine Crystal Glass Splinters Falling Under Gravity */}
        {GLASS_SPLINTERS.map((splinter) => (
          <span
            key={splinter.id}
            style={
              {
                left: `${splinter.xPct}%`,
                top: `${splinter.yPct}%`,
                width: `${splinter.size}px`,
                height: `${splinter.size}px`,
                backgroundColor: splinter.color,
                clipPath: splinter.clipPath,
                animation: `glassSplinterFall ${splinter.duration}s cubic-bezier(0.32, 0.04, 0.72, 0.96) ${splinter.delay}s both`,
                '--dx': `${splinter.dx}px`,
                '--dy': `${splinter.dy}px`,
                '--rot': `${splinter.rotate}deg`,
              } as React.CSSProperties
            }
            className="glass-splinter-fall absolute"
          />
        ))}
      </span>
    );
  }
);

PortraitDissolveEffect.displayName = 'PortraitDissolveEffect';
