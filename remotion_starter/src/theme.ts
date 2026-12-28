/**
 * Unified Canonical Lang Huey Design Tokens, 60fps Timing Math & Safe Zones.
 *
 * Strictly enforces:
 * - Official Lang Huey color system
 * - 1-Amber-Gold-per-frame discipline (#F4A832)
 * - Offline Nunito + Inter + CascadiaMono typography
 * - 9:16 Reels/TikTok/Shorts/WhatsApp safe zones
 * - Zero Hanzi & zero long dashes
 */

export const FPS = 60;
export const BPM = 120;
export const BEAT_FRAMES = 30; // 0.500s per beat @ 120 BPM
export const BAR_FRAMES = 120; // 2.000s per bar (4 beats)

export const beat = (n: number): number => Math.round(n * BEAT_FRAMES);
export const bar = (n: number): number => Math.round(n * BAR_FRAMES);

export const COLORS = {
  deepTeal: '#0D7377',
  deepTealDark: '#09565A',
  deepTealLight: '#129297',
  obsidianTeal: '#071A1C',
  obsidianCard: '#0C2427',
  obsidianLine: 'rgba(20, 189, 204, 0.14)',
  turquoise: '#14BDCC',
  turquoiseBright: '#5CE6F2',
  turquoiseSoft: 'rgba(20, 189, 204, 0.16)',
  turquoiseGlow: 'rgba(20, 189, 204, 0.42)',
  amberGold: '#F4A832',
  amberSoft: 'rgba(244, 168, 50, 0.18)',
  warmCream: '#F5F0E8',
  warmSand: '#EAE1D2',
  creamGridLine: 'rgba(13, 115, 119, 0.11)',
  tealGridLine: 'rgba(255, 255, 255, 0.12)',
  white: '#FFFFFF',
  charcoal: '#1C1C1C',
  charcoalSoft: '#2A3133',
  charcoalCard: '#222629',
  charcoalWindow: '#151A1C',
  mutedInk: '#4A5F62',
  mutedLight: 'rgba(245, 240, 232, 0.58)',
  softGreen: '#22B573',
  softRed: '#E05656',
} as const;

export const FONTS = {
  display: '"LangHueyNunito", "Nunito", sans-serif',
  ui: '"LangHueyInter", "Inter", sans-serif',
  mono: '"LangHueyMono", "Cascadia Mono", monospace',
} as const;

export const SPRINGS = {
  crisp: { damping: 24, stiffness: 220, mass: 0.85 },
  snappy: { damping: 18, stiffness: 260, mass: 0.78 },
  smooth: { damping: 26, stiffness: 140, mass: 0.95 },
  bouncy: { damping: 13, stiffness: 190, mass: 0.85 },
  silky: { damping: 28, stiffness: 110, mass: 1.05 },
  heavy: { damping: 18, stiffness: 95, mass: 1.3 },
} as const;

export type VideoVariant = 'landscape' | 'vertical';
export type AdVariant = VideoVariant;

export const SAFE_9X16 = {
  top: 190,
  bottom: 270,
  left: 68,
  right: 96,
} as const;

export const SAFE_16X9 = {
  top: 64,
  bottom: 64,
  left: 88,
  right: 88,
} as const;

export const getSafePadding = (variant: VideoVariant) =>
  variant === 'vertical' ? SAFE_9X16 : SAFE_16X9;

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));
