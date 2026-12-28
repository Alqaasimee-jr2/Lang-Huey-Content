import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  Sequence,
  continueRender,
  delayRender,
  useCurrentFrame,
} from 'remotion';
import { ensureFontsLoaded } from './fonts';
import { VideoVariant } from './theme';
import { CrosshairH } from './components/CrosshairH';
import { BrandLockupCard } from './components/BrandLockupLoop';

export const STARTER_DURATION_FRAMES = 360; // 6.00s @ 60fps

type StarterSampleProps = {
  variant: VideoVariant;
};

/**
 * Minimal Lang Huey 60fps starter composition demonstrating:
 * 1. Offline static .ttf font hydration via delayRender/continueRender
 * 2. CrosshairH obsidian-teal spatial opener
 * 3. Ultra-minimal Warm Cream Lang Huey closing lockup
 *
 * Replace or duplicate this composition when starting a new flagship film.
 */
export const StarterSampleVideo: React.FC<StarterSampleProps> = ({ variant }) => {
  const frame = useCurrentFrame();
  const [fontHandle] = useState(() => delayRender('Loading Lang Huey offline fonts'));

  useEffect(() => {
    ensureFontsLoaded()
      .then(() => continueRender(fontHandle))
      .catch((err) => {
        console.error('Failed to load offline fonts', err);
        continueRender(fontHandle);
      });
  }, [fontHandle]);

  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={180}>
        <CrosshairH variant={variant} guideProgress={Math.min(1, frame / 35)} />
      </Sequence>
      <Sequence from={180} durationInFrames={180}>
        <BrandLockupCard variant={variant} localFrame={Math.max(0, frame - 180)} />
      </Sequence>
    </AbsoluteFill>
  );
};
