# Lang Huey — Languages Open Borders (The Global Child) Design Spec

**Date:** 27 December 2026
**Target Folder:** `Production/Marketing/languages_open_borders/`
**Inspiration Reference:** `@anmoldoesmotion` 30s Brand Motion Piece (`Screenrecorder-2026-12-27-14-32-39-629.mp4`)

---

## 1. Objective & Platform Strategy

Produce two matched, deeply emotional, parent-and-school-facing **30.0-second (`1800 frames @ 60fps`)** cinematic motion pieces for Lang Huey built from a single master Remotion (`React` + `TypeScript`) project:

1. **`Lang_Huey_Languages_Open_Borders_16x9.mp4`** (`1920×1080`, 60fps, `yuv420p` H.264 + `48kHz` AAC stereo) — LinkedIn, X/Twitter, parent open days, and school smartboards.
2. **`Lang_Huey_Languages_Open_Borders_9x16.mp4`** (`1080×1920`, 60fps, `yuv420p` H.264 + `48kHz` AAC stereo) — Instagram Reels, TikTok, YouTube Shorts, and WhatsApp Status.

**Core Message:** *"The world your students are graduating into speaks more than one language. Start them early in Primary and JSS."*

Both cuts combine a warm, poised **normal international English narrator voiceover**, an original emotional cinematic ambient-pulse score, tactile UI foley, and **authentic Lang Huey neural French (`Bonjour !`) and Mandarin (`Nǐ hǎo !`) spoken audio clips**, while keeping on-screen typography crisp and generous enough to land cleanly on mute.

---

## 2. Canonical Brand & Visual Guardrails

- **Palette (`AGENTS.md` canonical tokens):**
  - Deep Teal: `#0D7377` (primary brand authority, portal rings, tree growth, key surfaces)
  - Deep Teal Dark: `#09565A` & Obsidian-Teal Void `#061315` (rich dark opening & depth shading)
  - Turquoise: `#14BDCC` (luminous flight trails, beacon pulses, globe arcs, leaf highlights)
  - Amber Gold: `#F4A832` (**strictly 1 focal element per frame**: e.g., opening Lagos origin dot, Act 4 circular send/play arrow, Act 5 active origin pin on the 3D globe, or mascot star)
  - Warm Cream: `#F5F0E8` (Act 6 living branching tree canvas & warm highlights)
  - Charcoal: `#1C1C1C` (frosted dark classroom window & high-contrast ink)
  - White: `#FFFFFF` (luminous stage & crisp contrast text)
- **Typography (Offline-bundled static `.ttf` via `@remotion/fonts`):**
  - `Nunito` (`700`, `800`, `900`) — warm, human, modern display typography.
  - `Inter` (`500`, `600`, `700`) — refined floating UI pills, flight path coordinates, and classroom progress rows.
- **Content & Ergonomic Constraints:**
  - **Zero Hanzi** in Mandarin cards — sound-first Pinyin with tone marks only (`Nǐ hǎo !`, `Xièxie !`, `Zàijiàn !`).
  - **Zero em-dashes / long dashes** anywhere in on-screen copy.
  - **Ultra-minimal final lockup:** rounded-square Lang Huey mascot + **`Lang Huey`** wordmark alone against the bright open sky.
  - **9:16 Safe Zones:** `>= 180px` top, `>= 260px` bottom, `>= 90px` right so Reels/TikTok/Shorts overlays never collide with copy or focal UI.

---

## 3. Master 7-Act Timeline & Audio Sync (`1800 frames @ 60fps` = `30.00s`)

| Act | Frames | Time (`s`) | Narrator Voiceover (International Studio Voice) | On-Screen Visuals & Copy |
|---|---|---|---|---|
| **1. One Word (`"Hello"`)** | `0 – 195` | `0.00 – 3.25` | *"It always starts with one word... Hello."* | Dark obsidian-teal stage with hairline architectural crosshairs. Softly depth-blurred city tags (`Lagos`, `London`, `Abidjan`, `Paris`, `Singapore`, `Beijing`) drift in Z-depth around a glowing illuminated center word **`Hello`**, which condenses into a luminous Turquoise spark. |
| **2. Branching Flight Paths & Globes** | `195 – 450` | `3.25 – 7.50` | *"And from that single word, borders begin to open... in English, French, and Mandarin."* *(soft native **`Bonjour !`** & **`Nǐ hǎo !`** accents)* | Spark traces an oscillating soundwave from left, then branches into **6 curved glowing Bezier flight paths** with animated airplane/beacon glints landing on minimalist globes and luminous cards: **`Hello`** (`English · Lagos → London`), **`Bonjour !`** (`French · Abidjan → Paris`), **`Nǐ hǎo !`** (`Mandarin · Singapore → Beijing`), **`Merci !`**, **`Xièxie !`**, and **`Primary & JSS`**. Camera tracks and zooms out cleanly to reveal the connected constellation. |
| **3. Connected World Portal** | `450 – 660` | `7.50 – 11.00` | *"What if every child grew up speaking the world's languages?"* | Constellation collapses into 6 orbiting luminous dots → snaps into a **3D glowing Deep Teal & Turquoise ring portal** (`Connected.`) on crisp white → concentric radiant rings expand full-screen into a luminous light stage revealing **`One World. Three Voices.`** (`English · French · Mandarin`) as the uplifting musical pulse drops in. |
| **4. Horizon & Glowing Card Fan** | `660 – 930` | `11.00 – 15.50` | *"Imagine them stepping into any room, on any continent, already understood."* | Bespoke Sunlit Dawn Horizon backdrop behind a frosted glass bar (`Start early · Primary & JSS`) with **1 Amber Gold** circular arrow button. Button clicks at `12.6s`, exploding into a **rotating 3D radial fan of 8 glowing English, French, and Mandarin cards** (blending glowing greeting cards + real Lang Huey Pixar Nigerian students `bonjour.png`, `salut.png`, `amina.png`, `emeka.png`), resolving into bold **`Without Borders.`** |
| **5. Classroom Journey & Rotating 3D Globe** | `930 – 1275` | `15.50 – 21.25` | *"Not crammed before an exam. Built naturally, voice by voice, from Primary 1 through JSS 3."* *(crisp native **`Bonjour !`** + **`Nǐ hǎo !`** classroom hits)* | Bespoke Misty Dawn atmospheric backdrop behind a floating dark Charcoal (`#1C1C1C`) Classroom Smartboard window. Left pane checks off early-mastery progression (`Primary 1–3 · Sound-First Greetings ✓`, `Primary 4–5 · Everyday French ✓`, `JSS 1–3 · Confident Fluency ✓`, `Mandarin · Pinyin & Tones ✓`) while smoothly fixing a red barrier row (`"Wait until university" ✕` → `"Start early in Primary & JSS" ✓`). Right pane renders a **mathematically projected rotating 3D dotted globe** with live animated great-circle flight arcs radiating from Lagos to Abidjan, Paris, London, Singapore, and Beijing. At `19.8s`, the window and atmosphere transition smoothly into bright sunlit daylight mode. |
| **6. Warm Cream Living Tree of Early Roots** | `1275 – 1605` | `21.25 – 26.75` | *"Because the world your students are graduating into speaks more than one language."* | On Lang Huey's canonical **Warm Cream (`#F5F0E8`)** canvas, camera glides across scattered milestone nodes (`Primary 1`, `Primary 4`, `JSS 1`, `JSS 3`, `English`, `Bonjour !`, `Nǐ hǎo !`, `Confidence`, `Abidjan`, `Paris`, `London`, `Singapore`, `Global Future`), pulls back, and an **organic branching tree grows smoothly from bottom-left**, connecting every Primary & JSS node and sprouting fresh Deep Teal & Turquoise leaves. |
| **7. Open Sky Finale & Minimal Lockup** | `1605 – 1800` | `26.75 – 30.00` | *"Start them early. Give them the world."* | Bespoke bright Open Sky with gentle foreground spring blossoms. Crisp centered white kinetic text morphs **`Start them early in`** **`Primary`** → **`JSS`** → **`Today.`**, then sweeps cleanly into the ultra-minimal rounded-square Lang Huey mascot + **`Lang Huey`** wordmark alone (`28.1s – 30.0s`) with a serene final fade. |

---

## 4. Architecture & File Layout

```
Production/Marketing/languages_open_borders/
├── package.json
├── tsconfig.json
├── remotion.config.ts
├── audio/
│   └── build_audio.py                 # International edge-tts narrator + 96 BPM cinematic score + real Bonjour/Ni hao + foley (-14 LUFS)
├── public/
│   ├── fonts/                         # Offline Nunito (700/800/900) + Inter (500/600/700) .ttf
│   ├── images/                        # Official mascot + Pixar student portraits + 3 bespoke zero-text cinema backdrops
│   └── audio/
│       └── master_track_30s.wav       # Broadcast-mastered 48kHz stereo soundtrack
├── src/
│   ├── index.ts
│   ├── Root.tsx                       # LanguagesOpenBorders16x9 & LanguagesOpenBorders9x16
│   ├── theme.ts                       # Canonical palette, responsive viewport helpers, timing constants
│   ├── fonts.ts                       # @remotion/fonts offline loader
│   ├── components/
│   │   ├── Globe3D.tsx                # Orthographic spherical 3D dot-matrix globe + great-circle glowing flight arcs
│   │   ├── HueyLogoMark.tsx           # Crisp animated Lang Huey rounded-square mascot lockup
│   │   └── Icons.tsx                  # Minimalist vector stroke icons (globe, plane, mic, audio wave, check, arrow)
│   ├── scenes/
│   │   ├── Act1OneWord.tsx
│   │   ├── Act2FlightPaths.tsx
│   │   ├── Act3ConnectedPortal.tsx
│   │   ├── Act4HorizonCardFan.tsx
│   │   ├── Act5ClassroomGlobeWindow.tsx
│   │   ├── Act6LivingTreeRoots.tsx
│   │   └── Act7OpenSkyFinale.tsx
│   └── LanguagesOpenBorders.tsx       # Master 1800-frame timeline sequencing all 7 acts + master audio
├── scripts/
│   └── extract_qa_sheets.py           # Extracts 16-panel keyframe contact sheets for both 16:9 and 9:16 cuts
└── out/
    ├── Lang_Huey_Languages_Open_Borders_16x9.mp4
    ├── Lang_Huey_Languages_Open_Borders_9x16.mp4
    └── qa_contact_sheets/
```

---

## 5. Verification Gate

1. **TypeScript Check:** `npx tsc --noEmit` passes with `0` errors.
2. **Audio Spec & Loudness Check:** `ffprobe` confirms `48000 Hz` stereo, `30.00s`, balanced narrator intelligibility, clean `-14 LUFS ± 1.5 LU`, peak `< -0.5 dBTP`, zero clipping, and verified audible native `Bonjour !` and `Nǐ hǎo !` hits.
3. **Render Integrity:** Both `Lang_Huey_Languages_Open_Borders_16x9.mp4` (`1920×1080`, 60fps, `1800` frames) and `Lang_Huey_Languages_Open_Borders_9x16.mp4` (`1080×1920`, 60fps, `1800` frames) encode cleanly as `yuv420p` H.264 + AAC stereo.
4. **Frame-by-Frame Visual QA:** Inspect extracted 16-frame contact sheets for both cuts to verify zero overlap/clipping, strict 1-Amber-Gold rule per frame, 9:16 safe-zone adherence, Zero-Hanzi Mandarin, zero long dashes, and ultra-minimal ending lockup.
5. **Changelog Sync:** Record the finished deliverables and verification results in `CHANGELOG.md`.
