"""
Lang Huey Portable Cinema Audio & Circular-Loop Sound Design Library.

100% relative paths (works identically on Windows, macOS, and Linux in any remote folder).
Includes all battle-tested Lang Huey DSP primitives:
  - Authentic Lang Huey French & Mandarin neural clip + app SFX loaders (../../assets/audio/)
  - Sculpted Cinema SFX (PBT mechanical keystrokes, silky air whooshes, whisper brush glides,
    damped wood/glass tactile micro-taps, crosshair focus ticks, deep analog sub-bass impacts &
    swells, studio crystal glass ping, dot-matrix burst ticks, circular studio room tone)
  - Visual-Reactive Felt-Piano / Soft-Rhodes Harmonic Engine + Velvet Sub-Bass + Micro-Groove
  - Circular FFT Studio Hall Reverb + Room Ambiance + Smooth Sidechain Ducking
  - Unhurried edge-tts Voiceover Cache Helper (zero atempo squeezing)
  - 2-Cycle Stabilized ffmpeg loudnorm Circular Mastering (exact seam_delta ~ 0.00000)
  - 4.0s Loop-Seam Preview Exporter
"""

from __future__ import annotations

import asyncio
import json
import math
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np

SR = 48000

ENGINE_DIR = Path(__file__).resolve().parent
STARTER_DIR = ENGINE_DIR.parent
KIT_ROOT = STARTER_DIR.parent
ASSETS_AUDIO_DIR = KIT_ROOT / "assets" / "audio"
TTS_CACHE_DIR = ENGINE_DIR / "tts_cache"

NARRATOR_INTERNATIONAL = "en-US-BrianNeural"
NARRATOR_NIGERIAN_WARM = "en-NG-EzinneNeural"
NARRATOR_FALLBACK = "en-GB-SoniaNeural"

FRENCH_CLIPS = {
    "bonjour": ASSETS_AUDIO_DIR / "french" / "bonjour.mp3",
    "salut": ASSETS_AUDIO_DIR / "french" / "salut.mp3",
    "comment_ca_va": ASSETS_AUDIO_DIR / "french" / "comment_ca_va.mp3",
    "ca_va_bien": ASSETS_AUDIO_DIR / "french" / "ca_va_bien.mp3",
    "merci": ASSETS_AUDIO_DIR / "french" / "merci.mp3",
    "au_revoir": ASSETS_AUDIO_DIR / "french" / "au_revoir.mp3",
    "bonsoir": ASSETS_AUDIO_DIR / "french" / "bonsoir.mp3",
    "bonjour_madame": ASSETS_AUDIO_DIR / "french" / "bonjour_madame.mp3",
    "oui": ASSETS_AUDIO_DIR / "french" / "oui.mp3",
    "non": ASSETS_AUDIO_DIR / "french" / "non.mp3",
}

MANDARIN_CLIPS = {
    "nihao": ASSETS_AUDIO_DIR / "mandarin" / "nihao.mp3",
    "xiexie": ASSETS_AUDIO_DIR / "mandarin" / "xiexie.mp3",
    "zaijian": ASSETS_AUDIO_DIR / "mandarin" / "zaijian.mp3",
    "dajiahao": ASSETS_AUDIO_DIR / "mandarin" / "dajiahao.mp3",
    "laoshihao": ASSETS_AUDIO_DIR / "mandarin" / "laoshihao.mp3",
    "zaoshanghao": ASSETS_AUDIO_DIR / "mandarin" / "zaoshanghao.mp3",
    "nihaoma": ASSETS_AUDIO_DIR / "mandarin" / "nihaoma.mp3",
    "wohenhao": ASSETS_AUDIO_DIR / "mandarin" / "wohenhao.mp3",
    "bukeqi": ASSETS_AUDIO_DIR / "mandarin" / "bukeqi.mp3",
    "jiayou": ASSETS_AUDIO_DIR / "mandarin" / "jiayou.mp3",
}

SFX_CLIPS = {
    "click": ASSETS_AUDIO_DIR / "sfx" / "sfx_click.mp3",
    "correct": ASSETS_AUDIO_DIR / "sfx" / "sfx_correct.mp3",
    "incorrect": ASSETS_AUDIO_DIR / "sfx" / "sfx_incorrect.mp3",
    "celebrate": ASSETS_AUDIO_DIR / "sfx" / "sfx_celebrate.mp3",
    "whoosh": ASSETS_AUDIO_DIR / "sfx" / "sfx_whoosh.mp3",
}

ALL_CLIPS = {**FRENCH_CLIPS, **MANDARIN_CLIPS}


# ---------------------------------------------------------------------------
# Core Audio I/O & Filtering
# ---------------------------------------------------------------------------
def write_wav_float32(path: Path, stereo: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    pcm16 = (np.clip(stereo, -0.999, 0.999) * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm16.tobytes())


def load_audio_file(path: Path, trim_silence: bool = True, threshold: float = 0.012) -> np.ndarray:
    if not path.exists():
        raise FileNotFoundError(f"Missing audio asset: {path}")
    cmd = [
        "ffmpeg", "-v", "error", "-i", str(path),
        "-f", "f32le", "-acodec", "pcm_f32le", "-ac", "2", "-ar", str(SR), "-",
    ]
    raw = subprocess.check_output(cmd)
    data = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()
    if trim_silence and len(data) > 0:
        env = np.max(np.abs(data), axis=1)
        idx = np.where(env > threshold)[0]
        if len(idx) > 0:
            s = max(0, int(idx[0]) - int(0.014 * SR))
            e = min(len(data), int(idx[-1]) + int(0.042 * SR))
            data = data[s:e]
            fi = min(int(0.010 * SR), len(data) // 4)
            fo = min(int(0.028 * SR), len(data) // 4)
            if fi > 0:
                data[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)[:, None]
            if fo > 0:
                data[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)[:, None]
    return data


def lowpass_fft(sig: np.ndarray, cutoff_hz: float) -> np.ndarray:
    freqs = np.fft.rfftfreq(len(sig), 1.0 / SR)
    spec = np.fft.rfft(sig)
    h = 1.0 / np.sqrt(1.0 + (freqs / max(20.0, cutoff_hz)) ** 4)
    return np.fft.irfft(spec * h, n=len(sig)).astype(np.float32)


def highpass_fft(sig: np.ndarray, cutoff_hz: float) -> np.ndarray:
    freqs = np.fft.rfftfreq(len(sig), 1.0 / SR)
    spec = np.fft.rfft(sig)
    h = 1.0 / np.sqrt(1.0 + (max(20.0, cutoff_hz) / np.maximum(freqs, 1.0)) ** 4)
    return np.fft.irfft(spec * h, n=len(sig)).astype(np.float32)


def bandpass_fft(sig: np.ndarray, lo_hz: float, hi_hz: float) -> np.ndarray:
    return lowpass_fft(highpass_fft(sig, lo_hz), hi_hz)


def add_stereo_circular(buf: np.ndarray, clip: np.ndarray, start_sec: float, gain: float = 1.0, pan: float = 0.0) -> None:
    """Modulo-wrapped stereo placement so tails crossing the loop seam fold smoothly onto 0.000s."""
    n_buf = len(buf)
    start = int(round(start_sec * SR)) % n_buf
    l_g = gain * math.cos((pan + 1.0) * math.pi / 4.0) * math.sqrt(2.0)
    r_g = gain * math.sin((pan + 1.0) * math.pi / 4.0) * math.sqrt(2.0)
    if clip.ndim == 1:
        st = np.stack([clip * l_g, clip * r_g], axis=1).astype(np.float32)
    else:
        st = np.stack([clip[:, 0] * l_g, clip[:, 1] * r_g], axis=1).astype(np.float32)
    n = len(st)
    if start + n <= n_buf:
        buf[start : start + n] += st
    else:
        first = n_buf - start
        buf[start:n_buf] += st[:first]
        rem = min(n - first, n_buf)
        buf[0:rem] += st[first : first + rem]


def add_stereo_linear(buf: np.ndarray, clip: np.ndarray, start_sec: float, gain: float = 1.0, pan: float = 0.0) -> None:
    start = int(round(start_sec * SR))
    if start >= len(buf):
        return
    l_g = gain * math.cos((pan + 1.0) * math.pi / 4.0) * math.sqrt(2.0)
    r_g = gain * math.sin((pan + 1.0) * math.pi / 4.0) * math.sqrt(2.0)
    if clip.ndim == 1:
        st = np.stack([clip * l_g, clip * r_g], axis=1).astype(np.float32)
    else:
        st = np.stack([clip[:, 0] * l_g, clip[:, 1] * r_g], axis=1).astype(np.float32)
    c0 = 0
    if start < 0:
        c0 = -start
        start = 0
    n = min(len(st) - c0, len(buf) - start)
    if n > 0:
        buf[start : start + n] += st[c0 : c0 + n]


def midi_to_hz(midi: float) -> float:
    return 440.0 * (2.0 ** ((midi - 69.0) / 12.0))


def build_smooth_curve(n_samples: int, dur_sec: float, keyframes: list[tuple[float, float]]) -> np.ndarray:
    t = np.linspace(0.0, dur_sec, n_samples, endpoint=False, dtype=np.float32)
    pts = sorted(keyframes, key=lambda x: x[0])
    out = np.full(n_samples, pts[0][1], dtype=np.float32)
    for i in range(len(pts) - 1):
        t0, v0 = pts[i]
        t1, v1 = pts[i + 1]
        if t1 <= t0:
            continue
        mask = (t >= t0) & (t < t1)
        u = (t[mask] - t0) / (t1 - t0)
        eased = 0.5 - 0.5 * np.cos(math.pi * u)
        out[mask] = v0 + (v1 - v0) * eased
    out[t >= pts[-1][0]] = pts[-1][1]
    return out


# ---------------------------------------------------------------------------
# Sculpted Pure-Cinema SFX Generators
# ---------------------------------------------------------------------------
def build_circular_room_air(n_samples: int) -> np.ndarray:
    """Subtle warm studio room tone (-52 dBFS) inherently circular via FFT."""
    rng = np.random.default_rng(2026)
    noise_l = rng.standard_normal(n_samples).astype(np.float32)
    noise_r = rng.standard_normal(n_samples).astype(np.float32)
    freqs = np.fft.rfftfreq(n_samples, 1.0 / SR)
    shape = (1.0 / np.sqrt(np.maximum(freqs, 30.0))) * (1.0 / np.sqrt(1.0 + (freqs / 900.0) ** 4))
    shape[0] = 0.0
    air_l = np.fft.irfft(np.fft.rfft(noise_l) * shape, n=n_samples).astype(np.float32)
    air_r = np.fft.irfft(np.fft.rfft(noise_r) * shape, n=n_samples).astype(np.float32)
    air_l /= max(1e-6, float(np.std(air_l)))
    air_r /= max(1e-6, float(np.std(air_r)))
    return np.stack([air_l, air_r], axis=1) * 0.0028


def synth_mech_keystroke(seed: int, heavy: bool = False) -> np.ndarray:
    """Realistic sculpted PBT mechanical keyboard 'thock' + subtle key-up release."""
    rng = np.random.default_rng(seed)
    dur = 0.075
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    pitch_jit = float(rng.uniform(0.88, 1.14))
    n_hi = bandpass_fft(rng.standard_normal(n).astype(np.float32), 1600.0 * pitch_jit, 5800.0)
    click = n_hi * np.exp(-t * 175.0) * np.minimum(1.0, t / 0.0007) * 0.55
    body_f = (275.0 if heavy else 340.0) * pitch_jit
    thock = (
        np.sin(2.0 * math.pi * body_f * t) * np.exp(-t * 68.0) * 0.62
        + np.sin(2.0 * math.pi * body_f * 2.15 * t) * np.exp(-t * 115.0) * 0.28
    )
    rel_idx = int(0.032 * SR)
    up = np.zeros(n, dtype=np.float32)
    if rel_idx < n:
        tu = t[: n - rel_idx]
        nu = bandpass_fft(rng.standard_normal(n - rel_idx).astype(np.float32), 2400.0, 6200.0)
        up[rel_idx:] = nu * np.exp(-tu * 210.0) * 0.16
    return ((click + thock + up) * (0.78 if heavy else 0.58)).astype(np.float32)


def synth_silky_air(dur: float = 0.65, seed: int = 77, hi_hz: float = 1350.0) -> np.ndarray:
    """Pure Hollywood/Apple sculpted stereo air whoosh (zero tonal whistle)."""
    rng = np.random.default_rng(seed)
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    env = np.sin(math.pi * (t / dur)) ** 2.1
    low_l = bandpass_fft(rng.standard_normal(n).astype(np.float32), 140.0, 480.0)
    low_r = bandpass_fft(rng.standard_normal(n).astype(np.float32), 150.0, 500.0)
    hi_l = bandpass_fft(rng.standard_normal(n).astype(np.float32), 450.0, hi_hz)
    hi_r = bandpass_fft(rng.standard_normal(n).astype(np.float32), 480.0, hi_hz * 1.06)
    low_l /= max(1e-6, float(np.std(low_l)))
    low_r /= max(1e-6, float(np.std(low_r)))
    hi_l /= max(1e-6, float(np.std(hi_l)))
    hi_r /= max(1e-6, float(np.std(hi_r)))
    pan_l = np.sqrt(np.clip(0.62 - 0.24 * (t / dur), 0.1, 1.0))
    pan_r = np.sqrt(np.clip(0.38 + 0.24 * (t / dur), 0.1, 1.0))
    sl = (low_l * 0.16 + hi_l * 0.095) * env * pan_l
    sr = (low_r * 0.16 + hi_r * 0.095) * env * pan_r
    return np.stack([sl, sr], axis=1).astype(np.float32)


def synth_whisper_brush(dur: float = 0.52, seed: int = 44) -> np.ndarray:
    """Whisper-soft matte brush glide for squiggle underlines and Bezier paths."""
    rng = np.random.default_rng(seed)
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    env = np.sin(math.pi * (t / dur)) ** 1.8
    wl = bandpass_fft(rng.standard_normal(n).astype(np.float32), 680.0, 2100.0)
    wr = bandpass_fft(rng.standard_normal(n).astype(np.float32), 720.0, 2200.0)
    wl /= max(1e-6, float(np.std(wl)))
    wr /= max(1e-6, float(np.std(wr)))
    return (np.stack([wl * env, wr * env], axis=1) * 0.022).astype(np.float32)


def synth_tactile_tap(freq: float = 920.0, seed: int = 12) -> np.ndarray:
    """Sleek Apple/Linear damped wood/glass micro-tap."""
    rng = np.random.default_rng(seed)
    dur = 0.042
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    atk = np.minimum(1.0, t / 0.0012)
    body = (
        np.sin(2.0 * math.pi * freq * t) * np.exp(-t * 135.0) * 0.55
        + np.sin(2.0 * math.pi * (freq * 1.62) * t) * np.exp(-t * 210.0) * 0.22
    )
    crisp = bandpass_fft(rng.standard_normal(n).astype(np.float32), 1400.0, 3800.0) * np.exp(-t * 240.0) * 0.16
    return ((body + crisp) * atk * 0.34).astype(np.float32)


def synth_focus_tick(freq: float = 1650.0) -> np.ndarray:
    """Precision camera crosshair / lens lock micro-click."""
    dur = 0.032
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    sig = np.sin(2.0 * math.pi * freq * t) * np.exp(-t * 190.0) * np.minimum(1.0, t / 0.0005)
    return (sig * 0.42).astype(np.float32)


def synth_sub_impact(f_start: float = 68.0, f_end: float = 34.0, dur: float = 1.25) -> np.ndarray:
    """Deep analog cinema sub-bass impact on scene inversions."""
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    freq = f_end + (f_start - f_end) * np.exp(-t * 11.0)
    phase = 2.0 * math.pi * np.cumsum(freq) / SR
    sub = np.sin(phase) + 0.14 * np.sin(phase * 2.0) * np.exp(-t * 8.0)
    env = np.minimum(1.0, t / 0.012) * np.exp(-t * 3.1)
    return (np.tanh(sub * 1.15) * env * 0.62).astype(np.float32)


def synth_sub_swell(dur: float = 1.80, f_hz: float = 46.0) -> np.ndarray:
    """Slow analog cinema low-end breath swell."""
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    atk = np.clip(t / (dur * 0.58), 0.0, 1.0) ** 2.0
    rel = np.clip((dur - t) / (dur * 0.42), 0.0, 1.0) ** 1.6
    env = np.minimum(atk, rel)
    sig = np.sin(2.0 * math.pi * f_hz * t) * 0.72 + np.sin(2.0 * math.pi * (f_hz * 1.5) * t) * 0.18
    return (sig * env * 0.44).astype(np.float32)


def synth_tactile_glass_ping(freq: float = 987.77, dur: float = 1.60) -> np.ndarray:
    """Minimalist studio crystal glass tap for the serene Lang Huey lockup."""
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    atk = np.minimum(1.0, t / 0.008)
    sl = (
        np.sin(2.0 * math.pi * freq * t) * np.exp(-t * 2.9) * 0.62
        + np.sin(2.0 * math.pi * (freq * 2.0) * t) * np.exp(-t * 5.6) * 0.14
    )
    sr = (
        np.sin(2.0 * math.pi * (freq + 1.0) * t) * np.exp(-t * 2.9) * 0.62
        + np.sin(2.0 * math.pi * (freq * 2.0 - 1.1) * t) * np.exp(-t * 5.6) * 0.14
    )
    return np.stack([sl * atk, sr * atk], axis=1).astype(np.float32) * 0.22


def synth_dot_burst(dur: float = 0.85, seed: int = 99) -> np.ndarray:
    """Cascading micro-ticks for DotMatrixPortal daylight reveals."""
    rng = np.random.default_rng(seed)
    n = int(SR * dur)
    out = np.zeros((n, 2), dtype=np.float32)
    for i in range(14):
        u = i / 13.0
        t_pos = (u ** 1.35) * (dur * 0.68)
        f = 780.0 + u * 880.0
        tick = synth_tactile_tap(f, seed=seed + i)
        pan = float(rng.uniform(-0.45, 0.45))
        add_stereo_linear(out, tick, t_pos, gain=0.42 * (1.0 - 0.35 * u), pan=pan)
    return out


# ---------------------------------------------------------------------------
# Circular Reverb, Felt Score & Sidechain Ducking
# ---------------------------------------------------------------------------
def apply_circular_reverb(stereo: np.ndarray, wet: float = 0.34, decay_rate: float = 2.6, seed: int = 909) -> np.ndarray:
    """100% circular stereo studio hall reverb via full-length FFT convolution."""
    n_samples = len(stereo)
    rng = np.random.default_rng(seed)
    ir_len = min(n_samples, int(2.6 * SR))
    t_ir = np.linspace(0.0, ir_len / SR, ir_len, endpoint=False, dtype=np.float32)
    env = np.exp(-t_ir * decay_rate) * np.minimum(1.0, t_ir / 0.018)
    ir_l = lowpass_fft(rng.standard_normal(ir_len).astype(np.float32) * env, 2400.0)
    ir_r = lowpass_fft(rng.standard_normal(ir_len).astype(np.float32) * env, 2300.0)
    for delay_ms, gl, gr in ((18, 0.25, 0.14), (34, 0.12, 0.22), (57, 0.14, 0.11)):
        d = int(delay_ms * SR / 1000.0)
        if d < ir_len:
            ir_l[d] += gl
            ir_r[d] += gr
    ir_l /= max(1e-6, float(np.sqrt(np.sum(ir_l ** 2))))
    ir_r /= max(1e-6, float(np.sqrt(np.sum(ir_r ** 2))))
    ir_l_pad = np.zeros(n_samples, dtype=np.float32)
    ir_r_pad = np.zeros(n_samples, dtype=np.float32)
    ir_l_pad[:ir_len] = ir_l
    ir_r_pad[:ir_len] = ir_r
    wet_l = np.fft.irfft(np.fft.rfft(stereo[:, 0]) * np.fft.rfft(ir_l_pad), n=n_samples).astype(np.float32)
    wet_r = np.fft.irfft(np.fft.rfft(stereo[:, 1]) * np.fft.rfft(ir_r_pad), n=n_samples).astype(np.float32)
    return (stereo * (1.0 - wet * 0.28) + np.stack([wet_l, wet_r], axis=1) * wet).astype(np.float32)


def apply_studio_room_reverb(clip: np.ndarray, wet: float = 0.17, tail_sec: float = 0.56) -> np.ndarray:
    """Soft studio room ambiance so diegetic French/Mandarin clips blend naturally."""
    pad_n = int(tail_sec * SR)
    dry = np.pad(clip, ((0, pad_n), (0, 0))).astype(np.float32)
    rng = np.random.default_rng(808)
    ir_len = int(0.46 * SR)
    t_ir = np.linspace(0.0, 0.46, ir_len, endpoint=False, dtype=np.float32)
    dec = np.exp(-t_ir * 9.5) * np.minimum(1.0, t_ir / 0.012)
    ir_l = lowpass_fft(rng.standard_normal(ir_len).astype(np.float32) * dec, 2600.0)
    ir_r = lowpass_fft(rng.standard_normal(ir_len).astype(np.float32) * dec, 2500.0)
    for delay_ms, g_l, g_r in ((14, 0.26, 0.15), (26, 0.13, 0.22), (41, 0.11, 0.10)):
        d = int(delay_ms * SR / 1000.0)
        if d < ir_len:
            ir_l[d] += g_l
            ir_r[d] += g_r
    ir_l /= max(1e-6, float(np.sqrt(np.sum(ir_l ** 2))))
    ir_r /= max(1e-6, float(np.sqrt(np.sum(ir_r ** 2))))
    n_fft = 1 << int(math.ceil(math.log2(len(dry) + ir_len)))
    wet_l = np.fft.irfft(np.fft.rfft(dry[:, 0], n_fft) * np.fft.rfft(ir_l, n_fft), n_fft)[: len(dry)]
    wet_r = np.fft.irfft(np.fft.rfft(dry[:, 1], n_fft) * np.fft.rfft(ir_r, n_fft), n_fft)[: len(dry)]
    return (dry * (1.0 - wet * 0.22) + np.stack([wet_l, wet_r], axis=1) * wet).astype(np.float32)


def synth_felt_note(midi: float, dur: float = 3.2, velocity: float = 0.72, seed: int = 1) -> np.ndarray:
    """Warm intimate felt-piano / soft-Rhodes hybrid note."""
    f0 = midi_to_hz(midi)
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    rng = np.random.default_rng(seed)
    dec = 0.65 + max(0.0, (midi - 55.0) * 0.025)
    atk = np.minimum(1.0, t / 0.022) ** 1.3
    rel = np.clip((dur - t) / 0.16, 0.0, 1.0)
    fl, fr = f0 * 0.9994, f0 * 1.0006
    ph = float(rng.uniform(0.0, 2.0 * math.pi))
    body_l = (
        np.sin(2.0 * math.pi * fl * t + ph) * np.exp(-t * dec) * 0.80
        + np.sin(2.0 * math.pi * (fl * 2.0) * t + ph) * np.exp(-t * (dec * 2.4)) * 0.18
        + np.sin(2.0 * math.pi * (fl * 3.0) * t + ph) * np.exp(-t * (dec * 4.5)) * 0.045
    )
    body_r = (
        np.sin(2.0 * math.pi * fr * t + ph) * np.exp(-t * dec) * 0.80
        + np.sin(2.0 * math.pi * (fr * 2.0) * t + ph) * np.exp(-t * (dec * 2.4)) * 0.18
        + np.sin(2.0 * math.pi * (fr * 3.0) * t + ph) * np.exp(-t * (dec * 4.5)) * 0.045
    )
    ham = bandpass_fft(rng.standard_normal(n).astype(np.float32), 280.0, 1150.0) * np.exp(-t * 95.0) * np.minimum(1.0, t / 0.004) * 0.045
    return (np.stack([(body_l + ham) * atk * rel, (body_r + ham) * atk * rel], axis=1) * velocity * 0.24).astype(np.float32)


def synth_velvet_bass(midi: float, dur: float, gain: float = 0.28) -> np.ndarray:
    f0 = midi_to_hz(midi)
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    atk = np.minimum(1.0, t / 0.065) ** 1.4
    rel = np.clip((dur - t) / 0.22, 0.0, 1.0)
    env = atk * rel * (0.68 + 0.32 * np.exp(-t * 0.65))
    sig = np.sin(2.0 * math.pi * f0 * t) * 0.88 + np.sin(2.0 * math.pi * (f0 * 2.0) * t) * 0.12
    return (lowpass_fft(sig.astype(np.float32), 210.0) * env * gain).astype(np.float32)


def build_duck_envelope(n_samples: int, windows: list[tuple[float, float]], depth: float = 0.56) -> np.ndarray:
    env = np.ones(n_samples, dtype=np.float32)
    att, rel = int(0.14 * SR), int(0.32 * SR)
    for t0, t1 in windows:
        i0 = max(0, int(t0 * SR) - att)
        i1 = min(n_samples, int(t1 * SR) + rel)
        s0 = max(0, int(t0 * SR))
        s1 = min(n_samples, int(t1 * SR))
        if s0 > i0:
            u = np.linspace(0.0, 1.0, s0 - i0, dtype=np.float32)
            env[i0:s0] = np.minimum(env[i0:s0], 1.0 - (1.0 - depth) * (0.5 - 0.5 * np.cos(math.pi * u)))
        if s1 > s0:
            env[s0:s1] = np.minimum(env[s0:s1], depth)
        if i1 > s1:
            u = np.linspace(0.0, 1.0, i1 - s1, dtype=np.float32)
            env[s1:i1] = np.minimum(env[s1:i1], depth + (1.0 - depth) * (0.5 - 0.5 * np.cos(math.pi * u)))
    return env


# ---------------------------------------------------------------------------
# Unhurried Studio TTS & 2-Cycle Circular Loudnorm Mastering
# ---------------------------------------------------------------------------
async def synthesize_tts(
    cue_id: str,
    text: str,
    voice: str = NARRATOR_INTERNATIONAL,
    rate: str = "-4%",
) -> Path:
    """Cached edge-tts synthesis with retries. Never apply atempo > 1.0 squeezing."""
    import edge_tts

    TTS_CACHE_DIR.mkdir(parents=True, exist_ok=True)
    safe_rate = rate.replace("%", "pct").replace("+", "p").replace("-", "m")
    mp3 = TTS_CACHE_DIR / f"{cue_id}_{voice}_{safe_rate}.mp3"
    sig = TTS_CACHE_DIR / f"{cue_id}_{voice}_{safe_rate}.txt"
    if mp3.exists() and sig.exists() and sig.read_text(encoding="utf-8") == text:
        return mp3
    last_err: Exception | None = None
    for attempt in range(4):
        try:
            comm = edge_tts.Communicate(text=text, voice=voice, rate=rate)
            await comm.save(str(mp3))
            sig.write_text(text, encoding="utf-8")
            return mp3
        except Exception as err:
            last_err = err
            await asyncio.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"TTS failed for {cue_id} after 4 retries: {last_err}")


def master_circular_loudnorm(
    mix: np.ndarray,
    target_samples: int,
    out_wav: Path,
    target_lufs: float = -16.0,
    target_tp: float = -1.0,
) -> dict:
    """
    Doubles the mix [mix, mix], applies 2-pass linear ffmpeg loudnorm, extracts cycle 2,
    and blends 2.5ms across the boundary for guaranteed zero-click endless looping.
    Use target_lufs=-16.0 for Pure SFX-Only cinema or -14.0 for Felt Score / Narrated films.
    """
    doubled = np.concatenate([mix, mix], axis=0)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tin, tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tout:
        in_p, out_p = Path(tin.name), Path(tout.name)
    try:
        write_wav_float32(in_p, doubled)
        p1 = subprocess.run(
            ["ffmpeg", "-y", "-i", str(in_p), "-af", f"loudnorm=I={target_lufs:.1f}:TP={target_tp:.1f}:LRA=11:print_format=json", "-f", "null", "-"],
            capture_output=True, text=True, check=True,
        )
        st = json.loads(p1.stderr[p1.stderr.rfind("{") : p1.stderr.rfind("}") + 1])
        flt = (
            f"loudnorm=I={target_lufs:.1f}:TP={target_tp:.1f}:LRA=11:linear=true:"
            f"measured_I={st['input_i']}:measured_LRA={st['input_lra']}:"
            f"measured_TP={st['input_tp']}:measured_thresh={st['input_thresh']}:"
            f"offset={st['target_offset']}"
        )
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", str(in_p), "-af", flt, "-ar", str(SR), "-ac", "2", "-c:a", "pcm_f32le", str(out_p)],
            check=True,
        )
        norm2 = load_audio_file(out_p, trim_silence=False)
        s0 = min(target_samples, len(norm2) - target_samples)
        c2 = norm2[s0 : s0 + target_samples].copy()
        if len(c2) < target_samples:
            c2 = np.pad(c2, ((0, target_samples - len(c2)), (0, 0)))

        edge = int(0.0025 * SR)
        mid = 0.5 * (c2[-1] + c2[0])
        r_out = np.linspace(0.0, 1.0, edge, dtype=np.float32)[:, None]
        r_in = np.linspace(1.0, 0.0, edge, dtype=np.float32)[:, None]
        c2[-edge:] = c2[-edge:] * (1.0 - r_out) + mid * r_out
        c2[:edge] = c2[:edge] * (1.0 - r_in) + mid * r_in

        write_wav_float32(out_wav, c2)

        pc = subprocess.run(
            ["ffmpeg", "-y", "-i", str(out_wav), "-af", f"loudnorm=I={target_lufs:.1f}:TP={target_tp:.1f}:LRA=11:print_format=json", "-f", "null", "-"],
            capture_output=True, text=True, check=True,
        )
        fst = json.loads(pc.stderr[pc.stderr.rfind("{") : pc.stderr.rfind("}") + 1])
        return {
            "integrated_lufs": float(fst["input_i"]),
            "true_peak_dbtp": float(fst["input_tp"]),
            "seam_delta": round(float(np.max(np.abs(c2[-1] - c2[0]))), 6),
            "duration_sec": round(len(c2) / SR, 4),
        }
    finally:
        in_p.unlink(missing_ok=True)
        out_p.unlink(missing_ok=True)


def export_seam_preview(master_wav: Path, preview_wav: Path, half_sec: float = 2.0) -> None:
    """Exports [last half_sec + first half_sec] to listen directly across the endless loop point."""
    data = load_audio_file(master_wav, trim_silence=False)
    n_half = min(int(half_sec * SR), len(data) // 2)
    preview = np.concatenate([data[-n_half:], data[:n_half]], axis=0)
    write_wav_float32(preview_wav, preview)
