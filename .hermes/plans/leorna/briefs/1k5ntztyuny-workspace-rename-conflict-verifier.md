# VERIFIER brief (batch-2 combined branch): Admins are warned before saving over another admin's workspace rename (ClickUp 1k5ntztyuny)

**Role:** VERIFIER for Leorna job "1k5ntztyuny-workspace-rename-conflict". Pipeline: Full. **Model:** Opus 5.5, effort high. Fresh and **read-only** towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp. You write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuny/verifier/`.

- Worktree `~/Leorna/sprint12-batch2`, branch `feat/1k5ntztyuna-sprint12-batch2-admin-polish`, **head `2d69ad060a38e517f417ea4d40c88e8d0629e04a`**, base `40cc7be970bd3dc5cec21b57c22be6201f573f47` (main `40cc7be`, PR #188 merged). Check HEAD first; if it differs, stop.
- **Why (Justin, 2026-12-13):** "go build them the 5 new stories but wait for the two pr to merge after they merge you will combine those 5 new stories into one and run tests for each and all"; separate agents per story (`/home/justin/.hermes/plans/leorna/batch2/justin.json`, method `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/batch-combine.md`). The combined branch = main + five stories merged conflict-free (`/home/justin/.hermes/plans/leorna/evidence/sprint12-batch2/combine-1/SUMMARY.txt`) + one test-only fix to the admin plain words story (`2d69ad0`). This story's reviews are clean (MOVE ON at this head: `review-2/`). Go: `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local` and a private `GOCACHE` in your scratch (the shared build cache was damaged by a WSL restart); never set `GOFLAGS=-mod=mod` (workspace mode). **You verify this one story only**; four other verifiers take the others.
- Approved plan (read it whole, including its live-check section): `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuny/plan-approved.md`; Justin's "go" with every recommended answer: `justin-go.json` beside it. Follow-ups so far: `follow-ups.md`.
- You never saw the build. You may read earlier roles' evidence to compare (`builder/`, `review-1/`, `review-2/`), but every receipt you cite must be your own run, in your own folder.
- Its live checks rename the workspace: note the name first and put it back even if a step fails. Docker was down during review: the store-layer Postgres mutants S1–S6 and H16 were prepared but never run (harness `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuny/review-1/mutants-db/run_db_mutants.py.txt`): run them with your Postgres. `go test -v` prints `--- PASS` for a parent whose subtests all skipped: grep for `--- SKIP` at any indent.
## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`, `playwright`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole (run recipe, base runs, screenshots, `ac.json` format, self-check) and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`.

## Local checks

1. Gates on the head: `make check` with Postgres really running (your own disposable container `v-b2-uny`, random password, a database name ending in `_test`, free port; remove after; `tofu` 1.12.6 on PATH or `TestGoldenHCLPassesTofuValidate` skips silently), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, in a single-branch scratch clone detached at head, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock` (four other verifiers run gates too: wait your turn). Read `~/.claude/skills/leorna/references/gates.md` before writing your gate script.
2. **Every AC**: run its named test by exact anchored name on the head and on the base with head's test files copied in (recipe in `ac-verification.md`), logs with `HEAD=` first and `EXIT=` last. An AC that rightly passes on base gets `"base_exempt": "<reason, 3+ words>"`. Kill at least one deliberate break per guard an AC rests on (mutation runs under `MemoryMax=4G`).

## Live checks on Justin's Sprint 12 server (Justin wants every story checked live after the deploy)

- Do the local checks first. A deployer is putting **this combined head `2d69ad060a38e517f417ea4d40c88e8d0629e04a`** onto the server now, with Justin's installer clicks. Before any live step, check that the last line of `~/.hermes/plans/leorna/live/sprint12-deploys.md` names `2d69ad0` as deployed and successful; until it does, poll it in short foreground loops (under ~130 s each) for up to 60 minutes; if it never appears, finish with every live part `not_run: "deploy of 2d69ad0 not finished"` and say so. The deployer's before/after probes are in `~/.cache/s12-dep6/`.
- Run **every live check the plan names for this job** (its live-check section), as the plan says, and give each AC whose Verify names a live part a **live screenshot** of the real page (masked: no address, tenant id, `tenant-…` handle, email, key, token or real ID readable; no banner or label drawn on it; look at each picture before citing it). Undo anything the plan says to undo; create only what the plan allows, with names the plan gives.
- **One live session at a time across all agents:** wrap every live run in `flock ~/.hermes/plans/leorna/live/sprint12-live.lock <cmd>` (the auditor uses it after you; the client capture is not a live server session).
- Address: only in `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600). Read it into a variable inside your script; **never print it** or write it anywhere. Mask logs with `~/.cache/s12-dep2/mask2.sh` before anything reaches a file you cite. Sign in only through the server's own demo sign-in (`/dev/login?next=…` or the "Sign in as Dev Admin (demo)" button: `/admin` no longer signs in by itself); sign out at the end.
- Browser: Playwright notes in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/leorna-control-plane-workflow.md` (playwright-core in `~/tennis-booking/node_modules`, headless shell, `LD_LIBRARY_PATH`, `env -u DISPLAY -u WAYLAND_DISPLAY`, a short TMPDIR: Chrome's socket path limit).
- A live check the plan tags `(live)` for Justin only: `"accepted": false, "not_run": "live: <why only he can run it>"`. If a live check fails, record it as a finding with the masked evidence; do not retry with other settings and change nothing on the server to make it pass.
- Never: delete anything in the cloud; send `POST /install/delete` or `/install/domain/*`; start, stop or click the installer (its window may still be open on its done page; leave it); touch the shared DEV server, Christian's, Yan's or anyone else's server; read the installer's Chrome profile or `.dpapi` files.

## Client checks

Not yours: the admin plain words verifier checks the desktop client for this deploy.

## ac.json and self-check

Write `verifier/ac.json` in ac-check's format (head = `2d69ad060a38e517f417ea4d40c88e8d0629e04a`, the combined head: local logs on that head; live receipts are extra evidence lines and pictures in the same folder), then self-check it blind as `ac-verification.md` says (copy to scratch, run `ac-check.sh` without `--reviews`, delete the copy).

Scratch `~/.cache/b2v-uny/`. Windows desktop memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under ~130 s. You cannot start other agents.

## Report

`{verdict: clean|findings, head, ac_status[{ac, accepted, test, log, base_log|base_exempt, screenshot, live_screenshot?, evidence, not_run?}], gates{log, exit}, mutants{log, killed, survived}, live{run, checks[{name, result, evidence}]}, client{checks[{name, result, evidence}]}, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`. A clean verdict needs every agent-run AC accepted on `2d69ad060a38e517f417ea4d40c88e8d0629e04a`, live parts included.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
