# RE-VERIFIER brief (combined head a8059a6): 1k5ntzu0jjv, 1k5ntzu0jhu, 1k5ntzu0jhv — leorna-client

**Role:** fresh, read-only VERIFIER for ONE story (your prompt names it). Change nothing in the worktree. **Model/effort:** Opus 5.6, high.

| story | your output folder (in `/home/justin/.hermes/plans/leorna/evidence/<id>/`) | scratch and names | previous brief with your story's method |
|---|---|---|---|
| 1k5ntzu0jjv | `verifier-6/` | `~/.cache/jjv-v6/`, `jjv-v6-*` | `briefs/1k5ntzu0jjv-codex-helper-threads-reverifier-bacd80c-client.md` |
| 1k5ntzu0jhu | `verifier-5/` | `~/.cache/jhu-v6/`, `jhu-v6-*` | `briefs/1k5ntzu0jhu-hook-switch-in-app-reverifier-bacd80c-client.md` |
| 1k5ntzu0jhv | `verifier-5/` | `~/.cache/jhv-v6/`, `jhv-v6-*` | `briefs/1k5ntzu0jhv-usage-limit-nudge-reverifier-bacd80c-client.md` |

(Briefs in `/home/justin/.hermes/plans/leorna/`. Delete your scratch, Windows `%TEMP%\<name>` included, at the end. `TMPDIR=/tmp/<name>`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"` keeps test files in memory.)

## Head
**`a8059a6fa69961d73a101463cb227c6e21937704`** on `feat/1k5ntzu0jhu-ctxsw-batch1`, worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`, base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Reviews are clean on it (jjv review-10, jhu review-13, jhv review-11). Contract: your story's `plan-approved.md` with `justin-decisions.md`.

## What moved since the last verifier (bacd80c)
- `0442cfa` test(1k5ntzu0jjv): count every chats.db row and compare the window's whole text
- `5fd4a48` test(1k5ntzu0jhu): read the hook switch whole, for both tools
- `5b3e71a` test(1k5ntzu0jhv): read the card through the app's own view, for both tools
- `cfde2b5` test(1k5ntzu0jhu): a refused switch-on on Windows leaves every file as it was
- `d026637` test(1k5ntzu0jhv): AC10 watches the link's program for a console of its own
- `32978e3` fix(1k5ntzu0jhu): what the page and the switch say while Codex has not run the hook is true after off and on
- `3aef2d3` test(1k5ntzu0jhu): the page tests click only once the page is signed in, and AC2 and AC6 see one more wrong result each
- `019e8fb` fix(1k5ntzu0jhv): an offer whose save failed is tried again at the next look
- `b9f1052` test(1k5ntzu0jhv): the three writers end before their output is read, and AC7, AC8 and AC9 try a Codex chat as well
- `734d61d` test(1k5ntzu0b0p): AC8 stops the helper only after it says it started
- `7b6bf9f` test(1k5ntzu0jhu): AC6 reads Claude Code's file after Add it again on Codex's row whatever the page then shows
- `9193f51` test(1k5ntzu0jhv): AC9 passes on Windows too, where its chat has a Windows folder
- `3dfcac5` test(1k5ntzu0jhv): the Windows save test does not depend on how busy the PC is
- `a8059a6` test(1k5ntzu0jhu): a page step gets 20 s on a stalled PC, and the first-choice test clicks only once signed in

The first five are test files only, answering the blind auditors' refusals on bacd80c (`<id>/ac-check-bacd80c.txt`, auditor folders jjv `auditor-5`, jhu `auditor-3`, jhv `auditor-3`). The later ones change product code: `chatupload/limits/watch.go`, `book.go`, `replace_windows.go`, `replace_other.go`, `chatupload/toolhooks/switch.go`, `chatupload/terminal_pick.go`, `README.md`. Check this against `git diff --stat bacd80c a8059a6` yourself and name what changed for your story.

## What to do
Follow the method of your story's previous brief (environment, control plane 249e35d, screenshots, `ac.json` format, self-check, Return), with these differences, which win:
1. **Run every agent-run AC's cited test on a8059a6** alone, by exact anchored name, in your own detached `git clone --shared`: new head log and new picture per AC.
2. **Every AC the auditors refused, and every AC whose test or code changed:** full re-proof. New base logs (head test files on a base clone), clauses mapped to today's lines in `CLAUSES.md`, and every mutant the auditor used to refuse it, each killed in the cited test alone and graded by its failing line. For untouched ACs, copy base logs, clauses and kills from the earlier folder with a note naming their head, only where the files are byte-identical.
3. **Gates on a8059a6:** `make lint`, `go vet ./...`, both Windows vets (stub overlay; plain and `-tags "desktop production"`), gofmt, gitleaks `3f83b0c..HEAD`, clean tree. `make check` ran alone on this head (`1k5ntzu0jhv/fixer-8-combined/gates-a8059a6/make-check.log`): cite it. **Only the jhv verifier** also runs the full `./chatupload` end-to-end run with `-race`, Chrome and one ClickHouse/MongoDB pair, `make audit` and the release tests. The others cite it.
4. **Native Windows ACs** (jhu AC8; jhv AC10 and AC11): run them yourself on a8059a6, by the previous brief's native section (`appgone.sh` first, `health.sh` 0, `win-state.py` snap/diff SAME, scratch homes only). Its warnings about release builds and `main.go` mutants stand.
5. **What is a stand-in (new rule, Justin 2026-12-21: "I don't want fake tests… live servers, live tests, and live everything"):** write `LIVE.md`, one line per AC: what the cited test replaces (server, tool, terminal, window, chat), the live proof there is already (`evidence/ctxsw-live-suite-2026-12-21/` ran at 3dfcac5, after which only two test files changed; the story's `live*` folders), and what still has to be done live. **Start no live run yourself**: they follow on the joined head. Never call an AC proven live when a stand-in was used.
6. Write `ac.json` and `CLAUSES.md`; self-check as the previous brief says and quote the last line. `(live)` ACs are `not_run`.

## Load
Three of you run side by side, and other agents work too. Heavy steps (test suites, e2e, databases, Chrome runs, mutant batches) only as `flock ~/.cache/ctxsw-heavy.lock bash -c '/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/gate.sh && <command>'`, at most about 15 minutes per lock, so the others get their turn; under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; at most 1 ClickHouse/MongoDB pair. While you wait, do the reading and writing. Skip no check for speed. Blender belongs to another session of Justin's: never touch it.

## Rules
Never push, post, rebase, or touch the live server, Justin's real `~/.claude`/`~/.codex` (never run `claude`/`codex` with the real HOME, not even `--version`), sign-in, PATH, Run key, Startup, Notifications settings, Credential Manager or his Leorna app. Don't touch `~/.cache/cb1-wl`. Stop every process you start, and only those. No `.github/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). Pictures without a banner, a server address, a computer name or an email.

## Return
`{verdict, head, ac_status[], gates[{name, exit}], self_check, live[{ac, stand_ins, live_proof, still_owed}], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
