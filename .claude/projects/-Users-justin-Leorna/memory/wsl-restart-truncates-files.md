---
name: wsl-restart-truncates-files
description: A WSL restart on the desktop leaves files written just before it at 0 bytes; check receipts and scratch inputs before reusing them after an interrupted run
metadata:
  node_type: memory
  type: reference
  originSessionId: e3537075-7b25-4c2b-a45d-3e318d6f86d8
  modified: 2026-11-09T23:40:39.227Z
---

On the Windows desktop, a WSL restart (seen 2026-11-09 at about 18:32, not an earlyoom kill, with memory fine) left files written in the minutes before it at **0 bytes**. That hit evidence logs and also the inputs agents had copied: overlay JSON, copied Go source, a scratch `sync.js`. Logs finished a few minutes earlier were intact.

**Why it matters:** an empty copied source file gives a false RED or a build failure, not a real result. An empty receipt looks like a run that never finished.

**How to apply:** after an interrupted run, or when you resume a stopped agent, check every file from the last minutes for size 0 or a missing `EXIT=` line before reusing it. Rerun only those files. A mutation run cut off by the restart can leave its mutant applied in a scratch copy (not empty, so a size check misses it): compare hashes with git or extract a fresh copy first (1k5ntztyuna review 1). Files can also come back full-size but all NUL bytes (binaries built 11 min before: "not an object file"; check `head -c 4 <bin> | od -c` shows ELF), and the shared Go build cache can be damaged (`can't find export data (bufio: buffer full)`): use a private `GOCACHE` in scratch (1k5ntztyukv review 1). A private cache is damaged too (`go clean -cache` it). Tracked source can come back full-size and all NUL (a `make contracts-check` cut mid-run left `packages/contracts/controlplane.gen.go` so): on resume hash every tracked file against HEAD (`git ls-tree -r HEAD` vs `git hash-object --stdin-paths`), and run regenerating checks like `make contracts-check` in a detached copy, never in the worktree (1k5ntztyukt builder). A test container published on a random host port (`-p 127.0.0.1::5432`) stays Up but comes back on a new port: re-read `docker port <name> 5432` and rewrite the test database URL before rerunning (every DB test then fails in 0 s with "connection refused", which a mutant run without a control scores as killed; 1k5ntztyn1a builder). Say both in every resume message. Tell resumed agents to do the same (86bctmuwy fixer 3 did, and kept its intact `EXIT=0` logs). Screenshots can come back NUL-filled at full size: check the PNG ends with the `IEND` chunk and logs have no NUL bytes (`tr -d '\000' < f | cmp -s - f`), not only size and `EXIT=` (1k5ntzu0b0t verifier 3: all 12 shots invalid). Running `sync` after writing receipts lowers the risk. A receipt whose good result is empty (`git status --porcelain`) can't be told from a truncated one: write a marker such as `porcelain-lines: 0` instead (1k5ntztyumj auditor, 2026-12-14 restart).

Related: [[resuming-stopped-sessions]], [[docker-desktop-crash-wsl]]
