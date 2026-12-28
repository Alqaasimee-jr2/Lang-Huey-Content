import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS, FONTS, VideoVariant, clamp01 } from '../theme';
import { LiveCursor } from './LiveCursor';

export type MatrixRowItem = {
  prefix: string;
  phrase: string;
  suffix?: string;
  tag?: string;
};

type PhraseMatrixProps = {
  rows: MatrixRowItem[];
  activeRowIndex: number;
  scrollY: number;
  zoom: number;
  glitchProgress: number; // 0 = clean phrases, 1 = radial missing-glyph boxes
  variant: VideoVariant;
  blinkFrame: number;
  activeTag?: string;
  showGoldCaret?: boolean;
  dimmed?: number; // 0..1 overlay dim
  preserveCenterFromGlitch?: boolean;
};

const toTofu = (text: string): string =>
  text
    .split('')
    .map((ch) => (ch === ' ' || ch === ',' || ch === '!' || ch === '?' ? ch : '\u25AF'))
    .join('');

export const PhraseMatrix: React.FC<PhraseMatrixProps> = ({
  rows,
  activeRowIndex,
  scrollY,
  zoom,
  glitchProgress,
  variant,
  blinkFrame,
  activeTag = 'en',
  showGoldCaret = true,
  dimmed = 0,
  preserveCenterFromGlitch = false,
}) => {
  const isVertical = variant === 'vertical';
  const rowHeight = isVertical ? 62 : 56;
  const fontSize = isVertical ? 28 : 30;
  const cols = isVertical ? 1 : 3;

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          transform: `scale(${zoom}) translateY(${scrollY}px)`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'row',
          gap: isVertical ? 0 : 72,
          alignItems: 'center',
          justifyContent: 'center',
          width: isVertical ? 960 : 2100,
        }}
      >
        {Array.from({ length: cols }).map((_, colIdx) => {
          const isCenterCol = cols === 1 || colIdx === 1;
          return (
            <div
              key={colIdx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: isVertical ? 880 : 620,
              }}
            >
              {rows.map((row, rowIdx) => {
                const isActive = isCenterCol && rowIdx === activeRowIndex;
                const distFromCenter =
                  Math.abs(rowIdx - activeRowIndex) / Math.max(1, rows.length / 2) +
                  (isCenterCol ? 0 : 0.35);
                const localGlitch = clamp01((glitchProgress * 1.45 - (1 - distFromCenter) * 0.45) * 2.2);
                const shouldTofu =
                  localGlitch > 0.5 && !(preserveCenterFromGlitch && isActive);

                const displayPhrase = shouldTofu ? toTofu(row.phrase) : row.phrase;

                return (
                  <div
                    key={`${colIdx}-${rowIdx}`}
                    style={{
                      height: rowHeight,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: isVertical ? 'center' : 'flex-start',
                      padding: '0 22px',
                      borderRadius: 10,
                      backgroundColor: isActive
                        ? 'rgba(13, 115, 119, 0.48)'
                        : 'transparent',
                      border: isActive
                        ? `1.5px solid ${COLORS.turquoise}`
                        : '1.5px solid transparent',
                      fontFamily: FONTS.mono,
                      fontSize,
                      lineHeight: 1,
                      whiteSpace: 'nowrap',
                      opacity: isActive ? 1 : isCenterCol ? 0.42 : 0.24,
                    }}
                  >
                    <span
                      style={{
                        color: isActive ? COLORS.turquoiseBright : 'rgba(20, 189, 204, 0.55)',
                        marginRight: 10,
                        fontWeight: 500,
                      }}
                    >
                      {row.prefix}
                    </span>
                    <span
                      style={{
                        color: shouldTofu
                          ? 'rgba(245, 240, 232, 0.46)'
                          : isActive
                          ? COLORS.white
                          : COLORS.warmCream,
                        fontWeight: isActive ? 700 : 500,
                        letterSpacing: shouldTofu ? '0.06em' : '0.01em',
                      }}
                    >
                      {displayPhrase}
                    </span>
                    {row.suffix && (
                      <span
                        style={{
                          color: isActive ? 'rgba(245, 240, 232, 0.72)' : 'rgba(245, 240, 232, 0.35)',
                          marginLeft: 2,
                        }}
                      >
                        {row.suffix}
                      </span>
                    )}
                    {isActive && (
                      <LiveCursor
                        height={fontSize + 8}
                        tag={activeTag}
                        tagBg={COLORS.turquoise}
                        tagTextColor={COLORS.obsidianTeal}
                        caretColor={showGoldCaret ? COLORS.amberGold : COLORS.turquoise}
                        blinkFrame={blinkFrame}
                        scale={0.85}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {dimmed > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(7, 26, 28, ${dimmed})`,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
