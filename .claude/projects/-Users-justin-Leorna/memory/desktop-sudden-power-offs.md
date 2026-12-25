---
name: desktop-sudden-power-offs
description: The desktop turned off by itself on 2026-12-23 23:04, 2026-12-24 10:39 and 2026-12-25 08:01 without a Windows crash; cause not proven, power or processor load suspected
metadata:
  type: project
---

The Windows desktop (i9-12900KF, MSI PRO Z690-A, BIOS 1.20 of February 2022) went off at 23:04 on 2026-12-23, at 10:39 on 2026-12-24 and at 08:01 on 2026-12-25 (load between 7 and 98 % in that hour, 70 % in the last line, although turns were held to 12 processors). Windows logged Kernel-Power 41 with bugcheck 0 and no power button; memory was fine each time (6 to 15 GB of commit left). The processor was jumping between idle and 100 % from test runs. The 2026-12-20 restart was a memory freeze ([[desktop-freeze-windows-commit]]); 2026-12-15 20:03 is unknown.

**Why:** a sudden loss of power under changing load points to the power supply, a cable, the outlet or the board's power limits. Not proven.

**How to apply:** after such a restart check event 41 (bugcheck, button) and the last lines of `C:\Users\Admin\crashlog\windows-<date>.log`. Since 2026-12-25 08:40 all agent work is held to 8 of 24 processors: two lanes in `turn.sh`, and `taskset -acp 0-7 <claude pid>` on the session, which every agent command inherits; do that again after each restart. Other sessions are not held by that: their Blender renders took the PC to 100 % at 11:09 on 2026-12-25. Ask such a session with SendMessage to use `taskset -c 8-15` (it agreed at once); never touch its programs. With his yes of 2026-12-25 the speed boost is off: "Maximum processor state" 99 % (Balanced, plugged in; was 100). This processor needs it twice: `PROCTHROTTLEMAX` holds only the small cores, the fast ones have GUID `bc5038f7-23e0-4960-96da-33abaf5935ed` (hidden, `powercfg /qh`); measured 153 % of base speed before, 97 % after. If the power still goes with this on, load spikes are less likely the cause: look at the supply, cable and outlet. Other Windows settings and BIOS only with his yes.
