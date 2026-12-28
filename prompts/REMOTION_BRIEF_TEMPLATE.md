# Remotion Motion-Graphics Video Brief Template

Fill out (or instruct the remote AI to fill out) this exact spec BEFORE coding a new Remotion video in `remotion_starter/`. Every completed flagship film in `reference_specs/` follows this exact structure.

---

## 1. Video Metadata

- **Video Title:** `[e.g., Lang Huey - 0.8x Slow Ear Training Spotlight]`
- **Style Archetype:** `[Style 1: Endless-Loop Spatial Motion | Style 2: 20s Silent-First Rhythm | Style 3: 30s Emotional Brand Cinema]`
- **Composition IDs:** `[Name16x9]` (`1920x1080`) & `[Name9x16]` (`1080x1920`)
- **Frame Rate & Duration:** `60fps` | `[e.g., 36.00s = 2160 frames]`
- **Audio Mode:** `[SFX-ONLY Pure Cinema (-16 LUFS) | Visual-Reactive Felt Score No-VO (-14 LUFS) | Narrated V2 Pure-SFX (-14 LUFS) | 120 BPM Studio Groove (-14 LUFS)]`
- **Target Audience:** `[Nigerian school proprietors, principals, teachers, and parents]`
- **Endless-Loop Visual Seam (Frame N-1 -> Frame 0):** `[Describe exact pixel-identical anchor, e.g., "Lang Huey -> capital H glides to center crosshair on #071A1C"]`

---

## 2. Canonical Compliance Checklist (Pre-Flight)

- [ ] Palette strictly locked to `COLORS` in `remotion_starter/src/theme.ts`
- [ ] **1-Amber-Gold rule** explicitly assigned per movement (never 2 gold objects on the same frame)
- [ ] **80%+ open negative space** across primary spatial movements
- [ ] **Zero Hanzi** (`Nǐ hǎo !`, `Xièxie !`, `Zàijiàn !` in tone-marked Pinyin only)
- [ ] **Zero long dashes** (no em-dash or en-dash in visible copy or scripts)
- [ ] **`9:16` safe zones** enforced via `getSafePadding('vertical')` (`top: 190`, `bottom: 270`, `left: 68`, `right: 96`)
- [ ] **Ultra-minimal closing lockup:** `mascot_square.png` + `Lang Huey` alone on `#F5F0E8` Warm Cream
- [ ] **Offline fonts only:** `ensureFontsLoaded()` via `staticFile('fonts/...')`

---

## 3. Master Movement & Audio Sync Table

| Movement | Time (`s`) | Frames (`@60fps`) | Audio (SFX / Music / Native Clips / VO) | Spatial Motion Graphics Choreography | Single Amber Gold Element |
|---|---|---|---|---|---|
| **1. [Hook / Loop Entry]** | `0.00 - 6.00` | `0 - 360` | `[e.g., focus_tick 0.08s, silky_air 4.8s]` | `[Describe exact spatial motion, 3D tilt, typography]` | `[Exact 1 gold item]` |
| **2. [Tension / Contrast]** | `6.00 - 12.00` | `360 - 720` | `[e.g., mech_keystrokes, sub_impact]` | `[Describe 3D search/keyboard/barrier rewrite]` | `[Exact 1 gold item]` |
| **3. [Pivot / Reveal]** | `12.00 - 18.00` | `720 - 1080` | `[e.g., dot_burst / silky_air]` | `[Describe iris/dot-matrix portal/macro zoom]` | `[Exact 1 gold item]` |
| **4. [Authentic Voices]** | `18.00 - 25.00` | `1080 - 1500` | `[e.g., bonjour.mp3 @ 18.4s, nihao.mp3 @ 22.1s]` | `[Describe sculptural greetings + Nigerian student portrait]` | `[Exact 1 gold item]` |
| **5. [Classroom Proof]** | `25.00 - 31.00` | `1500 - 1860` | `[e.g., whisper_brush, tactile_taps]` | `[Describe spatial pan / Bezier path / cycling slot]` | `[Exact 1 gold item]` |
| **6. [Lockup & Loop Wrap]** | `31.00 - 36.00` | `1860 - 2160` | `[e.g., glass_ping @ 31.3s, sub_swell @ 34.0s]` | `[Serene Lang Huey lockup -> organic morph to Frame 0]` | `[Mascot star -> Frame 0 anchor]` |

---

## 4. Bundled Assets & Components Used

- **Components (`remotion_starter/src/components/`):** `[List exact components, e.g., CrosshairH, MechanicalKeyboard, SoundIrisPortal, EditorialMotifs, BrandLockupLoop]`
- **Images (`assets/images/` -> `remotion_starter/public/images/`):** `[List exact PNG/JPG files]`
- **Authentic Audio Clips (`assets/audio/`):** `[List exact french/, mandarin/, sfx/ files]`

---

## 5. Verification Commands

```bash
cd remotion_starter
npm run typecheck
python audio_engine/<build_script>.py
npx remotion render src/index.ts <Name16x9> out/<Output_16x9>.mp4 --codec=h264 --pixel-format=yuv420p --crf=17
npx remotion render src/index.ts <Name9x16> out/<Output_9x16>.mp4 --codec=h264 --pixel-format=yuv420p --crf=17
python scripts/verify_video.py --lint-dir src --audio public/audio/<master>.wav --expected-audio-sec 36.0 --video out/<Output_16x9>.mp4 --video out/<Output_9x16>.mp4 --loop
```
