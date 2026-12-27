---
name: wsl-windows-calls-hang
description: Calling a Windows program from Ubuntu hangs or fails with "UtilAcceptVsock accept4 failed 110" when Ubuntu's memory is in small pieces; a no-root script fixes it
metadata:
  type: reference
---

2026-12-23, 08:31–08:42: every `powershell.exe`/`node.exe` started from WSL hung, then `ERROR: UtilAcceptVsock … accept4 failed 110`. `dmesg` showed `page allocation failure: order:7` in `vmbus_add_channel_work`: each call needs 512 KB of memory in one piece, and 15 GB of file cache had left only small pieces (`/proc/buddyinfo`: zeros from the 8th column on).

It comes back within an hour while tests run (again 09:11–09:50 the same day), and the Leorna app then logs "the WSL system did not answer" and shows no Ubuntu chats: test with `timeout 9 cmd.exe /c exit` before a live run or a recording, and let a loop repeat the cure during it.

Cure without root, about 2 s: take about 1.5 GB in 2 MB pieces and give it back (only with that much memory available). Call `cmd.exe /c exit` right after to see that it worked: with ten test runs going 1.5 GB no longer helped (17:14 the same day) and 3 GB (`range(60)`) taken twice did:
`python3 -c "import mmap;L=[mmap.mmap(-1,50<<20,flags=mmap.MAP_PRIVATE|mmap.MAP_ANONYMOUS) for _ in range(30)];[(m.madvise(mmap.MADV_HUGEPAGE),[m.__setitem__(o,1) for o in range(0,50<<20,2<<20)]) for m in L]"`

When even 3 GB does not help (2026-12-26 14:24, 14 GB of file cache): first give back the cache of `~/.cache/go-build` with `os.posix_fadvise(fd,0,0,os.POSIX_FADV_DONTNEED)` over its big files (7 s, changes no file, no root), then take 4.5 GB (`range(90)`, only with 8.5 GB available): worked at once. When that is too narrow as well (2026-12-27 03:58: 0 free blocks after 5 rounds): give back the cache of all files over 128 KB under `~/.cache`, `~/go`, `~/.local`, `~/.nvm`, then take 3 GB once (163 free blocks in 36 s; failed once under heavy load). Script: `~/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/link-cure.sh`.

A long run with many Windows calls keeps one Windows helper process open and talks to it, instead of starting a new program each time. Not a fault of the app under test, and no reason to restart WSL. Related: [[desktop-freeze-windows-commit]], [[docker-desktop-crash-wsl]].

**A watch over a Windows program must tell "gone" from "the call failed" (2026-12-24):** `tasklist.exe | grep -q <program> || gone` reported a closed window that was still open, because the call itself failed for a moment. Count it as gone only when the same output lists `explorer.exe`, and only after three misses in a row.
