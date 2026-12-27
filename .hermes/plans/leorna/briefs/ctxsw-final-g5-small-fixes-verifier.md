# VERIFIER brief: recheck on the final version, group g5: small fixes and the app half of taking back a share — leorna-client

**Role:** independent VERIFIER, read-only: change no source, commit nothing. Fresh. Paths under `/home/justin/.hermes/plans/leorna/` unless they start with `~` or `/`.
**Head** `4a2bbfb4e4a0c98086b98a58622427be555971d9` in the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined` (read only; never main). It is the one branch with all 16 stories (the Mac card 1k5ntzu13x7 joined too); the small fixes (1k5ntzu0vj1) and the share page (1k5ntzu0xe6) were accepted on 3a82428, before it.

| Set | Approved plan | ACs | Base | Your report |
|---|---|---|---|---|
| A part 1 (1k5ntzu0vj1) | `evidence/1k5ntzu0vj1/part1/plan-approved.md` | AC3, AC12 to AC16 | `20d97f6fad7eeee9d5bfcf1980e13143264e75ad` | `evidence/ctxsw-final/g5-small-fixes/verifier/part1/ac.json` |
| B part 2 (1k5ntzu0vj1) | `evidence/1k5ntzu0vj1/part2/plan-approved.md` | AC1, AC2, AC4 to AC9, AC11, AC17 to AC28; AC10 live: `not_run` | `1d24be5aff27ed7700692cc22ecabcdb912700ac` | `evidence/ctxsw-final/g5-small-fixes/verifier/part2/ac.json` |
| C taking back a share (1k5ntzu0xe6) | `evidence/1k5ntzu0xe6/plan-approved.md` | AC6 only; the others are the server's (accepted on b712447): `not_run` | `88d5f70e5bc40486a9c15d8f1f9190abe8bae4d2` | `evidence/ctxsw-final/g5-small-fixes/verifier/share/ac.json` |

**Why again:** all three were accepted on `3a824289faaf29cfa1ea121f4234a9bdc2865ed8` (`evidence/1k5ntzu0vj1/final-verifier/`, `evidence/1k5ntzu0xe6/app/final-verifier/`). Since then came: one product line in `chatupload/below.go` (`01c232e`), test and Makefile commits (`7d959b3`, `35840bc`, `07249d6`, `c9804c4`), and the whole Mac work (34 program files, `git diff --name-only c9804c4 4a2bbfb`). Contract: the plans, `justin-decisions.md` beside them, `evidence/ctxsw-final/approved-later-words.md`, `part2/builder-3/known-limits.md`. **`evidence/ctxsw-test-gaps-ruling.md`, newest rule first.**

## Do (a delta recheck, not a new full one)
1. Per `ac-verification.md` (feature-dispatch): every named test alone, exact anchored name, on the head, 0 skips. Base logs of the earlier verifier count where neither the test nor its helpers changed since 3a82428 (say so, copy them); otherwise again.
2. **A table: clause → what changed since 3a82428 → does the cited test still hold it?** Look hardest at the tests that were moved, shortened or now run inside another one (AC6's ten tables, AC12/AC16's shared rows, AC23 and import AC5's smaller texts), and at the Mac work's shared files (`switch_locate.go`, `switch_back.go`, `terminal_pick.go`, `settings.go`, `claudecode/chats.go`).
3. **Breaks:** one per clause whose code or test changed, plus fifteen picked from the earlier list; control first and last, graded by the failing line. AC12 once with `LEORNA_FULL_TABLE=1`, AC25 with and without -race. AC11, AC12, AC22 need `LEORNA_TEST_CHROME_BIN`.
4. Native Windows for AC3, AC13, AC22, AC23 where group g4's run (`evidence/ctxsw-final/native-windows/`) doesn't already show it.
5. One picture per AC whose screen could have changed; the others from the earlier verifier, named as such with their head. `LIVE.md` per set.
6. `ac.json` per set in the format of `ac-check.sh`; self-check each with a scratch copy, its own base and plan, without `--reviews`; quote the last lines.
**If you refuse, list every hole in one go,** each with how often a person would meet it.

## Load
Five other agents use this PC and the queue tonight: read, write the clause table and type-check your breaks before you ask for a turn, and put as much as fits into one turn of about 10 minutes.
Read `evidence/ctxsw-after-power-cut.md` (rule 3 holds): what you run by hand gets `taskset -c 0-7`. Several agents share this PC. Your ClickHouse container gets 3 GB when four test programs share it. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; many small jobs in one turn of about 10 minutes; type-check copies and breaks first (`gates.md`, go/types tool). Waiting for a turn can take an hour: read and write the clause table meanwhile. Scratch `~/.cache/cfg5v/` and `TMPDIR=/tmp/cfg5v`, deleted at the end. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Your own Postgres databases (`*_test`, in `leorna-test-pg`, made before the first run), your own ClickHouse database and one container pair `cfg5v-*`, removed with `docker rm -fv`. The control plane from your own shared clone at `b712447c65b95ba4453e70b873df1e1ebad1c762` with a clean stamp. Every test program gets an empty HOME of its own: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Chrome: `gates.md`. Don't end your turn while a run of yours is your only next step.

## Skills (load, say so)
`leorna` (VERIFIER role), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`. Read `gates.md`, `ac-verification.md` and both `references/repeat-mistakes.md` files.

Your own ClickHouse: the note at the end of `ctxsw-after-power-cut.md`.

## Return
`{verdict: clean|not_clean, status, ac_status[{ac, accepted, test, evidence, screenshot}], gates[{name, exit}], mutants{total, killed, survived[{id, why}]}, live[], found_else[], skill_lessons[]}`. A survivor on a clause of the plan makes that AC not accepted, unless the break changes nothing anyone can see. Small finds are P3 for `follow-ups.md` (Justin wants no new cards). **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, commit or touch the live server or any other server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or his Leorna app. Never open `server.env`. Never print the whole environment into a log or a report: it holds this session's token. No `set -x` in scripts that pass passwords. Never `go clean -cache`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
