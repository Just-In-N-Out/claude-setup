---
name: desktop-freeze-windows-commit
description: 2026-12-20 desktop freeze came from Windows commit charge (51.5 of 52.1 GB), not Linux memory; earlyoom can't see it
metadata:
  type: project
---
The desktop froze around 10:56–11:00 on 2026-12-20 (WSL restarted ~11:02). Linux looked healthy (used 3–4 GB, avail 15.6 GB, load ~1, no earlyoom kills), but `C:\Users\Admin\crashlog\windows-2026-12-20.log` showed Windows commit at 51.5/52.1 GB with free RAM 1.6 GB, `vmmemWSL` at 18 GB (mostly Linux file cache) and paging bursts.

**Why:** earlyoom watches only Linux; Windows can run out of commit while Linux still reports plenty "available", because the WSL VM keeps its cache. So a freeze report needs the Windows log too, not only the Linux one.

**How to apply:** after a freeze, read both crashlogs and look at `commit=` near the cap. While several agents run, keep containers and parallel suites low (at most 2 ClickHouse/Mongo pairs per agent) and watch `commit=` in the Windows log. Related: [[desktop-stuck-mouse-under-load]], [[wsl-restart-truncates-files]]

**Ubuntu's file cache does not go back to Windows (tried 2026-12-22):** with 15 GB of buff/cache in Ubuntu and 0.9 GB free on Windows, telling Linux to forget 61 GB of cached files (`posix_fadvise`) freed 0.9 GB inside Ubuntu, and `wsl_vm` stayed at 18.3 GB. Don't retry it: wait for the memory gate, or restart WSL when Justin agrees.

**SignalRgb held 12.6 GB of commit with 144 MB of RAM (2026-12-22 16:12, uptime 2 days):** a likely leak in Justin's lighting app and the biggest single part of the commit after WSL. When `commit=` nears the cap, list Windows programs by private memory (`Get-Process`, `PrivateMemorySize64`), not only by RAM (the crashlog's `top=` shows RAM and hides it), and ask Justin to restart the one that leaks; never stop it yourself. Again 2026-12-28 14:22, uptime 3 days: 18.2 GB plus 3.4 GB in SignalRgbLauncher, commit 61.5 of 61.9 GB; it grows 1.6 GB in 5 minutes near the end, so look at it once a day while agents run. Left running it also fills drive C: `C:\pagefile.sys` had grown to 47 GB by 15:16 and C fell from 46 to 8 GB in 95 minutes; have agents commit and pause before Ubuntu's disk can't grow.

**A sudden restart is another case (2026-12-23 23:04:20 to 23:04:47):** both crashlogs ran normally to the last line (2.4 GB free, commit 48/63, CPU 9%), then Windows booted 27 s later. System log event 41 with `BugcheckCode=0`, no power button and no dump: power loss, reset switch or a hardware reset, not memory. After it: `git fsck`, look for emptied files, `/tmp` is gone, clear dead queue tickets, resume each agent with SendMessage. Checked 2026-12-24: event 41 also on 12-15 20:03 and 12-20 11:00 (that one was the freeze), never a bugcheck, dump or WHEA hardware error; CPU at 9% in the last seconds, 90% half an hour earlier; no temperature log exists; MSI PRO Z690-A BIOS 1.20 from Feb 2022. ExpressVPN's three services crash and restart about every 30 s (21,621 records in 3 days) and push older records out of the System log (reaches back to 12-15 only). Next time: ask first whether he pressed reset or the power flickered.
