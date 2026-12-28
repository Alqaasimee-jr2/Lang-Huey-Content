---
name: lang-huey-cinema-audio
description: >-
  Use when synthesizing or mastering Lang Huey video soundtracks, circular endless-loop
  Pure SFX-Only soundscapes, visual-reactive felt-piano No-VO scores, or unhurried
  narrator + diegetic French/Mandarin audio tracks using remotion_starter/audio_engine/.
---

# Lang Huey Cinema Audio & Circular Loop Sound Design Workflow

Follow this workflow whenever producing audio masters in `remotion_starter/audio_engine/`.

## Mandatory References
- `rules/03_VIDEO_STYLES_AND_AUDIO.md` (Section 2: Cinema Audio Standards)
- `remotion_starter/audio_engine/lang_huey_audio_lib.py` (Reusable DSP & mastering library)
- `remotion_starter/audio_engine/example_sfx_only_build.py` (Runnable SFX-only template)
- `ASSET_MANIFEST.md` (Section 4: Bundled French, Mandarin, and App SFX `.mp3` clips)

## Audio Modes & Loudness Targets
1. **Pure SFX-Only Cinema (Flagship Default):** Zero music, zero English VO. Sculpted mechanical keystrokes, silky air whooshes, whisper brush glides, tactile taps, sub-bass impacts/swells, crystal glass lockup ping, circular room air, plus room-reverbed diegetic French & Mandarin clips (`assets/audio/`). Target: **`-16.0 LUFS`**, **`<= -0.8 dBTP`**.
2. **Visual-Reactive Felt Score (No-VO):** Zero English VO. Circular felt-piano/Rhodes progression resolving harmonically across Bar `N-1 -> Bar 0`, velvet sub-bass, circular FFT hall reverb, smooth sidechain ducking around diegetic French & Mandarin clips. Target: **`-14.0 LUFS`**, **`<= -0.8 dBTP`**.
3. **Unhurried Studio Narrator (When VO Is Requested):** `en-US-BrianNeural` at `-4%` to `-3%` rate (space out `"J S S 3"` for clear pronunciation) or `en-NG-EzinneNeural` for warm Early Primary reels. **NEVER apply `atempo > 1.0` squeezing.** Leave `0.8s to 1.8s` breathing silences and zero vocal overlap with French/Mandarin clips. Target: **`-14.0 LUFS`**, **`<= -0.8 dBTP`**.

## Production & Verification Steps
1. Import helpers from `lang_huey_audio_lib.py` (never hardcode machine paths; all paths resolve relative to `KIT_ROOT`).
2. Use `add_stereo_circular()` for every SFX and music stem on endless loops so tails wrap smoothly from `duration` back to `0.000s`.
3. Bathe authentic `FRENCH_CLIPS` / `MANDARIN_CLIPS` in `apply_studio_room_reverb(clip, wet=0.17)` so they sit organically inside the film.
4. Master via `master_circular_loudnorm(mix, n_samples, out_wav, target_lufs=..., target_tp=-1.0)` and export a `4.0s` loop-seam check via `export_seam_preview()`.
5. Verify Gate 2:
   ```bash
   python remotion_starter/scripts/verify_video.py \
     --audio remotion_starter/public/audio/<master>.wav \
     --expected-audio-sec <SECONDS> \
     --lufs-target <-16.0 or -14.0> \
     --loop
   ```
   Confirm `48000Hz 2ch`, exact duration, LUFS within target range, true peak `<= -0.5 dBTP`, and `seam_delta = 0.00000`.
