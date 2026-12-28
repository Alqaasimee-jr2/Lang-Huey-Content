# Lang Huey Endless-Loop Trilogy V2 Design Spec (Real Motion Graphics & Pure Cinema SFX)

**Date:** 27 December 2026
**Project Folder:** `Production/Marketing/lang_huey_loop_trilogy/`
**Reference Inspiration Suite:**
1. `@itswylvo` (`Screenrecorder-2026-12-26-07-39-44-223.mp4`) — kinetic cursors, editorial grid inversions, multilingual drops
2. `@hauskorai / Tiago Feitosa` (`Screenrecorder-2026-12-27-18-05-20-536.mp4`) — vast negative space, crosshair macro `H -> Hello`, illustrated eye/iris masking, animated squiggle underline + cycling slot word with popping micro-icons, organic geometric loop
3. `@the_art_of_seven` (`Screenrecorder-2026-12-27-18-34-57-608.mp4`) — 15-degree Dutch-angled 3D perspective search typing, overhead illuminated mechanical keyboard keycaps, pure atmospheric sound design
4. `Base44 / @talavital` (`VID_20261227_093832_358.mp4`) — unhurried natural pacing, words physically parting left/right to reveal visuals between them, extreme macro 360px typing zooming out in Z-space, continuous infinite-canvas spatial panning with dashed Bezier wires
5. `@whocoralarya` (`VID_20261227_094000_404.mp4`) — color-wave kinetic typography, orbiting geometric slashes/chevrons, 3D tilted planes

---

## 1. Core V2 Creative Shift (Solving Every V1 Critique)

1. **Unhurried, Free, Natural Pacing (`40.00s` for Intro V2; `~46.00s` for What Is & Why V2):**
   - Zero sped-up TTS (`en-US-BrianNeural` at calm `-4%` to `-2%`, zero `atempo` compression).
   - Generous `0.8s–1.8s` breathing silences between lines so typography, camera angles, and voices land naturally.
2. **True Motion Graphics Instead of Flat UI Cards:**
   - 80%+ open negative space (`Warm Cream #F5F0E8`, `Obsidian-Teal #071A1C`, `Deep Teal #0D7377`).
   - True 3D camera space (`perspective`, `rotateX/Y/Z`, Z-depth dollies, continuous diagonal spatial panning), extreme macro typography (`340px–420px`), words parting apart horizontally, overhead mechanical keyboard keycap lighting, geometric iris masking, animated squiggle underlines, and dashed Bezier paths.
   - Strict `AGENTS.md` brand tokens (`#0D7377`, `#14BDCC`, `#F4A832` max 1 focal element per frame, `#F5F0E8`, `#1C1C1C`, `#FFFFFF`), Zero-Hanzi sound-first Mandarin Pinyin, zero long dashes, ultra-minimal `Lang Huey` mascot lockup, and `9:16` safe zones.
3. **No Music — Pure Cinema Sound Design & Voices:**
   - Zero synthesized music loops. Pure tactile sound design: realistic mechanical keyboard `thock`/`clack` keystrokes, deep analog sub-bass impacts & soft swells, glass/camera whooshes, delicate lockup bell chime, subtle continuous circular room-air floor, unhurried studio narrator, and authentic Lang Huey neural French & Mandarin clips (`-14 LUFS`, `<= -1.0 dBTP`, `48 kHz` stereo, `seam_delta = 0.00000`).
4. **Phased Rollout:**
   - **Phase 1 (Now):** Build, render, and verify **Video 1: Intro to Lang Huey V2 (`40.00s`, `2400 frames @ 60fps`)** in both `16:9` and `9:16` (`Lang_Huey_01_Intro_V2_16x9.mp4` & `Lang_Huey_01_Intro_V2_9x16.mp4`) for direct user playback review.
   - **Phase 2 (After V1 V2 Review):** Build **Video 2 (`What is Lang Huey` V2, `~46s`)** and **Video 3 (`Why Lang Huey` V2, `~46s`)** to the approved V2 standard.

---

## 2. Video 1: Intro to Lang Huey V2 (`40.00s` · `2400 frames @ 60fps`)

- **Organic Geometric Endless Loop (`Lang Huey` -> `H` -> `Hello`):**
  - Frame `0` opens on dark obsidian-teal (`#071A1C`) with hairline crosshair guides (`124px` x `108px`) locked tightly around a crisp white **`H`**.
  - Closing lockup (`33.5–37.6s`) displays rounded-square mascot + **`Lang Huey`** in serene Warm Cream space; from `37.6–39.7s`, `Lang` and `uey` dissolve outward as the capital **`H`** of **`Huey`** glides straight to exact screen center, turns crisp white as the canvas snaps `#071A1C`, and locks inside the exact `124px` crosshairs at Frame `2399` (pixel-identical to Frame `0`).
- **Verbal Loop Bridge:** Closing (`37.8–39.88s`): *"Meet Lang Huey. Where..."* -> Loop (`0.22s`): *"One word can open the entire world."*

| Movement | Time (`s`) | Frames | Audio (No Music: SFX + Unhurried Voices) | Spatial Motion Graphics Choreography |
|---|---|---|---|---|
| **1. Crosshair `H` -> `Hello` -> Words Part** | `0.00–6.00` | `0–360` | Focus click (`0.08s`), soft sub-thump (`0.68s`), VO (`0.22–2.95s`, `-4%`): *"One word can open the entire world."*, gentle whoosh (`4.80s`). | Macro crosshair **`H`** snaps Warm Cream and blooms into **`Hello`** + subtle waving hand -> **`One`** & **`word`** physically part left/right to reveal breathing circular soundwave ripple + `bonjour.png` between them -> Z-dolly through ring into dark space. |
| **2. Angled 3D Search & Overhead Keyboard** | `6.00–12.00` | `360–720` | Mechanical typing (`6.15–8.65s`), VO (`6.40–9.45s`, `-3%`): *"Yet most classrooms only ever speak one."*, deep sub-boom (`9.55s`), key-fade tick (`10.2s`), calm stillness (`10.8–12.0s`). | 15-degree Dutch-angled 3D search bar (`rotateX/Y/Z` + edge depth vignette) typing `how many languages does a classroom speak?` -> hard cut to overhead dark mechanical keyboard whose outer keys dim in a wave leaving ONLY glowing backlit **`O` `N` `E`** (1 Amber Gold underglow on **`O`**). |
| **3. Extreme Macro Typography Zoom-Out** | `12.00–17.50` | `720–1050` | Crisp flash pop (`12.02s`), heavy keystrokes (`12.2–14.3s`), silky Z-whoosh (`14.7s`), VO (`13.60–16.65s`, `-4%`): *"It is time to open the door to the world."*, 0.85s breath. | Paper-cream canvas with gigantic `360px` letters typing right across the lens (`Unlock` / `every` / `voice`) -> camera zooms way back in Z-space (`scale 3.5 -> 1.0`) revealing airy asymmetric typography with animated hand-drawn turquoise squiggle underline. |
| **4. Sculptural Multilingual Cinema** | `17.50–26.50` | `1050–1590` | Pure native Lang Huey voices + subtle sub-breaths (zero narrator): `Bonjour !` (`18.15s`), `Comment ça va ?` (`20.85s`), `Nǐ hǎo !` (`23.95s`), `Xièxie !` (`25.25s`). | Unhurried `~3s` holds: (1) Geometric sound-iris opening on Deep Teal masking Warm Cream **`Bonjour !`**; (2) Angled Warm Cream editorial **`Comment ça va ?`** with color-wave sweep & orbiting `< / >` slashes; (3) Calm dark 3D `rotateY` **`Nǐ hǎo !`** + animated tone curves (`[ nee how ]`, zero Hanzi) gliding to **`Xièxie !`**. |
| **5. Infinite Spatial Pan & Cycling Slot** | `26.50–33.50` | `1590–2010` | Smooth camera glide whoosh (`26.6s`), VO (`26.95–32.65s`, `-4%`): *"French and Mandarin, from Primary 1 to J S S 3. One hundred percent offline, ready for every classroom."*, soft slot pops (`30.2s`, `31.2s`, `32.1s`). | Continuous diagonal camera pan across unbounded Warm Cream drafting space with Z-parallax & dashed Bezier wires (`Primary 1` ... `JSS 3`, floating `bonjour.png`, `fr`/`zh` micro-tags) settling onto **`Built for`** (squiggle underline) + cycling slot **`Smartboards` -> `Laptops` -> `Every Class` -> `Offline`** (`0 KB`). |
| **6. Serene Lockup & Organic `H` Loop** | `33.50–40.00` | `2010–2400` | Soft glass bell chime (`33.85s`), peaceful breath, VO (`37.80–39.88s`, `-4%`): *"Meet Lang Huey. Where..."*, deep low-end swell (`37.70s`), crosshair lock click (`39.35s`). | Serene 88%-empty Warm Cream canvas holding mascot + **`Lang Huey`** -> fades `Lang` & `uey` outward while gliding capital **`H`** straight to center, snapping obsidian-teal and locking exact `124px` crosshairs pixel-identical to Frame `0`. |
