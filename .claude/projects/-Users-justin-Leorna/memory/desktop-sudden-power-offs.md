---
name: desktop-sudden-power-offs
description: The desktop turned off by itself on 2026-12-23 23:04 and 2026-12-24 10:39 without a Windows crash; cause not proven, power or processor load suspected
metadata:
  type: project
---

The Windows desktop (i9-12900KF, MSI PRO Z690-A, BIOS 1.20 of February 2022) went off at 23:04 on 2026-12-23 and at 10:39 on 2026-12-24. Windows logged Kernel-Power 41 with bugcheck 0 and no power button; memory was fine both times (6 to 15 GB of commit left). The processor was jumping between idle and 100 % from test runs. The 2026-12-20 restart was a memory freeze ([[desktop-freeze-windows-commit]]); 2026-12-15 20:03 is unknown.

**Why:** a sudden loss of power under changing load points to the power supply, a cable, the outlet or the board's power limits. Not proven.

**How to apply:** after such a restart check event 41 (bugcheck, button) and the last lines of `C:\Users\Admin\crashlog\windows-<date>.log`. Test runs are capped to 12 of 24 processors and two lanes in `turn.sh` since 2026-12-24. Windows settings (power plan, turbo) and BIOS only with Justin's yes.
