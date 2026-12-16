---
name: desktop-video-toolchain
description: Where the Leorna update-video tools live on the WSL desktop (Kokoro venv, static ffmpeg, scripts) and their install gotchas
metadata:
  type: reference
---

Built 2026-12-15 for the Sprint 12 update videos. Full record (versions, sources, checksums, how-to): `~/.hermes/plans/leorna/videos-s12/setup.json`; reusable scripts (voice, mask, recorders, cards, build, check): `~/.hermes/plans/leorna/videos-s12/scripts/` (synced, unlike the Mac's).
- Kokoro 0.9.4 in `~/.venvs/kokoro` (uv 0.13.15 at `~/.local/bin/uv`, Python 3.12 from uv; system Python 3.14 has no venv/pip). A uv venv has no pip, so misaki's first-run spaCy download fails: install the `en_core_web_sm` 3.8.0 wheel first. `af_heart` at speed 1.05 speaks about 3.8 words/s.
- Full ffmpeg: BtbN static n8.1.4 under `~/.local/opt/ffmpeg-static/`, linked in `~/.local/bin` (BtbN no longer ships 7.1). Playwright's ffmpeg-1013 has only `scale`.
- Work files `~/.cache/vs12/`; outputs `~/.cache/vs12/out/` and `C:\Users\Admin\Videos\Leorna-Sprint12\`.

Related: [[update-videos-short]], [[no-screen-control-in-wsl-cli]].
