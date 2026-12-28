# Lang Huey Video Studio Kit: Complete Asset & Component Manifest

Every file listed below is bundled locally inside this portable folder. All paths are relative to the `Lang_Huey_Video_Studio_Kit/` root so the entire folder works identically on any remote machine, cloud workspace, or document folder.

---

## 1. Official Logos & Huey Mascot (`assets/logos/`)

| File | Dimensions | Format | Best Use |
|---|---|---|---|
| `assets/logos/mascot_square_teal_bg.png` | `280x280` | RGBA PNG | **Canonical square Huey icon** on Deep Teal `#0D7377` (used in `BrandLockupLoop` ultra-minimal closing lockups). |
| `assets/logos/ic_launcher_master_512.png` | `512x512` | RGBA PNG | High-resolution rounded-square app icon (great for 3D UI cards, hero icon reveals, AI subject reference). |
| `assets/logos/lang_huey_mascot_icon_512.png` | `512x512` | RGBA PNG | Full-frame high-res Huey mascot icon (`512x512`). |
| `assets/logos/mascot_cutout_transparent.png` | `250x267` | RGBA PNG | Transparent Huey mascot cutout (for floating peeks, corner overlays, stickers). |
| `assets/logos/logo_full_transparent.png` | `795x273` | RGBA PNG | Full horizontal Huey + `Lang` (Warm Cream) `Huey` (Amber Gold) transparent lockup for **Deep Teal or dark** backgrounds. |
| `assets/logos/logo_full_teal.png` | `805x283` | RGB PNG | Full horizontal Huey + `Lang Huey` banner on solid Deep Teal `#0D7377`. |
| `assets/logos/logo_full_cutout.png` | `805x283` | RGBA PNG | Alternate transparent horizontal lockup. |

---

## 2. Offline Static Fonts (`assets/fonts/` & `remotion_starter/public/fonts/`)

Loaded offline via `@remotion/fonts` `staticFile()` (zero network dependency):
- **Display (`LangHueyNunito`):** `Nunito-Bold.ttf` (`700`), `Nunito-ExtraBold.ttf` (`800`), `Nunito-Black.ttf` (`900`)
- **UI & Subtitles (`LangHueyInter`):** `Inter-Medium.ttf` (`500`), `Inter-SemiBold.ttf` (`600`), `Inter-Bold.ttf` (`700`)
- **Mono / Matrix / Tags (`LangHueyMono`):** `CascadiaMono.ttf` (`500`), `LiberationMono-Bold.ttf` (`700`)

---

## 3. Authentic Classroom & Character Images (`assets/images/`)

### A. 3D Pixar Nigerian Student Character Cards (`assets/images/characters/`)
All `512x400` crisp 3D Pixar-style character cards pulled directly from Lang Huey's French Introductory Class:
- `bonjour.png` - Smiling Nigerian pupil greeting at sunlit window
- `salut.png` - Friendly Nigerian pupil waving hello
- `amina.png` - Expressive Nigerian girl character (`Amina`)
- `emeka.png` - Expressive Nigerian boy character (`Emeka`)
- `jouer.png` - Pupils playing happily
- `lire.png` - Pupil reading attentively
- `ecrire.png` - Pupil writing neatly
- `manger.png` - Everyday meal action visual
- `courir.png` - Active running motion visual
- `lagos.png` - Warm vibrant Lagos landmark card
- `abuja.png` - Warm iconic Abuja landmark card

*(Core portraits `bonjour.png`, `salut.png`, `amina.png`, `emeka.png`, `jouer.png` plus `mascot_square.png`, `mascot_cutout.png`, `logo_full.png` are pre-copied into `remotion_starter/public/images/`.)*

### B. Zero-Text 3D Pixar Nigerian Classroom Scenes & Level Banners (`assets/images/classroom_3d/`)
- `v1_s1_sound_rhythm.jpg` (`1024x1024`) - Nigerian girl listening to glowing Turquoise & Amber sound ribbons
- `v1_s2_everyday_gestures.jpg` (`1024x1024`) - Early primary pupils acting out everyday greetings
- `v1_s3_classroom_bridge.jpg` (`1024x1024`) - Bright sunlit Nigerian primary classroom with smartboard
- `v2_s1_working_memory.jpg` (`1024x1024`) - Calm focused young learner protecting working memory
- `v2_s2_active_recall.jpg` (`1024x1024`) - Joyful pupils engaging in active recall warm-up
- `v2_s3_choral_rhythm.jpg` (`1024x1024`) - Whole-class joyful choral speaking together
- `fic_level1_banner.png`, `fic_level2_banner.png`, `fic_level3_banner.png` - French Introductory Class banners
- `cic_level1_banner.png`, `cic_level2_banner.png`, `cic_level3_banner.png` - 100% Zero-Hanzi Chinese Introductory Class banners

### C. Real Lang Huey App UI Screenshots (`assets/images/real_app_screenshots/`, `1366x768`)
Use these inside 3D-tilted smartboard/laptop frames or as authentic UI reference screenshots:
- `huey_onboarding.png` - Huey welcome & onboarding screen
- `term_select.png` - Term roadmap selection view
- `vocab_station.png` - Listen & Learn vocabulary card with phonetics & audio button
- `practice_drills.png` - Interactive classroom touch drill screen
- `revision_rally.png` - Revision rally interactive screen
- `lesson_summary_tasks.png` - French notebook summary & homework view
- `jss1_smartboard.png` - JSS 1 French Smartboard Edition live UI

### D. Promo & Story Artwork (`assets/images/promo_artwork/`)
- `langhuey_classroom_launch.jpg` (`1376x768`) - Classroom launch visual
- `langhuey_smartboard_ui.jpg` (`1376x768`) - Smartboard showcase visual
- `langhuey_founder_card.jpg` (`1024x1024`) - Founder story visual
- `chibi_classroom_sparkle.jpg` (`1376x768`) - Stylized classroom joy illustration

---

## 4. Authentic Lang Huey Native Audio Clips & App SFX (`assets/audio/`)

All clips are genuine Lang Huey production neural voices and app sound effects (ready for diegetic cinema playback via `lang_huey_audio_lib.py`):

### A. Authentic Neural French (`assets/audio/french/`)
| File | Spoken French | Plain-English Sound-Alike |
|---|---|---|
| `bonjour.mp3` | `Bonjour !` | `[ bohn-zhoor ]` |
| `salut.mp3` | `Salut !` | `[ sah-loo ]` |
| `comment_ca_va.mp3` | `Comment ça va ?` | `[ koh-mahn sah vah ]` |
| `ca_va_bien.mp3` | `Ça va bien.` | `[ sah vah byahn ]` |
| `merci.mp3` | `Merci !` | `[ mehr-see ]` |
| `au_revoir.mp3` | `Au revoir !` | `[ oh ruh-vwahr ]` |
| `bonsoir.mp3` | `Bonsoir !` | `[ bohn-swahr ]` |
| `bonjour_madame.mp3` | `Bonjour Madame !` | `[ bohn-zhoor mah-dahm ]` |
| `oui.mp3` | `Oui !` | `[ wee ]` |
| `non.mp3` | `Non.` | `[ nohn ]` |

### B. Authentic Neural Mandarin (`assets/audio/mandarin/`) - STRICTLY ZERO HANZI
| File | Tone-Marked Pinyin | Plain-English Sound-Alike | Meaning |
|---|---|---|---|
| `nihao.mp3` | `Nǐ hǎo !` | `[ nee how ]` | Hello |
| `xiexie.mp3` | `Xièxie !` | `[ shyeh-shyeh ]` | Thank you |
| `zaijian.mp3` | `Zàijiàn !` | `[ dzai-jyen ]` | Goodbye |
| `dajiahao.mp3` | `Dàjiā hǎo !` | `[ dah-jyah how ]` | Hello everyone |
| `laoshihao.mp3` | `Lǎoshī hǎo !` | `[ low-shur how ]` | Hello teacher |
| `zaoshanghao.mp3` | `Zǎoshang hǎo !` | `[ dzow-shahng how ]` | Good morning |
| `nihaoma.mp3` | `Nǐ hǎo ma ?` | `[ nee how mah ]` | How are you? |
| `wohenhao.mp3` | `Wǒ hěn hǎo.` | `[ woh hun how ]` | I am very well |
| `bukeqi.mp3` | `Bù kèqi.` | `[ boo kuh-chee ]` | You are welcome |
| `jiayou.mp3` | `Jiāyóu !` | `[ jyah-yoh ]` | Keep going / You got this! |

### C. Authentic App SFX (`assets/audio/sfx/`)
- `sfx_click.mp3` - Tactile classroom UI tap
- `sfx_correct.mp3` - Positive harmonic chime
- `sfx_incorrect.mp3` - Gentle retry feedback cue
- `sfx_celebrate.mp3` - Grand lesson celebration chime
- `sfx_whoosh.mp3` - Card/slide transition swoosh

---

## 5. Reusable Remotion Components (`remotion_starter/src/components/`)

All 18 battle-tested TypeScript/React components are unified on `src/theme.ts` and ready to import directly:

- **Spatial Cinema & Endless-Loop Primitives:** `CrosshairH.tsx`, `MechanicalKeyboard.tsx`, `SoundIrisPortal.tsx`, `DotMatrixPortal.tsx`, `TiltedAudioBar.tsx`, `EditorialMotifs.tsx`, `BrandLockupLoop.tsx`
- **Editorial Grid & Kinetic UI:** `DraftingGrid.tsx`, `PhraseMatrix.tsx`, `LiveCursor.tsx`, `InlineCalloutBar.tsx`, `UiMorphCard.tsx`
- **Brand Mascot & Rhythm Motion:** `HueyMascot.tsx`, `HueyLogoMark.tsx`, `RibbonPath.tsx`
- **3D Globe & Cinematic Backdrops:** `Globe3D.tsx`, `AtmosphericBackdrops.tsx`
- **Unified Stroke Icon Set:** `Icons.tsx` (18 clean icons: `PlayIcon`, `SpeakerIcon`, `MuteIcon`, `WifiOffIcon`, `CheckIcon`, `CrossIcon`, `SmartboardIcon`, `TeacherIcon`, `GlobeIcon`, `BookIcon`, `PlaneIcon`, `MicIcon`, `ArrowUpIcon`, `CheckCircleIcon`, `CrossCircleIcon`, `VoiceWaveIcon`, `SpecialistIcon`, `BoltOfflineIcon`)

---

## 6. Reference Specs (`reference_specs/`)

- `SPEC_01_Endless_Loop_Trilogy_V1.md` - 120 BPM editorial grid endless-loop architecture
- `SPEC_02_Endless_Loop_Trilogy_V2_Spatial.md` - Spatial 3D motion-graphics & pure cinema SFX overhaul
- `SPEC_03_Languages_Open_Borders_30s.md` - 7-act emotional 30s brand film architecture
- `SPEC_04_Silent_First_Rhythm_Ad_20s.md` - 20s silent-first kinetic data & rhythm ad spec
- `REF_05_Trilogy_Captions_Benchmark.md` - Verified zero-long-dash multi-platform trilogy captions
- `REF_06_Early_Primary_Cognition_Scripts.md` - 2 x 30s warm educational Pixar reel scripts & captions
- `REF_07_WhatsApp_45s_Demo_Script.md` - Native WhatsApp 45s Touch 2 demo script & `<8 MB` ffmpeg command
