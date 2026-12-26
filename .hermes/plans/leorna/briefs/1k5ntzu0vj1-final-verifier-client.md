# VERIFIER brief: small fixes, part 1 and part 2 together, plus the app half of "taking back a share" — leorna-client

**Role:** independent VERIFIER, read-only: change no source, commit nothing. Fresh. Paths under `/home/justin/.hermes/plans/leorna/` unless they start with `~` or `/`.
**Head** `3a824289faaf29cfa1ea121f4234a9bdc2865ed8` in the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-part2` (read only). Never compare with main.

| Set | Plan | Words after it | ACs | Base | Your report |
|---|---|---|---|---|---|
| A part 1 | `evidence/1k5ntzu0vj1/part1/plan-approved.md` | `part1/later-changes.md` | AC3, AC12 to AC16 | `20d97f6fad7eeee9d5bfcf1980e13143264e75ad` | `evidence/1k5ntzu0vj1/final-verifier/part1/ac.json` |
| B part 2 | `evidence/1k5ntzu0vj1/part2/plan-approved.md` | `part2/later-changes.md` | AC1, AC2, AC4 to AC9, AC11, AC17 to AC28; AC10 live | `1d24be5aff27ed7700692cc22ecabcdb912700ac` | `…/final-verifier/part2/ac.json` |
| C share | `evidence/1k5ntzu0xe6/plan-approved.md` | `evidence/1k5ntzu0xe6/later-changes.md` | AC6 only (AC1 to AC5, AC7 to AC9 are the server's, accepted on b712447) | `88d5f70e5bc40486a9c15d8f1f9190abe8bae4d2` | `evidence/1k5ntzu0xe6/app/final-verifier/ac.json` |

**`evidence/ctxsw-test-gaps-ruling.md`: its newest rule, at the top, comes first:** refuse only for everyday use, privacy, or a test that can't fail; rare cases go to `follow_up[]` with scenario and cure. `evidence/ctxsw-known-being-fixed.md`: name, don't refuse. Accepted limits: `part2/builder-3/known-limits.md`, `held-for-no-reason.md`, `second-count-limits.md`; `part1/later-changes.md` names part 1's.
Part 1 was refused once, on `bb129c3` (`part1/ac-check-bb129c3.txt`: 2 of 6, AC16 among them): show for each of those holes the line of the cited test that closes it now.

## Do
1. Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`: each AC's named test alone, exact anchored name, on head, and on its base with the head's test files. Start from the builder's table in `part2/builder-3/final/3a82428/`, and trust no row you did not run. Its long run used 707bc63 for most parts: 3a82428 differs only in nine `_test.go` files (check it).
2. **AC25's test runs twice:** with -race, and without (`go test -mod=vendor -count=1 -timeout 20m -run '^TestSmallFixesAC25OneLongMessageNoLongerStopsAChat$' ./desktop`); both must hold. AC11, AC12 and AC22 need `LEORNA_TEST_CHROME_BIN`; a SKIP in a cited test is a refusal. AC12 once with `LEORNA_FULL_TABLE=1`, without -race.
3. **Every sentence and number approved after the plan is held by its own AC's cited test.** Check the builder's `words.md` against the tests, not against its own claims.
4. **Hold every line of both `follow-ups.md` files against the AC words** and probe the doubtful ones: is one of them everyday use or privacy after all?
5. **Forks (AC18 to AC20):** nine reviews have been over them. Don't start a new hunt for ever longer chains; check that the approved rules hold through every sender and that everyday forks go up at once (the 162 rows).
6. **Breaks:** one per clause that changed since the last verifier (part 1) and one per clause of part 2, twenty at least of your own; against the cited test alone, graded by its failing line, control first and last.
7. **Native Windows** for what a Linux stand-in can't show (AC3, AC13, AC22, AC23 at least): one at a time through `flock ~/.cache/ctxsw-native.lock`, only while no `evidence/ctxsw-batch1/SCREEN` file exists, made-up homes and tool names, no window on his screen, `win-state.py` before and after SAME.
8. **Real tools:** open the builder's logs and pictures on this head and judge them; once yourself only through the `nonet` tools in `evidence/1k5ntzu0vgc/planner/tools/` (`nonet.sh check` green first).
9. One picture per AC, taken on this head, the result only; look at each. `LIVE.md`: per AC what was proven live and what the joined live run still owes.
10. `ac.json` per set in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`; self-check each with a scratch copy as the second report and its own base and plan, without `--reviews`. Quote the last lines.
**If you refuse, list every hole in one go,** each with how often a person would meet it.

## Load
Read `evidence/ctxsw-after-power-cut.md` (rule 3 holds): what you run by hand gets `taskset -c 0-7`. Several agents share this PC. Your ClickHouse container gets 3 GB when four test programs share it. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; many small jobs in one turn of about 10 minutes; type-check copies and breaks first (`gates.md`, go/types tool). Waiting for a turn can take an hour: read and write the clause table meanwhile. Scratch `~/.cache/vj1v4/` and `TMPDIR=/tmp/vj1v4`, deleted at the end. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Your own Postgres databases (`*_test`, in `leorna-test-pg`, made before the first run), your own ClickHouse database and one container pair `vj1v4-*`, removed with `docker rm -fv`. The control plane from your own shared clone at `249e35df0cc9fa17e4ac785d1b9f403905632bdb` with a clean stamp. Every test program gets an empty HOME of its own: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Chrome: `gates.md`. Don't end your turn while a run of yours is your only next step.

## Skills (load, say so)
`leorna` (VERIFIER role), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`. Read `gates.md`, `ac-verification.md` and both `references/repeat-mistakes.md` files.

Your own ClickHouse: the note at the end of `ctxsw-after-power-cut.md`.

## Return
`{verdict: clean|not_clean, status, ac_status[{ac, accepted, test, evidence, screenshot}], gates[{name, exit}], mutants{total, killed, survived[{id, why}]}, live[], found_else[], skill_lessons[]}`. A survivor on a clause of the plan makes that AC not accepted, unless the break changes nothing anyone can see. Small finds are P3 for `follow-ups.md` (Justin wants no new cards). **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, commit or touch the live server or any other server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or his Leorna app. Never open `server.env`. No `set -x` in scripts that pass passwords. Never `go clean -cache`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
