"""
Runnable 6-Second Pure-SFX Cinema Example using lang_huey_audio_lib.py.
Demonstrates circular room tone, crosshair tick, silky air whoosh, authentic
diegetic French 'Bonjour !' with studio room reverb, crystal glass lockup ping,
and 2-cycle stabilized loudnorm mastering (-16 LUFS, exact seam_delta = 0.00000).
"""

from __future__ import annotations

import json
import numpy as np

from lang_huey_audio_lib import (
    FRENCH_CLIPS,
    SR,
    STARTER_DIR,
    add_stereo_circular,
    apply_studio_room_reverb,
    build_circular_room_air,
    export_seam_preview,
    load_audio_file,
    master_circular_loudnorm,
    synth_focus_tick,
    synth_silky_air,
    synth_sub_impact,
    synth_tactile_glass_ping,
)


def main() -> None:
    dur_sec = 6.0
    n_samples = int(SR * dur_sec)
    mix = build_circular_room_air(n_samples)

    # 0.08s: Crosshair lens lock tick
    add_stereo_circular(mix, synth_focus_tick(1650.0), 0.08, gain=0.85)
    # 0.85s: Soft sub-bass impact
    add_stereo_circular(mix, synth_sub_impact(66.0, 34.0, 1.10), 0.85, gain=0.52)
    # 1.40s: Authentic diegetic Lang Huey French "Bonjour !" bathed in room reverb
    bonjour = apply_studio_room_reverb(load_audio_file(FRENCH_CLIPS["bonjour"]), wet=0.18)
    add_stereo_circular(mix, bonjour, 1.40, gain=0.92)
    # 2.85s: Silky stereo air transition into lockup
    add_stereo_circular(mix, synth_silky_air(0.65, seed=77), 2.85, gain=0.72)
    # 3.15s: Minimalist studio glass ping on Lang Huey lockup
    add_stereo_circular(mix, synth_tactile_glass_ping(987.77, dur=1.60), 3.15, gain=0.88)

    out_wav = STARTER_DIR / "public" / "audio" / "example_sfx_only_6s.wav"
    seam_wav = STARTER_DIR / "audio_engine" / "example_seam_preview_4s.wav"
    stats = master_circular_loudnorm(mix, n_samples, out_wav, target_lufs=-16.0, target_tp=-1.0)
    export_seam_preview(out_wav, seam_wav, half_sec=2.0)

    print("Mastered:", out_wav)
    print("Seam preview:", seam_wav)
    print(json.dumps(stats, indent=2))


if __name__ == "__main__":
    main()
