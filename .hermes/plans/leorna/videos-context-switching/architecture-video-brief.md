# VIDEO BUILDER brief: architecture explainer for autonomous context switching (stories 1–5)

**Role:** build one short explainer video, no script review (Justin: "no need to show the script, just keep building"). **Model/effort:** Opus 5.5, high. Audience: Christian and the team.

## What Justin asked
"Create a small video that explains the architecture, that mimics the diagram, but include like HTTP or API or how it is being transmitted."

## The diagram to mimic
`/mnt/c/Users/Admin/Downloads/leorna-context-switching-diagram.svg` (and `.png`): hand-drawn stick-figure style, Comic-style font, cream background, blue = the switch (steps ④–⑦), orange = background upload (③), story tags S1–S5. Keep that look; animate it step by step (draw/highlight one part at a time, packets moving along arrows), and add **how each hop travels**: protocol, method + endpoint path, auth, payload shape, where secrets are removed, what is local (files, hook notes, OS secure storage, local process calls) vs over the network.

## Facts: read them from the code, never guess
Every transport label must come from the code. Read-only: use `git -C <repo> show <sha>:<path>` and `git -C <repo> grep <pattern> <sha>` at these fixed SHAs (other agents are committing in these worktrees; never edit, check out or build in them):
- Control plane `~/Leorna/leorna-control-plane`: `249e35df0cc9fa17e4ac785d1b9f403905632bdb` (story 2, which includes story 1's server side). The OpenAPI spec is the only contract between the repos: find the sign-in (device approval / token / refresh rotation), chat upload, chat download/list, delete and the company on/off endpoints there.
- Client `~/Leorna/leorna-client`: `339aa234c290e6203fcebf504e0bb4227e21194d` (story 5, stacked on stories 2–3) for helper, switch, app and private/delete; `6f6156f489c656e3e819f85bb5b18e5862a231a7` (story 4) for the Claude Code / Codex SessionStart hooks and the terminals notes file; `8170bb8` on `feat/1k5ntzu0b0k-persistent-sign-in` for the saved sign-in (OS secure storage, single renewer).
- Design docs: control plane `docs/superpowers/specs/2026-10-01-context-ingest-handoff-api-design.md`; client `handoff/README.md`. Plans: `~/.hermes/plans/leorna/1k5ntzu0b0{k,p,q,t,u}-*.md` (Playback sections).
Write `facts.md` in your work folder: each label you put on screen → file:line (or spec path) that proves it. Only real endpoint paths and methods. If something is not determinable, leave it off the video rather than invent it.

## Shape
- One landscape 1920×1080 MP4, about 60–90 s, at `/mnt/c/Users/Admin/Downloads/leorna-context-switching-architecture.mp4`.
- Scenes (adjust to what the facts support): 1) the cast: engineer's computer, the company's Leorna server; 2) S1 sign in once, token kept in secure storage, renewed over HTTPS; 3) S4 hook notes "this terminal = this chat" locally, sends nothing; 4) S2/S5 helper reads chat files, removes secrets, uploads only allowed chats over HTTPS (method + path), with your choices from the app; 5) S3 `leorna switch codex`: newest messages up, whole chat down (methods + paths), written into Codex, `codex resume` in the same terminal; 6) closing: both directions, Claude Code ⇄ Codex, private and deletable, admin can switch upload off.
- Narration: Kokoro `af_heart`, speed 1.05 (~3.8 words/s), one or two short sentences per scene; burn short captions in. Toolchain: memory note `~/.claude/projects/-home-justin-Leorna/memory/desktop-video-toolchain.md`; reuse/adapt scripts from `~/.hermes/plans/leorna/videos-s12/scripts/` (voice.py, frames2mp4.py, build.py, check.py). Suggested method: SVG/HTML scenes rendered to frames (Playwright/Chrome with `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`, or Windows Edge headless which has Comic Sans), then ffmpeg with the narration.
- Work folder `~/.cache/vcs-arch/` (scripts you write also copied to `~/.hermes/plans/leorna/videos-context-switching/scripts/`).

## Rules
- **No server domain, URL host, tenant ID, token, email, device code or real user name anywhere** (frames, captions, narration). Endpoint *paths* (e.g. `/v1/...`) are fine; hosts are not ("company's Leorna server").
- Don't post or send the video anywhere. Don't touch the live server, Justin's real tool homes, sign-in, Windows settings, or any repo worktree.
- Heavy renders under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; other agents run on this desktop. earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- Before finishing: watch it yourself — extract a frame per scene and look at each (text legible, nothing cut off, labels match facts.md), and listen-check by transcript (duration per scene vs narration). Save 4–6 frame stills next to the video's work folder.

## Return
`{status, video_path, duration_s, scenes[{title, seconds, narration, transport_labels[]}], facts_md, stills[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
