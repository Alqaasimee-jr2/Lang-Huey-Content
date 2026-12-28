import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS, VideoVariant, clamp01 } from '../theme';

type DotMatrixPortalProps = {
  variant: VideoVariant;
  progress: number; // 0 = tiny glowing dot in pitch dark, 1 = floods full Warm Cream daylight
};

/**
 * Expanding luminous 3D dot-matrix portal inspired by @whocoralarya's opening burst.
 */
export const DotMatrixPortal: React.FC<DotMatrixPortalProps> = ({ variant, progress }) => {
  const isVertical = variant === 'vertical';
  const p = clamp01(progress);
  const scale = 0.08 + Math.pow(p, 2.2) * (isVertical ? 14 : 13);
  const dotFade = clamp01(1 - (p - 0.55) / 0.35);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.obsidianTeal,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Expanding dot-matrix field */}
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(245, 240, 232, 0.48) 2px, transparent 2.5px)',
          backgroundSize: '36px 36px',
          transform: `scale(${1 + p * 2.4})`,
          opacity: dotFade * 0.65,
        }}
      />

      {/* Luminous Warm Cream daylight portal bursting outward */}
      <div
        style={{
          width: 240,
          height: 240,
          borderRadius: '50%',
          backgroundColor: COLORS.warmCream,
          boxShadow: `0 0 ${120 * (1 - p * 0.5)}px rgba(244, 168, 50, 0.55), 0 0 220px rgba(20, 189, 204, 0.45)`,
          transform: `scale(${scale})`,
        }}
      />
    </AbsoluteFill>
  );
};
