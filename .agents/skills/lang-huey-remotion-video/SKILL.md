---
name: lang-huey-remotion-video
description: >-
  Use when designing, coding, rendering, or verifying any 60fps Lang Huey motion-graphics
  video in Remotion (Endless-Loop Spatial Cinema, 20s Silent-First Rhythm Ad, or 30s
  Emotional Brand Film) inside remotion_starter/.
---

# Lang Huey Remotion 60fps Video Production Workflow

Follow this end-to-end workflow whenever building or updating a Remotion video in `remotion_starter/`.

## Mandatory Pre-Flight Reading
1. Read `rules/01_BRAND_AND_PRODUCT_TRUTH.md` and `rules/02_VISUAL_SYSTEM_AND_MASCOT.md`.
2. Read `rules/03_VIDEO_STYLES_AND_AUDIO.md` and `rules/05_VERIFICATION_AND_QA_GATES.md`.
3. Inspect `ASSET_MANIFEST.md` and reuse existing primitives in `remotion_starter/src/components/`.

## Step-by-Step Procedure

1. **Ensure Remote Environment Is Ready:**
   - If `remotion_starter/node_modules/` does not exist yet, run `bash setup_remote_linux.sh` from the repository root (or `cd remotion_starter && npm install && pip install -r audio_engine/requirements.txt`).
2. **Design the Spec First:**
   - Follow `prompts/REMOTION_BRIEF_TEMPLATE.md`.
   - Assign strictly ONE Amber Gold (`#F4A832`) focal element per movement.
   - Maintain 75% to 85%+ open negative space (`#F5F0E8`, `#071A1C`, `#0D7377`).
   - Enforce `9:16` safe zones via `getSafePadding('vertical')` (`top: 190`, `bottom: 270`, `left: 68`, `right: 96`).
   - Close with the ultra-minimal `Lang Huey` mascot + wordmark lockup on Warm Cream (`BrandLockupCard`) unless the user explicitly asks for a direct sales CTA card.
   - For endless loops, design exact pixel-identical Frame `N - 1` -> Frame `0` loop geometry (`loop_RMS < 1.0`).
3. **Hydrate Offline Assets & Fonts:**
   - Copy any extra images needed from `assets/images/` into `remotion_starter/public/images/`.
   - Always hydrate local static `.ttf` fonts via `ensureFontsLoaded()` (`delayRender` / `continueRender`). Never load Google Fonts over the network.
4. **Synthesize Broadcast Audio First:**
   - Use the `lang-huey-cinema-audio` skill (`remotion_starter/audio_engine/lang_huey_audio_lib.py`) to build the `48 kHz` stereo master WAV in `remotion_starter/public/audio/`.
5. **Implement & Register Both `16:9` and `9:16` Compositions:**
   - Register both `1920x1080` (`landscape`) and `1080x1920` (`vertical`) at `60fps` in `remotion_starter/src/Root.tsx`.
   - Never use CSS transitions or `Math.random()`; drive 100% of motion deterministically from `useCurrentFrame()` and `spring()` / `interpolate()`.
6. **Typecheck, Render & Faststart Verify:**
   ```bash
   cd remotion_starter
   npm run typecheck
   npx remotion render src/index.ts <Comp16x9> out/<Name>_16x9.mp4 --codec=h264 --pixel-format=yuv420p --crf=17
   npx remotion render src/index.ts <Comp9x16> out/<Name>_9x16.mp4 --codec=h264 --pixel-format=yuv420p --crf=17
   ```
7. **Run Automated QA Gates & Visual Inspection:**
   ```bash
   python scripts/verify_video.py \
     --lint-dir src \
     --audio public/audio/<master>.wav \
     --expected-audio-sec <SECONDS> \
     --lufs-target <-16.0 or -14.0> \
     --video out/<Name>_16x9.mp4 \
     --video out/<Name>_9x16.mp4 \
     --loop
   ```
   - Inspect every generated `out/qa/qa_sheet_*.jpg` and `out/qa/loop_seam_*.jpg` directly with `read_file` before reporting completion.
8. **Deliver Paired Social Captions:**
   - Output ready-to-post captions following `prompts/SOCIAL_CAPTIONS_TEMPLATE.md` (`0` Hanzi, `0` long dashes, CTA `https://lang-huey.vercel.app/demo`).
