import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS, FONTS, VideoVariant } from '../theme';

export type GridMode = 'dark' | 'cream' | 'teal';

type DraftingGridProps = {
  mode: GridMode;
  variant: VideoVariant;
  cellSize?: number;
  showCornerCoords?: boolean;
  coordLabel?: string;
  children?: React.ReactNode;
};

export const DraftingGrid: React.FC<DraftingGridProps> = ({
  mode,
  variant,
  cellSize = 84,
  showCornerCoords = true,
  coordLabel = 'LANG HUEY // 60FPS',
  children,
}) => {
  const bg =
    mode === 'dark'
      ? COLORS.obsidianTeal
      : mode === 'teal'
      ? COLORS.deepTeal
      : COLORS.warmCream;

  const lineColor =
    mode === 'dark'
      ? COLORS.obsidianLine
      : mode === 'teal'
      ? COLORS.tealGridLine
      : COLORS.creamGridLine;

  const subtleInk =
    mode === 'cream' ? 'rgba(13, 115, 119, 0.36)' : 'rgba(245, 240, 232, 0.28)';

  const padX = variant === 'vertical' ? 70 : 68;
  const padTop = variant === 'vertical' ? 196 : 44;

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: 'hidden' }}>
      {/* Hairline architectural drafting grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, ${lineColor} 1px, transparent 1px),
            linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)
          `,
          backgroundSize: `${cellSize}px ${cellSize}px`,
          backgroundPosition: 'center center',
        }}
      />

      {/* Subtle radial depth vignette */}
      <AbsoluteFill
        style={{
          background:
            mode === 'dark'
              ? 'radial-gradient(ellipse at 50% 48%, rgba(20, 189, 204, 0.08) 0%, rgba(7, 26, 28, 0.62) 78%)'
              : mode === 'teal'
              ? 'radial-gradient(ellipse at 50% 45%, rgba(20, 189, 204, 0.18) 0%, rgba(9, 86, 90, 0.55) 82%)'
              : 'radial-gradient(ellipse at 50% 50%, rgba(255, 255, 255, 0.38) 0%, rgba(234, 225, 210, 0.35) 88%)',
          pointerEvents: 'none',
        }}
      />

      {showCornerCoords && (
        <div
          style={{
            position: 'absolute',
            top: padTop,
            left: padX,
            right: padX,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: FONTS.mono,
            fontSize: variant === 'vertical' ? 17 : 15,
            fontWeight: 500,
            letterSpacing: '0.09em',
            color: subtleInk,
            pointerEvents: 'none',
          }}
        >
          <span>+ {coordLabel}</span>
          <span>120 BPM</span>
        </div>
      )}

      {children}
    </AbsoluteFill>
  );
};
