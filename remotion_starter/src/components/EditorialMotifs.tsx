import React from 'react';
import { COLORS, clamp01 } from '../theme';

type SquiggleProps = {
  width: number;
  progress: number; // 0..1 stroke trim-path draw
  color?: string;
  strokeWidth?: number;
};

/**
 * Animated hand-drawn organic squiggle underline inspired by @hauskorai ("Creative").
 */
export const SquiggleUnderline: React.FC<SquiggleProps> = ({
  width,
  progress,
  color = COLORS.turquoise,
  strokeWidth = 5,
}) => {
  const p = clamp01(progress);
  const cycles = Math.max(4, Math.round(width / 44));
  const segW = width / cycles;
  let d = `M 2 12`;
  for (let i = 0; i < cycles; i++) {
    const x1 = i * segW + segW * 0.5;
    const x2 = (i + 1) * segW;
    const yCtrl = i % 2 === 0 ? 3 : 21;
    d += ` Q ${x1.toFixed(1)} ${yCtrl}, ${x2.toFixed(1)} 12`;
  }
  const approxLen = width * 1.35;

  return (
    <svg width={width} height={24} viewBox={`0 0 ${width} 24`} fill="none" style={{ overflow: 'visible' }}>
      <path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={approxLen}
        strokeDashoffset={approxLen * (1 - p)}
      />
    </svg>
  );
};

/**
 * Minimalist waving-hand editorial stroke motif inspired by @hauskorai ("Hello").
 */
export const WavingHandMotif: React.FC<{ size?: number; angleDeg?: number; color?: string }> = ({
  size = 64,
  angleDeg = 0,
  color = COLORS.deepTeal,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    style={{
      transform: `rotate(${angleDeg}deg)`,
      transformOrigin: '50% 82%',
    }}
  >
    {/* Clean geometric minimalist hand */}
    <path
      d="M22 36V19C22 16.8 23.8 15 26 15C28.2 15 30 16.8 30 19V30M30 28V14C30 11.8 31.8 10 34 10C36.2 10 38 11.8 38 14V29M38 29V17C38 14.8 39.8 13 42 13C44.2 13 46 14.8 46 17V36C46 46 39 54 30 54C22 54 16 48 16 40V31C16 28.8 17.8 27 20 27C21.1 27 22 27.9 22 29"
      stroke={color}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Motion wave ticks */}
    <path d="M9 21C10.5 17 13 14 16 12" stroke={COLORS.amberGold} strokeWidth={3} strokeLinecap="round" />
    <path d="M52 16C54.5 19 56 22.5 56.5 26" stroke={COLORS.turquoise} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

/**
 * Orbiting minimal slashes & chevrons inspired by @whocoralarya ("into visuals").
 */
export const OrbitSlashes: React.FC<{ frame: number; colorA?: string; colorB?: string }> = ({
  frame,
  colorA = COLORS.deepTeal,
  colorB = COLORS.turquoise,
}) => {
  const items = [
    { x: -340, y: -155, sym: '/', rot: 14, c: colorA },
    { x: 350, y: -130, sym: '<', rot: -10, c: colorB },
    { x: -310, y: 155, sym: '>', rot: 8, c: colorB },
    { x: 330, y: 145, sym: '/', rot: -18, c: colorA },
    { x: 0, y: -200, sym: '|', rot: 22, c: colorA },
    { x: -180, y: -190, sym: '/', rot: -12, c: colorB },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {items.map((it, idx) => {
        const driftY = Math.sin(frame * 0.055 + idx * 1.2) * 14;
        const driftX = Math.cos(frame * 0.04 + idx * 0.9) * 10;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: `translate(${it.x + driftX}px, ${it.y + driftY}px) rotate(${it.rot + frame * 0.18}deg)`,
              fontFamily: '"LangHueyMono", monospace',
              fontSize: 42,
              fontWeight: 700,
              color: it.c,
              opacity: 0.42,
              userSelect: 'none',
            }}
          >
            {it.sym}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Animated Mandarin Tone-Contour Curves (Zero Hanzi!) drawn smoothly via SVG trim path.
 */
export const ToneCurveSvg: React.FC<{ width?: number; progress: number }> = ({
  width = 320,
  progress,
}) => {
  const p = clamp01(progress);
  // Two graceful Tone-3 (dipping-rising) contours for "Ni" and "hao"
  const len = 180;
  return (
    <svg width={width} height={58} viewBox="0 0 320 58" fill="none">
      <path
        d="M 18 20 Q 72 52, 134 14"
        stroke={COLORS.turquoise}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - p)}
      />
      <path
        d="M 182 20 Q 236 52, 300 14"
        stroke={COLORS.amberGold}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - clamp01((p - 0.18) / 0.82))}
      />
    </svg>
  );
};
