#!/usr/bin/env bash
# One-command bootstrap script for Antigravity Remote Workspace (Linux container)
# Run once from the repository root: bash setup_remote_linux.sh
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STARTER_DIR="$REPO_ROOT/remotion_starter"

echo "=== [1/4] Checking ffmpeg / ffprobe ==="
if ! command -v ffmpeg >/dev/null 2>&1 || ! command -v ffprobe >/dev/null 2>&1; then
  if command -v apt-get >/dev/null 2>&1; then
    echo "Installing ffmpeg via apt-get..."
    if command -v sudo >/dev/null 2>&1; then
      sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg
    else
      apt-get update -qq && apt-get install -y -qq ffmpeg
    fi
  else
    echo "WARNING: ffmpeg/ffprobe not found and apt-get unavailable. Install ffmpeg manually."
  fi
fi
ffmpeg -version | head -n 1

echo "=== [2/4] Installing Python cinema audio & QA dependencies ==="
PYTHON_BIN="python3"
if ! command -v "$PYTHON_BIN" >/dev/null 2>&1; then
  PYTHON_BIN="python"
fi
"$PYTHON_BIN" -m pip install --quiet --upgrade pip || true
"$PYTHON_BIN" -m pip install --quiet -r "$STARTER_DIR/audio_engine/requirements.txt"

echo "=== [3/4] Installing Remotion 4 Node dependencies ==="
cd "$STARTER_DIR"
if [ -f package-lock.json ]; then
  npm ci
else
  npm install
fi

echo "=== [4/4] Running TypeScript & Audio Engine Smoke Verification ==="
npm run typecheck
"$PYTHON_BIN" audio_engine/example_sfx_only_build.py
"$PYTHON_BIN" scripts/verify_video.py \
  --lint-dir src \
  --audio public/audio/example_sfx_only_6s.wav \
  --expected-audio-sec 6.0 \
  --lufs-target -16.0 \
  --loop

rm -f public/audio/example_sfx_only_6s.wav audio_engine/example_seam_preview_4s.wav

echo ""
echo "SUCCESS: Lang Huey Remote Video Studio is 100% ready for 60fps Remotion & Cinema Audio!"
