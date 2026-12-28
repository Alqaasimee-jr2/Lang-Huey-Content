import React from 'react';
import { Img, staticFile } from 'remotion';
import { COLORS, FONTS, VideoVariant } from '../theme';
import { CheckIcon, PlayIcon } from './Icons';

type PlayButtonProps = {
  label: string;
  sublabel?: string;
  pressScale?: number;
  rippleProgress?: number; // 0..1
  variant: VideoVariant;
  useGoldRing?: boolean;
};

/**
 * Signature tactile classroom audio button used in Video 2's Frame 0 & Frame 1679 loop bridge.
 */
export const InteractivePlayButton: React.FC<PlayButtonProps> = ({
  label,
  sublabel = 'TAP TO LISTEN',
  pressScale = 1,
  rippleProgress = 0,
  variant,
  useGoldRing = true,
}) => {
  const isVertical = variant === 'vertical';
  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap: isVertical ? 24 : 28,
        padding: isVertical ? '26px 40px 26px 28px' : '28px 48px 28px 30px',
        backgroundColor: COLORS.deepTeal,
        borderRadius: 999,
        boxShadow: '0 24px 56px rgba(13, 115, 119, 0.30)',
        transform: `scale(${pressScale})`,
        border: `3px solid ${COLORS.deepTealLight}`,
      }}
    >
      {rippleProgress > 0 && rippleProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            inset: -12,
            borderRadius: 999,
            border: `4px solid ${COLORS.turquoise}`,
            transform: `scale(${1 + rippleProgress * 0.42})`,
            opacity: 1 - rippleProgress,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Single Amber Gold focal element */}
      <div
        style={{
          width: isVertical ? 78 : 84,
          height: isVertical ? 78 : 84,
          borderRadius: '50%',
          backgroundColor: useGoldRing ? COLORS.amberGold : COLORS.turquoise,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: COLORS.charcoal,
          boxShadow: useGoldRing
            ? '0 8px 24px rgba(244, 168, 50, 0.48)'
            : '0 8px 24px rgba(20, 189, 204, 0.42)',
          flexShrink: 0,
        }}
      >
        <PlayIcon size={isVertical ? 34 : 38} color={COLORS.charcoal} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span
          style={{
            fontFamily: FONTS.display,
            fontSize: isVertical ? 54 : 60,
            fontWeight: 900,
            color: COLORS.white,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: isVertical ? 17 : 18,
            fontWeight: 700,
            color: COLORS.turquoiseBright,
            letterSpacing: '0.1em',
          }}
        >
          {sublabel}
        </span>
      </div>
    </div>
  );
};

type TogglePillProps = {
  label: string;
  active: boolean;
  useGoldKnob?: boolean;
  variant: VideoVariant;
};

export const TogglePill: React.FC<TogglePillProps> = ({
  label,
  active,
  useGoldKnob = false,
  variant,
}) => {
  const isVertical = variant === 'vertical';
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 20,
        padding: isVertical ? '18px 24px' : '18px 26px',
        borderRadius: 18,
        backgroundColor: active ? COLORS.white : 'rgba(255, 255, 255, 0.65)',
        border: `2px solid ${active ? COLORS.deepTeal : 'rgba(13, 115, 119, 0.20)'}`,
        boxShadow: active ? '0 12px 30px rgba(13, 115, 119, 0.14)' : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            backgroundColor: active ? COLORS.deepTeal : 'rgba(13, 115, 119, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CheckIcon size={18} color={active ? COLORS.white : COLORS.mutedInk} />
        </div>
        <span
          style={{
            fontFamily: FONTS.ui,
            fontSize: isVertical ? 26 : 25,
            fontWeight: 700,
            color: COLORS.charcoal,
          }}
        >
          {label}
        </span>
      </div>

      {/* Switch track */}
      <div
        style={{
          width: 64,
          height: 36,
          borderRadius: 999,
          backgroundColor: active ? COLORS.deepTeal : '#CBD5D6',
          padding: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: active ? 'flex-end' : 'flex-start',
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            backgroundColor: active && useGoldKnob ? COLORS.amberGold : COLORS.white,
            boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
          }}
        />
      </div>
    </div>
  );
};

type DimensionBracketProps = {
  label: string;
  widthPx: number;
  opacity?: number;
};

/**
 * Architectural measurement bracket inspired by @itswylvo's "+41%" button expansion metric.
 */
export const DimensionBracket: React.FC<DimensionBracketProps> = ({
  label,
  widthPx,
  opacity = 1,
}) => (
  <div
    style={{
      width: widthPx,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      opacity,
    }}
  >
    <span
      style={{
        fontFamily: FONTS.mono,
        fontSize: 20,
        fontWeight: 700,
        color: COLORS.deepTeal,
        letterSpacing: '0.04em',
      }}
    >
      {label}
    </span>
    <div
      style={{
        width: '100%',
        height: 12,
        borderLeft: `2px solid ${COLORS.turquoise}`,
        borderRight: `2px solid ${COLORS.turquoise}`,
        borderTop: `2px solid ${COLORS.turquoise}`,
        borderRadius: '4px 4px 0 0',
      }}
    />
  </div>
);

type StudentPortraitProps = {
  imageFile: string;
  caption: string;
  phonetic?: string;
  size?: number;
  dark?: boolean;
};

export const StudentPortraitCard: React.FC<StudentPortraitProps> = ({
  imageFile,
  caption,
  phonetic,
  size = 240,
  dark = false,
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      backgroundColor: dark ? COLORS.obsidianCard : COLORS.white,
      border: `2.5px solid ${dark ? COLORS.turquoise : 'rgba(13, 115, 119, 0.22)'}`,
      borderRadius: 28,
      padding: 16,
      boxShadow: dark
        ? '0 20px 50px rgba(0, 0, 0, 0.45)'
        : '0 18px 46px rgba(13, 115, 119, 0.14)',
      width: size + 36,
    }}
  >
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: COLORS.warmCream,
      }}
    >
      <Img
        src={staticFile(`images/${imageFile}`)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
    </div>
    <div
      style={{
        marginTop: 14,
        fontFamily: FONTS.display,
        fontSize: 30,
        fontWeight: 900,
        color: dark ? COLORS.white : COLORS.deepTeal,
        textAlign: 'center',
      }}
    >
      {caption}
    </div>
    {phonetic && (
      <div
        style={{
          marginTop: 2,
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 600,
          color: dark ? COLORS.turquoiseBright : COLORS.mutedInk,
        }}
      >
        {phonetic}
      </div>
    )}
  </div>
);
