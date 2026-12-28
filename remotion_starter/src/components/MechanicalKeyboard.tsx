import React from 'react';
import { COLORS, FONTS, VideoVariant, clamp01 } from '../theme';

type MechanicalKeyboardProps = {
  variant: VideoVariant;
  fadeWaveProgress: number; // 0 = all keys visible, 1 = only highlightKeys remain illuminated
  highlightWord: string[];  // e.g. ['O', 'N', 'E'] mapped to specific coordinates
  goldKey?: string;         // Single Amber Gold underglow key (max 1 per frame!)
  glowIntensity?: number;   // 0..1
};

const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

/**
 * Overhead sleek dark mechanical keyboard inspired directly by @the_art_of_seven.
 * Outer keycap letters dim away in a smooth radial wave, leaving ONLY the backlit
 * target letters illuminated in calm dark space.
 */
export const MechanicalKeyboard: React.FC<MechanicalKeyboardProps> = ({
  variant,
  fadeWaveProgress,
  highlightWord,
  goldKey = 'O',
  glowIntensity = 1,
}) => {
  const isVertical = variant === 'vertical';
  const keySize = isVertical ? 84 : 118;
  const gap = isVertical ? 10 : 14;

  // Map middle-row centered positions for glowing O N E reveal after keys dim
  // Also keep standard QWERTY visible during fade-out, then illuminate centered "O  N  E" cleanly
  const revealWordProgress = clamp01((fadeWaveProgress - 0.58) / 0.36);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap,
        padding: isVertical ? 26 : 36,
        borderRadius: 28,
        backgroundColor: '#0A1315',
        border: '1.5px solid rgba(255, 255, 255, 0.06)',
        boxShadow: '0 36px 90px rgba(0, 0, 0, 0.85)',
      }}
    >
      {ROWS.map((row, rIdx) => (
        <div
          key={rIdx}
          style={{
            display: 'flex',
            gap,
            justifyContent: 'center',
          }}
        >
          {row.map((letter, cIdx) => {
            // Radial distance from keyboard center for organic dimming wave
            const cx = (row.length - 1) / 2;
            const cy = 1;
            const dist = Math.hypot((cIdx - cx) / 5.2, (rIdx - cy) / 1.4);
            // Outer keys fade first, center fades last
            const dimFactor = clamp01((fadeWaveProgress * 1.65 - (1 - dist) * 0.65) * 1.9);
            const qwertyOpacity = Math.max(0, 1 - dimFactor);

            // Center row slots for illuminated O - N - E (indices 3, 4, 5 of row 1 -> F, G, H slots)
            const centerStart = Math.floor((row.length - highlightWord.length) / 2);
            const wordSlotIdx = rIdx === 1 ? cIdx - centerStart : -1;
            const isTargetSlot = wordSlotIdx >= 0 && wordSlotIdx < highlightWord.length;
            const targetLetter = isTargetSlot ? highlightWord[wordSlotIdx] : null;
            const isGold = targetLetter === goldKey;

            const lit = isTargetSlot ? revealWordProgress * glowIntensity : 0;

            return (
              <div
                key={`${rIdx}-${letter}`}
                style={{
                  position: 'relative',
                  width: keySize,
                  height: keySize,
                  borderRadius: isVertical ? 14 : 18,
                  background: lit > 0.05
                    ? isGold
                      ? 'linear-gradient(160deg, #1E2C2E 0%, #111D1F 100%)'
                      : 'linear-gradient(160deg, #152B2E 0%, #0C1A1C 100%)'
                    : 'linear-gradient(160deg, #151E20 0%, #0C1214 100%)',
                  border:
                    lit > 0.1
                      ? `1.8px solid ${
                          isGold
                            ? `rgba(244, 168, 50, ${0.45 + 0.55 * lit})`
                            : `rgba(20, 189, 204, ${0.35 + 0.55 * lit})`
                        }`
                      : '1.5px solid rgba(255, 255, 255, 0.07)',
                  boxShadow:
                    lit > 0.1
                      ? isGold
                        ? `0 0 ${28 * lit}px rgba(244, 168, 50, ${0.42 * lit}), inset 0 1px 0 rgba(255,255,255,0.14)`
                        : `0 0 ${24 * lit}px rgba(20, 189, 204, ${0.32 * lit}), inset 0 1px 0 rgba(255,255,255,0.12)`
                      : 'inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 6px 14px rgba(0, 0, 0, 0.55)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Original QWERTY key legend fading out */}
                <span
                  style={{
                    position: 'absolute',
                    fontFamily: FONTS.ui,
                    fontSize: isVertical ? 26 : 34,
                    fontWeight: 600,
                    color: 'rgba(245, 240, 232, 0.62)',
                    opacity: qwertyOpacity * (1 - lit),
                  }}
                >
                  {letter}
                </span>

                {/* Illuminated backlit target word letter (e.g. O, N, E) */}
                {targetLetter && (
                  <span
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: isVertical ? 36 : 48,
                      fontWeight: 900,
                      color: isGold ? COLORS.amberGold : COLORS.white,
                      opacity: lit,
                      textShadow: isGold
                        ? '0 0 18px rgba(244, 168, 50, 0.72)'
                        : '0 0 16px rgba(20, 189, 204, 0.65)',
                    }}
                  >
                    {targetLetter}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ))}

      {/* Sleek subtle spacebar row */}
      <div
        style={{
          marginTop: 2,
          width: keySize * 5.2,
          height: isVertical ? 64 : 84,
          borderRadius: isVertical ? 14 : 18,
          background: 'linear-gradient(160deg, #131B1D 0%, #0B1113 100%)',
          border: '1.5px solid rgba(255, 255, 255, 0.06)',
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.04)',
        }}
      />
    </div>
  );
};
