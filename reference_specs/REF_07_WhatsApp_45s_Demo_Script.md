# Lang Huey: 45-Second Native WhatsApp Demo Video Script & Recording Guide

**Purpose:** Touch 2 visual proof sent directly inside WhatsApp alongside `Lang_Huey_School_Pitch_Deck_2027.pdf`.  
**Target Specs:** `40-45 seconds` exact duration | `720p` (`1280x720` landscape or `720x1280` vertical) | **Under `6-8 MB`** so it opens instantly on Nigerian mobile data without buffering.  
**Tone:** Calm, warm, You-focused Nigerian builder talking about what this does for *your pupils* and *your teachers*, with zero tech jargon and zero deadline pushiness.

---

## Recording Checklist (Takes 10 Minutes Total)
1. **Device:** Record on your smartboard or laptop (steady phone in front of the screen works great because proprietors love seeing real fingers tapping!).
2. **Pre-Flight:** Open a Primary 4 French lesson ready to go, turn **Wi-Fi OFF** cleanly in the first 5 seconds, and keep the room quiet so the spoken pronunciation comes through clearly.
3. **Speaker:** Your own natural voice (**Abdullah**). Your real, calm voice builds far more trust with school owners than any AI voiceover.

---

## Shot-by-Shot Script (45 Seconds)

| Timestamp | On-Screen Visual | Spoken Script (You-Focused, Simple, Calm) |
| :--- | :--- | :--- |
| **0:00 - 0:06** *(The Relief Hook & Offline Proof)* | Toggle **Wi-Fi OFF** clearly on screen, then tap Lang Huey so it opens smoothly in 1 second. | *"If your school has ever struggled to keep French running every week because of staffing or timetable clashes, watch what we can put on your screen with Wi-Fi completely off."* |
| **0:06 - 0:18** *(What Your Pupils Hear & See)* | Tap a vocabulary card to play clear voice pronunciation, then tap **`0.8x Slow`** so young ears can hear every syllable while the 3D illustration shines on screen. | *"Your pupils hear clear, accurate pronunciation every single lesson, and your teacher can slow any word down for young learners with one tap."* |
| **0:18 - 0:30** *(What It Does for Your Teachers)* | Tap 2 quick answers on an **Interactive Practice Drill** (green chime + celebration!), then briefly show the **Notebook / Teacher Guide** view. | *"If you already have a French teacher, it makes their classes come alive. If you don't, any of your class teachers can run the whole period smoothly with our plain-English Teacher's Guide and ready-made CA and Exam packs."* |
| **0:30 - 0:45** *(Full Package + Any Screen + Free Bonus CTA)* | Step back slightly so they see the screen/laptop cleanly, showing **`lang-huey.vercel.app/demo`**. | *"Your whole school gets French from Primary 1 to JSS 3 plus Introductory Chinese together, on your smartboard or even a normal laptop connected to a TV or projector. Try a 60-second lesson on your phone at **lang-huey.vercel.app/demo**, and reply anytime to claim your free 10-minute screen check and setup bonus, whether you start at resumption or mid-term."* |

---

## Quick WhatsApp Compression Command (Optional: Shrinks Video Under 6 MB Without Losing Crispness)
If your raw phone or screen recording is 25-50 MB, run this one-liner with `ffmpeg` before sending on WhatsApp so proprietors never wait on downloads:

```powershell
ffmpeg -i "raw_45s_demo.mp4" -vf "scale='min(1280,iw)':-2" -c:v libx264 -crf 26 -preset medium -c:a aac -b:a 96k -movflags +faststart "Lang_Huey_45s_WhatsApp_Demo.mp4"
```

## Final Quality Check Before Sending
- [ ] Duration is strictly **45 seconds or less** (proprietors drop off after 50s).
- [ ] Wi-Fi OFF proof is unmistakable in the first 6 seconds.
- [ ] Spoken French audio from the app is clearly audible over background silence.
- [ ] Talks mostly about **"your school / your pupils / your teachers"** with zero heavy tech jargon.
- [ ] Mentions **both French (Primary 1 to JSS 3) AND Introductory Chinese** included together.
- [ ] Mentions **smartboard OR normal laptop + TV/projector** and frames the 10-minute check + setup as a **free bonus (pre-term or mid-term)**.
- [ ] File size is **under `8 MB`** for instant WhatsApp loading.
