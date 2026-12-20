---
name: desktop-freeze-windows-commit
description: 2026-12-20 desktop freeze came from Windows commit charge (51.5 of 52.1 GB), not Linux memory; earlyoom can't see it
metadata:
  type: project
---
The desktop froze around 10:56–11:00 on 2026-12-20 (WSL restarted ~11:02). Linux looked healthy (used 3–4 GB, avail 15.6 GB, load ~1, no earlyoom kills), but `C:\Users\Admin\crashlog\windows-2026-12-20.log` showed Windows commit at 51.5/52.1 GB with free RAM 1.6 GB, `vmmemWSL` at 18 GB (mostly Linux file cache) and paging bursts.

**Why:** earlyoom watches only Linux; Windows can run out of commit while Linux still reports plenty "available", because the WSL VM keeps its cache. So a freeze report needs the Windows log too, not only the Linux one.

**How to apply:** after a freeze, read both crashlogs and look at `commit=` near the cap. While several agents run, keep containers and parallel suites low (at most 2 ClickHouse/Mongo pairs per agent) and watch `commit=` in the Windows log. Related: [[desktop-stuck-mouse-under-load]], [[wsl-restart-truncates-files]]
