---
name: video-without-ffmpeg
description: How to make an MP4 on the WSL desktop with no ffmpeg or sudo (WebCodecs in Chrome + mp4-muxer); proven 2026-12-14
metadata:
  node_type: memory
  type: reference
  originSessionId: efa62463-3108-4f1d-aac0-423e57e61511
  modified: 2026-12-14T17:57:49.184Z
---

The desktop has no ffmpeg and no sudo. An MP4 (H.264) is made in headless Chrome for Testing with WebCodecs
(`VideoEncoder`, codec `avc1.640028`) and packed with the npm `mp4-muxer` package (installed in the scratchpad).
Serve the page from http://127.0.0.1: a data: URL has no VideoEncoder and file:// pictures taint the canvas.
Playwright's bundled ffmpeg (`~/.cache/ms-playwright/ffmpeg-*`) only writes VP9 WebM. To check a finished MP4, play it
and grab frames with `requestVideoFrameCallback`: seeking a paused video in headless Chrome shows only the first frame.
Proven on the internship pitch video, `~/Downloads/f2b-demo/` (source and recorder scripts in `source/`).
