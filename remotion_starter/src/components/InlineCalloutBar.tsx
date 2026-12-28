import React from 'react';
import { COLORS, FONTS, VideoVariant, clamp01 } from '../theme';
import { LiveCursor } from './LiveCursor';

type InlineCalloutBarProps = {
  prefix?: string;
  text: string;
  typingProgress: number; // 0..1
  highlightWord?: string;
  highlightProgress?: number; // 0..1
  replaceWithBoxes?: boolean;
  variant: VideoVariant;
  blinkFrame: number;
  tag?: string;
  useGoldCaret?: boolean;
};

/**
 * @itswylvo signature centered editor bar: dims canvas and types a "// ..." insight live
 * with optional word highlight selection and missing-glyph box collapse.
 */
export const InlineCalloutBar: React.FC<InlineCalloutBarProps> = ({
  prefix = '// ',
  text,
  typingProgress,
  highlightWord,
  highlightProgress = 0,
  replaceWithBoxes = false,
  variant,
  blinkFrame,
  tag,
  useGoldCaret = true,
}) => {
  const isVertical = variant === 'vertical';
  const visibleChars = Math.floor(clamp01(typingProgress) * text.length);
  const shown = text.slice(0, visibleChars);

  const fontSize = isVertical ? 36 : 44;
  const maxWidth = isVertical ? 900 : 1480;

  const renderText = () => {
    if (!highlightWord || highlightProgress <= 0.01) {
      return <span>{shown}</span>;
    }
    const idx = shown.lastIndexOf(highlightWord);
    if (idx === -1) {
      return <span>{shown}</span>;
    }
    const before = shown.slice(0, idx);
    const word = shown.slice(idx, idx + highlightWord.length);
    const after = shown.slice(idx + highlightWord.length);
    const displayWord =
      replaceWithBoxes && highlightProgress > 0.65
        ? '\u25AF'.repeat(word.length)
        : word;

    return (
      <>
        <span>{before}</span>
        <span
          style={{
            backgroundColor:
              replaceWithBoxes && highlightProgress > 0.65
                ? 'rgba(224, 86, 86, 0.28)'
                : 'rgba(20, 189, 204, 0.34)',
            color:
              replaceWithBoxes && highlightProgress > 0.65
                ? COLORS.white
                : COLORS.turquoiseBright,
            padding: '2px 10px',
            borderRadius: 8,
            border: `1.5px solid ${
              replaceWithBoxes && highlightProgress > 0.65 ? COLORS.softRed : COLORS.turquoise
            }`,
          }}
        >
          {displayWord}
        </span>
        <span>{after}</span>
      </>
    );
  };

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        padding: isVertical ? '0 72px' : '0 96px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth,
          backgroundColor: COLORS.obsidianCard,
          borderTop: `2px solid ${COLORS.turquoise}`,
          borderBottom: `2px solid ${COLORS.turquoise}`,
          borderLeft: `6px solid ${COLORS.deepTeal}`,
          borderRadius: 16,
          padding: isVertical ? '34px 36px' : '34px 48px',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.55)',
          fontFamily: FONTS.mono,
          fontSize,
          fontWeight: 700,
          lineHeight: 1.38,
          color: COLORS.white,
        }}
      >
        <span style={{ color: COLORS.turquoise }}>{prefix}</span>
        {renderText()}
        <LiveCursor
          height={fontSize + 6}
          tag={tag}
          tagBg={COLORS.turquoise}
          tagTextColor={COLORS.obsidianTeal}
          caretColor={useGoldCaret ? COLORS.amberGold : COLORS.turquoise}
          blinkFrame={blinkFrame}
          scale={isVertical ? 0.9 : 1}
        />
      </div>
    </div>
  );
};
