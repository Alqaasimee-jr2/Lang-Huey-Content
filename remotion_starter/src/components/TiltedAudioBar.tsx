import React from 'react';
import { COLORS, FONTS, VideoVariant } from '../theme';
import { PlayIcon } from './Icons';

type TiltedAudioBarProps = {
  variant: VideoVariant;
  tiltProgress?: number;     // 1 = 3D tilted Frame 0 state, 0 = flat
  zoomScale?: number;
  panX?: number;
  panY?: number;
  pressScale?: number;
  rippleProgress?: number;   // 0..1
  label?: string;
  sublabel?: string;
  showCropHandles?: boolean;
};

/**
 * Shared Frame 0 <-> Frame 2639 anchor for Video 2 V2 (What is Lang Huey).
 * Inspired by @whocoralarya's 3D-tilted floating prompt bar with crop corner handles
 * and a single Amber Gold action button on the right edge.
 */
export const TiltedAudioBar: React.FC<TiltedAudioBarProps> = ({
  variant,
  tiltProgress = 1,
  zoomScale = 1,
  panX = 0,
  panY = 0,
  pressScale = 1,
  rippleProgress = 0,
  label = 'Bonjour !',
  sublabel = 'Tap once · Whole class speaks',
  showCropHandles = true,
}) => {
  const isVertical = variant === 'vertical';
  const rx = 14 * tiltProgress;
  const ry = -7 * tiltProgress;
  const barW = isVertical ? 820 : 940;

  return (
    <div
      style={{
        perspective: 1200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: barW,
          transform: `scale(${zoomScale}) translate(${panX}px, ${panY}px) rotateX(${rx}deg) rotateY(${ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Minimalist corner crop handles (@whocoralarya craft detail) */}
        {showCropHandles &&
          [
            { top: -12, left: -12 },
            { top: -12, right: -12 },
            { bottom: -12, left: -12 },
            { bottom: -12, right: -12 },
          ].map((pos, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                ...pos,
                width: 14,
                height: 14,
                borderRadius: 3,
                backgroundColor: COLORS.charcoal,
                opacity: 0.72 * tiltProgress,
              }}
            />
          ))}

        {/* Sleek floating white capsule */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: isVertical ? '26px 26px 26px 40px' : '28px 28px 28px 46px',
            borderRadius: 32,
            backgroundColor: COLORS.white,
            boxShadow: '0 32px 84px rgba(13, 115, 119, 0.16), 0 4px 18px rgba(0, 0, 0, 0.06)',
            border: '1.5px solid rgba(13, 115, 119, 0.14)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: isVertical ? 60 : 68,
                fontWeight: 900,
                color: COLORS.deepTeal,
                letterSpacing: '-0.03em',
                lineHeight: 1.0,
              }}
            >
              {label}
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: isVertical ? 20 : 21,
                fontWeight: 600,
                color: COLORS.mutedInk,
                letterSpacing: '0.02em',
              }}
            >
              {sublabel}
            </span>
          </div>

          {/* Single Amber Gold focal play button */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            {rippleProgress > 0 && rippleProgress < 1 && (
              <div
                style={{
                  position: 'absolute',
                  inset: -10,
                  borderRadius: 24,
                  border: `3.5px solid ${COLORS.turquoise}`,
                  transform: `scale(${1 + rippleProgress * 0.75})`,
                  opacity: 1 - rippleProgress,
                  pointerEvents: 'none',
                }}
              />
            )}
            <div
              style={{
                width: isVertical ? 88 : 96,
                height: isVertical ? 88 : 96,
                borderRadius: 24,
                backgroundColor: COLORS.amberGold,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${pressScale})`,
                boxShadow: '0 12px 28px rgba(244, 168, 50, 0.42)',
              }}
            >
              <PlayIcon size={isVertical ? 38 : 42} color={COLORS.charcoal} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
