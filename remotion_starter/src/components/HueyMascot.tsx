import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLORS } from '../theme';

type HueyMascotProps = {
  size?: number;
  /** 'cream' matches official cutout icon; 'teal' matches dark-teal buddy variant */
  variant?: 'cream' | 'teal';
  /** Show Amber Gold star antenna? Set false when another element on the frame owns the 1-Gold accent! */
  goldStar?: boolean;
  /** Subtle animated blink + antenna sway driven strictly by useCurrentFrame() */
  animate?: boolean;
  /** Optional pupil look offset (-1..1) */
  lookX?: number;
  lookY?: number;
  /** Happy talking mouth openness 0..1 */
  talk?: number;
};

/**
 * Crisp vector Lang Huey star-antenna mascot driven purely by Remotion frame math.
 * Zero CSS animations (100% deterministic at 60fps).
 */
export const HueyMascot: React.FC<HueyMascotProps> = ({
  size = 240,
  variant = 'cream',
  goldStar = true,
  animate = true,
  lookX = 0,
  lookY = 0,
  talk = 0,
}) => {
  const frame = useCurrentFrame();

  // Gentle antenna sway & star pulse
  const antennaRot = animate ? Math.sin(frame * 0.14) * 5.5 : 0;
  const starScale = animate ? 1 + Math.sin(frame * 0.22) * 0.08 : 1;

  // Deterministic eye blink every ~115 frames
  const blinkCycle = frame % 115;
  const eyeScaleY = animate
    ? blinkCycle >= 98 && blinkCycle <= 104
      ? interpolate(blinkCycle, [98, 101, 104], [1, 0.08, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1
    : 1;

  const isCream = variant === 'cream';
  const bodyFill = isCream ? COLORS.warmCream : COLORS.deepTeal;
  const bodyStroke = isCream ? COLORS.deepTeal : COLORS.deepTealDark;
  const innerRing = COLORS.turquoise;
  const eyeOuter = isCream ? COLORS.deepTeal : COLORS.warmCream;
  const pupilFill = COLORS.charcoal;
  const cheekFill = goldStar ? COLORS.amberGold : COLORS.turquoise;
  const starFill = goldStar ? COLORS.amberGold : COLORS.turquoise;
  const mouthFill = goldStar ? COLORS.amberGold : COLORS.turquoise;

  const px = lookX * 5;
  const py = lookY * 4;
  const mouthDrop = 160 + talk * 16;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      style={{ display: 'block', overflow: 'visible' }}
    >
      {/* Antenna + Star */}
      <g transform={`rotate(${antennaRot} 120 52)`}>
        <line
          x1="120"
          y1="54"
          x2="120"
          y2="24"
          stroke={bodyStroke}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <line
          x1="120"
          y1="54"
          x2="120"
          y2="24"
          stroke={bodyFill}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <g transform={`translate(120 20) scale(${starScale}) translate(-120 -20)`}>
          <path
            d="M 120 4 L 125.6 15.2 L 138 17 L 129 25.6 L 131.2 38 L 120 32.1 L 108.8 38 L 111 25.6 L 102 17 L 114.4 15.2 Z"
            fill={starFill}
            stroke={COLORS.deepTeal}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Rounded-square body */}
      <rect
        x="22"
        y="50"
        width="196"
        height="172"
        rx="58"
        fill={bodyFill}
        stroke={bodyStroke}
        strokeWidth="4"
      />
      {/* Signature Turquoise inner contour */}
      <rect
        x="34"
        y="62"
        width="172"
        height="148"
        rx="47"
        fill="none"
        stroke={innerRing}
        strokeWidth="7"
      />

      {/* Rosy cheeks */}
      <circle cx="64" cy="152" r="18" fill={cheekFill} opacity={isCream ? 0.58 : 0.45} />
      <circle cx="176" cy="152" r="18" fill={cheekFill} opacity={isCream ? 0.58 : 0.45} />

      {/* Left eye */}
      <g transform={`translate(88 122) scale(1 ${eyeScaleY}) translate(-88 -122)`}>
        <circle cx="88" cy="122" r="24" fill={eyeOuter} />
        <circle cx={91 + px} cy={123 + py} r="12" fill={pupilFill} />
        <circle cx={95 + px} cy={117 + py} r="4.2" fill={COLORS.white} />
      </g>

      {/* Right eye */}
      <g transform={`translate(152 122) scale(1 ${eyeScaleY}) translate(-152 -122)`}>
        <circle cx="152" cy="122" r="24" fill={eyeOuter} />
        <circle cx={155 + px} cy={123 + py} r="12" fill={pupilFill} />
        <circle cx={159 + px} cy={117 + py} r="4.2" fill={COLORS.white} />
      </g>

      {/* Warm friendly smile */}
      <path
        d={`M 92 162 Q 120 ${mouthDrop + 18} 148 162 Q 120 ${mouthDrop + 6} 92 162 Z`}
        fill={mouthFill}
      />
    </svg>
  );
};
