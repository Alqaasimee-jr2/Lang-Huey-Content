import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS, FONTS, VideoVariant, clamp01 } from '../theme';

type SoundIrisPortalProps = {
  variant: VideoVariant;
  openProgress: number;   // 0 = closed slit, 1 = wide sculpted almond/circle opening
  expandOut: number;      // 0 = framed iris, 1 = blooms full canvas
  word: string;
  phonetic: string;
  voicePulse: number;     // 0..1 live pulse when authentic voice speaks
};

/**
 * Illustrated geometric opening sound-iris motif inspired by @hauskorai's blinking eye reveal.
 * Physically masks bold typography inside the opening iris before expanding across the Deep Teal stage.
 */
export const SoundIrisPortal: React.FC<SoundIrisPortalProps> = ({
  variant,
  openProgress,
  expandOut,
  word,
  phonetic,
  voicePulse,
}) => {
  const isVertical = variant === 'vertical';
  const w = isVertical ? 1080 : 1920;
  const h = isVertical ? 1920 : 1080;
  const cx = w / 2;
  const cy = h / 2;

  const open = clamp01(openProgress);
  const exp = clamp01(expandOut);

  // Almond eye/sound-portal radii scaling fully edge-to-edge on both 16:9 and 9:16
  const rx = (isVertical ? 360 : 490) * (1 + exp * (isVertical ? 3.2 : 2.6));
  const ry = (isVertical ? 210 : 250) * Math.max(0.02, open) * (1 + exp * (isVertical ? 6.0 : 4.2));

  const irisR = (isVertical ? 145 : 168) * (1 + voicePulse * 0.08);
  const slitW = Math.max(12, 34 * (1 - open * 0.55));

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidianTeal, overflow: 'hidden' }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <clipPath id="langHueySoundIrisClip">
            <path
              d={`M ${cx - rx} ${cy} Q ${cx} ${cy - ry * 1.45} ${cx + rx} ${cy} Q ${cx} ${cy + ry * 1.45} ${cx - rx} ${cy} Z`}
            />
          </clipPath>
        </defs>

        {/* Inside the opening iris: Monumental Deep Teal stage + sculptural inner sound ring */}
        <g clipPath="url(#langHueySoundIrisClip)">
          <rect x={0} y={0} width={w} height={h} fill={COLORS.deepTeal} />

          {/* Concentric subtle voice rings radiating when Bonjour ! speaks */}
          <circle
            cx={cx}
            cy={cy}
            r={irisR * (1.35 + voicePulse * 0.55)}
            fill="none"
            stroke="rgba(245, 240, 232, 0.16)"
            strokeWidth={3}
          />
          <circle
            cx={cx}
            cy={cy}
            r={irisR * (1.75 + voicePulse * 0.85)}
            fill="none"
            stroke="rgba(20, 189, 204, 0.22)"
            strokeWidth={2}
          />

          {/* Sculptural center iris disc that softly recedes as portal expands */}
          <g opacity={1 - exp * 0.92}>
            <circle cx={cx} cy={cy} r={irisR} fill={COLORS.obsidianTeal} />
            <circle cx={cx} cy={cy} r={irisR - 14} fill="none" stroke={COLORS.turquoise} strokeWidth={2.5} opacity={0.55} />
            {/* Single Amber Gold specular highlight dot */}
            <circle cx={cx + irisR * 0.42} cy={cy - irisR * 0.36} r={16} fill={COLORS.amberGold} />
            {/* Vertical sound slit */}
            <ellipse cx={cx} cy={cy} rx={slitW} ry={irisR * 0.52} fill={COLORS.deepTealLight} opacity={0.35} />
          </g>
        </g>

        {/* Crisp Warm Cream outline tracing the iris rim as it opens */}
        <path
          d={`M ${cx - rx} ${cy} Q ${cx} ${cy - ry * 1.45} ${cx + rx} ${cy} Q ${cx} ${cy + ry * 1.45} ${cx - rx} ${cy} Z`}
          fill="none"
          stroke={COLORS.warmCream}
          strokeWidth={4}
          opacity={Math.max(0, 1 - exp * 1.4)}
        />
      </svg>

      {/* Masked bold sculptural typography floating inside & beyond the opening iris */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          pointerEvents: 'none',
          opacity: clamp01((open - 0.15) * 1.5),
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
            transform: `scale(${0.86 + exp * 0.2})`,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.display,
              fontSize: isVertical ? 128 : 186,
              fontWeight: 900,
              color: COLORS.warmCream,
              letterSpacing: '-0.03em',
              lineHeight: 0.96,
              textShadow: '0 16px 48px rgba(7, 26, 28, 0.35)',
            }}
          >
            {word}
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: isVertical ? 28 : 30,
              fontWeight: 600,
              color: COLORS.turquoiseBright,
              opacity: clamp01((exp - 0.25) * 1.6),
              letterSpacing: '0.06em',
              transform: `translateX(${isVertical ? 0 : 120}px)`,
            }}
          >
            {phonetic}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
