# VERIFIER brief: recheck of finished stories on the final version, group g4-tools — leorna-client

**Role:** independent VERIFIER, read-only: change no source, commit nothing. Fresh. Paths under `/home/justin/.hermes/plans/leorna/` unless they start with `~` or `/`.
**Head** `4a2bbfb4e4a0c98086b98a58622427be555971d9` in the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined` (read only; never main). It is the one branch with all 16 stories (the Mac card 1k5ntzu13x7 joined too); the small fixes (1k5ntzu0vj1) and the share page (1k5ntzu0xe6) were accepted on 3a82428, before it.

| Story | Plan | Live AC (`not_run`) | Base | Your report |
|---|---|---|---|---|
| 1k5ntzu0jjv Codex helper threads | `evidence/1k5ntzu0jjv/plan-approved.md` | none | `3f83b0c923cb247b65cecd2138328b96e1e843a7` | `evidence/ctxsw-final/g4-tools/verifier/1k5ntzu0jjv/ac.json` |
| 1k5ntzu0jhu terminal hook in the app | `evidence/1k5ntzu0jhu/plan-approved.md` | AC9 | `3f83b0c923cb247b65cecd2138328b96e1e843a7` | `evidence/ctxsw-final/g4-tools/verifier/1k5ntzu0jhu/ac.json` |
| 1k5ntzu0jhv usage-limit offer | `evidence/1k5ntzu0jhv/plan-approved.md` | AC13 | `3f83b0c923cb247b65cecd2138328b96e1e843a7` | `evidence/ctxsw-final/g4-tools/verifier/1k5ntzu0jhv/ac.json` |

**Why again:** each was accepted on an older head (1k5ntzu0jjv: ecec73c, `verifier-8/`, 1k5ntzu0jhu: 696fd81, `verifier-8/`, 1k5ntzu0jhv: e3285bc, `verifier-8/`). Much was merged since. Contract: the plan, `justin-decisions.md` beside it, and `evidence/ctxsw-final/approved-later-words.md` (one file for all stories: a newer story's word wins over an older plan).
**`evidence/ctxsw-test-gaps-ruling.md`, newest rule first:** refuse only for everyday use, privacy, or a test that can't fail, is missing or skips; rare cases go to `follow_up[]`.

## Do
1. Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`: every agent-run AC's named test alone, exact anchored name, on head, 0 skips. On its base: the old verifier's log counts when neither the test nor its helpers changed since the accepted head (say so and copy the log into your folder); run it again otherwise.
2. **What changed for this story since its accepted head** (`git diff <accepted head>..4a2bbfb4e4a0c98086b98a58622427be555971d9` for the files its clauses live in): a table clause → changed line → which later story → does the cited test still hold the clause? This is the heart of the recheck. A sentence, number or default a later story changed: is it approved in the words file, and does the older test now hold the new one?
3. **Breaks:** one per clause whose code or test changed, plus ten per story picked from the old verifier's list; against the cited test alone, graded by its failing line, control first and last. Clauses with nothing changed need no new break.
4. **Between stories:** three scenes of your own per story that cross into another story (for example a private chat, a fork, a switched-off folder, an Ubuntu folder, two terminals) as probes; what you see goes to `found_else[]` or a finding by the ruling.
5. Native Windows only where a clause lives there and changed: `flock ~/.cache/ctxsw-native.lock`, no `evidence/ctxsw-batch1/SCREEN` file, no window, `win-state.py` SAME. **You alone also run all native Windows tests of the client once on this head** (they were green on 7d959b3, one product line and the Mac work came since), without the one that opens a window (`TestAC11AWSLChatsOfferOpensTheTerminalInsideThatWSLSystem`): log and win-state to `evidence/ctxsw-final/native-windows/`. Real tools: judge the builder's logs under `evidence/1k5ntzu0vj1/part2/builder-3/final/`; run one yourself through the `nonet` tools only for a clause no log covers.
   The final run on GitHub's size of this head is green (`evidence/1k5ntzu13x7/joined-fix-2/point5/`), its review clean (`1k5ntzu13x7/joined-review/review-3/`): don't repeat `make check`.
6. One picture per AC on this head, the result only; look at each. `LIVE.md` per story: proven live, when, on which build; still owed to the joined live run.
7. `ac.json` per story in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`; self-check each with a scratch copy as the second report, its own base and plan, without `--reviews`; quote the last lines.
**If you refuse, list every hole in one go,** each with how often a person would meet it.

## Load
Five other agents use this PC and the queue tonight: read, write the clause table and type-check your breaks before you ask for a turn, and put as much as fits into one turn of about 10 minutes.
Read `evidence/ctxsw-after-power-cut.md` (rule 3 holds): what you run by hand gets `taskset -c 0-7`. Several agents share this PC. Your ClickHouse container gets 3 GB when four test programs share it. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; many small jobs in one turn of about 10 minutes; type-check copies and breaks first (`gates.md`, go/types tool). Waiting for a turn can take an hour: read and write the clause table meanwhile. Scratch `~/.cache/cfg4v/` and `TMPDIR=/tmp/cfg4v`, deleted at the end. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Your own Postgres databases (`*_test`, in `leorna-test-pg`, made before the first run), your own ClickHouse database and one container pair `cfg4v-*`, removed with `docker rm -fv`. The control plane from your own shared clone at `b712447c65b95ba4453e70b873df1e1ebad1c762` with a clean stamp. Every test program gets an empty HOME of its own: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Chrome: `gates.md`. Don't end your turn while a run of yours is your only next step.

## Skills (load, say so)
`leorna` (VERIFIER role), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`. Read `gates.md`, `ac-verification.md` and both `references/repeat-mistakes.md` files.

Your own ClickHouse: the note at the end of `ctxsw-after-power-cut.md`.

## Return
`{verdict: clean|not_clean, status, ac_status[{ac, accepted, test, evidence, screenshot}], gates[{name, exit}], mutants{total, killed, survived[{id, why}]}, live[], found_else[], skill_lessons[]}`. A survivor on a clause of the plan makes that AC not accepted, unless the break changes nothing anyone can see. Small finds are P3 for `follow-ups.md` (Justin wants no new cards). **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, commit or touch the live server or any other server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or his Leorna app. Never open `server.env`. Never print the whole environment into a log or a report: it holds this session's token. No `set -x` in scripts that pass passwords. Never `go clean -cache`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
