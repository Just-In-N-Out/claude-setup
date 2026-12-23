---
name: disk-full-recovery
description: "The Mac's disk or the desktop's drive C fills during long agent pipelines; what is safe to clear without asking, and what isn't"
metadata:
  node_type: memory
  type: reference
  originSessionId: 698cd962-9d84-4a09-af9f-c8fbef6f3f19
  modified: 2026-10-24T16:47:18.546Z
---

On 2026-10-24 the boot volume hit 268 MB free mid-pipeline (901u v3 verifier got ENOSPC). Big users then: `~/Library/Containers/com.docker.docker` 44 GB (holds the `leorna-test-pg` test DB), `~/.hermes/cache/scratch` 38 GB (Hermes' "pruned after 24 h" wasn't happening; mostly old agents' scratch from superseded attempts), `~/Library/Caches` 28 GB, `~/Downloads` 12 GB, Go build cache 9.2 GB.

- **Safe without asking:** `go clean -cache` (rebuildable compiled output; `pgrep -fl 'go (build|test)'` showed nothing on 2026-10-24 while a 945u `make check` was running, so also check `pgrep -fl 'make|golangci|go-build'` and other sessions' live agents first). It freed 9.2 GB → 9.5 GB free; it can end with "unlinkat … directory not empty" when another session is building, which is harmless to the clean but not to that build: a concurrent `make check` then fails across unrelated packages with "open ~/Library/Caches/go-build/…: no such file or directory" (945u verifier, 2026-10-24). That's a host failure: keep the log under a suffixed name and rerun the unchanged gate.
- **Desktop, while builds run:** don't empty the Go cache, drop only what no build used for a day: `find ~/.cache/go-build -type f -mmin +1440 \( -name '*-a' -o -name '*-d' \) -print0 | xargs -0 rm -f` (Go renews a file's time when it uses it; 29 GB in under a minute on 2026-12-22, seven agents building, no kill). Mutant builds add about 3 GB an hour.
- **Desktop, drive C:** Ubuntu's disk file (`ext4.vhdx`) is a sparse file: its size always says 740 GB, but what it takes on C: grows with every new file the tests write (575 GB for 464 GB of files on 2026-12-22) and shrinks a little after deletions. Measure what it takes, not its size: `stat -c '%b %B' <vhdx>` (blocks times block size). That explains C: swinging between 46 and 12 GB in one day; an earlier line here that blamed Windows was wrong. Clearing 19 GB of old Go cache gave C: 4 GB back within three minutes, and new files then reuse the freed room. Docker's file is not sparse and never shrinks. A trim (`fstrim`) or a compact is Justin's decision: Microsoft warns of lost data with sparse WSL disks, and a compact needs `wsl --shutdown`.
- **Why the desktop's disk stands still for 10–60 s under tests:** drive C is a Kingston SA400 (960 GB SATA, a cheap SSD without its own memory) and was 97 % full on 2026-12-22. Linux then waits seconds per write (measured 5.4 s for a write at 5 writes a second) while Windows shows 3 ms a moment later. Not Postgres, not one program. More free room on C: is the cure; until then few test jobs side by side, and time-limited tests that go red get checked against `/proc/pressure/io` and the crashlog gaps.
- **Ask first:** scratch folders (they belong to other sessions and to attempts Justin asked to keep untouched), Docker, Downloads, other caches.
- Agents running gates should check `df -h /` first and stop on a nearly full disk rather than report environment failures as code failures.

Related: [[zsh-bash-tool-gotchas]]
