---
name: desktop-docker-gotchas
description: "Windows desktop (WSL) gotchas — root-owned bind-mount files, /tmp is RAM, no host Rust or Python venv, HF downloads need curl resume, port 5432 taken by leorna-pg"
metadata:
  node_type: memory
  type: project
  originSessionId: a9335c8b-35f9-4848-b6b7-031b4326a629
  modified: 2026-11-07T01:28:42.691Z
---

- Containers that run as root write root-owned files into bind-mounted host folders; the host user then can't delete them (`Permission denied`). Pass HOST_UID/HOST_GID and `chown` in an EXIT trap inside the container.
- `/tmp` is a 9.8 GB RAM-backed tmpfs: cargo `target/` dirs and big build output belong in docker volumes or under `/home`, not `/tmp` (it competes with the 20 GB WSL cap, see [[desktop-freezes-under-agent-load]]).
- coreutils here are uutils 0.8.0 (`/usr/lib/cargo/bin/coreutils`: mkdir, realpath). `mkdir dir` is NOT atomic under contention (two racers both succeeded 29/300; python os.mkdir 0/300), so a mkdir-based shell lock can have two holders. Use bash noclobber `(set -C; printf '%s\n' $$ >lock) 2>/dev/null` (O_EXCL). `~/.claude/setup/sync.sh:86` still uses a mkdir lock (follow-up offered 2026-11-07). uutils `timeout` adds ~100 ms per call even for `true` (it polls): in latency-budgeted hooks bound a child with a sleep-and-kill watchdog instead, and never time a hook under `timeout`: it rounds every measured run up to the next 100 ms (+~4 ms).
- `$PATH` holds Windows folders with spaces (`Program Files`): an unquoted `env PATH=$D/bin:$PATH cmd` splits and dies with exit 127 (`env: Files/Common: No such file or directory`); always quote `"PATH=..."`.
- No Rust toolchain on the host; Rust builds run in a capped `rust:*` container. No Python venv either: `python3 -m venv` fails (no ensurepip, pip, uv or pipx), so write probes in Node or in the browser.
- Large Hugging Face downloads through Node `fetch`/transformers.js get cut off (~85 MB, "terminated"); `curl -L -C - --retry 8 --retry-all-errors` finishes them (~0.25 MB/s); to pin sizes and sha256 without downloading, read `https://huggingface.co/api/models/<repo>?blobs=true` (LFS files carry `lfs.sha256`) (speak-coach planners, 2026-12-13).
- Host port 5432 is held by the `leorna-pg` container (leorna-control-plane dev DB); CortexOS's local stack uses 5433 via an untracked `local/docker-compose.dev.yml`.

**Why:** the CortexOS planner (2026-11-06) hit the permission error on artifacts written by a root container, and the first CortexOS start failed on the 5432 clash.
**How to apply:** brief agents running containers on the desktop with these.

**Windows ⇄ Ubuntu link under load (2026-12-21):** a program started from Ubuntu can fail after about 10 s with `UtilAcceptVsock: accept4 failed 110` (it never ran: start it again) **Cause found 2026-12-23:** Linux memory in pieces, not CPU: `dmesg -T` shows `page allocation failure: order:7` in `vsock_assign_transport`. Look at the 8th and later counts in `/proc/buddyinfo`: 0 means it will fail, so wait and retry. A window dropped once right after opening too (cause not proven): run anything that waits for Justin inside `tmux`, then attach a window. Not tried, needs sudo: `echo 1 > /proc/sys/vm/compact_memory`., and a Windows connection to a port Ubuntu opened less than half a second ago can be lost (5 of 36 at once, 0 of 46 after 0.5 s; the retry always worked). For tests, keep one PowerShell running, and log arrivals on the Ubuntu side before blaming the program.
