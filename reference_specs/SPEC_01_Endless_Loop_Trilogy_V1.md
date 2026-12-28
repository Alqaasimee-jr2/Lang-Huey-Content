# Lang Huey Endless-Loop Trilogy Design Spec

**Date:** 27 December 2026
**Target Folder:** `Production/Marketing/lang_huey_loop_trilogy/`
**Inspiration Reference:** `@itswylvo` 16s Kinetic Localization Piece (`Screenrecorder-2026-12-26-07-39-44-223.mp4`)

---

## 1. Objective & Trilogy Scope

Produce a cohesive 3-video endless-loop flagship motion trilogy for **Lang Huey**, built from one modular Remotion (`React` + `TypeScript`) project exporting **6 matched `60fps` MP4 cuts** (`16:9` landscape + `9:16` vertical for each video):

1. **Video 1: Intro to Lang Huey (`24.00s` / `1440 frames` / `12 bars @ 120 BPM`)**
   - `Lang_Huey_01_Intro_Loop_16x9.mp4` (`1920x1080`, 60fps)
   - `Lang_Huey_01_Intro_Loop_9x16.mp4` (`1080x1920`, 60fps)
2. **Video 2: What is Lang Huey (`28.00s` / `1680 frames` / `14 bars @ 120 BPM`)**
   - `Lang_Huey_02_What_Is_Loop_16x9.mp4` (`1920x1080`, 60fps)
   - `Lang_Huey_02_What_Is_Loop_9x16.mp4` (`1080x1920`, 60fps)
3. **Video 3: Why Lang Huey (`28.00s` / `1680 frames` / `14 bars @ 120 BPM`)**
   - `Lang_Huey_03_Why_Loop_16x9.mp4` (`1920x1080`, 60fps)
   - `Lang_Huey_03_Why_Loop_9x16.mp4` (`1080x1920`, 60fps)

**Audience & Positioning:** Dual-appeal for Nigerian school proprietors/principals and parents together: classroom-real, globally ambitious, zero on-screen prices, spotlighting Primary 1 to JSS 3 NERDC French + 3-level sound-first Mandarin, 100% offline execution (`0 KB` internet) on smartboards or laptops/projectors, and child speaking confidence.

---

## 2. Canonical Brand Guardrails & Triple-Layer Loop Standard

### 2.1 Visual Tokens (`AGENTS.md`)
- **Deep Teal:** `#0D7377` (primary brand authority, active selection fills, badges)
- **Obsidian-Teal Dark:** `#071A1C` and **Charcoal:** `#1C1C1C` (high-contrast dark matrix & card stages)
- **Turquoise:** `#14BDCC` (luminous cursor tags, active highlights, audio waveforms, live brackets)
- **Amber Gold:** `#F4A832` (**strictly 1 focal element per frame**: e.g., active blinking cursor caret, single primary play ring, or mascot star accent)
- **Warm Cream:** `#F5F0E8` and **White:** `#FFFFFF` (surgical studio drafting-grid stages & minimal lockup)

### 2.2 Offline Typography (`@remotion/fonts`, Zero Network Requests)
- **`Nunito`** (`Nunito-Bold.ttf`, `Nunito-ExtraBold.ttf`, `Nunito-Black.ttf` copied from `Production/Marketing/languages_open_borders/public/fonts/`): bold editorial display & kinetic greetings.
- **`Inter`** (`Inter-Medium.ttf`, `Inter-SemiBold.ttf`, `Inter-Bold.ttf` copied from `Production/Marketing/languages_open_borders/public/fonts/`): UI buttons, measurement brackets, pill tags, and metadata.
- **`Cascadia Mono`** (`CascadiaMono.ttf` copied from `C:\Windows\Fonts\CascadiaMono.ttf` with `LiberationMono-Bold.ttf` fallback weight): repeating phrase matrices, cursor tags (`en`, `fr`, `zh`, `0 KB`, `0.8x`), and live `//` inline typed callouts.

### 2.3 Content, Ergonomics & Safe Zones
- **Zero Hanzi:** All Mandarin text uses sound-first tone-marked Pinyin + plain-English sound-alikes (`Nǐ hǎo !` `[ nee how ]`, `Xièxie !` `[ shyeh-shyeh ]`).
- **Zero Long Dashes:** No em-dashes or en-dashes anywhere in on-screen copy or spoken script.
- **Ultra-Minimal Brand Lockup:** Rounded-square Lang Huey mascot (`mascot_square.png`) + `Lang Huey` wordmark alone on Warm Cream (`#F5F0E8`) right before the loop match-cut (no URLs or clutter; social captions carry `lang-huey.vercel.app/demo`).
- **`9:16` Safe Zones:** `>= 180px` top, `>= 260px` bottom, `>= 90px` right so Instagram Reels, TikTok, YouTube Shorts, and WhatsApp Status overlays never clip copy or controls.

### 2.4 Triple-Layer Endless-Loop Mechanics (`120 BPM` = `30 frames/beat`, `120 frames/bar`)
1. **Verbal Loop Bridge:** Narrator begins immediately at `0.05s` with a complete standalone hook and closes at `duration - 1.75s` with a continuation clause ending at `duration - 0.08s`, flowing straight into `0.05s` on repeat.
2. **Visual Match-Cut Bridge:** Frame `N - 1` transitions smoothly into the exact pixel geometry, color canvas, and focal cursor position of Frame `0`.
3. **Circular Audio Wrap:** `audio/build_audio.py` generates an original `120 BPM` percussive editorial groove per video with **circular reverb and tail folding** back onto `0.000s` (with a `10ms` micro-crossfade at the seam) so playback loops cleanly with zero click and zero silence dip.

---

## 3. Verified Local Audio & Visual Source Assets

- **Studio Narrator:** `edge-tts` (`en-US-BrianNeural`), verified clear `"J S S 3"` pronunciation, line-by-line timing enforcement with automatic zero-overlap checks.
- **Authentic Lang Huey Neural French Clips:**
  - `apps/introductory/French Introductory Class/assets/audio/voice/level1/l1_c3_bonjour.mp3` (`Bonjour !`)
  - `apps/introductory/French Introductory Class/assets/audio/voice/level1/l1_c3_salut.mp3` (`Salut !`)
  - `apps/introductory/French Introductory Class/assets/audio/voice/level1/l1_c4_comment_ca_va.mp3` (`Comment ça va ?`)
  - `apps/introductory/French Introductory Class/assets/audio/voice/level1/l1_c4_merci.mp3` (`Merci !`)
  - `apps/introductory/French Introductory Class/assets/audio/voice/level1/l1_c3_au_revoir.mp3` (`Au revoir !`)
- **Authentic Lang Huey Neural Mandarin Clips:**
  - `apps/introductory/Chinese Introductory Class/assets/audio/voice/level1/l1_c1_nihao.mp3` (`Nǐ hǎo !`)
  - `apps/introductory/Chinese Introductory Class/assets/audio/voice/level1/l1_c2_xiexie.mp3` (`Xièxie !`)
- **Authentic Lang Huey SFX:**
  - `website/public/demo-assets/audio/sfx/sfx_click.mp3`
  - `website/public/demo-assets/audio/sfx/sfx_correct.mp3`
  - `apps/introductory/French Introductory Class/assets/audio/sfx/sfx_whoosh.mp3`
- **Canonical Brand & Classroom Images (copied from `Production/Marketing/languages_open_borders/public/images/`):**
  - `mascot_square.png`, `mascot_cutout.png`, `logo_full.png`, `bonjour.png`, `salut.png`, `amina.png`, `emeka.png`.

---

## 4. Video-by-Video Scripts, Loop Bridges & Storyboards

### 4.1 Video 1: Intro to Lang Huey (`24.00s` · `1440 frames` · `12 bars`)
- **Verbal Loop:** `"...Meet Lang Huey. Where"` → `[LOOP]` → `"One word can open the entire world."`
- **Visual Loop:** Frame `0` opens on dark obsidian-teal (`#071A1C`) repeating `"Hello"` matrix with an Amber Gold (`#F4A832`) cursor locked on center row `"Hello"` (`en` tag). Frame `1439` sweeps the cursor over `Lang Huey`, inverts to `#071A1C`, and unfolds directly into Frame `0`'s exact `"Hello"` matrix + cursor.

| Scene | Bars | Frames | Time (`s`) | Audio (Narrator + Native Clips) | On-Screen Visuals & Single-Gold Focal Element |
|---|---|---|---|---|---|
| **1. Matrix Hook** | `1–2` | `0–240` | `0.00–4.00` | VO (`0.05–3.30s`): *"One word can open the entire world."* | Repeating `"Hello"` phrase matrix on `#071A1C` → macro zoom onto active center row with live cursor + `en` tag while adjacent greeting rows scroll (`Hello`, `Welcome`, `Good morning`). **Gold:** active cursor caret. |
| **2. Single-Language Glitch** | `3–4` | `240–480` | `4.00–8.00` | VO (`4.10–7.55s`): *"Yet millions of classrooms only ever speak one."* | Camera pulls back; outer rows ripple into missing-glyph blocks (`▯▯▯▯▯`). Inline `//` bar types live: `// Yet millions of classrooms only ever speak one.` (`one` highlights and shifts to `▯▯▯`). **Gold:** inline caret. |
| **3. Code-to-Voice Unlock** | `5–6` | `480–720` | `8.00–12.00` | VO (`8.15–11.45s`): *"It is time to let every classroom speak."* | Macro zoom into locked `▯▯▯▯▯▯▯` row → bright Deep Teal bar sweeps across; phonetic code tiles (`bohn`, `zhoor` / `nee`, `how`) flip open into bold display letters. **Gold:** active tile highlight. |
| **4. Multilingual Beat Montage** | `7–9` | `720–1080` | `12.00–18.00` | Pure native audio drops on beat: `Bonjour !` (`12.25s`), `Comment ça va ?` (`13.60s`), `Nǐ hǎo !` (`15.05s`), `Merci !` (`16.25s`), `Xièxie !` (`16.95s`), `Au revoir !` (`17.45s`). | Snap Dark ↔ Warm Cream drafting-grid inversions: `Bonjour !` (`fr`), `Comment ça va ?` (`fr`), `Nǐ hǎo !` (`zh`, `[ nee how ]`, zero Hanzi), then stacked rolling list snapping down `Merci !` → `Xièxie !` → `Au revoir !`. **Gold:** live audio pulse bar. |
| **5. Classroom UI Reveal** | `10–11` | `1080–1320` | `18.00–22.00` | VO (`18.10–21.75s`): *"French and Mandarin from Primary 1 to J S S 3, ready for every classroom."* | Crisp Warm Cream UI strip morphs dynamically: **`Primary 1 to JSS 3`** + toggle pills clicking ON (`French`, `Mandarin`, `100% Offline`) beside framed `bonjour.png` portrait. **Gold:** active toggle knob. |
| **6. Lockup & Loop Match-Cut** | `12` | `1320–1440` | `22.00–24.00` | VO (`22.35–23.92s`): *"Meet Lang Huey. Where..."* | Ultra-minimal Warm Cream lockup (`mascot_square.png` + `Lang Huey` alone, `22.0–23.3s`) → cursor sweeps across, snaps `#071A1C`, unfolds cleanly into Frame `0`'s `"Hello"` matrix (`23.3–24.0s`). **Gold:** mascot star → Frame `0` cursor caret. |

---

### 4.2 Video 2: What is Lang Huey (`28.00s` · `1680 frames` · `14 bars`)
- **Verbal Loop:** `"...That is Lang Huey. Just"` → `[LOOP]` → `"Tap one button, and the whole classroom speaks French."`
- **Visual Loop:** Frame `0` opens on Warm Cream (`#F5F0E8`) drafting grid centered in macro view on tactile **`Bonjour !`** play button (1 Amber Gold play ring + hovering `fr` cursor). Frame `1679` morphs the minimal `Lang Huey` lockup straight back into that exact `Bonjour !` button + hovering cursor.

| Scene | Bars | Frames | Time (`s`) | Audio (Narrator + Native Clips) | On-Screen Visuals & Single-Gold Focal Element |
|---|---|---|---|---|---|
| **1. Macro Tap Hook** | `1–2` | `0–240` | `0.00–4.00` | VO (`0.05–2.70s`): *"Tap one button, and the whole classroom speaks French."* + click (`2.75s`) + **`Bonjour !`** (`2.85s`). | Macro view of `Bonjour !` play button on Warm Cream grid → cursor presses button (`2.75s`) with ripple + zoom-out revealing a clean Lang Huey Classroom Smartboard frame. **Gold:** play ring. |
| **2. Offline Engine Matrix** | `3–4` | `240–480` | `4.00–8.00` | VO (`4.10–7.80s`): *"Lang Huey is a 100% offline language engine for smartboards, laptops, and projectors."* | Inverts to dark `#071A1C` class matrix (`Primary 1` through `JSS 3`). Live `//` bar types: `// 100% offline language engine for schools.` Cursor tags `0 KB` over Wi-Fi-off badge. **Gold:** `0 KB` caret dot. |
| **3. Full Curriculum Track** | `5–7` | `480–840` | `8.00–14.00` | VO (`8.10–10.85s`): *"Every school gets full NERDC French from Primary 1 to J S S 3..."* + **`Salut !`** (`10.95s`) + VO (`11.65–13.15s`): *"...plus sound-first Mandarin, zero confusing characters."* + **`Nǐ hǎo !`** (`13.25s`). | Two precision drafting-grid cards: (1) Horizontal NERDC track (`Primary 1 to 3 Intro` → `Primary 4 to 5` → `JSS 1 to 3`) with cursor hopping tiers; (2) Deep Teal **Sound-First Mandarin** card (`Nǐ hǎo !`, tone badges, `[ nee how ]`, zero Hanzi). **Gold:** active tier/tone indicator. |
| **4. Live UI Micro-Interactions** | `8–10` | `840–1200` | `14.00–20.00` | VO (`14.10–19.75s`): *"Native voices, 0.8x slow mode, active recall drills, plus a plain-English teacher manual and ready-to-print exams."* + `sfx_click` (`14.9s`) + `sfx_correct` (`17.6s`). | Warm Cream drafting grid: button smoothly expands **`1.0x Normal`** → **`0.8x Slow Ear Training`** with live bracket (`+25% clarity`) + `amina.png` → snaps to 4-stage rolling list (`1. Quick Recall`, `2. Listen & Learn`, `3. Choral Recap`, `4. Live Drills`) + Teacher Manual & CA/Exam pills. **Gold:** active `0.8x` badge → drill highlight. |
| **5. Zero-Friction Beat Flips** | `11–12` | `1200–1440` | `20.00–24.00` | VO (`20.10–23.75s`): *"So any class teacher can lead a full lesson cleanly, with zero internet."* | Three crisp 1.33s Dark ↔ Cream beat inversions with stroke icons: **`Any class teacher.`** → **`Any board or laptop.`** → **`Zero internet needed.`** **Gold:** check badge on final flip. |
| **6. Lockup & Loop Morph** | `13–14` | `1440–1680` | `24.00–28.00` | Soft chime (`24.20s`) + VO (`26.25–27.92s`): *"That is Lang Huey. Just..."* | Ultra-minimal Warm Cream lockup (`mascot_square.png` + `Lang Huey` alone, `24.0–26.7s`) → smoothly morphs into Frame `0`'s centered `Bonjour !` play button + hovering `fr` cursor (`26.7–28.0s`). **Gold:** mascot star → Frame `0` play ring. |

---

### 4.3 Video 3: Why Lang Huey (`28.00s` · `1680 frames` · `14 bars`)
- **Verbal Loop:** `"...We built Lang Huey because"` → `[LOOP]` → `"Most students spend years in French class and still cannot say hello."`
- **Visual Loop:** Frame `0` opens on dark obsidian-teal (`#071A1C`) repeating silent notebook matrix with macro cursor locked on muted row `[  MUTED  _ _ _ _ _  ]` (blinking Amber Gold caret). Frame `1679` wipes dark from the minimal `Lang Huey` lockup directly into Frame `0`'s exact muted matrix + blinking caret.

| Scene | Bars | Frames | Time (`s`) | Audio (Narrator + Native Clips) | On-Screen Visuals & Single-Gold Focal Element |
|---|---|---|---|---|---|
| **1. Silent Classroom Hook** | `1–2` | `0–240` | `0.00–4.00` | VO (`0.05–3.75s`): *"Most students spend years in French class and still cannot say hello."* | Dark `#071A1C` silent notebook matrix (`Copy from board`, `Week 1 Notes`) → macro zoom onto muted audio row `[ MUTED _ _ _ _ _ ]` with muted-speaker icon and blinking caret. **Gold:** blinking caret. |
| **2. Live Barrier Rewrites** | `3–5` | `240–600` | `4.00–10.00` | VO (`4.10–9.75s`): *"Not because they cannot learn. Because schools battle visiting teacher clashes, shaky internet, and silent blackboard drills."* + crisp keystroke ticks. | Matrix glitches (`▯▯▯`) into 3 stacked school/parent friction rows; Turquoise cursor selects and rewrites each row live on beat: `Visiting teacher clashes` → **`Ready on every timetable slot`**, `Shaky internet` → **`100% offline, zero lag`**, `Silent blackboard drills` → **`Real spoken voice every week`**. **Gold:** active cursor dot. |
| **3. Voice & Confidence Shift** | `6–8` | `600–960` | `10.00–16.00` | VO (`10.10–11.85s`): *"When children hear native voices clearly..."* + **`Bonjour !`** (`11.95s`) + VO (`12.60–13.65s`): *"...slow down every sound..."* + **`Nǐ hǎo !`** (`13.75s`) + VO (`14.40–15.85s`): *"...hesitation turns into confidence."* | Bright Deep Teal flash into Warm Cream drafting grid. Framed student portraits (`bonjour.png`, `emeka.png`, `salut.png`) pair with bold greetings (`Bonjour !`, `0.8x Slow` waveform expansion, `Nǐ hǎo !` `[ nee how ]`, zero Hanzi). **Gold:** active waveform peak bar. |
| **4. Dual School & Global Proof** | `9–11` | `960–1320` | `16.00–22.00` | VO (`16.10–21.60s`): *"Whether a school has a French teacher or needs one today, pupils grow up speaking the world's languages."* | Live expanding UI cards on light grid: `Existing French teacher?` → **`Supercharged copilot`** and `No specialist yet?` → **`Any teacher leads cleanly`**, snapping to dark `#071A1C` rolling global route strip: **`Lagos → Abidjan → Paris → Singapore → Beijing`**. **Gold:** active Lagos origin beacon. |
| **5. Emotional Core Statement** | `12–13` | `1320–1530` | `22.00–25.50` | VO (`22.15–25.10s`): *"Start early. Speak clearly. Open the world."* | Spacious Warm Cream canvas with crisp kinetic typographic stack locking beat-by-beat: **`Start early.`** → **`Speak clearly.`** → **`Open the world.`** **Gold:** single accent dot on final period. |
| **6. Lockup & Loop Curtain** | `14` | `1530–1680` | `25.50–28.00` | VO (`26.15–27.92s`): *"We built Lang Huey because..."* | Ultra-minimal Warm Cream lockup (`mascot_square.png` + `Lang Huey` alone, `25.5–26.9s`) → crisp horizontal dark curtain wipes right back into Frame `0`'s muted matrix + blinking caret (`26.9–28.0s`). **Gold:** mascot star → Frame `0` blinking caret. |

---

## 5. Project Architecture & Module Layout

```
Production/Marketing/lang_huey_loop_trilogy/
├── package.json
├── tsconfig.json
├── remotion.config.ts
├── audio/
│   ├── build_audio.py                 # Synthesizes all 3 circular-loop 120 BPM WAV tracks + voice_timings.json
│   └── voice_timings.json             # Generated exact timestamp log for all 3 videos
├── public/
│   ├── fonts/                         # Offline Nunito (700/800/900), Inter (500/600/700), CascadiaMono
│   ├── images/                        # mascot_square.png, mascot_cutout.png, logo_full.png, bonjour/salut/amina/emeka.png
│   └── audio/
│       ├── v1_intro_24s.wav
│       ├── v2_what_is_28s.wav
│       └── v3_why_28s.wav
├── src/
│   ├── index.ts
│   ├── Root.tsx                       # Registers all 6 compositions (Intro/WhatIs/Why x 16x9/9x16)
│   ├── fonts.ts                       # @remotion/fonts offline static loader
│   ├── theme.ts                       # Canonical palette, 120 BPM helpers, 16:9 & 9:16 safe-zone layout math
│   ├── components/
│   │   ├── DraftingGrid.tsx           # Architectural dark/cream/teal background grid + coordinate ticks
│   │   ├── PhraseMatrix.tsx           # Repeating phrase grid, macro camera zoom, scroll & radial glitch wave
│   │   ├── LiveCursor.tsx             # Blinking caret + floating language/status pill tag
│   │   ├── InlineCalloutBar.tsx       # Dimmed backdrop + live // typed callout + highlight/rewrite
│   │   ├── UiMorphCard.tsx            # Tactile button press, dynamic width morph + bracket, toggles & portraits
│   │   ├── BrandLockupLoop.tsx        # Ultra-minimal Lang Huey mascot + wordmark + deterministic loop bridge
│   │   └── Icons.tsx                  # Minimalist crisp stroke icons
│   └── videos/
│       ├── intro/
│       │   ├── IntroVideo.tsx
│       │   └── scenes/IntroScene1.tsx .. IntroScene6.tsx
│       ├── what_is/
│       │   ├── WhatIsVideo.tsx
│       │   └── scenes/WhatIsScene1.tsx .. WhatIsScene6.tsx
│       └── why/
│           ├── WhyVideo.tsx
│           └── scenes/WhyScene1.tsx .. WhyScene6.tsx
├── scripts/
│   └── verify_trilogy.py              # Copy lint + ffprobe audio/video/seam audit + QA contact & loop-seam sheets
└── out/
    ├── Lang_Huey_01_Intro_Loop_16x9.mp4
    ├── Lang_Huey_01_Intro_Loop_9x16.mp4
    ├── Lang_Huey_02_What_Is_Loop_16x9.mp4
    ├── Lang_Huey_02_What_Is_Loop_9x16.mp4
    ├── Lang_Huey_03_Why_Loop_16x9.mp4
    ├── Lang_Huey_03_Why_Loop_9x16.mp4
    └── qa/
        ├── qa_sheet_*.jpg             # 16-frame contact sheets for all 6 cuts
        └── loop_seam_*.jpg            # [f(N-30), f(N-15), f(N-5), f(N-1) | f(0), f(5), f(15), f(30)] seam strips
```

---

## 6. Verification Gate (All 5 Must Pass)

1. **TypeScript & Copy Integrity:** `npx tsc --noEmit` exits `0`; automated lint verifies `0` Hanzi characters and `0` em-dashes/long dashes across all video copy and audio scripts.
2. **Audio Spec, Loudness & Circular Seam Audit:** `ffprobe` confirms `48000 Hz` stereo, exact durations (`24.000s`, `28.000s`, `28.000s`), EBU R128 loudness `-14 LUFS +/- 1.5 LU`, peak `< -0.5 dBTP`, `0` vocal overlap between narrator and native clips, and clean boundary amplitude continuity across `end -> 0.000s` (verified by both math and direct audio playback inspection).
3. **Render Integrity (`6 / 6` MP4s):** All 6 renders encode cleanly as `yuv420p` H.264 + `48 kHz` AAC stereo at `60fps` (`1440` frames for Intro; `1680` frames for What Is and Why).
4. **Visual QA & Loop-Seam Inspection:** Inspect all 6 `qa_sheet_*.jpg` contact sheets and all 6 `loop_seam_*.jpg` strips to verify crisp readability on mute, strict 1-Amber-Gold rule per frame, `9:16` safe zones, zero overflow/clipping, and seamless Frame `N - 1` → Frame `0` visual continuity.
5. **Changelog Sync:** Document all 6 final deliverables and verification results in `CHANGELOG.md`.
