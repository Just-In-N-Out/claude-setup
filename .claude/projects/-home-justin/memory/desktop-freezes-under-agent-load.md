---
name: desktop-freezes-under-agent-load
description: Windows desktop (WSL) froze 3x on 2026-11-02 while 12-20 agents ran headless Chrome; how it was diagnosed
metadata:
  node_type: memory
  type: project
  originSessionId: e5a1527c-585d-48af-b8f6-3d135a64017d
  modified: 2026-11-02T21:59:33.343Z
---

On 2026-11-02 the Windows desktop (32 GB RAM, `.wslconfig` memory=26GB swap=8GB) froze three times (13:43, 14:44, 15:08) while two FigmaToBricksV2 sessions ran 12-20 Opus agents at once, each launching headless Chrome via per-agent `chrome.sh` wrappers (~1,900 Chrome launches in one boot). No blue screen (Kernel-Power 41, BugcheckCode=0, power button pressed), no Linux OOM kill; the last journal lines of each boot were "Under memory pressure" plus Chrome launches. Two more froze at 15:31 and 16:17 with only 8-14 agents and no Linux memory-pressure lines, so the cause is unproven: either Windows starving (WSL's page cache isn't pressure inside Linux but is real RAM on Windows) or hardware/driver instability under load. Suspects: MSI Center + SignalRGB (their services crashed or delayed shutdown that day), XMP. 7 hard freezes since 2026-10-26. Host: i9-12900KF, 2x16GB in 2 of 4 slots (max 64GB). ExpressVPN services crash-loop ~10/min all day (event-log noise).

**Why:** the user reports these as "Claude keeps crashing when running agents"; it is the whole PC freezing, not Claude Code.

**Cause found 16:53 (crashlogs):** one `node` process went 0→17 GB in 12 s, 3 s after a builder ran `mutate.ts` (mutation testing, no memory cap); Linux used all of its 20 GB plus 7.7 of 8 GB swap and locked up, while Windows kept 5 GB free and stayed up. Mutation runs also preceded the 15:31 and 16:17 freezes. More RAM won't fix a runaway like this; the fix is earlyoom (installed 17:06, `-m 5 -s 100 --prefer node|chrome --avoid claude`; a test runaway was killed at 17.4 GB, 10% free) plus per-mutant `systemd-run` caps (skill lesson saved).

2026-11-02 changes: `.wslconfig` memory 26GB→20GB (backup `.wslconfig.bak-2026-11-02`); 5-second memory loggers write `~/crashlog/linux-<date>.log` (`~/.local/bin/crash-logger.sh`, user service `crash-logger`) and `C:\Users\Admin\crashlog\windows-<date>.log` (`log-memory.ps1`, scheduled task `CrashMemoryLogger`). Auto-start was left for Justin to switch on (the auto-mode classifier blocks Claude from adding persistence).

**How to apply:** after the next freeze, read the last lines of both crashlogs first: Windows `free` near 0 or high `pages/s` means memory (RAM upgrade worth it); normal numbers point to hardware/drivers. Otherwise, for a crash report on the desktop, check `uptime`, `journalctl --list-boots` and the tail of each boot, then Windows events 41/6008/1074 via `powershell.exe Get-WinEvent` (run from `/mnt/c`). Fixes offered: a lower WSL memory cap, a cap on agents running at once.

**Side effect on transcripts (found 2026-11-10, dream-pass review 1):** a freeze can leave one line of NUL bytes in the middle of a Claude Code transcript, followed by a `last-prompt` line (2 of 83 main-session files: the FigmaToBricksV2 session a492f614 at line 7725 and a Leorna session 1702e774 at line 166). Anything that parses transcripts line by line should skip such a line, not stop.

**2026-12-13 16:03 hang (speak-coach), CPU not memory:** Linux's logger stopped at 16:03:32 with 15 GB available, swap 0, but load ~35 (four slice builders each running Playwright with in-browser speech models, plus `compile`/`link` processes); Windows kept 5 GB free; WSL restarted 16:14. No earlyoom kill. The hard stop left 9 empty files in `.git/objects`: repair = move the empty files aside, `git fsck --no-dangling`, point a branch whose tip is gone at its newest intact commit from `.git/logs/refs/heads/<branch>` (`git update-ref`), move the worktree's broken `index` aside and `git reset` (keeps the files, so the lost commit's changes come back as edits). Since then, parallel builders run tests under `-p CPUQuota=300%` with Playwright `--workers=1`. Disk contention from other sessions (an `ugrep` over `~/Leorna`) also fails browser tests: IndexedDB saves and fresh-profile opens stalled 15–30 s at 50–97% `/proc/pressure/io` "some"; check it before reading a timeout as the app's fault (speak-coach join builder). Better, gate timing-sensitive browser specs: wait (bounded) until `/proc/pressure/io` "full avg10" < 15 and load < 12, then run and log the pressure at start and end (speak-coach review 1c: 3 failures at 60–80% full passed 3/3 at 10%).
