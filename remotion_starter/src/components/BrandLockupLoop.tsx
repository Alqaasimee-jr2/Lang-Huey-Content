import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile } from 'remotion';
import { COLORS, FONTS, FPS, SPRINGS, VideoVariant } from '../theme';
import { DraftingGrid } from './DraftingGrid';

type BrandLockupCardProps = {
  variant: VideoVariant;
  localFrame: number;
  opacity?: number;
  scale?: number;
};

/**
 * Ultra-minimal Lang Huey brand lockup on canonical Warm Cream (#F5F0E8):
 * Rounded-square mascot + "Lang Huey" wordmark alone (no URLs or clutter).
 */
export const BrandLockupCard: React.FC<BrandLockupCardProps> = ({
  variant,
  localFrame,
  opacity = 1,
  scale = 1,
}) => {
  const isVertical = variant === 'vertical';
  const pop = spring({
    frame: localFrame,
    fps: FPS,
    config: SPRINGS.crisp,
  });
  const textSlide = spring({
    frame: Math.max(0, localFrame - 10),
    fps: FPS,
    config: SPRINGS.smooth,
  });

  const iconSize = isVertical ? 148 : 132;
  const wordSize = isVertical ? 88 : 96;
  const tx = interpolate(textSlide, [0, 1], [34, 0]);

  return (
    <AbsoluteFill style={{ opacity }}>
      <DraftingGrid mode="cream" variant={variant} showCornerCoords={false}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            transform: `scale(${scale})`,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: isVertical ? 'column' : 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isVertical ? 28 : 34,
            }}
          >
            <div
              style={{
                width: iconSize,
                height: iconSize,
                borderRadius: Math.round(iconSize * 0.24),
                overflow: 'hidden',
                transform: `scale(${interpolate(pop, [0, 1], [0.65, 1])})`,
                boxShadow: '0 22px 52px rgba(13, 115, 119, 0.24)',
                border: `3px solid ${COLORS.white}`,
                backgroundColor: COLORS.deepTeal,
              }}
            >
              <Img
                src={staticFile('images/mascot_square.png')}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: wordSize,
                fontWeight: 900,
                letterSpacing: '-0.025em',
                color: COLORS.deepTeal,
                transform: `translateX(${isVertical ? 0 : tx}px) translateY(${isVertical ? tx * 0.6 : 0}px)`,
                opacity: textSlide,
                lineHeight: 1,
              }}
            >
              Lang Huey
            </div>
          </div>
        </AbsoluteFill>
      </DraftingGrid>
    </AbsoluteFill>
  );
};
