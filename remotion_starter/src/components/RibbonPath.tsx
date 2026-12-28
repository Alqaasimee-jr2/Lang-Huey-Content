import React from 'react';

type RibbonPathProps = {
  d: string;
  /** Approximate path length (uses SVG pathLength=1000 normalization!) */
  start: number; // 0..1 head position
  end: number;   // 0..1 tail position (must be <= start)
  stroke: string;
  strokeWidth: number;
  glowColor?: string;
  opacity?: number;
};

/**
 * Deterministic After-Effects Trim-Paths equivalent in SVG!
 * Uses pathLength={1000} so any Bezier path trims smoothly from `end` to `start` (0..1).
 */
export const RibbonPath: React.FC<RibbonPathProps> = ({
  d,
  start,
  end,
  stroke,
  strokeWidth,
  glowColor,
  opacity = 1,
}) => {
  const s = Math.max(0, Math.min(1, start));
  const e = Math.max(0, Math.min(s, end));
  const segLen = (s - e) * 1000;

  if (segLen <= 0.5 || opacity <= 0.005) {
    return null;
  }

  const dashArray = `${segLen} ${1000 + segLen}`;
  const dashOffset = -e * 1000;

  return (
    <g opacity={opacity}>
      {glowColor ? (
        <path
          d={d}
          pathLength={1000}
          fill="none"
          stroke={glowColor}
          strokeWidth={strokeWidth * 1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={dashArray}
          strokeDashoffset={dashOffset}
          style={{ filter: 'blur(10px)' }}
        />
      ) : null}
      <path
        d={d}
        pathLength={1000}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashArray}
        strokeDashoffset={dashOffset}
      />
    </g>
  );
};
