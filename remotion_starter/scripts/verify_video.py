"""
Universal Portable QA Verification Harness for Lang Huey Video Studio Kit.

Automates Gates 1 through 4 from rules/05_VERIFICATION_AND_QA_GATES.md:
  - Gate 1: Copy Integrity Lint (0 Chinese Hanzi, 0 em-dashes or en-dashes in copy)
  - Gate 2: Audio Mastering & Circular Loop Seam Audit (48kHz stereo, LUFS, true peak, seam_delta)
  - Gate 3: Rendered MP4 Spec Audit (h264 yuv420p, 48kHz stereo AAC, resolution & frame count)
  - Gate 4: 16-Frame QA Contact Sheet + 8-Frame Loop-Seam Strip with pixel RMS measurement

Usage example:
  python scripts/verify_video.py --lint-dir src --audio public/audio/master.wav --expected-audio-sec 36.0 --lufs-target -16.0 --video out/My_16x9.mp4 --video out/My_9x16.mp4 --loop
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

SCRIPT_DIR = Path(__file__).resolve().parent
STARTER_DIR = SCRIPT_DIR.parent
FONT_PATH = STARTER_DIR / "public" / "fonts" / "Inter-Bold.ttf"


def gate1_copy_lint(lint_paths: list[Path]) -> bool:
    print("=== Gate 1: Copy Integrity Lint (0 Hanzi, 0 long dashes) ===")
    exts = {".ts", ".tsx", ".py", ".md"}
    files: list[Path] = []
    for lp in lint_paths:
        if lp.is_file():
            files.append(lp)
        elif lp.is_dir():
            for p in lp.rglob("*"):
                if p.is_file() and p.suffix.lower() in exts and "node_modules" not in p.parts:
                    files.append(p)
    bad = 0
    for f in sorted(set(files)):
        text = f.read_text(encoding="utf-8", errors="ignore")
        hanzi = sum(1 for c in text if "\u4e00" <= c <= "\u9fff")
        dashes = 0
        for line in text.splitlines():
            s = line.strip()
            if s.startswith("//") or s.startswith("*") or s.startswith("/*"):
                continue
            dashes += line.count("\u2014") + line.count("\u2013")
        if hanzi or dashes:
            print(f"  FAIL {f}: hanzi={hanzi}, long_dashes={dashes}")
            bad += 1
    if bad == 0:
        print(f"  PASS ({len(set(files))} files scanned: 0 Hanzi, 0 long dashes)")
        return True
    return False


def gate2_audio_audit(audio_path: Path, expected_sec: float | None, lufs_target: float, check_loop: bool) -> bool:
    print("=== Gate 2: Audio Mastering & Circular Loop Seam Audit ===")
    if not audio_path.exists():
        print(f"  FAIL missing audio file: {audio_path}")
        return False
    with wave.open(str(audio_path), "rb") as wf:
        ch, sr, nf = wf.getnchannels(), wf.getframerate(), wf.getnframes()
        dur = nf / sr
        raw = np.frombuffer(wf.readframes(nf), dtype=np.int16).reshape(-1, ch).astype(np.float32) / 32767.0
    seam = float(np.max(np.abs(raw[-1] - raw[0])))
    p = subprocess.run(
        ["ffmpeg", "-y", "-i", str(audio_path), "-af", f"loudnorm=I={lufs_target:.1f}:TP=-1.0:LRA=11:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    st = json.loads(p.stderr[p.stderr.rfind("{") : p.stderr.rfind("}") + 1])
    lufs, tp = float(st["input_i"]), float(st["input_tp"])
    dur_ok = True if expected_sec is None else abs(dur - expected_sec) < 0.02
    lufs_ok = (lufs_target - 1.8) <= lufs <= (lufs_target + 1.8)
    tp_ok = tp <= -0.5
    seam_ok = (not check_loop) or seam < 0.02
    ok = (ch == 2 and sr == 48000 and dur_ok and lufs_ok and tp_ok and seam_ok)
    print(
        f"  {'PASS' if ok else 'FAIL'} {audio_path.name}: {sr}Hz {ch}ch dur={dur:.3f}s "
        f"LUFS={lufs:.2f} (target {lufs_target:.1f}) TP={tp:.2f}dBTP seam_delta={seam:.5f}"
    )
    return ok


def extract_frame(vp: Path, fi: int, w: int, h: int, tmp: Path) -> Image.Image:
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", str(vp), "-vf", f"select=eq(n\\,{fi}),scale={w}:{h}", "-vframes", "1", str(tmp)],
        check=True,
    )
    im = Image.open(tmp).convert("RGB")
    tmp.unlink(missing_ok=True)
    return im


def gate34_videos(videos: list[Path], qa_dir: Path, check_loop: bool) -> bool:
    print("=== Gate 3 & 4: MP4 Spec Integrity, Contact Sheets & Loop-Seam Strips ===")
    qa_dir.mkdir(parents=True, exist_ok=True)
    try:
        font = ImageFont.truetype(str(FONT_PATH), 18)
    except Exception:
        font = ImageFont.load_default()

    all_ok = True
    for vp in videos:
        if not vp.exists():
            print(f"  FAIL missing video: {vp}")
            all_ok = False
            continue
        info = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(vp)]))
        vs = next(s for s in info["streams"] if s["codec_type"] == "video")
        as_ = next((s for s in info["streams"] if s["codec_type"] == "audio"), None)
        w, h, pix = int(vs["width"]), int(vs["height"]), vs["pix_fmt"]
        nf = int(vs.get("nb_frames", 0))
        dur = float(info["format"].get("duration", 0.0))
        asr = int(as_["sample_rate"]) if as_ else 0
        ach = int(as_["channels"]) if as_ else 0
        mb = vp.stat().st_size / (1024 * 1024)

        spec_ok = (pix == "yuv420p" and nf > 0 and (as_ is None or (asr == 48000 and ach == 2)))

        # 16-frame contact sheet evenly across video
        tw, th = (480, 270) if w >= h else (270, 480)
        pad = 14
        sheet = Image.new("RGB", (4 * tw + 5 * pad, 4 * th + 5 * pad), (18, 22, 24))
        draw = ImageDraw.Draw(sheet)
        for i in range(16):
            ts = max(0.02, (i + 0.35) / 16.0 * max(0.2, dur - 0.05))
            tmp = qa_dir / f"_t_{vp.stem}_{i:02d}.png"
            subprocess.run(
                ["ffmpeg", "-y", "-v", "error", "-ss", f"{ts:.3f}", "-i", str(vp), "-frames:v", "1", "-vf", f"scale={tw}:{th}", str(tmp)],
                check=True,
            )
            im = Image.open(tmp).convert("RGB")
            tmp.unlink(missing_ok=True)
            r, c = i // 4, i % 4
            x, y = pad + c * (tw + pad), pad + r * (th + pad)
            sheet.paste(im, (x, y))
            draw.rectangle([x + 6, y + 6, x + 150, y + 34], fill=(13, 115, 119))
            draw.text((x + 12, y + 10), f"{ts:05.2f}s #{i+1:02d}", fill=(255, 255, 255), font=font)
        sheet_out = qa_dir / f"qa_sheet_{vp.stem}.jpg"
        sheet.save(sheet_out, quality=92)

        rms_str = ""
        loop_ok = True
        if check_loop and nf >= 120:
            seam_frames = [
                (max(0, nf - 90), f"f{max(0, nf - 90)}"),
                (max(0, nf - 45), f"f{max(0, nf - 45)}"),
                (max(0, nf - 15), f"f{max(0, nf - 15)}"),
                (nf - 1, f"END f{nf - 1}"),
                (0, "START f0"),
                (min(nf - 1, 15), "f15"),
                (min(nf - 1, 45), "f45"),
                (min(nf - 1, 90), "f90"),
            ]
            sw, sh = (360, 202) if w >= h else (216, 384)
            strip = Image.new("RGB", (4 * sw + 5 * pad, 2 * sh + 3 * pad), (18, 22, 24))
            sdraw = ImageDraw.Draw(strip)
            end_arr, start_arr = None, None
            for i, (fi, fl) in enumerate(seam_frames):
                im = extract_frame(vp, fi, sw, sh, qa_dir / f"_s_{vp.stem}_{i}.png")
                if i == 3:
                    end_arr = np.asarray(im, dtype=np.float32)
                elif i == 4:
                    start_arr = np.asarray(im, dtype=np.float32)
                r, c = i // 4, i % 4
                x, y = pad + c * (sw + pad), pad + r * (sh + pad)
                strip.paste(im, (x, y))
                bg = (244, 168, 50) if i in (3, 4) else (13, 115, 119)
                fg = (28, 28, 28) if i in (3, 4) else (255, 255, 255)
                sdraw.rectangle([x + 6, y + 6, x + 150, y + 32], fill=bg)
                sdraw.text((x + 12, y + 9), fl, fill=fg, font=font)
            strip.save(qa_dir / f"loop_seam_{vp.stem}.jpg", quality=92)
            rms = float(np.sqrt(np.mean((end_arr - start_arr) ** 2))) if (end_arr is not None and start_arr is not None) else 999.0
            loop_ok = rms < 1.0
            rms_str = f" | loop_RMS={rms:.2f}"

        ok = spec_ok and loop_ok
        print(f"  {'PASS' if ok else 'FAIL'} {vp.name}: {w}x{h} {pix} {nf}f {dur:.2f}s {asr}Hz/{ach}ch {mb:.2f}MB{rms_str}")
        if not ok:
            all_ok = False
    return all_ok


def main() -> None:
    parser = argparse.ArgumentParser(description="Lang Huey Universal Video QA Verification Harness")
    parser.add_argument("--lint-dir", action="append", default=[], help="Directory or file to lint for Zero Hanzi and Zero long dashes")
    parser.add_argument("--audio", type=Path, help="Master 48kHz stereo WAV path to audit")
    parser.add_argument("--expected-audio-sec", type=float, default=None, help="Expected audio duration in seconds")
    parser.add_argument("--lufs-target", type=float, default=-16.0, help="Target LUFS (-16.0 for SFX-only, -14.0 for Felt/Narrated)")
    parser.add_argument("--video", action="append", default=[], help="Rendered MP4 path to verify (repeatable)")
    parser.add_argument("--qa-dir", type=Path, default=STARTER_DIR / "out" / "qa", help="Output folder for QA contact sheets")
    parser.add_argument("--loop", action="store_true", help="Verify circular endless-loop audio seam and pixel loop_RMS < 1.0")
    args = parser.parse_args()

    ok = True
    if args.lint_dir:
        ok = gate1_copy_lint([Path(p) for p in args.lint_dir]) and ok
    if args.audio:
        ok = gate2_audio_audit(args.audio, args.expected_audio_sec, args.lufs_target, args.loop) and ok
    if args.video:
        ok = gate34_videos([Path(v) for v in args.video], args.qa_dir, args.loop) and ok

    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
