# Rule 03: Lang Huey Video Styles, Motion Grammar & Cinema Audio Standards

Lang Huey produces **5 distinct, battle-tested video formats**. Whenever the user asks for a new video, match it to the best-fitting style below (defaulting to **Style 1: Endless-Loop Spatial Motion Graphics** for flagship social/product films unless the user specifies otherwise).

---

## 1. The 5 Proven Lang Huey Video Styles

### Style 1: Endless-Loop Spatial Motion Graphics (Flagship Default)
- **Best for:** Product films, brand explainers, feature spotlights, Reels/TikTok/Shorts/LinkedIn loops.
- **Specs:** `36s to 46s` (`2160 to 2760 frames @ 60fps`), both `16:9` (`1920x1080`) and `9:16` (`1080x1920`).
- **Motion Grammar (Inspired by `@hauskorai`, `@the_art_of_seven`, `Base44/@talavital`, `@whocoralarya`, `@itswylvo`):**
  - **80%+ open negative space** (`Warm Cream #F5F0E8`, `Obsidian-Teal #071A1C`, `Deep Teal #0D7377`).
  - **True 3D camera space** (`perspective`, `rotateX/Y/Z`, 15-degree Dutch-angled floating bars/search planes, Z-depth dollies, continuous diagonal infinite-canvas spatial pans with dashed Bezier connectors).
  - **Signature Hero Motifs (all pre-built in `remotion_starter/src/components/`):**
    - `CrosshairH`: Hairline architectural crosshairs locking `H` -> liquid blooming into `Hello` + waving hand.
    - `Words Parting`: Two bold display words physically parting left/right to reveal a glowing soundwave or portrait between them.
    - `MechanicalKeyboard`: Overhead illuminated dark mechanical keyboard whose outer keys dim leaving only glowing backlit keycaps (`O N E`, `W H Y`, `O F F L I N E`) with 1 Amber Gold keycap underglow.
    - `Macro 360px Typing Z-Pullback`: Giant `340px-420px` letters typing across the lens, zooming smoothly back in Z-space (`scale 3.5 -> 1.0`).
    - `SoundIrisPortal`: Full-bleed geometric iris masking `Bonjour !` on Deep Teal -> Warm Cream.
    - `DotMatrixPortal`: Expanding dot-matrix daylight burst (`@whocoralarya` grammar) flipping dark tension into sunlit Warm Cream classroom portraits.
    - `EditorialMotifs`: Hand-drawn animated Turquoise squiggle underline + cycling slot word (`Smartboards -> Laptops -> Every Class -> Offline`) + orbiting `< / >` slashes.
    - `TiltedAudioBar`: 3D-tilted floating `Bonjour !` play bar with macro camera swoop click.
  - **Organic Pixel-Identical Endless Loop (`loop_RMS < 1.0 / 255`):**
    - Frame `N - 1` morphs organically from the ultra-minimal `Lang Huey` lockup directly back into Frame `0`'s exact geometry (e.g., `Lang Huey` -> capital `H` gliding to exact center crosshairs; or `Lang Huey` morphing into the tilted `Bonjour !` bar or overhead `W H Y` keyboard).
- **Preferred Audio Modes (Rank Order):**
  1. **SFX-ONLY Pure Cinema (Latest Flagship Standard):** Zero music, zero English voiceover. Pure sculpted tactile SFX + subtle studio room tone + brief room-reverbed diegetic Lang Huey French & Mandarin product audio clips (`Bonjour !`, `Comment ça va ?`, `Salut !`, `Nǐ hǎo !`, `Xièxie !`).
  2. **No-VO Visual-Reactive Felt Score:** Zero English voiceover. Apple/Linear-style circular felt-piano/Rhodes progression resolving across the loop seam + velvet sub-bass + ultra-minimal organic micro-groove + sculpted SFX + diegetic French & Mandarin clips.
  3. **Narrated V2 Pure-SFX Cinema:** Zero music. Pure sculpted SFX + unhurried studio narrator (`en-US-BrianNeural` at `-4%` to `-3%`, zero `atempo` squeezing, `0.8s-1.8s` breathing silences) + verbal loop bridge (`"...Meet Lang Huey. Where"` -> `"One word can open the entire world."`) + diegetic French & Mandarin clips.

### Style 2: Silent-First Kinetic Rhythm Ad (20s High-Retention)
- **Best for:** Paid social ads, LinkedIn/X mute-scroller hooks, punchy feature ads.
- **Specs:** `20.00s` (`1200 frames @ 60fps`, `120 BPM` = `30f/beat`), `16:9` + `9:16`.
- **Visual Grammar (`@motionbyernie` inspired):**
  - 2 to 4 bold words per beat, 100% effective with sound OFF.
  - Elastic squash-and-stretch `<HueyMascot />` pop + SVG Trim-Paths orbital `<RibbonPath />` whips.
  - Bold kinetic data hook (`70%` in Gold + `forgotten in 7 days.`) -> Huey peek + pill bubble (`We got you.`).
  - Beat-synced 1.0s Deep Teal <-> White color-inversion flip cards (`No specialist?` -> `No internet?` -> `No problem.`).
  - 3D-tilted Classroom Smartboard + parallax feature pills + curved `<textPath>` typography + floating Charcoal interactive classroom card with `TAP TO LISTEN` click hitting real `Bonjour !` / `Nǐ hǎo !` clips -> spiral ribbon wipe to ultra-minimal `Lang Huey` lockup.
- **Audio:** Original `120 BPM` upbeat studio groove + frame-locked UI clicks/whooshes + real Lang Huey neural French & Mandarin clips (`-14 LUFS`, `-1.0 dBTP`).

### Style 3: Emotional 30s Brand Cinema Film ("Languages Open Borders")
- **Best for:** Parent-and-school brand anthems, school open days, high-emotion mission storytelling.
- **Specs:** `30.00s` (`1800 frames @ 60fps`, `96 BPM`), `16:9` + `9:16`.
- **Visual Grammar (`@anmoldoesmotion` inspired):**
  - 7-act emotional arc: dark obsidian opening single word (`Hello`) -> 6 glowing curved Bezier flight paths & globes -> luminous Deep Teal/Turquoise ring portal (`One World. Three Voices.`) -> dawn horizon bar bursting into a 3D radial spinning fan of glowing language & Nigerian student cards (`Without Borders.`) -> floating dark Classroom Journey window + rotating orthographic 3D dotted globe (`Globe3D.tsx`) blooming into sunlit daylight -> Warm Cream organic branching tree growing across milestones -> sunlit Open Sky with swaying blossoms morphing into ultra-minimal `Lang Huey` lockup.
- **Audio:** Poised international narrator (`en-US-BrianNeural`, verified `"J S S 3"` spacing) + emotional `96 BPM` felt-piano & cinematic pad score + real diegetic `Bonjour !` & `Nǐ hǎo !` hits (`-14 LUFS`).

### Style 4: Early Primary 3D Pixar Cognition & Educational Reel (30s Vertical)
- **Best for:** Warm, passionate, non-salesy educational thought leadership for parents, teachers, and school owners (early primary ages 6 to 9, working memory, active recall, founder philosophy).
- **Specs:** `30.00s` (`1080x1920` `9:16` vertical, `30fps` or `60fps`).
- **Visual Grammar:**
  - 3 bespoke **zero-text 3D Pixar-style Nigerian classroom illustrations** (`assets/images/classroom_3d/v1_s1..v2_s3`) with subtle slow Ken Burns pan/zoom and soft `0.45s` cross-dissolves.
  - Clean Warm Cream editorial caption cards with word-highlighted emphasis and max 1 Amber Gold accent.
  - Warm calm voiceover (`en-NG-EzinneNeural` or `en-US-BrianNeural`) over gentle ambient felt-piano bed.

### Style 5: Native WhatsApp Demo & Sales Proof (45s Real-Screen + AI Video Hybrid)
- **Best for:** Direct WhatsApp Touch 2 outreach to Nigerian school proprietors and principals.
- **Specs:** `40s to 45s`, `720p` (`1280x720` or `720x1280`), **strictly under `6 to 8 MB`** (`-crf 26 -b:a 96k -movflags +faststart`) for instant Nigerian mobile data loading.
- **Structure:** First 6s proves **Wi-Fi OFF** launch -> 12s taps real French pronunciation + `0.8x Slow` -> 12s taps interactive drill chime + Teacher Guide -> 15s whole-school French P1 to JSS 3 + Chinese Introductory Class + smartboard or laptop+TV/projector + `lang-huey.vercel.app/demo` CTA.

---

## 2. Cinema Audio Engineering & Mastering Standards

All audio generated by Python (`remotion_starter/audio_engine/lang_huey_audio_lib.py`) MUST follow these rules:

1. **Sample Format:** `48,000 Hz`, `2-channel Stereo`, `16-bit PCM WAV` during production, encoded to `48 kHz` Stereo AAC (`>= 192 kbps` for flagship, `96 kbps` for light WhatsApp clips) in final `.mp4`.
2. **Loudness Targets (2-Cycle Stabilized `ffmpeg loudnorm`):**
   - **Felt Score / Narrated / Rhythm Ad:** `-14.0 LUFS` (`± 1.5 LU`), True Peak `<= -0.8 dBTP` (target `-1.0 dBTP`).
   - **Pure SFX-Only Cinema:** `-16.0 LUFS` (`± 1.5 LU`), True Peak `<= -0.8 dBTP` (quiet, crisp, zero ear fatigue).
3. **100% Circular Endless-Loop Seam Math (`seam_delta = 0.00000`):**
   - Place all SFX, music stems, and FFT circular room reverb via modulo circular wrapping (`add_stereo_circular`) so reverb/decay tails from the final bar wrap naturally onto `0.000s`.
   - Double the mix `[mix, mix]`, run 2-pass linear `ffmpeg loudnorm`, extract the second cycle, and apply a `2.5ms` boundary midpoint blend so `max(|sample[-1] - sample[0]|) < 0.005` (ideally `0.00000`).
   - Always export a `4.0s` `seam_preview.wav` (`last 2.0s + first 2.0s`) and verify zero click/pop across the loop point.
4. **Sculpted SFX Palette (No Cheesy Cartoon Sounds):**
   - PBT mechanical keyboard `thock` + cap release (`synth_mech_keystroke`)
   - Pure stereo velvet air whooshes (`synth_silky_air` - zero pitchy whistle!)
   - Whisper-soft matte brush glides on squiggles & Bezier paths (`synth_whisper_brush`)
   - Damped wood/glass micro-taps (`synth_tactile_tap`)
   - Deep analog sub-bass impacts & slow swells (`synth_sub_impact`, `synth_sub_swell`)
   - Minimalist studio crystal glass ping (`synth_tactile_glass_ping`) on `Lang Huey` lockup
   - Cascading micro-ticks (`synth_dot_burst`) for dot-matrix portal bursts
   - Ultra-subtle circular warm studio room tone (`build_circular_room_air`, `-52 dBFS`) so pure-SFX scenes never feel dead/digital.
5. **Diegetic Authentic Product Audio Clips (`assets/audio/`):**
   - Always use real bundled Lang Huey `.mp3` files (`bonjour.mp3`, `salut.mp3`, `comment_ca_va.mp3`, `merci.mp3`, `au_revoir.mp3`, `nihao.mp3`, `xiexie.mp3`, etc.) bathed in soft studio room reverb (`apply_studio_room_reverb`) with smooth sidechain ducking (`build_duck_envelope`) when music is present.
6. **Natural Voiceover Rule (When VO Is Requested):**
   - Default international studio narrator: `edge-tts` `en-US-BrianNeural` at `-4%` to `-3%` rate (write `"J S S 3"` with spaces so TTS pronounces every letter clearly).
   - Warm Nigerian educational narrator (for Style 4 Early Primary): `en-NG-EzinneNeural` (fallback `en-GB-SoniaNeural`).
   - **NEVER apply `atempo > 1.0` squeezing** to cram a script. Leave `0.8s to 1.8s` breathing silences and zero vocal overlap with French/Mandarin clips.
