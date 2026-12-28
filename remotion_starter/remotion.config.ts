import { Config } from '@remotion/cli/config';
import fs from 'node:fs';

Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);
Config.setConcurrency(4);

// In GPU-less Linux cloud containers (such as Antigravity Remote Workspace),
// software Angle ('swangle') keeps 3D perspective transforms and SVG filters rock-solid.
if (process.platform === 'linux') {
  Config.setChromiumOpenGlRenderer('swangle');
}

// Cross-platform Chrome / Chromium auto-detection (Windows, macOS, Linux).
// If none are present, Remotion automatically downloads/uses its managed headless shell.
const candidateBrowsers = [
  process.env.REMOTION_CHROME_EXECUTABLE,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter((p): p is string => Boolean(p));

for (const candidate of candidateBrowsers) {
  if (fs.existsSync(candidate)) {
    Config.setBrowserExecutable(candidate);
    break;
  }
}
