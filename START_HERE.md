# Lang Huey Video Studio Kit: Start Here

This folder is a **100% self-contained, copy-paste-ready video generation studio** for **Lang Huey**. Copy this entire folder into any remote workspace, cloud machine, Google Drive / OneDrive document folder, or AI project space, and your AI assistant immediately knows every Lang Huey rule, visual style, mascot detail, audio standard, prompt format, and local asset with zero re-explaining.

---

## 1. How to Move & Use This Folder in a Remote Workspace

### Option A: Antigravity Remote Workspace (Recommended)
1. In **Google Antigravity**, connect your GitHub repo `https://github.com/Alqaasimee-jr2/Lang-Huey-Content.git` to a Remote Workspace.
2. Antigravity automatically discovers and loads:
   - Root rules: `AGENTS.md` and `GEMINI.md` (active on Turn 1 with zero re-prompting).
   - Native workspace skills in `.agents/skills/`: `lang-huey-remotion-video`, `lang-huey-video-prompts`, and `lang-huey-cinema-audio`.
3. For **Remotion 60fps rendering + Python cinema audio** inside the Linux remote container, set the remote environment setup script to (or ask the remote agent to run once):
   ```bash
   bash setup_remote_linux.sh
   ```
   This installs/verifies `ffmpeg`, Python audio dependencies, and Remotion packages, runs `npm run typecheck`, and confirms the circular audio mastering pipeline passes Gate 2.
4. Give your video request immediately, for example:
   > *"Create a 36s SFX-only endless-loop Remotion video about our 0.8x slow-speed ear-training feature in 16:9 and 9:16."*

### Option B: Other Coding / Agent Workspaces (Claude Code, Cursor, Codex, VS Code)
1. Clone or copy-paste this folder into your workspace (`CLAUDE.md` and `AGENTS.md` auto-load).
2. Run once if rendering locally:
   ```bash
   cd remotion_starter
   npm install
   pip install -r audio_engine/requirements.txt
   ```

### Option C: Remote Document Folder / AI Chat Project (Google Drive, Notebook, Gemini Gem, Claude Project, ChatGPT Project)
1. Upload the `AGENTS.md`, `rules/` folder, `prompts/` folder, `ASSET_MANIFEST.md`, and the reference images from `assets/logos/` and `assets/images/`.
2. Paste the one-line kickoff message from `prompts/KICKOFF_PROMPTS.md` (Section 1) on your very first message so the remote AI locks onto every rule immediately.
3. Ask for any video prompt suite (Google Flow, Veo, Kling, Runway), 3D illustration prompt batch, storyboard, script, or social caption set.

---

## 2. What Is Inside This Kit

| Folder / File | Purpose |
|---|---|
| `AGENTS.md` / `CLAUDE.md` / `GEMINI.md` | Auto-loaded AI rules enforcing Lang Huey palette, mascot, Zero Hanzi, zero long dashes, safe zones, audio standards, and prompt formats. |
| `rules/01_BRAND_AND_PRODUCT_TRUTH.md` | Verified Dec 2026 Lang Huey product truth (P1 to JSS 3 NERDC French + 3-level sound-first Mandarin, dual-use model, offline hardware, pricing guardrails, founder voice). |
| `rules/02_VISUAL_SYSTEM_AND_MASCOT.md` | Exact hex tokens, 1-Amber-Gold rule, offline font stack, exact Huey mascot anatomy, safe zones, and visual do's & don'ts. |
| `rules/03_VIDEO_STYLES_AND_AUDIO.md` | The 5 proven Lang Huey video styles (Endless-Loop Spatial Cinema, Silent-First Rhythm Ad, 30s Brand Film, 3D Pixar Cognition Reel, 45s WhatsApp Demo) + cinema audio mastering specs. |
| `rules/04_PROMPT_OUTPUT_FORMATS.md` | Exact templates dictating how the AI outputs AI video prompts (Flow/Veo/Kling), 3D image prompts, Remotion specs, audio cue sheets, and social captions. |
| `rules/05_VERIFICATION_AND_QA_GATES.md` | Mandatory 5-gate verification checklist before approving any rendered video or prompt pack. |
| `prompts/` | Ready-to-paste kickoff prompts, Flow/Veo/Kling prompt blueprints, Remotion brief template, and social caption templates. |
| `assets/logos/` | 7 official canonical PNG logos & Huey mascot icons (`512px`, square teal, transparent cutout, full wordmarks). |
| `assets/fonts/` | 8 offline static `.ttf` fonts (`Nunito` 700/800/900, `Inter` 500/600/700, `CascadiaMono`, `LiberationMono-Bold`). |
| `assets/images/` | 34 curated images: 3D Pixar Nigerian student portraits, zero-text 3D classroom scenes, FIC/CIC level banners, real 1366x768 app UI screenshots, and promo artwork. |
| `assets/audio/` | 25 authentic `.mp3` clips: 10 real Lang Huey neural French phrases, 10 real Mandarin phrases, and 5 real app SFX. |
| `remotion_starter/` | Lightweight, zero-`node_modules`, cross-platform Remotion 4 + TypeScript project pre-loaded with 18 reusable Lang Huey motion components, portable Python cinema audio DSP library, and universal QA script (`verify_video.py`). |
| `reference_specs/` | All 4 completed flagship video design specs plus verified caption & script benchmarks. |

---

## 3. Quick Smoke Test (Optional, After Copying to Remote Machine)

```bash
cd remotion_starter
npm install
npm run typecheck
python audio_engine/example_sfx_only_build.py
python scripts/verify_video.py --lint-dir src --audio public/audio/example_sfx_only_6s.wav --expected-audio-sec 6.0
```
If all checks print `PASS`, your remote video factory is 100% live.
