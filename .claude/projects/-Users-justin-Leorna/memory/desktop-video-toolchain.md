---
name: desktop-video-toolchain
description: Where the Leorna update-video tools live on the WSL desktop (Kokoro venv, static ffmpeg, scripts) and their install gotchas
metadata:
  type: reference
---

Built 2026-12-15 for the Sprint 12 update videos. Full record (versions, sources, checksums, how-to): `~/.hermes/plans/leorna/videos-s12/setup.json`; reusable scripts (voice, mask, recorders, cards, build, check): `~/.hermes/plans/leorna/videos-s12/scripts/` (synced, unlike the Mac's).
- Kokoro 0.9.4 in `~/.venvs/kokoro` (uv 0.13.15 at `~/.local/bin/uv`, Python 3.12 from uv; system Python 3.14 has no venv/pip). A uv venv has no pip, so misaki's first-run spaCy download fails: install the `en_core_web_sm` 3.8.0 wheel first. `af_heart` at speed 1.05 speaks about 3.8 words/s.
- Full ffmpeg: BtbN static n8.1.4 under `~/.local/opt/ffmpeg-static/`, linked in `~/.local/bin` (BtbN no longer ships 7.1). Playwright's ffmpeg-1013 has only `scale`.
- SVG/HTML → PNG with Comic Sans: Windows Edge headless (`/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe --headless=new --screenshot='C:\...png' --window-size=W,H file:///C:/...`); the shot comes out ~100 px short of H, so render taller and crop with ffmpeg `crop=W:H:0:0` (2026-12-19 architecture diagram).
- Explainer/diagram videos with no screen recording: a page whose `window.setT(t)` draws the state at time t; Playwright screenshots each frame as JPEG and pipes it into ffmpeg (`image2pipe`): 92 s at 1080p25 in ~90 s under MemoryMax=4G. Windows fonts load into WSL Chromium via `@font-face` from a copy of `/mnt/c/Windows/Fonts`. Gotcha: a CSS `text{fill:…}` beats SVG fill attributes and blanks every attribute colour. Scripts: `~/.hermes/plans/leorna/videos-context-switching/scripts/` (2026-12-19 architecture video). Longer than ~2 min: render in parts of ~750 frames, join with ffmpeg concat, and raise Playwright's 30 s screenshot timeout (a full 5-min render died at load 80; a fix then redraws only its part): `videos-context-switching/architecture-2026-12-23/scripts/render.mjs`. Newest and fastest: `videos-cortexos/explained-2026-12-24/scripts/build.sh` draws the parts in 4 shards at once (230 s of video in about 80 s, 2 GB cap each); in `scenes.js` read `L(…)` before an `on(t=>…)`, never inside it (inside, the time is wrong and the thing never shows).
- Recording a Windows window (2026-12-23): ffmpeg `ddagrab` with offset and size plus `h264_nvenc`; `gfxcapture` gives an empty file while the window is still. A window placed at a negative y shows a page taller than the screen.
- Opening a video on Justin's screen (2026-12-23): `Start-Process <chrome.exe from App Paths> --new-window file:///C:/…` shows it in front; `Start-Process`/`explorer.exe` on the mp4 opened no window. PowerShell sometimes hangs after it worked: list the windows before trying again.
- Work files `~/.cache/vs12/`; outputs `~/.cache/vs12/out/` and `C:\Users\Admin\Videos\Leorna-Sprint12\`.

Related: [[update-videos-short]], [[no-screen-control-in-wsl-cli]].
