---
name: wsl-windows-calls-hang
description: Calling a Windows program from Ubuntu hangs or fails with "UtilAcceptVsock accept4 failed 110" when Ubuntu's memory is in small pieces; a no-root script fixes it
metadata:
  type: reference
---

2026-12-23, 08:31–08:42: every `powershell.exe`/`node.exe` started from WSL hung, then `ERROR: UtilAcceptVsock … accept4 failed 110`. `dmesg` showed `page allocation failure: order:7` in `vmbus_add_channel_work`: each call needs 512 KB of memory in one piece, and 15 GB of file cache had left only small pieces (`/proc/buddyinfo`: zeros from the 8th column on).

Cure without root, about 2 s, worked 3 of 3: take about 1.5 GB in 2 MB pieces and give it back (only with that much memory available):
`python3 -c "import mmap;L=[mmap.mmap(-1,50<<20,flags=mmap.MAP_PRIVATE|mmap.MAP_ANONYMOUS) for _ in range(30)];[(m.madvise(mmap.MADV_HUGEPAGE),[m.__setitem__(o,1) for o in range(0,50<<20,2<<20)]) for m in L]"`

A long run with many Windows calls keeps one Windows helper process open and talks to it, instead of starting a new program each time. Not a fault of the app under test, and no reason to restart WSL. Related: [[desktop-freeze-windows-commit]], [[docker-desktop-crash-wsl]].
