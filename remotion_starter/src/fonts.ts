import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';

let loadedPromise: Promise<void> | null = null;

/**
 * Loads all Lang Huey offline static .ttf fonts from public/fonts/
 * so headless Remotion renders never depend on external network font fetches.
 */
export const ensureFontsLoaded = (): Promise<void> => {
  if (loadedPromise) {
    return loadedPromise;
  }

  loadedPromise = Promise.all([
    loadFont({
      family: 'LangHueyNunito',
      url: staticFile('fonts/Nunito-Bold.ttf'),
      weight: '700',
      display: 'block',
    }),
    loadFont({
      family: 'LangHueyNunito',
      url: staticFile('fonts/Nunito-ExtraBold.ttf'),
      weight: '800',
      display: 'block',
    }),
    loadFont({
      family: 'LangHueyNunito',
      url: staticFile('fonts/Nunito-Black.ttf'),
      weight: '900',
      display: 'block',
    }),
    loadFont({
      family: 'LangHueyInter',
      url: staticFile('fonts/Inter-Medium.ttf'),
      weight: '500',
      display: 'block',
    }),
    loadFont({
      family: 'LangHueyInter',
      url: staticFile('fonts/Inter-SemiBold.ttf'),
      weight: '600',
      display: 'block',
    }),
    loadFont({
      family: 'LangHueyInter',
      url: staticFile('fonts/Inter-Bold.ttf'),
      weight: '700',
      display: 'block',
    }),
    loadFont({
      family: 'LangHueyMono',
      url: staticFile('fonts/CascadiaMono.ttf'),
      weight: '500',
      display: 'block',
    }),
    loadFont({
      family: 'LangHueyMono',
      url: staticFile('fonts/LiberationMono-Bold.ttf'),
      weight: '700',
      display: 'block',
    }),
  ]).then(() => undefined);

  return loadedPromise;
};
