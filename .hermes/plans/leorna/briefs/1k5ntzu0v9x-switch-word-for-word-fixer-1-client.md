# FIXER brief, round 1: 1k5ntzu0v9x, plans are missing from the copy — leorna-client

**Role:** FIXER. **Model:** Opus 5.6, effort high.
**Findings:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/review-1/review.json` (reviewed at `af6784a`), with the proof `review-1/proof/plan-mode-real-tools.log` and the probe `review-1/proof/plan_probe_test.go.txt`. **Contract:** `evidence/1k5ntzu0v9x/plan-approved.md` with `justin-decisions.md`.
**Your evidence:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/fixer-1/`.

## Where
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v9x-fix1`, branch `feat/1k5ntzu0v9x-switch-word-for-word-fix1`, base **`af143fa2b4878af3a30419de8a819345a9561519`** (the joined head: batch, 1k5ntzu0v99 and this story with J1 to J4). The main session fast-forwards the story's branch to your head afterwards. The story's own worktree stays untouched: test runs are queued there. Never `main`, never rebase.

## Fix (verify each finding on this head first, then test first)
1. **R1-1 (P2):** a user line Claude Code draws as the person's message, but whose `origin.kind` is not `human`, is hidden. Proven: `auto-continuation`, the "Plan to implement" box after "Yes, clear context". List every `origin.kind` the installed programs can write (2.1.310, 2.1.325, 2.1.355: search the program's text) and decide each by what the screen shows, proven with the real tool where it can be driven. The copy, what the other AI gets, and the chat's name follow the screen. What the box doesn't show (the text after the plan, "If you need specific details…") is not shown in the copy either; say what you do with it for the AI.
2. **R1-2 (P2):** Codex saves a plan as its own `Plan` item. The copy shows it at its place, in every direction. `toolconnector/codex/chats_test.go:266` pins the opposite since 2026-10-16: change it and say why. List every item type Codex 0.164.0 and 0.179.0 write that draws as a message, and hold the list in a test that says shown or hidden for each.
3. **R1-5 (P3, tests only):** the two missing tests, because one is the secret check on hidden lines (summaries go to the server and to the other AI). "A queued message never counts as going back" is the other.
- **R1-4:** look whether J2 in this base already fixed it, and say so. **R1-3** stays a follow-up: don't change it.
4. **Find out, don't build:** in Claude Code the usual answer is "Yes, and use auto mode" or "Yes, manually approve edits". The plan then stands only in the `ExitPlanMode` tool step. With real 2.1.310 and 2.1.355: is the plan on the screen after approval, after a refusal with feedback, and after closing and reopening the chat? What would the copy need so that it shows there as well? **The approved plan leaves tool steps out, so Justin decides.** Send `main` one message with the answer, two or three plain sentences with the evidence path, as soon as you know. The main session tells you whether it goes into this fix.

**Upload rules:** a chat an older Leorna already uploaded lacks these messages: say whether the correction of AC5 (reading rules, `copyFormat`) must count up, and test it. The next Leorna must never double a message.
**Siblings:** 1k5ntzu0vgd (rewound Codex chats) and 1k5ntzu0vj1 part 1 (a chat's time) touch the same readers. Keep changes small and in your own functions.
**AC tests** hold values as literals; the new kinds go into AC1's and AC8's tests as cases (real tools in a scratch home for AC8). One mutant per clause, killed at its line. Pictures of the new cases in `pics/`: the result only, no banner, name, address or SHA. Add the live steps for plans in both tools to `fixer-1/live-steps.md`.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time (a pipeline: `turn.sh bash -c '…'`). It has two lanes, first come, first served. Under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, at most about 15 minutes a turn. `TMPDIR=/tmp/v9xf`, `GOTMPDIR=~/.cache/v9xf`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`; delete both at the end. Containers `v9xf-*`, one pair, removed with `docker rm -fv`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Never `go clean -cache`. The old Claude Code is in `/var/tmp/v9x-old-claude/2.1.310`: leave it there.
**Gates on your final head:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, all page tests, AC1 to AC8 of this story and AC1 to AC7 of 1k5ntzu0v99 alone by exact name, the full `make check`, the full `./chatupload` end-to-end run with `-race`. Exit codes in `gates/`.

## Skills (load all, and say so)
`leorna` (fix pass; skip its main fast-forward), `engineering-best-practices`, `receiving-code-review`, `systematic-debugging`, `test-driven-development`, `mutation-testing-discipline`, `privacy-compliance-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Made-up text only. Real tools only in scratch homes with the AI stand-in (scratch Codex `config.toml`: `check_for_update_on_startup = false`, `[features] plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false`); read the screen before every Enter. Never open Justin's real chats or real `~/.claude`/`~/.codex`; never run `claude`/`codex` with the real HOME, not even `--version`; nothing native on Windows; never the live server. Never push, open a PR or post. Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`; no `.github/`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status: ready-for-review|stopped, head, commits[], fixed[{finding, test, red, green, mutants}], refused[{finding, why}], origin_kinds[{kind, versions, shown}], codex_items[{type, shown}], plan_in_tool_step, rulings[], ac_status[], gates[{name, exit}], owed_live[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
