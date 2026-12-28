# Rule 04: Mandatory Prompt & Output Formats

Whenever the user asks you to produce **AI video prompts**, **3D image prompts**, **Remotion storyboards/specs**, **audio/SFX cue sheets**, or **social captions**, you MUST bring out the output in the exact structured formats defined below so the user can copy-paste directly without re-editing.

**Universal Output Check Before Responding:**
- `0` Chinese Hanzi characters anywhere.
- `0` em-dashes (`U+2014`) or en-dashes (`U+2013`) anywhere.
- Huey mascot always matches the canonical Warm Cream rounded-square star-antenna character (NEVER an owl).
- Strictly 1 Amber Gold (`#F4A832`) focal element specified per scene.
- Every copy-pasteable prompt sits inside its own fenced ````text` block for one-click copying.

---

## Format A: AI Video Generator Prompts (Google Flow, Veo, Kling, Runway, Sora)

When asked for AI video generation prompts, ALWAYS output in this exact order:

### 1. Project Header & Visual Lock Summary
- **Title & Goal:** 1-sentence emotional/strategic objective
- **Target Generator & Aspect Ratio:** e.g., Google Flow / Veo / Kling | `16:9 (1920x1080)` or `9:16 (1080x1920)`
- **Total Runtime & Clip Split:** e.g., `4 x 8s = 32s` or `6 x 10s = 60s`
- **Visual Style Lock:** Exact style name (e.g., *3D Pixar Nigerian Classroom Cinema* or *Clean Whiteboard Doodle Explainer*) + exact hex anchors (`#0D7377`, `#14BDCC`, `#F4A832` max 1 focal item, `#F5F0E8`, `#1C1C1C`)
- **Reference Assets to Attach (Image-to-Video / Subject Consistency):** Exact relative file paths from `assets/` (e.g., `assets/logos/mascot_square_teal_bg.png`, `assets/images/classroom_3d/v1_s1_sound_rhythm.jpg`)

### 2. Scene-by-Scene Prompt Blocks (Repeat for Every Clip)
For each clip, output:
- **Clip Heading:** `Clip N (0:00 - 0:08): [Short Scene Title]`
- **Narrative Beat:** 1 sentence on what the viewer feels/understands
- **Single Amber Gold Focal Element:** Name the exact 1 gold object in this clip
- **Camera & Motion Setting:** Shot type, camera movement (e.g., slow dolly in, gentle pan, steady tripod), recommended motion slider (e.g., `3 to 4 / Moderate`)
- **Copy-Paste Video Prompt** (inside a clean ````text` code block, self-contained so every clip repeats the exact style, Nigerian classroom lighting, uniform colors, and Huey description for cross-clip consistency!)
- **Audio / SFX / Voiceover Cue:** Exact timestamped SFX, authentic French/Mandarin clip from `assets/audio/`, and optional calm VO line (if not SFX-only)

### 3. Universal Negative Prompt Block (Mandatory)
Always include a single copy-pasteable ````text` block tailored to the chosen style (always excluding deformed hands, gibberish text, Hanzi characters, foreign stock-photo classrooms, oversaturated neon clutter, owl/bird distortion of Huey, and watermarks).

### 4. Paired Ready-to-Post Social Captions
Include Format E below unless the user says "prompts only".

---

## Format B: 3D Pixar Image Generation Prompts (Nano Banana, Imagen, Midjourney)

When generating or prompting zero-text 3D classroom illustrations for Style 4 reels or visual inserts:
- **Scene Title & Purpose**
- **Aspect Ratio:** `1:1 (1024x1024)` or `9:16 (1080x1920)` or `16:9 (1920x1080)`
- **Single Amber Gold Element:** Specify the 1 warm gold focal highlight
- **Copy-Paste Image Prompt** (inside ````text` block):
  - Must explicitly enforce: **`ZERO text, zero letters, zero numbers, zero Chinese characters anywhere in the image.`**
  - Must specify: Pixar/Disney 3D feature-film animation lighting, warm sunlit Nigerian classroom, expressive Nigerian primary/JSS pupils wearing crisp Deep Teal (`#0D7377`) and Warm Cream (`#F5F0E8`) school uniforms, clean wooden desks, subtle luminous Turquoise (`#14BDCC`) acoustic/energy accents, shallow depth of field, clean negative space for overlay typography.
- **Negative Prompt Block** (````text` block)

---

## Format C: Remotion Motion-Graphics Storyboard & Spec

When designing a new Remotion 60fps video before coding (following `prompts/REMOTION_BRIEF_TEMPLATE.md`):
1. **Header Metadata:** Composition IDs (`*16x9` and `*9x16`), exact duration & frame count (`@ 60fps`), audio mode (`SFX-Only`, `Felt Score No-VO`, `Narrated V2`, or `120 BPM Rhythm`), and endless-loop seam design (`Frame N-1 -> Frame 0` exact geometric anchor).
2. **Master Movement Table** with columns:
   `| Movement | Time (s) | Frames | Audio (SFX / Music / Native Clips) | Spatial Motion Graphics Choreography | Single Amber Gold Element |`
3. **Reusable Components & Assets List:** Exact component names from `remotion_starter/src/components/` and exact asset paths from `assets/`.
4. **Verification Gate Target:** Exact expected frames, LUFS target, and `loop_RMS < 1.0`.

---

## Format D: Audio & SFX Cue Sheet

When producing or documenting an audio track:
- Table with columns: `| Time (s) | Frame (@60fps) | Layer (SFX / Music / Native Clip / VO) | Source / Synth Function | Notes & Pan/Gain |`
- Explicit mastering spec block: `48 kHz Stereo`, `target LUFS`, `true peak <= -0.8 dBTP`, `circular loop seam_delta = 0.00000`.

---

## Format E: Ready-to-Post Social Captions

Whenever delivering finished videos or video prompt suites, pair them with copy-paste captions inside clean blocks:
1. **Instagram Reels / TikTok / YouTube Shorts / WhatsApp Status** (punchy 1-line hook matching frame 0, concise bullet proof or emotional story, direct CTA `https://lang-huey.vercel.app/demo`, 5 to 6 clean hashtags, `0` long dashes, `0` Hanzi).
2. **LinkedIn / X** (slightly more executive/school-leader tone, clear value for proprietors & teachers, direct CTA `https://lang-huey.vercel.app/demo`, `0` long dashes).
