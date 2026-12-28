# Rule 02: Visual System, Color Discipline, Typography & Huey Mascot Canon

Every visual frame, Remotion composition, AI video prompt, and 3D illustration for Lang Huey MUST strictly obey the tokens and ergonomic rules in this document.

---

## 1. Canonical Color Palette

| Token | Name | Hex | Strict Usage Role |
|---|---|---|---|
| `deepTeal` | **Deep Teal** | `#0D7377` | Primary brand authority, hero stages, active fills, school uniforms, smartboard frames, badges |
| `deepTealDark` | **Deep Teal Dark** | `#09565A` | Depth shading, concentric rings, subtle gradients |
| `obsidianTeal` | **Obsidian-Teal** | `#071A1C` | Rich dark cinema stage for high-contrast kinetic openings, matrix scenes, keyboard shots, global flight arcs |
| `turquoise` | **Turquoise** | `#14BDCC` | Luminous highlights, cursors, animated squiggle underlines, acoustic waves, globe arcs, Bezier wires |
| `amberGold` | **Amber Gold** | `#F4A832` | **STRICTLY 1 FOCAL ELEMENT PER FRAME** (play ring, active caret, single keycap glow, Huey star, or key number) |
| `warmCream` | **Warm Cream** | `#F5F0E8` | Editorial daylight canvas, drafting grid base, serene lockup background, warm surfaces |
| `charcoal` | **Charcoal** | `#1C1C1C` | Primary body ink and dark floating UI windows (never harsh `#000000` for typography) |
| `white` | **White** | `#FFFFFF` | Crisp light stage, elevated cards, bold contrast copy on dark or Deep Teal canvases |
| `softGreen` | **Success Green** | `#22B573` | Positive drill checkmarks / barrier-resolved ticks only (sparingly) |
| `softRed` | **Muted Coral** | `#E05656` | Problem strike-through or muted barrier indicator only (sparingly) |

### The 1-Amber-Gold Rule (NON-NEGOTIABLE)
**Amber Gold (`#F4A832`) may appear on AT MOST ONE focal element per frame.**
- If Huey's star antenna is Amber Gold on a frame, nothing else on that frame gets Amber Gold.
- If a play button ring, active typing caret, or stat (`70%`) owns Amber Gold on a frame, set `goldStar={false}` on `<HueyMascot />` / `<HueyLogoMark />` so Huey shifts to Turquoise while the focal CTA owns Gold.
- Gold is never decorative filler. It says only: *"Look right here."*

### Negative Space & Visual Ergonomics
- Aim for **75% to 85%+ open negative space** in flagship motion-graphics scenes (`Warm Cream #F5F0E8`, `Obsidian-Teal #071A1C`, or `Deep Teal #0D7377`).
- Never stack cramped dashboard boxes or cluttered bullet slides. Let typography, 3D tilt, and breathing room carry premium authority.
- Rounded geometry everywhere: cards `12px to 24px` radius, pill badges, soft elevation shadows. No harsh corporate sharp rectangles.

---

## 2. Offline Typography Stack (`assets/fonts/`)

Never load web fonts over the internet during video renders. Use the bundled static `.ttf` files in `assets/fonts/` (also pre-copied in `remotion_starter/public/fonts/`):

| Role | Font Family | Bundled Weights | Usage |
|---|---|---|---|
| **Display & Headlines** | `Nunito` (`LangHueyNunito`) | `Bold (700)`, `ExtraBold (800)`, `Black (900)` | Big kinetic headlines, greetings (`Bonjour !`, `Nǐ hǎo !`), `Lang Huey` wordmark |
| **UI, Pills & Subtitles** | `Inter` (`LangHueyInter`) | `Medium (500)`, `SemiBold (600)`, `Bold (700)` | Micro-UI labels, pills (`100% Offline`, `0.8x Slow`), subtitles, classroom progress rows |
| **Code / Matrix / Tags** | `Cascadia Mono` + `Liberation Mono Bold` (`LangHueyMono`) | `Medium (500)`, `Bold (700)` | Phrase matrices, cursor tags (`en`, `fr`, `zh`, `0 KB`), inline `//` callouts, crosshair pixel labels |

---

## 3. Canonical Huey Mascot Anatomy (CRITICAL)

Always inspect `assets/logos/mascot_square_teal_bg.png` and `assets/logos/mascot_cutout_transparent.png` before prompting or animating Huey.

**Exact Visual Description of Huey (Paste verbatim into AI image/video prompts):**
> *"Huey, the Lang Huey mascot: a charming, friendly Warm Cream (`#F5F0E8`) rounded-square smartboard companion character outlined in Deep Teal (`#0D7377`) with a bright Turquoise (`#14BDCC`) inner rounded border; two big expressive round Deep Teal eyes with glossy dark pupils and tiny white specular catchlights; two soft round Amber Gold (`#F4A832`) rosy cheeks; a gentle curved Amber Gold smile; and a single short antenna on top crowned with a small five-pointed Amber Gold star (`#F4A832`). Clean flat-3D modern illustration style, joyful, simple, iconic."*

**What Huey Is NOT:**
- NOT an owl or bird.
- NOT wearing spectacles or glasses.
- NOT a metallic humanoid robot with arms/legs (unless shown purely as a screen icon inside a smartboard).

### Official Logo & Mascot File Usage (`assets/logos/`)
- **Ultra-minimal closing lockup on Warm Cream (`#F5F0E8`):** `mascot_square_teal_bg.png` (inside a rounded-square container) paired with bold `Nunito Black` **`Lang Huey`** text (`#0D7377` or `#1C1C1C`).
- **Full horizontal wordmark on Deep Teal or dark backgrounds:** `logo_full_transparent.png` (Warm Cream `Lang` + Amber Gold `Huey`).
- **Standalone app badge / avatar:** `ic_launcher_master_512.png` (`512x512` rounded-square Deep Teal icon).
- **Floating cutout mascot overlay:** `mascot_cutout_transparent.png` or animated deterministic SVG `<HueyMascot />` / `<HueyLogoMark />`.

---

## 4. Ultra-Minimal Final Lockup Standard

- Every brand, awareness, and endless-loop motion video ends on a serene, 85%+ empty Warm Cream (`#F5F0E8`) or bright clean sky stage showing **ONLY**:
  1. Rounded-square Huey mascot icon
  2. **`Lang Huey`** wordmark (`Nunito Black`)
- **Zero extra clutter on the lockup frame:** No URL, no WhatsApp number, no tagline, no social handles (unless the user specifically asks for a direct-response WhatsApp sales CTA card). All links go in the paired social caption (`https://lang-huey.vercel.app/demo`).

---

## 5. Aspect Ratios & Platform Safe Zones

Every flagship motion video is produced in **two matched 60fps cuts**:

1. **`16:9` Landscape (`1920x1080`, 60fps)** - LinkedIn, X, YouTube, School Open Days, Smartboards
   - Safe padding: `top: 64px`, `bottom: 64px`, `left: 88px`, `right: 88px`
2. **`9:16` Vertical (`1080x1920`, 60fps)** - Instagram Reels, TikTok, YouTube Shorts, WhatsApp Status
   - **Mandatory Safe Padding:** `top: >= 190px`, `bottom: >= 270px`, `left: >= 68px`, `right: >= 96px`
   - Protects all headlines, greetings, buttons, and portraits from platform captions, handle overlays, and right-edge like/share buttons.

---

## 6. Copy & Character Hygiene

- **Zero Hanzi:** Never render Chinese characters. Always render tone-marked Pinyin (`Nǐ hǎo !`, `Xièxie !`, `Zàijiàn !`) and optional phonetic cue (`[ nee how ]`, `[ shyeh-shyeh ]`).
- **Zero Long Dashes:** Never use em-dashes (`U+2014`) or en-dashes (`U+2013`) in any visible text or spoken script.
- **French Punctuation:** Keep clean French spacing before `!` and `?` where stylized (`Bonjour !`, `Comment ça va ?`, `Salut !`, `Merci !`, `Au revoir !`) and accurate accents (`ç`, `é`, `è`, `ê`, `à`).
- **Readable on Mute:** Headlines must be punchy (2 to 6 words per beat), high-contrast, and legible on a mobile phone screen held at arm's length.
