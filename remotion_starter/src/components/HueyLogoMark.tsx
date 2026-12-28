import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLORS } from '../theme';

type HueyLogoMarkProps = {
  size?: number;
  goldStar?: boolean;
  animate?: boolean;
};

/**
 * Canonical Lang Huey star-antenna rounded-square mascot icon
 * driven 100% deterministically by useCurrentFrame().
 */
export const HueyLogoMark: React.FC<HueyLogoMarkProps> = ({
  size = 112,
  goldStar = true,
  animate = true,
}) => {
  const frame = useCurrentFrame();
  const antennaRot = animate ? Math.sin(frame * 0.12) * 4.5 : 0;
  const starScale = animate ? 1 + Math.sin(frame * 0.18) * 0.07 : 1;
  const blinkCycle = frame % 120;
  const eyeScaleY = animate
    ? blinkCycle >= 98 && blinkCycle <= 104
      ? interpolate(blinkCycle, [98, 101, 104], [1, 0.1, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1
    : 1;

  const starFill = goldStar ? COLORS.amberGold : COLORS.turquoise;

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
          stroke={COLORS.deepTeal}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <line
          x1="120"
          y1="54"
          x2="120"
          y2="24"
          stroke={COLORS.warmCream}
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
        fill={COLORS.warmCream}
        stroke={COLORS.deepTeal}
        strokeWidth="4.5"
      />
      <rect
        x="34"
        y="62"
        width="172"
        height="148"
        rx="47"
        fill="none"
        stroke={COLORS.turquoise}
        strokeWidth="7"
      />

      {/* Rosy cheeks */}
      <circle cx="64" cy="152" r="18" fill={COLORS.turquoise} opacity={0.34} />
      <circle cx="176" cy="152" r="18" fill={COLORS.turquoise} opacity={0.34} />

      {/* Eyes */}
      <g transform={`translate(88 122) scale(1 ${eyeScaleY}) translate(-88 -122)`}>
        <circle cx="88" cy="122" r="24" fill={COLORS.deepTeal} />
        <circle cx="91" cy="123" r="12" fill={COLORS.charcoal} />
        <circle cx="95" cy="117" r="4.2" fill={COLORS.white} />
      </g>
      <g transform={`translate(152 122) scale(1 ${eyeScaleY}) translate(-152 -122)`}>
        <circle cx="152" cy="122" r="24" fill={COLORS.deepTeal} />
        <circle cx="155" cy="123" r="12" fill={COLORS.charcoal} />
        <circle cx="159" cy="117" r="4.2" fill={COLORS.white} />
      </g>

      {/* Friendly smile */}
      <path
        d="M 92 162 Q 120 182 148 162 Q 120 170 92 162 Z"
        fill={COLORS.deepTeal}
      />
    </svg>
  );
};
