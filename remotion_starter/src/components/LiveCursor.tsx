import React from 'react';
import { COLORS, FONTS } from '../theme';

type LiveCursorProps = {
  height: number;
  tag?: string;
  tagBg?: string;
  tagTextColor?: string;
  caretColor?: string;
  blinkFrame: number;
  alwaysVisible?: boolean;
  tagSide?: 'top-right' | 'top-left' | 'bottom-right';
  scale?: number;
};

/**
 * Signature @itswylvo-inspired live cursor caret + floating rounded language/status tag.
 * Respects 1-Amber-Gold discipline: callers pass COLORS.amberGold only when this cursor is the single Gold focal element.
 */
export const LiveCursor: React.FC<LiveCursorProps> = ({
  height,
  tag,
  tagBg = COLORS.turquoise,
  tagTextColor = COLORS.obsidianTeal,
  caretColor = COLORS.amberGold,
  blinkFrame,
  alwaysVisible = false,
  tagSide = 'top-right',
  scale = 1,
}) => {
  const blinkOn = alwaysVisible || Math.floor(blinkFrame / 18) % 2 === 0;
  const opacity = blinkOn ? 1 : 0.22;

  const tagPosition: React.CSSProperties =
    tagSide === 'top-left'
      ? { bottom: height + 4, right: 0 }
      : tagSide === 'bottom-right'
      ? { top: height + 4, left: 0 }
      : { bottom: height + 4, left: 0 };

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        width: Math.max(4, Math.round(5 * scale)),
        height,
        backgroundColor: caretColor,
        borderRadius: 3,
        verticalAlign: 'middle',
        marginLeft: 6,
        opacity,
        boxShadow:
          caretColor === COLORS.amberGold
            ? '0 0 18px rgba(244, 168, 50, 0.55)'
            : '0 0 16px rgba(20, 189, 204, 0.50)',
      }}
    >
      {tag && (
        <span
          style={{
            position: 'absolute',
            ...tagPosition,
            backgroundColor: tagBg,
            color: tagTextColor,
            fontFamily: FONTS.mono,
            fontSize: Math.round(18 * scale),
            fontWeight: 700,
            lineHeight: 1,
            padding: `${Math.round(5 * scale)}px ${Math.round(10 * scale)}px`,
            borderRadius: Math.round(7 * scale),
            whiteSpace: 'nowrap',
            letterSpacing: '0.03em',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.26)',
            opacity: 1,
          }}
        >
          {tag}
        </span>
      )}
    </span>
  );
};
