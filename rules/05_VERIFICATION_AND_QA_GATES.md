# Rule 05: Mandatory 5-Gate Video Verification & QA Standard

Never deliver a rendered video, audio master, or Remotion build without passing all 5 gates below. The portable script `remotion_starter/scripts/verify_video.py` automates Gates 1 through 4.

---

## Gate 1: TypeScript & Copy Integrity Lint
- Run `npm run typecheck` (`npx tsc --noEmit`) inside `remotion_starter/`: MUST exit with **`0` errors**.
- Scan all `.ts`, `.tsx`, `.py`, and `.md` copy/caption files:
  - **`0` Chinese Hanzi characters** (`U+4E00..U+9FFF`).
  - **`0` long dashes** (`U+2014` em-dash, `U+2013` en-dash) in visible copy, scripts, and captions.

## Gate 2: Audio Mastering & Circular Loop Seam Audit
- Verify every master `.wav` with `ffprobe` and `ffmpeg loudnorm` JSON analysis:
  - Sample rate: **`48000 Hz`**
  - Channels: **`2` (Stereo)**
  - Exact target duration (`± 0.01s`)
  - Loudness: **`-14.0 LUFS ± 1.5 LU`** (for Felt Score / Narrated / Rhythm Ad) OR **`-16.0 LUFS ± 1.5 LU`** (for Pure SFX-Only Cinema)
  - True Peak: **`<= -0.5 dBTP`** (target `-1.0 dBTP`, zero clipping)
  - Circular Endless-Loop Seam Delta: **`max(|sample[-1] - sample[0]|) < 0.02`** (target `0.00000`)
  - **Direct Listening Check:** Listen to the full master WAV and the `4.0s` loop-seam preview (`last 2.0s + first 2.0s`) to confirm zero click, zero harshness, zero vocal overlap, and clean native French/Mandarin intelligibility.

## Gate 3: MP4 Render & Codec Integrity
- Verify BOTH `16:9` (`1920x1080`) and `9:16` (`1080x1920`) exports with `ffprobe`:
  - Video codec: **`h264`**, pixel format **`yuv420p`** (mandatory for universal WhatsApp/iOS/Android/LinkedIn playback)
  - Faststart atom: **`-movflags +faststart`** (instant streaming start)
  - Frame rate: **`60fps`** (or `30fps` for Style 4 Pixar slideshow reels) with exact expected `nb_frames`
  - Audio stream: **`aac`**, **`48000 Hz`**, **`2` channels**
  - For Style 5 WhatsApp direct sales clips: file size **strictly under `8 MB`**.

## Gate 4: Automated Contact Sheet & Loop-Seam RMS Strip
- Run `remotion_starter/scripts/verify_video.py` to generate:
  1. **16-Frame QA Contact Sheet (`qa_sheet_<name>.jpg`)** evenly sampling every scene/movement.
  2. **8-Frame Endless-Loop Seam Strip (`loop_seam_<name>.jpg`)** comparing `[f(N-150), f(N-90), f(N-35), END f(N-1) | START f0, f25, f60, f110]` and computing pixel RMS between Frame `N - 1` and Frame `0`.
  - Endless-loop target: **`loop_RMS < 1.0 / 255`** (pixel-identical organic wrap).

## Gate 5: Direct Visual Inspection (Human / Multimodal Vision Pass)
- Visually inspect every generated `qa_sheet_*.jpg` and `loop_seam_*.jpg` before final delivery:
  - [ ] Every headline is crisp, high-contrast, and instantly readable on mute.
  - [ ] **1-Amber-Gold rule** holds on every single panel (never 2+ unrelated gold accents).
  - [ ] `9:16` safe zones respected (`top >= 190px`, `bottom >= 270px`, `right >= 96px`) with zero clipped text or edge collisions.
  - [ ] Real Huey mascot appearance (Warm Cream rounded square + Turquoise inner border + Amber Gold star antenna).
  - [ ] Zero Hanzi, zero typos, zero broken image tiles, zero RenderFlex/CSS overflow.
  - [ ] Final brand lockup is serene and ultra-minimal (`mascot + Lang Huey` alone on Warm Cream or clean sky).
  - [ ] On endless loops, `END f(N-1)` and `START f0` match seamlessly.
