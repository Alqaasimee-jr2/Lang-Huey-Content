# Lang Huey — Silent-First Rhythm Ad (20s Kinetic Data & Motion Ad) Design Spec

**Date:** 27 December 2026
**Target Folder:** `Production/Marketing/silent_first_rhythm_ad/`
**Inspiration Reference:** `@motionbyernie` Duolingo Concept Ad (`Screenrecorder-2026-12-27-14-34-21-508.mp4`)

---

## 1. Objective & Platform Strategy

Produce two matched, scroll-stopping **20.0-second (`1200 frames @ 60fps`, `120 BPM`)** silent-first kinetic motion ads for Lang Huey built from a single master Remotion project:

1. **`Lang_Huey_Silent_First_Rhythm_Ad_16x9.mp4`** (`1920×1080`, 60fps, H.264 + AAC stereo) — LinkedIn, X/Twitter, Smartboards.
2. **`Lang_Huey_Silent_First_Rhythm_Ad_9x16.mp4`** (`1080×1920`, 60fps, H.264 + AAC stereo) — Instagram Reels, TikTok, YouTube Shorts, WhatsApp Status.

Both cuts are engineered to deliver 100% impact **on mute** via bold 2-to-4-word rhythmic kinetic typography, tactile UI transitions, and crisp iconography, while rewarding sound-on viewers with an original 120 BPM upbeat percussive groove, crisp UI clicks/whooshes, and authentic Lang Huey French & Mandarin audio hits.

---

## 2. Canonical Brand & Visual Rules

- **Palette (`AGENTS.md` canonical tokens):**
  - Deep Teal: `#0D7377` (primary commanding brand stage & ink)
  - Deep Teal Dark: `#09565A` (subtle depth shading & concentric rings)
  - Turquoise: `#14BDCC` (luminous kinetic ribbons, orbiting spark dots, secondary accents)
  - Amber Gold: `#F4A832` (**strictly 1 focal element per frame**: e.g., mascot star antenna, `"70%"` headline punch, single checkmark badge on `"No problem."`, or single `TAP TO LISTEN` pill on Scene 7)
  - Warm Cream: `#F5F0E8` (soft warm highlight / mascot body)
  - White: `#FFFFFF` (crisp high-contrast kinetic stage)
  - Charcoal: `#1C1C1C` (floating dark classroom card & crisp body ink)
- **Typography (Offline-bundled static `.ttf` via `@remotion/fonts`):**
  - `Nunito` (`700`, `800`, `900`) — rounded, friendly, bold display typography matching Lang Huey's voice and `@motionbyernie` kinetic geometry.
  - `Inter` (`500`, `600`, `700`) — crisp micro-UI badges and classroom card controls.
- **Content Constraints:**
  - Zero em-dashes / long dashes anywhere in copy.
  - Zero Hanzi in Chinese/Mandarin references — sound-first Pinyin with tone marks only (`Nǐ hǎo !`).
  - Ultra-minimal final lockup: rounded-square mascot morphing into **`Lang Huey`** alone on crisp light stage.
  - Safe-zone margins on `9:16` (`>= 180px` top, `>= 260px` bottom, `>= 90px` right) so Reels/TikTok/Shorts overlays never obscure text or focal UI.

---

## 3. Master Timeline & Beat Map (`120 BPM`, 1 beat = `0.50s` = `30 frames`)

Total duration: **1,200 frames (`20.00s @ 60fps`)**.

| Scene | Frames | Time (`s`) | Copy (Silent-First) | Choreography & Motion Signature | Audio Sync |
|---|---|---|---|---|---|
| **1. Mascot Pop + Orbital Ribbons** | `0 – 105` | `0.00 – 1.75` | *(Visual hook)* | Lang Huey vector mascot pops center with squash-and-stretch spring. Two thick Deep Teal & Turquoise SVG ribbons whip in from top & bottom, trace a tight glowing circular orbit around Huey with radiating accent strokes, then unwind and whip off-screen with directional stretch. | Beat 1 groove entry (`0.00s`), spring pop (`0.08s`), ribbon orbital whoosh (`0.50s` & `1.35s`) |
| **2. Kinetic Data Hook + Huey Peek** | `105 – 315` | `1.75 – 5.25` | **`70%`** *(Gold)* **`forgotten in 7 days.`** → *(Huey peeks)* **`We got you.`** | Word-by-word spring wave enters left-to-right (`70%`, `forgotten`, `in`, `7 days.`), holding cleanly so LinkedIn viewers read effortlessly (`1.75–3.35s`). At `3.35s` (frame `201`), stat lifts smoothly upward and softens while **Huey peeks up from bottom-left** and pops a crisp rounded pill speech bubble: **`We got you.`** | Crisp staggered woodblock/click hits on word landings + bubble pop (`3.50s`) |
| **3. Rapid Beat-Synced Color-Flip Cards** | `315 – 495` | `5.25 – 8.25` | **`No specialist?`** → **`No internet?`** → **`No problem.`** | A luminous Turquoise dot drops from top (`5.15s`) and drives 3 crisp 1.0s (`60f`) beat-synced color inversions with orbiting spark dot & crisp stroke icons:<br>• `315–375`: Deep Teal bg, White **`No specialist?`** + clean graduation/teacher icon<br>• `375–435`: Crisp White bg, Deep Teal **`No internet?`** + clean wifi-off icon<br>• `435–495`: Deep Teal bg, White **`No problem.`** + single Amber Gold check icon<br>Closes with a snappy radial iris expand from center dot (`477–495`). | Sharp snare/UI snap right on frames `315`, `375`, `435` + iris sweep (`480`) |
| **4. Icon Morph → Brand Reveal** | `495 – 615` | `8.25 – 10.25` | **`Discover Lang Huey`** | Rounded-square Lang Huey mascot app icon squashes/pops in at center (`495–525`), smoothly glides left (`530–565`) while typing/sliding out **`Discover Lang Huey`** in Deep Teal & Charcoal (cleanly readable hold until `615`). | Clean Lang Huey `sfx_correct` harmonic lock-in chime (`530`) |
| **5. Concentric Iris + 3D Smartboard Showcase + Ribbon Whip** | `615 – 810` | `10.25 – 13.50` | UI readable on mute: **`Primary 1–JSS 3`**, **`100% Offline`**, **`0.8x Slow`**, **`Native Audio`**, **`Bonjour !`**, **`Nǐ hǎo !`** | Concentric Deep Teal & Turquoise circular rings expand from center (`615–645`) as a **3D-perspective tilted Lang Huey Classroom Smartboard** (landscape board on `16:9`; tall classroom display card on `9:16`) rotates smoothly into view. Tactile floating feature pills pop out in 3D parallax (`100% Offline`, `Native Audio`, `0.8x Slow`, `French + Mandarin`, `Active Recall`). At `745`, a sweeping Turquoise SVG ribbon snakes diagonally behind the board and whips the board swiftly off-screen left (`765–800`). | Rapid staggered pitch-stepped `sfx_click` pops (`650–725`) + elastic ribbon whip (`760`) |
| **6. Ribbon Collapse → Circle Pop → Curved Kinetic Text** | `810 – 960` | `13.50 – 16.00` | **`Autonomous French & Mandarin.`** | Flowing ribbon collapses cleanly into a single glowing center dot (`810–830`) → bursts into a full-screen Deep Teal `#0D7377` circle (`830–852`). Crisp bold White typography **`Autonomous French & Mandarin.`** enters on an animated curved SVG arc that elastically straightens flat across center (`850–900`) and holds cleanly (`900–960`). | Sub-bass drop (`832`) + elastic snap (`855`) + uplifting synth chord |
| **7. 3D Floating Interactive Classroom Card** | `960 – 1080` | `16.00 – 18.00` | **`Listen & Repeat`** • **`Bonjour !`** • **`Nǐ hǎo !`** • **`100% OFFLINE`** • **`TAP TO LISTEN`** | Deep Teal circle shrinks into a luminous backdrop halo behind a **3D-tilted Charcoal (`#1C1C1C`) floating Lang Huey classroom card** featuring authentic Pixar-style Nigerian student art (`bonjour.png` / `amina.png`), animated live waveform bars, **`Bonjour !`** + sound-first **`Nǐ hǎo !`** pill, and **1 Amber Gold** `TAP TO LISTEN` button that physically presses down on beat (`995`) triggering ripples & audio playback! | Tactile button click (`995`) + real authentic Lang Huey neural French **`Bonjour !`** voice clip (`1000`) |
| **8. Ribbon Spiral Wipe → Ultra-Minimal Final Lockup** | `1080 – 1200` | `18.00 – 20.00` | **`Lang Huey`** *(nothing else on screen)* | Floating card gently shrinks away as a crisp Deep Teal + Turquoise ribbon sweeps in from the right (`1075`), spirals into a neat center circle (`1095–1120`), collapses into the rounded-square Lang Huey mascot icon (`1122`), glides left (`1135–1155`), and cleanly reveals **`Lang Huey`** alone on crisp white stage (`1140–1192`), fading gently to a clean end (`1192–1200`). | Spiral whoosh (`1085`) + warm final resolution chime + clean tail fade |

---

## 4. Architecture & File Layout

```
Production/Marketing/silent_first_rhythm_ad/
├── package.json
├── tsconfig.json
├── remotion.config.ts
├── audio/
│   └── build_audio.py               # Deterministic 120 BPM groove + tactile SFX + real Lang Huey clips (-14 LUFS)
├── public/
│   ├── fonts/                       # Copied offline Nunito + Inter .ttf weights
│   ├── images/                      # Copied official mascot + Pixar classroom art
│   └── audio/
│       └── master_track_20s.wav     # Generated 48kHz stereo master audio track
├── src/
│   ├── index.ts                     # registerRoot(RemotionRoot)
│   ├── Root.tsx                     # LangHueyRhythm16x9 & LangHueyRhythm9x16 compositions
│   ├── theme.ts                     # Canonical tokens, timing grid, responsive helpers
│   ├── fonts.ts                     # @remotion/fonts offline loader
│   ├── components/
│   │   ├── HueyMascot.tsx           # Crisp animated SVG Lang Huey mascot (blinking, star twinkle, squash)
│   │   ├── Icons.tsx                # Crisp vector stroke icons (teacher/specialist, wifi-off, check, speaker, offline)
│   │   └── RibbonPath.tsx           # Animated SVG stroke-dasharray / stroke-dashoffset ribbon helper
│   ├── scenes/
│   │   ├── Scene1MascotOrbit.tsx
│   │   ├── Scene2KineticHook.tsx
│   │   ├── Scene3ColorFlips.tsx
│   │   ├── Scene4BrandReveal.tsx
│   │   ├── Scene5Smartboard3D.tsx
│   │   ├── Scene6CurvedText.tsx
│   │   ├── Scene7FloatingCard.tsx
│   │   └── Scene8FinalLockup.tsx
│   └── LangHueyRhythmAd.tsx         # Master 1200-frame timeline sequencing all 8 scenes + audio
├── scripts/
│   └── extract_qa_sheets.py         # Extracts 16-panel keyframe contact sheets for both 16:9 and 9:16 renders
└── out/
    ├── Lang_Huey_Silent_First_Rhythm_Ad_16x9.mp4
    ├── Lang_Huey_Silent_First_Rhythm_Ad_9x16.mp4
    └── qa_contact_sheets/
```

---

## 5. Verification Gate

1. **TypeScript & Remotion Sanity**: `npx tsc --noEmit` passes with `0` errors.
2. **Audio Quality Audit**: `ffprobe` confirms `48000 Hz` stereo, exact `20.00s` duration, clean loudness (`-14 LUFS ± 1.5 LU`, peak `< -0.5 dBTP`, zero clipping).
3. **Render Integrity**: Both `Lang_Huey_Silent_First_Rhythm_Ad_16x9.mp4` (`1920×1080`, 60fps, `20.00s`) and `Lang_Huey_Silent_First_Rhythm_Ad_9x16.mp4` (`1080×1920`, 60fps, `20.00s`) render cleanly with `yuv420p` H.264 + AAC stereo for universal LinkedIn/X/Instagram/WhatsApp playback.
4. **Visual Frame-by-Frame QA**: Visually inspect extracted 16-frame contact sheets from both 16:9 and 9:16 videos to verify:
   - Legible typography on mute across all 8 scenes.
   - Strict 1-Amber-Gold-element rule per frame.
   - Zero clipping, overlap, or unsafe edge proximity in 9:16 Reels safe zones.
   - Zero Hanzi and zero em-dashes.
5. **Changelog Sync**: Log the completed deliverables in `CHANGELOG.md`.
