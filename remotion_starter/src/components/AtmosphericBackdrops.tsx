import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS } from '../theme';

/**
 * Act 4: Sunlit Dawn Global Horizon
 * Serene golden-morning light over calm turquoise-teal ocean ripples & airy sky.
 * Strictly zero text, zero logos, driven 100% by Remotion frame math.
 */
export const DawnHorizonBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const cloudDrift = interpolate(frame, [0, 270], [-40, 48]);
  const sunGlow = 0.85 + Math.sin(frame * 0.04) * 0.1;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        style={{ display: 'block' }}
      >
        <defs>
          <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86CAD2" />
            <stop offset="42%" stopColor="#CBE9EA" />
            <stop offset="68%" stopColor="#F5F0E8" />
            <stop offset="78%" stopColor="#FBE8C8" />
          </linearGradient>
          <radialGradient id="dawnSun" cx="50%" cy="72%" r="48%">
            <stop offset="0%" stopColor="#FFF7E2" stopOpacity={0.95 * sunGlow} />
            <stop offset="40%" stopColor="#F5F0E8" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#CBE9EA" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="dawnSea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B8F96" />
            <stop offset="38%" stopColor="#0D7377" />
            <stop offset="100%" stopColor="#074447" />
          </linearGradient>
          <radialGradient id="seaShimmer" cx="50%" cy="0%" r="60%">
            <stop offset="0%" stopColor="#FFF4DC" stopOpacity={0.52} />
            <stop offset="55%" stopColor="#5EE7F4" stopOpacity={0.22} />
            <stop offset="100%" stopColor="#0D7377" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Sky */}
        <rect x="0" y="0" width="1920" height="790" fill="url(#dawnSky)" />
        <rect x="0" y="0" width="1920" height="790" fill="url(#dawnSun)" />

        {/* Soft atmospheric clouds drifting gently */}
        <g transform={`translate(${cloudDrift} 0)`} opacity={0.48}>
          <ellipse cx="420" cy="240" rx="340" ry="52" fill="#FFFFFF" />
          <ellipse cx="520" cy="222" rx="220" ry="42" fill="#FFFFFF" />
          <ellipse cx="1480" cy="290" rx="380" ry="58" fill="#FFFFFF" />
          <ellipse cx="1360" cy="272" rx="230" ry="44" fill="#FFFFFF" />
          <ellipse cx="960" cy="180" rx="290" ry="38" fill="#FFFFFF" opacity={0.65} />
        </g>

        {/* Distant tranquil horizon mountain silhouette */}
        <path
          d="M 0 778 Q 360 742 740 766 T 1440 755 T 1920 770 L 1920 790 L 0 790 Z"
          fill="#6FAEB5"
          opacity={0.42}
        />

        {/* Calm turquoise-teal ocean */}
        <rect x="0" y="776" width="1920" height="304" fill="url(#dawnSea)" />
        <rect x="0" y="776" width="1920" height="220" fill="url(#seaShimmer)" />

        {/* Subtle animated horizon water glints */}
        {Array.from({ length: 14 }).map((_, i) => {
          const y = 794 + i * 19;
          const w = 420 - i * 14 + Math.sin(frame * 0.08 + i * 1.1) * 32;
          const xOff = Math.sin(frame * 0.05 + i * 0.9) * 24;
          return (
            <rect
              key={i}
              x={960 - w / 2 + xOff}
              y={y}
              width={Math.max(60, w)}
              height={3.2}
              rx={2}
              fill="#FFF6E5"
              opacity={0.38 - i * 0.022}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Act 5: Misty Highland Dawn Backdrop
 * Smoothly transitions from serene twilight slate-teal (daylight=0)
 * into bright sunlit golden-cream morning mist (daylight=1).
 */
export const MistyValleyBackdrop: React.FC<{ daylight: number }> = ({ daylight }) => {
  const frame = useCurrentFrame();
  const mistDriftA = interpolate(frame, [0, 345], [-60, 70]);
  const mistDriftB = interpolate(frame, [0, 345], [50, -55]);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Twilight / Dawn Dark Layer */}
      <AbsoluteFill style={{ opacity: 1 - daylight * 0.92 }}>
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          style={{ display: 'block' }}
        >
          <defs>
            <linearGradient id="mistNightSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0C2428" />
              <stop offset="48%" stopColor="#163F44" />
              <stop offset="100%" stopColor="#091C1F" />
            </linearGradient>
            <radialGradient id="mistMoonGlow" cx="50%" cy="28%" r="55%">
              <stop offset="0%" stopColor="#32A8B4" stopOpacity={0.34} />
              <stop offset="100%" stopColor="#0C2428" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect width="1920" height="1080" fill="url(#mistNightSky)" />
          <rect width="1920" height="1080" fill="url(#mistMoonGlow)" />
          {/* Distant layered mountain ridges */}
          <path
            d="M 0 640 Q 260 510 540 590 T 1180 540 T 1920 610 L 1920 1080 L 0 1080 Z"
            fill="#123438"
            opacity={0.78}
          />
          <g transform={`translate(${mistDriftA} 0)`} opacity={0.28}>
            <ellipse cx="640" cy="650" rx="640" ry="90" fill="#B5E5EA" />
            <ellipse cx="1420" cy="690" rx="680" ry="95" fill="#B5E5EA" />
          </g>
          <path
            d="M 0 770 Q 320 650 720 735 T 1460 675 T 1920 740 L 1920 1080 L 0 1080 Z"
            fill="#0A2226"
          />
          <g transform={`translate(${mistDriftB} 0)`} opacity={0.22}>
            <ellipse cx="960" cy="840" rx="840" ry="110" fill="#5EE7F4" />
          </g>
        </svg>
      </AbsoluteFill>

      {/* Sunlit Daylight Bloom Layer */}
      <AbsoluteFill style={{ opacity: daylight }}>
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          style={{ display: 'block' }}
        >
          <defs>
            <linearGradient id="mistDaySky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BCE6EA" />
              <stop offset="48%" stopColor="#EBF5F4" />
              <stop offset="100%" stopColor="#F5F0E8" />
            </linearGradient>
            <radialGradient id="mistDaySun" cx="50%" cy="22%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#EBF5F4" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect width="1920" height="1080" fill="url(#mistDaySky)" />
          <rect width="1920" height="1080" fill="url(#mistDaySun)" />
          <path
            d="M 0 650 Q 260 520 540 600 T 1180 550 T 1920 620 L 1920 1080 L 0 1080 Z"
            fill="#97C9CE"
            opacity={0.42}
          />
          <g transform={`translate(${mistDriftA} 0)`} opacity={0.62}>
            <ellipse cx="640" cy="660" rx="660" ry="92" fill="#FFFFFF" />
            <ellipse cx="1420" cy="700" rx="680" ry="96" fill="#FFFFFF" />
          </g>
          <path
            d="M 0 790 Q 340 680 740 755 T 1480 700 T 1920 760 L 1920 1080 L 0 1080 Z"
            fill="#6FA8AE"
            opacity={0.34}
          />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Act 7: Bright Open Sky with Swaying Foreground Spring Blossoms
 * Directly mirrors the emotional calm & spacious open sky finale of the reference,
 * leaving the upper 75% completely clear for centered white copy & minimal Lang Huey lockup.
 */
export const OpenSkyBlossomsBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const breeze = Math.sin(frame * 0.045);
  const cloudShift = interpolate(frame, [0, 195], [-30, 36]);

  const stems = [
    { x: 140, h: 245, lean: -14, blossoms: 5, scale: 0.95 },
    { x: 310, h: 295, lean: 12, blossoms: 6, scale: 1.05 },
    { x: 510, h: 225, lean: -8, blossoms: 4, scale: 0.9 },
    { x: 700, h: 265, lean: 16, blossoms: 5, scale: 1.0 },
    { x: 920, h: 215, lean: -10, blossoms: 4, scale: 0.88 },
    { x: 1130, h: 270, lean: 14, blossoms: 6, scale: 1.02 },
    { x: 1340, h: 235, lean: -12, blossoms: 5, scale: 0.92 },
    { x: 1550, h: 290, lean: 10, blossoms: 6, scale: 1.06 },
    { x: 1760, h: 240, lean: -15, blossoms: 5, scale: 0.96 },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        style={{ display: 'block' }}
      >
        <defs>
          <linearGradient id="openSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E7D96" />
            <stop offset="36%" stopColor="#48A4BA" />
            <stop offset="72%" stopColor="#8ECFD8" />
            <stop offset="100%" stopColor="#D7EFEF" />
          </linearGradient>
          <radialGradient id="openSkySun" cx="50%" cy="38%" r="58%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.22} />
            <stop offset="65%" stopColor="#F5F0E8" stopOpacity={0.08} />
            <stop offset="100%" stopColor="#1E7D96" stopOpacity={0} />
          </radialGradient>
          <filter id="softBokeh" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <rect width="1920" height="1080" fill="url(#openSkyGrad)" />
        <rect width="1920" height="1080" fill="url(#openSkySun)" />

        {/* Very subtle airy high clouds */}
        <g transform={`translate(${cloudShift} 0)`} opacity={0.18}>
          <ellipse cx="420" cy="210" rx="340" ry="44" fill="#FFFFFF" />
          <ellipse cx="1490" cy="260" rx="380" ry="48" fill="#FFFFFF" />
        </g>

        {/* Soft blurred background blossom haze along bottom edge */}
        <g filter="url(#softBokeh)" opacity={0.48}>
          {stems.map((s, idx) => (
            <circle
              key={`bg-${idx}`}
              cx={s.x + 55}
              cy={1080 - s.h * 0.65}
              r={46}
              fill={idx % 2 === 0 ? '#FFFFFF' : '#E3F7F6'}
            />
          ))}
        </g>

        {/* Crisp swaying foreground botanical stems & white spring blossoms (bottom 26%) */}
        {stems.map((s, idx) => {
          const sway = breeze * (8 + (idx % 3) * 4);
          const topX = s.x + s.lean + sway;
          const topY = 1080 - s.h;
          const ctrlX = s.x + s.lean * 0.4 + sway * 0.5;
          const ctrlY = 1080 - s.h * 0.52;

          return (
            <g key={`stem-${idx}`}>
              <path
                d={`M ${s.x} 1095 Q ${ctrlX} ${ctrlY} ${topX} ${topY}`}
                fill="none"
                stroke="#185C5E"
                strokeWidth={4.2}
                strokeLinecap="round"
                opacity={0.78}
              />
              {/* Botanical leaves */}
              <ellipse
                cx={(s.x + topX) * 0.5 - 16}
                cy={1080 - s.h * 0.42}
                rx={18}
                ry={7}
                transform={`rotate(-32 ${(s.x + topX) * 0.5 - 16} ${1080 - s.h * 0.42})`}
                fill="#1E7B7D"
                opacity={0.75}
              />
              <ellipse
                cx={(s.x + topX) * 0.5 + 16}
                cy={1080 - s.h * 0.60}
                rx={17}
                ry={6.5}
                transform={`rotate(28 ${(s.x + topX) * 0.5 + 16} ${1080 - s.h * 0.60})`}
                fill="#299496"
                opacity={0.72}
              />
              {/* Delicate 5-petal white spring blossoms */}
              {Array.from({ length: s.blossoms }).map((_, bIdx) => {
                const frac = 0.42 + (bIdx / Math.max(1, s.blossoms - 1)) * 0.58;
                const bx = s.x * (1 - frac) + topX * frac + (bIdx % 2 === 0 ? -22 : 22);
                const by = 1080 - s.h * frac + (bIdx % 3) * 8;
                const br = (10 + (bIdx % 3) * 2.5) * s.scale;
                return (
                  <g key={`bl-${idx}-${bIdx}`} transform={`translate(${bx} ${by})`}>
                    {[0, 72, 144, 216, 288].map((ang) => (
                      <ellipse
                        key={ang}
                        cx={0}
                        cy={-br * 0.72}
                        rx={br * 0.48}
                        ry={br * 0.74}
                        transform={`rotate(${ang})`}
                        fill={COLORS.white}
                        opacity={0.94}
                      />
                    ))}
                    <circle cx={0} cy={0} r={br * 0.32} fill={COLORS.warmCream} />
                    <circle cx={0} cy={0} r={br * 0.16} fill={COLORS.deepTeal} opacity={0.45} />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Floating gentle sunlit pollen/petals drifting upward */}
        {[240, 560, 880, 1210, 1520, 1740].map((px, i) => {
          const y = 960 - ((frame * (0.9 + (i % 3) * 0.35) + i * 70) % 440);
          const x = px + Math.sin(frame * 0.03 + i * 2) * 28;
          return (
            <circle
              key={`pet-${i}`}
              cx={x}
              cy={y}
              r={3.5 + (i % 3) * 1.5}
              fill={COLORS.white}
              opacity={0.55}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
