# FIXER brief 2: a slow line no longer stops a switch (found live, 1k5ntzu0v9x) — leorna-client

**Role:** fresh FIXER. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/` unless they start with `~` or `/`.
**The fault, found by the live run on Justin's PC and server (2026-12-22):** 4 of about 44 switches of long chats ended with "Leorna's server cannot be reached … nothing was switched"; the second try worked. Measured: the server is quick (first byte after 0.5 to 0.8 s, also for 3 MB); the line stands still for seconds now and then, and every call has **one limit of 15 s for everything, connecting included, and no second try**.
- Read-back of the whole chat, one request (`handoff/handoff.go:45`, called from `chatupload/switch.go:697`, `desktop/handoff.go:268` through `handoff/send.go:111`; Import: `desktop/handoff.go:602` through `handoff/share.go:93`): 597 messages are 900 KB and take 2.4 to 10.5 s when it works; at 11:15:42 it stood still for 9 s and data was coming again when the 15 s ended.
- Upload parts (`handoff/upload.go:93`, `:179`, at most 1.5 MB or 1,000 messages a part; also the correction of an older upload, `chatupload/switch.go:713`): at 11:19:40 connecting took 8 s, and 66 KB of 287 KB were out when the time ended.
- The limit: `login/manager.go:137`-`141`. The server's own limits: 15 s to receive a request, 30 s to write an answer (leorna-control-plane `internal/config/manifest.go:25`-`26`).
Details: `evidence/ctxsw-live-joined-2/` (`report.md`; the numbers are still being completed there).
**Contract:** `evidence/1k5ntzu0v9x/plan-approved.md`, `justin-decisions.md`, `later-changes.md`. A fault that stops a switch is fixed now (Justin's rule). **Your evidence:** `evidence/1k5ntzu0v9x/fixer-2/`.

## Where
Your own worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v9x-fix2`, branch `feat/1k5ntzu0v9x-switch-word-for-word-fix2`, from `707f624` (fixer 1's last commit; it may add test-only commits: the main session tells you). Never `main`, never rebase.

## Wanted
1. **For the person:** a line that stands still for up to about 15 s, or drops once, no longer ends a switch, a Continue, a Share or an Import of a long chat; it goes on by itself. A server that really can't be reached still says so, within a time that is bearable (about 15 to 30 s when nothing at all answers), with today's sentence. Nothing is doubled on the server and nothing half-written is left on this computer.
2. **Suggested, judge it yourself (`receiving-code-review`):** a limit on standing still (no new byte for about 15 s) plus a generous total instead of 15 s for everything, only for the calls that carry a chat; one or two automatic repeats of a call that is safe to repeat (the read; an upload part only if the server treats a repeated part as the same: prove it with the real server); smaller upload parts when a part doesn't get through, because the server itself stops receiving after 15 s. If the API can already give a chat in pieces, look whether that is simpler. **Client only:** compressing the server's answers would help too (900 KB to about a quarter) but is a server change: write it into `follow-ups.md` with your numbers, nothing more.
3. All other calls (sign-in, lists, background helper) keep their limits unless the same call is shared; say which changed. Ctrl+C, closing the window and leaving the page still stop at once, also in a pause before a repeat. The background upload must not hammer a server that is down.
4. While it waits longer than a few seconds the terminal should not look dead: if a line for that already exists, use it; else propose one sentence in your report (Justin decides on texts), don't invent one.
5. Limits on size and the secret check stay as they are.

## Tests
First failing on `707f624`, for the stated reason: a small local server or a proxy that stands still for a set time in the middle of the read, that drops the connection halfway, that is slow while connecting, that receives a part slowly, that answers 503 once, that is really gone. For the read, an upload part, Import and Share. Short limits set from the test instead of real waits of 15 s where that proves the same, plus a test that holds the real numbers. One break per clause. Then once with the **real server program** (control plane `249e35df0cc9fa17e4ac785d1b9f403905632bdb`, clean stamp, your own databases) and a proxy that stands still for 9 s in the read and for 8 s while connecting: `leorna switch` of a made-up chat of 600 long messages ends well at the first try; on `707f624` it fails.
Put the case into the criterion's own test where the plan's words cover it (AC1 or AC2: "every message"), else as a test of its own.

## Load
Heavy steps only as `TURN_WAIT=10800 evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, many small jobs in one turn, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check first (`gates.md`, go/types tool). `TMPDIR=/tmp/v9f2`, `GOTMPDIR=~/.cache/v9f2`, `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`; delete both at the end. Your own `*_test` database, ClickHouse database (`CREATE DATABASE` first) and one container pair `v9f2-*`, removed with `docker rm -fv`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. To imitate a slow PC slow only your own test (`CPUQuota`), never all cores. Nothing native on Windows, never Justin's server.
**Gates on the final head:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, page tests, AC1 to AC7 of this card and AC1 to AC7 of 1k5ntzu0v99 alone by exact name, `make check`, `./chatupload` end to end with `-race` and real servers in halves.

## Skills (load each one, say so)
`leorna` (fixer rules), `receiving-code-review`, `systematic-debugging`, `test-driven-development`, `mutation-testing-discipline`, `authorized-write-safety`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Commits `fix(1k5ntzu0v9x): …`, identity from `~/.gitconfig`, no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder), never `CLAUDE.md`, no `.github/`. Never push or post. Never Justin's real `~/.claude`/`~/.codex` or chats; never run `claude`/`codex` with the real HOME. Small finds go to `evidence/1k5ntzu0v9x/follow-ups.md` (no new cards). SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status, head, commits[], what_the_person_sees[], calls_changed[{call, before, after}], rulings[], tests[{test, red, green, breaks}], ac_status[], gates[{name, exit}], found_else[], skill_lessons[]}`. Tell the main session with a message as soon as the fix itself is committed with its tests green: the live checker tries it on the slow line. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
