import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS, FONTS, VideoVariant, clamp01 } from '../theme';

type CrosshairHProps = {
  variant: VideoVariant;
  guideProgress?: number; // 0..1 dashed crosshair draw-in
  letterScale?: number;
  letterColor?: string;
  bgColor?: string;
};

export const CROSSHAIR_H_SIZE = {
  landscape: 146,
  vertical: 162,
} as const;

/**
 * Shared Frame 0 <-> Frame 2399 geometric anchor inspired by @hauskorai ("H" -> "Hello").
 * Renders vast dark obsidian-teal negative space with delicate architectural crosshair guides
 * and pixel-dimension readouts locked tightly around a bold capital "H".
 */
export const CrosshairH: React.FC<CrosshairHProps> = ({
  variant,
  guideProgress = 1,
  letterScale = 1,
  letterColor = COLORS.white,
  bgColor = COLORS.obsidianTeal,
}) => {
  const isVertical = variant === 'vertical';
  const fontSize = isVertical ? CROSSHAIR_H_SIZE.vertical : CROSSHAIR_H_SIZE.landscape;
  const boxW = Math.round(fontSize * 0.72);
  const boxH = Math.round(fontSize * 0.86);
  const g = clamp01(guideProgress);

  const lineColor = 'rgba(245, 240, 232, 0.22)';
  const labelColor = 'rgba(20, 189, 204, 0.62)';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Subtle ambient deep radial glow behind H */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(13, 115, 119, 0.18) 0%, rgba(7, 26, 28, 0) 58%)',
          pointerEvents: 'none',
        }}
      />

      {/* Full-viewport horizontal & vertical dashed architectural crosshairs framing H */}
      <div
        style={{
          position: 'relative',
          width: boxW,
          height: boxH,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Top horizontal dashed rule */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            width: isVertical ? 1100 : 2000,
            height: 1,
            transform: `translateX(-50%) scaleX(${g})`,
            borderTop: `1.5px dashed ${lineColor}`,
            opacity: g,
          }}
        />
        {/* Bottom horizontal dashed rule */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: '50%',
            width: isVertical ? 1100 : 2000,
            height: 1,
            transform: `translateX(-50%) scaleX(${g})`,
            borderTop: `1.5px dashed ${lineColor}`,
            opacity: g,
          }}
        />
        {/* Left vertical dashed rule */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: '50%',
            height: isVertical ? 2000 : 1200,
            width: 1,
            transform: `translateY(-50%) scaleY(${g})`,
            borderLeft: `1.5px dashed ${lineColor}`,
            opacity: g,
          }}
        />
        {/* Right vertical dashed rule */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: '50%',
            height: isVertical ? 2000 : 1200,
            width: 1,
            transform: `translateY(-50%) scaleY(${g})`,
            borderLeft: `1.5px dashed ${lineColor}`,
            opacity: g,
          }}
        />

        {/* Delicate dimension tags (108px / 124px) */}
        <div
          style={{
            position: 'absolute',
            top: -30,
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 500,
            color: labelColor,
            opacity: g,
            whiteSpace: 'nowrap',
          }}
        >
          {boxW}px
        </div>
        <div
          style={{
            position: 'absolute',
            left: -62,
            top: '50%',
            transform: 'translateY(-50%)',
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 500,
            color: labelColor,
            opacity: g,
            whiteSpace: 'nowrap',
          }}
        >
          {boxH}px
        </div>

        {/* Single Amber Gold micro crosshair origin dot at top-right corner */}
        <div
          style={{
            position: 'absolute',
            top: -4,
            right: -4,
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: COLORS.amberGold,
            opacity: g,
            boxShadow: '0 0 12px rgba(244, 168, 50, 0.7)',
          }}
        />

        {/* The sculptural capital H */}
        <span
          style={{
            fontFamily: FONTS.display,
            fontSize,
            fontWeight: 900,
            color: letterColor,
            lineHeight: 0.88,
            transform: `scale(${letterScale})`,
            letterSpacing: '-0.03em',
            userSelect: 'none',
          }}
        >
          H
        </span>
      </div>
    </AbsoluteFill>
  );
};
