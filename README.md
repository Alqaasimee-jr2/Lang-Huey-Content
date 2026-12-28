# Lang Huey Content & Video Studio Kit

Self-contained, zero-friction remote video production workspace for **Lang Huey** (100% offline NERDC French Primary 1 to JSS 3 + 3-level sound-first Mandarin for Nigerian schools).

Open this repository in any AI workspace (Antigravity, Claude Code, Cursor, Codex, Gemini CLI) or remote machine and start producing on-brand videos, motion graphics, cinema SFX, AI video prompts (Google Flow / Veo / Kling), and social captions immediately without re-prompting brand rules.

## Start Here

- Read **[START_HERE.md](START_HERE.md)** for quick setup commands and usage flows.
- AI agents automatically load **[AGENTS.md](AGENTS.md)**, **[CLAUDE.md](CLAUDE.md)**, and **[GEMINI.md](GEMINI.md)**.
- Browse **[ASSET_MANIFEST.md](ASSET_MANIFEST.md)** for the full catalog of bundled logos, offline fonts, 3D Nigerian classroom illustrations, real app screenshots, native French/Mandarin `.mp3` voice clips, SFX, and 18 reusable Remotion components.

## Repository Structure

| Path | Contents |
|---|---|
| `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` | Auto-loaded master rules, non-negotiables, and task routing |
| `rules/` | 5 canonical rulebooks (brand truth, color & Huey mascot anatomy, video & cinema audio styles, prompt output formats, 5-gate QA) |
| `prompts/` | Copy-paste session kickoffs, Flow/Veo/Kling prompt blueprints, Remotion brief template, social caption templates |
| `assets/` | Official logos & Huey PNGs, offline `.ttf` fonts, 3D classroom/character images, real app UI screenshots, authentic French/Mandarin `.mp3` clips & app SFX |
| `remotion_starter/` | Lightweight Remotion 4 + TypeScript starter, 18 unified motion components, portable Python cinema audio DSP library, and `verify_video.py` QA harness |
| `reference_specs/` | Completed flagship video design specs, captions, and script benchmarks |

## Antigravity Remote Workspace Quick Setup (Linux Sandbox)

1. Connect `https://github.com/Alqaasimee-jr2/Lang-Huey-Content.git` in **Antigravity Remote Workspace**.
2. Antigravity automatically loads `AGENTS.md`, `GEMINI.md`, and the 3 native workspace skills inside `.agents/skills/` (`lang-huey-remotion-video`, `lang-huey-video-prompts`, `lang-huey-cinema-audio`).
3. Put this one-liner in your remote environment setup script (or ask the remote agent to run it once):

```bash
bash setup_remote_linux.sh
```

## Manual Local Setup (Windows / macOS / Linux)

```bash
cd remotion_starter
npm install
pip install -r audio_engine/requirements.txt
npm run typecheck
```
