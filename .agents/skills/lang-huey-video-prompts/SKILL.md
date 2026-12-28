---
name: lang-huey-video-prompts
description: >-
  Use when the user asks for AI video generator prompts (Google Flow, Veo, Kling,
  Runway, Sora), zero-text 3D Pixar Nigerian classroom image prompts, storyboards,
  or paired social captions for Lang Huey.
---

# Lang Huey AI Video & Image Prompt Generation Workflow

Follow this procedure whenever generating prompts for external AI video or image generators.

## Mandatory References
1. `rules/02_VISUAL_SYSTEM_AND_MASCOT.md` (Exact hex codes, 1-Amber-Gold rule, real Huey anatomy)
2. `rules/04_PROMPT_OUTPUT_FORMATS.md` (Exact Format A, Format B, and Format E schemas)
3. `prompts/AI_VIDEO_GENERATOR_PROMPTS.md` (Reusable Anchor Blocks & Universal Negative Prompts)
4. `ASSET_MANIFEST.md` (Exact reference image paths in `assets/` to attach for consistency)

## Execution Steps

1. **Lock Canonical Huey Anatomy (Zero Owl Hallucinations):**
   - Whenever Huey appears, embed Anchor 1 verbatim: Warm Cream (`#F5F0E8`) rounded-square smartboard companion with Deep Teal (`#0D7377`) outer edge, Turquoise (`#14BDCC`) inner rounded border, big Deep Teal eyes, Amber Gold (`#F4A832`) rosy cheeks + happy smile, and one five-pointed Amber Gold star antenna on top.
   - Always point the user to attach `assets/logos/mascot_square_teal_bg.png` as a subject reference.
2. **Lock Visual Style & Nigerian Classroom Realism:**
   - Choose either **Anchor 2 (3D Pixar Nigerian Classroom Cinema)** or **Anchor 3 (Clean Whiteboard Doodle Explainer)** from `prompts/AI_VIDEO_GENERATOR_PROMPTS.md`.
   - Repeat the lighting, Deep Teal (`#0D7377`) & Warm Cream (`#F5F0E8`) uniform colors, and style anchor inside every clip prompt so multi-clip sequences stay visually coherent.
   - Explicitly forbid text, gibberish letters, and Chinese characters (Hanzi) inside generated image/video frames.
3. **Assign Strictly 1 Amber Gold Focal Element Per Clip:**
   - Name the exact single Amber Gold (`#F4A832`) object in each clip header.
4. **Follow Exact Output Format (`rules/04_PROMPT_OUTPUT_FORMATS.md`):**
   - Output Project Header & Visual Lock -> Reference Assets list -> Scene-by-Scene blocks (each copy-paste prompt inside its own fenced `text` code block with camera motion setting + audio/SFX cues pointing to `assets/audio/`) -> Universal Negative Prompt block -> Paired Social Captions (Format E).
5. **Final Pre-Delivery Lint Check:**
   - Confirm `0` Chinese Hanzi (`U+4E00..U+9FFF`), `0` em-dashes (`U+2014`), `0` en-dashes (`U+2013`), and zero unrequested prices.
