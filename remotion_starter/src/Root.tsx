import React from 'react';
import { Composition } from 'remotion';
import { FPS } from './theme';
import { StarterSampleVideo, STARTER_DURATION_FRAMES } from './StarterSampleVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StarterSample16x9"
        component={StarterSampleVideo}
        durationInFrames={STARTER_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ variant: 'landscape' as const }}
      />
      <Composition
        id="StarterSample9x16"
        component={StarterSampleVideo}
        durationInFrames={STARTER_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ variant: 'vertical' as const }}
      />
    </>
  );
};
