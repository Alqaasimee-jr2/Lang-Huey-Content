import React, { useMemo } from 'react';
import { COLORS } from '../theme';

type Globe3DProps = {
  size: number;
  /** Rotation in radians driven strictly by useCurrentFrame() */
  rotationRad: number;
  /** Progress 0..1 of animated flight arcs */
  arcProgress: number;
  /** 0 = dark mode glass window, 1 = sunlit daylight window */
  daylight?: number;
  /** Allow the single Amber Gold origin beacon on Lagos */
  goldOrigin?: boolean;
};

type LatLon = {
  name: string;
  lat: number;
  lon: number;
  lang: 'EN' | 'FR' | 'ZH';
};

const ORIGIN: LatLon = { name: 'Lagos', lat: 6.5, lon: 3.4, lang: 'EN' };

const DESTINATIONS: LatLon[] = [
  { name: 'Abidjan', lat: 5.3, lon: -4.0, lang: 'FR' },
  { name: 'London', lat: 51.5, lon: -0.1, lang: 'EN' },
  { name: 'Paris', lat: 48.9, lon: 2.3, lang: 'FR' },
  { name: 'New York', lat: 40.7, lon: -74.0, lang: 'EN' },
  { name: 'Singapore', lat: 1.3, lon: 103.8, lang: 'ZH' },
  { name: 'Beijing', lat: 39.9, lon: 116.4, lang: 'ZH' },
];

const DEG = Math.PI / 180;

/** Approximate rough continent masks so the dot-matrix globe reads unmistakably as Earth. */
function isRoughLand(lat: number, lon: number): boolean {
  // Africa
  if (lat >= -35 && lat <= 35 && lon >= -18 && lon <= 52) {
    if (lat < 5 && lon < 8) return false; // Gulf of Guinea
    if (lat < -5 && lon > 42) return false;
    return true;
  }
  // Europe
  if (lat >= 36 && lat <= 68 && lon >= -10 && lon <= 45) return true;
  // Asia
  if (lat >= 8 && lat <= 68 && lon >= 45 && lon <= 145) return true;
  // North America
  if (lat >= 15 && lat <= 68 && lon >= -130 && lon <= -60) return true;
  // South America
  if (lat >= -50 && lat <= 12 && lon >= -80 && lon <= -35) return true;
  // Australia
  if (lat >= -38 && lat <= -12 && lon >= 114 && lon <= 152) return true;
  return false;
}

function latLonToVec3(lat: number, lon: number, radius = 1): [number, number, number] {
  const phi = (90 - lat) * DEG;
  const theta = (lon + 180) * DEG;
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = -radius * Math.cos(phi);
  return [x, y, z];
}

function rotatePoint(
  p: [number, number, number],
  rotY: number,
  tiltX: number,
): [number, number, number] {
  const [x, y, z] = p;
  // Y rotation
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;
  // X axial tilt
  const cosX = Math.cos(tiltX);
  const sinX = Math.sin(tiltX);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;
  return [x1, y2, z2];
}

function slerpPoints(
  a: [number, number, number],
  b: [number, number, number],
  steps: number,
  lift: number,
): [number, number, number][] {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  const sinO = Math.sin(omega);
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    let x: number;
    let y: number;
    let z: number;
    if (sinO < 0.001) {
      x = a[0] * (1 - t) + b[0] * t;
      y = a[1] * (1 - t) + b[1] * t;
      z = a[2] * (1 - t) + b[2] * t;
    } else {
      const w0 = Math.sin((1 - t) * omega) / sinO;
      const w1 = Math.sin(t * omega) / sinO;
      x = a[0] * w0 + b[0] * w1;
      y = a[1] * w0 + b[1] * w1;
      z = a[2] * w0 + b[2] * w1;
    }
    const len = Math.hypot(x, y, z) || 1;
    const alt = 1 + lift * Math.sin(Math.PI * t);
    pts.push([(x / len) * alt, (y / len) * alt, (z / len) * alt]);
  }
  return pts;
}

/**
 * Deterministic orthographic 3D dotted globe with glowing great-circle flight arcs
 * radiating from Lagos to global English, French, and Mandarin hubs.
 */
export const Globe3D: React.FC<Globe3DProps> = ({
  size,
  rotationRad,
  arcProgress,
  daylight = 0,
  goldOrigin = true,
}) => {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.40;
  const tiltX = 0.28;

  // Precompute Fibonacci sphere points once
  const sphereDots = useMemo(() => {
    const total = 440;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const list: { vec: [number, number, number]; land: boolean }[] = [];
    for (let i = 0; i < total; i++) {
      const yNorm = 1 - (i / (total - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
      const theta = golden * i;
      const lat = Math.asin(Math.max(-1, Math.min(1, yNorm))) / DEG;
      const lon = (((theta / DEG) % 360) + 540) % 360 - 180;
      const vec = latLonToVec3(lat, lon, 1);
      list.push({ vec, land: isRoughLand(lat, lon) });
    }
    return list;
  }, []);

  // Precompute 3D great-circle paths
  const rawArcs = useMemo(() => {
    const oVec = latLonToVec3(ORIGIN.lat, ORIGIN.lon, 1);
    return DESTINATIONS.map((dest, idx) => {
      const dVec = latLonToVec3(dest.lat, dest.lon, 1);
      const lift = idx === 0 ? 0.14 : 0.24 + (idx % 3) * 0.05;
      return {
        dest,
        pts: slerpPoints(oVec, dVec, 28, lift),
      };
    });
  }, []);

  const isLight = daylight > 0.5;
  const landColor = isLight ? COLORS.deepTealDark : COLORS.turquoiseBright;
  const seaColor = isLight ? 'rgba(13, 115, 119, 0.28)' : 'rgba(20, 189, 204, 0.22)';
  const rimStroke = isLight ? 'rgba(13, 115, 119, 0.48)' : 'rgba(94, 231, 244, 0.38)';

  // Project sphere dots
  const projectedDots = sphereDots.map((d) => {
    const [x, y, z] = rotatePoint(d.vec, rotationRad, tiltX);
    return { x: cx + x * r, y: cy + y * r, z, land: d.land };
  });

  // Project origin
  const originRot = rotatePoint(latLonToVec3(ORIGIN.lat, ORIGIN.lon, 1.01), rotationRad, tiltX);
  const originX = cx + originRot[0] * r;
  const originY = cy + originRot[1] * r;
  const originVisible = originRot[2] > -0.15;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ display: 'block', overflow: 'visible' }}
    >
      <defs>
        <radialGradient id="globeCoreGrad" cx="38%" cy="34%" r="68%">
          <stop
            offset="0%"
            stopColor={isLight ? '#E7F6F7' : '#123A40'}
            stopOpacity={isLight ? 0.95 : 0.92}
          />
          <stop
            offset="65%"
            stopColor={isLight ? '#CBEAEB' : '#082026'}
            stopOpacity={isLight ? 0.92 : 0.96}
          />
          <stop
            offset="100%"
            stopColor={isLight ? '#9FD7DC' : '#041013'}
            stopOpacity={0.98}
          />
        </radialGradient>
        <radialGradient id="globeAura" cx="50%" cy="50%" r="50%">
          <stop offset="68%" stopColor={COLORS.turquoise} stopOpacity={isLight ? 0.16 : 0.28} />
          <stop offset="100%" stopColor={COLORS.turquoise} stopOpacity={0} />
        </radialGradient>
        <filter id="arcGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer atmospheric glow */}
      <circle cx={cx} cy={cy} r={r * 1.32} fill="url(#globeAura)" />

      {/* Sphere body */}
      <circle cx={cx} cy={cy} r={r} fill="url(#globeCoreGrad)" stroke={rimStroke} strokeWidth={1.6} />

      {/* Subtle latitude rings */}
      {[-0.45, 0, 0.45].map((latFactor, idx) => (
        <ellipse
          key={idx}
          cx={cx}
          cy={cy + latFactor * r * 0.85}
          rx={r * Math.sqrt(1 - latFactor * latFactor)}
          ry={r * Math.sqrt(1 - latFactor * latFactor) * 0.28}
          fill="none"
          stroke={rimStroke}
          strokeWidth={0.8}
          opacity={0.45}
        />
      ))}

      {/* Back-hemisphere dots */}
      {projectedDots.map((pt, i) =>
        pt.z <= 0 ? (
          <circle
            key={`b-${i}`}
            cx={pt.x}
            cy={pt.y}
            r={pt.land ? 1.7 : 1.0}
            fill={seaColor}
            opacity={pt.land ? 0.32 : 0.14}
          />
        ) : null,
      )}

      {/* Front-hemisphere dots */}
      {projectedDots.map((pt, i) => {
        if (pt.z <= 0) return null;
        const depthAlpha = isLight ? 0.52 + 0.48 * pt.z : 0.35 + 0.65 * pt.z;
        return (
          <circle
            key={`f-${i}`}
            cx={pt.x}
            cy={pt.y}
            r={pt.land ? (isLight ? 2.9 : 2.4) + pt.z * 0.95 : 1.25}
            fill={pt.land ? landColor : seaColor}
            opacity={pt.land ? depthAlpha : depthAlpha * 0.50}
          />
        );
      })}

      {/* Animated Great-Circle Flight Arcs */}
      {rawArcs.map((arc, idx) => {
        const localStart = idx * 0.1;
        const localProg = Math.max(0, Math.min(1, (arcProgress - localStart) / 0.55));
        if (localProg <= 0.01) return null;

        const maxIdx = Math.max(1, Math.floor(localProg * (arc.pts.length - 1)));
        const projPts = arc.pts.slice(0, maxIdx + 1).map((p) => {
          const rot = rotatePoint(p, rotationRad, tiltX);
          return { x: cx + rot[0] * r, y: cy + rot[1] * r, z: rot[2] };
        });

        const pathD = projPts
          .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
          .join(' ');
        const tip = projPts[projPts.length - 1];
        const avgZ = projPts.reduce((acc, p) => acc + p.z, 0) / projPts.length;
        const arcOpacity = avgZ > -0.25 ? 0.92 : 0.28;
        const strokeColor =
          arc.dest.lang === 'FR'
            ? COLORS.turquoiseBright
            : arc.dest.lang === 'ZH'
              ? isLight
                ? COLORS.deepTeal
                : '#8AF4FF'
              : COLORS.white;

        return (
          <g key={arc.dest.name} opacity={arcOpacity} filter={isLight ? undefined : 'url(#arcGlow)'}>
            <path
              d={pathD}
              fill="none"
              stroke={isLight ? (arc.dest.lang === 'FR' ? COLORS.deepTeal : COLORS.deepTealDark) : strokeColor}
              strokeWidth={isLight ? 2.7 : 2.2}
              strokeLinecap="round"
            />
            {tip.z > -0.2 && (
              <>
                <circle
                  cx={tip.x}
                  cy={tip.y}
                  r={4.2}
                  fill={isLight && strokeColor === COLORS.white ? COLORS.deepTeal : strokeColor}
                />
                <circle
                  cx={tip.x}
                  cy={tip.y}
                  r={8.5}
                  fill="none"
                  stroke={isLight && strokeColor === COLORS.white ? COLORS.deepTeal : strokeColor}
                  strokeWidth={1.2}
                  opacity={0.45}
                />
              </>
            )}
          </g>
        );
      })}

      {/* Lagos Origin Pulse Beacon (sole Amber Gold accent on globe) */}
      {originVisible && (
        <g filter="url(#arcGlow)">
          <circle
            cx={originX}
            cy={originY}
            r={13}
            fill={goldOrigin ? COLORS.amberGold : COLORS.turquoise}
            opacity={0.25}
          />
          <circle
            cx={originX}
            cy={originY}
            r={5.5}
            fill={goldOrigin ? COLORS.amberGold : COLORS.turquoise}
            stroke={COLORS.white}
            strokeWidth={1.6}
          />
        </g>
      )}
    </svg>
  );
};
