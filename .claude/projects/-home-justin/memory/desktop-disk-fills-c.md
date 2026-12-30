---
name: desktop-disk-fills-c
description: "2026-11-13 C: hit 100% on the Windows desktop; what grows, what is safe to clear, and why Linux deletes don't free C:"
metadata:
  node_type: memory
  type: project
  originSessionId: d1054df6-8252-4b2e-9fa2-fa63b23b5d3d
  modified: 2026-11-14T02:15:25.734Z
---

On 2026-11-13 C: filled up (894G, 256M free; PowerShell couldn't start because the page file had no room). Ubuntu's disk file `C:\Users\Admin\AppData\Local\wsl\{b1e2e4de-c8ec-4f1b-b0a4-4abf2f407c02}\ext4.vhdx` had grown to 569G. Docker Desktop's `...\Local\Docker\wsl\disk\docker_data.vhdx` was 107G.

What grows without limit as pipelines run:
- `~/Documents/FigmaToBricksV2/.claude/worktrees`: 597 agent worktrees, 89G
- `~/.cache/<job>-<role>`: about 480 folders, 230G
- `~/.cache/go-build`: 53G
- `~/.hermes/cache/scratch`: 50G, kept at the user's choice

Cleared that day: 520 worktrees (only ones clean, on a branch, idle for 2+ days, removed with `git worktree remove` without `--force`), 374 job caches, go-build, Docker images and build cache, and the user's Recycle Bin and Temp. Ubuntu went from 506G used to 202G.

Kept: tool caches in `~/.cache` (chrome-for-testing, chrome-libs, google-chrome-for-testing-headless, fontconfig, go-1.27.4-builder, goimports, zig, ubuntu-insights, figma-to-bricks, ssh, token-report, hg-live, claude) and the harness test caches (harness-guards-tests, dream-tests, trim-tests, cortexos-memory-tests, codex-parity-tests).

**Why:** deleting inside Linux doesn't shrink the vhdx. C: only gets the space back after `fstrim`, `wsl --shutdown` and diskpart `compact vdisk`, and Docker's vhdx needs the same.

**2026-12-29:** C: had 24G free again; vhdx 740G for 431G of data, `go-build` back at 146G (cleared, `fuzz` kept, Ubuntu now 284G). `C:\Users\Admin\shrink-ubuntu-disk.ps1` (admin PowerShell) does trim, shutdown and compact, but Justin stopped it before the shutdown: agents were running, and he says ext4.vhdx is sparse, so diskpart compact will likely refuse it and C: gets space back by itself after deletes (24G to 51G free seen within the hour). Don't run or suggest it while agents work; check sparse first (`fsutil sparse queryflag`). Left alone: 512 FigmaToBricksV2 worktrees (about 90G; over half of the 123 checked are on a detached HEAD, so check for unsaved commits first) and `~/.hermes/plans` evidence (62G).

**How to apply:** compare the vhdx size with `df /` first, since the gap comes back without deleting anything. When C: is low, check these folders first and compact afterwards. See [[desktop-freezes-under-agent-load]].
