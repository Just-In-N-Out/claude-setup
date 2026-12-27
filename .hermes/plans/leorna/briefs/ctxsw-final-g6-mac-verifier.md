# VERIFIER brief: the Mac card on the final version (group g6) — leorna-client, card 1k5ntzu13x7

**Role:** independent VERIFIER, read-only: change no source, commit nothing. Fresh. Paths under `/home/justin/.hermes/plans/leorna/` unless they start with `~` or `/`.
**Head** `4a2bbfb4e4a0c98086b98a58622427be555971d9` in the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined` (read only; never main). It is the one branch with all 16 stories (the Mac card 1k5ntzu13x7 joined too); the small fixes (1k5ntzu0vj1) and the share page (1k5ntzu0xe6) were accepted on 3a82428, before it.

| Set | Approved plan | ACs | Base | Your report |
|---|---|---|---|---|
| 1k5ntzu13x7 switching from the terminal on a Mac | `evidence/1k5ntzu13x7/plan-approved.md` | AC1 to AC10; AC11 live: `not_run` | `3a824289faaf29cfa1ea121f4234a9bdc2865ed8` | `evidence/ctxsw-final/g6-mac/verifier/1k5ntzu13x7/ac.json` |

Its first verifier. Contract: the plan, `justin-decisions.md` beside it, `evidence/ctxsw-final/approved-later-words.md`, `evidence/ctxsw-test-gaps-ruling.md` (newest rule first). Reviews 1 to 3 in `evidence/1k5ntzu13x7/joined-review/`, `follow-ups.md`.
**Nothing here runs on a Mac.** A criterion whose words need one (real terminals, launchd, macOS' questions, the built app, a Mac's disk) can be shown here only with a stand-in: say per clause what the stand-in proves and what only his MacBook can prove. Such a criterion is `"accepted": false, "status": "owed_mac"` in your own table and `not_run` in `ac.json` with the reason; never call a stand-in the proof. The clauses that hold without a Mac you prove whole.

## Do
1. Per `ac-verification.md`: every AC's named tests alone, exact anchored names, on the head and on the base (with the head's test files), 0 silent skips; name each skip and its reason.
2. **Clause table:** every clause, quoted sentence, "only", "never" and number of the plan → test → stand-in or real → owed to the Mac (row of `briefs/switch-on-mac-mac-run.md`). **Is every owed clause in that paper with a check that can fail?** What is missing there is your most useful finding.
3. **Breaks:** one per clause, at least thirty, against the cited test alone; control first and last, graded by the failing line.
4. **Windows and Ubuntu stay as they were:** ten probes of your own at the shared files with the same input on c9804c4 and on the head: the same output byte for byte.
5. **Privacy on a Mac:** folder switched off, private chat, fork, link, folder below, each in three spellings of your own.
6. One picture per AC that has something to see here. `LIVE.md`: the whole owed list.
7. `ac.json` in the format of `ac-check.sh`; self-check with a scratch copy, without `--reviews`; quote the last lines.
**If you refuse, list every hole in one go.**

## Load
Five other agents use this PC and the queue tonight: read, write the clause table and type-check your breaks before you ask for a turn, and put as much as fits into one turn of about 10 minutes.
Read `evidence/ctxsw-after-power-cut.md` (rule 3 holds): what you run by hand gets `taskset -c 0-7`. Several agents share this PC. Your ClickHouse container gets 3 GB when four test programs share it. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; many small jobs in one turn of about 10 minutes; type-check copies and breaks first (`gates.md`, go/types tool). Waiting for a turn can take an hour: read and write the clause table meanwhile. Scratch `~/.cache/cfg6v/` and `TMPDIR=/tmp/cfg6v`, deleted at the end. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Your own Postgres databases (`*_test`, in `leorna-test-pg`, made before the first run), your own ClickHouse database and one container pair `cfg6v-*`, removed with `docker rm -fv`. The control plane from your own shared clone at `b712447c65b95ba4453e70b873df1e1ebad1c762` with a clean stamp. Every test program gets an empty HOME of its own: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Chrome: `gates.md`. Don't end your turn while a run of yours is your only next step.

## Skills (load, say so)
`leorna` (VERIFIER role), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`. Read `gates.md`, `ac-verification.md` and both `references/repeat-mistakes.md` files.

Your own ClickHouse: the note at the end of `ctxsw-after-power-cut.md`.

## Return
`{verdict: clean|not_clean, status, ac_status[{ac, accepted, test, evidence, screenshot}], gates[{name, exit}], mutants{total, killed, survived[{id, why}]}, live[], found_else[], skill_lessons[]}`. A survivor on a clause of the plan makes that AC not accepted, unless the break changes nothing anyone can see. Small finds are P3 for `follow-ups.md` (Justin wants no new cards). **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, commit or touch the live server or any other server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or his Leorna app. Never open `server.env`. Never print the whole environment into a log or a report: it holds this session's token. No `set -x` in scripts that pass passwords. Never `go clean -cache`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
