# REVIEWER brief, round 2 (full): 1k5ntzu0b0k persistent sign-in — leorna-client

**Role:** fresh, independent REVIEWER, report only. You never saw the build. Change no source, commit nothing, write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/review-1`.
**Model/effort:** Opus 5.5, high (Justin, 2026-12-17: every role on Opus 5.5 from now on).

## What to review
ClickUp card 1k5ntzu0b0k, "Engineers stay signed in to the client until they sign out": the client keeps a one-hour access pass and renews it by itself with a client-made renew pass (the server keeps only its SHA-256), rotated on every use with reuse detection that cancels the computer's sign-in; no time limit until sign-out or admin sign-out; an admin "Signed-in computers" page with Change history; the desktop app, a future helper and a future CLI share one saved sign-in with a file lock; offline stays signed in; older servers fall back to the one-hour sign-in. This story spans two repos; you review **leorna-client** only (the control-plane repo already passed its review at `b3c8dfd`).
- Worktree: `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in`, branch `feat/1k5ntzu0b0k-persistent-sign-in`
- Range: base `b9e59335d1a4e8fb6ea84c79d02259bc6834078f` .. head `a1491e5b32a9f083fab2251336c75eb953b5a6ff` (the whole story in this repo; Full pipeline: round 2 reviews the whole story again, not only the fix)
- Approved plan (the spec; AC1–AC11, AC11 is `(live)` = Justin's; supporting receipts S1–S5): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/plan-approved.md`. Justin approved every ⭐ (Q1–Q6, listed at the end of the plan).
- Control-plane head for the AC runs (build its binary read-only from it, and the old one from `0494fca` for AC9): `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in` at `b3c8dfd4ba6de1c8f0284b1de34d779f459181df`.
- The builders' rulings are in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/builder-cp/INVENTORY.md` and `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/builder/INVENTORY.md`: judge them, they are not approved. Don't read the builder reports or notes as truth; judge the code and run things yourself (you may look at AC screenshots to judge whether they show what they claim).

## Skills to load (say so in your first steps)
`leorna` (reviewer rules), `engineering-best-practices`, `requesting-code-review` and `code-review-practice` (report only), `security-best-practices`, `mutation-testing-discipline` for checking that guard tests can fail, plus `api-contract-drift-guard` and `frontend-testing-workflow`. Read `leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first. Skip `requesting-code-review`'s "independent reviewer subagent" and auto-fix steps: you are the fresh reviewer, and you can't spawn agents. Follow `review-fix-cadence` for the severity scale and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` → "The reviewer's duties" and "Records".

## Look especially at
- Renewal correctness: the next proof saved before it is sent, lost answers (409 recovery), invalid_grant/access_denied signing out, try-later and the 30 s pause, one retry only after a refused request, request bodies resent intact, the bearer sent only to the company's own server.
- The shared file lock across processes and in-process (Windows, macOS, Linux/WSL), a holder that dies, sign-out taking the lock; that two programs never cancel the sign-in by racing.
- Secure storage: nothing secret outside the OS store, the Windows 2,560-byte limit, old one-hour records still working, vault failures.
- Sign-out: deletes first, parked sign-out sent later, texts; offline status; the fallback to an older server (404/405 only).
- Whether each AC test (AC1–AC10) really proves its AC against the real control-plane binary and can fail; the window changes and UI tests; tests that touch the real HOME.
- The base is Yan's draft PR #55 (`b9e5933`), so review only `b9e5933..d54eeb2`, not PR #55's own changes.

## How
- Run the gates yourself on head (the plan's "Host prerequisites": Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5`, short real TMPDIR `~/.cache/b0k-r2-client/t` (literal; no other agent uses it), `docker start leorna-test-pg` for Postgres; Chrome for Testing needs `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`). Probes go in your own scratch folder or via `go test -overlay`; never edit the worktree. Every probe that starts a server uses its own throwaway database and HOME. Never touch Justin's real `~/.claude`, `~/.codex` or real Leorna sign-in, and never print tokens.
- Memory (WSL desktop): SIGTERM / exit 143 / 137 / "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; run mutants and heavy probes under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.
- Long commands: Claude Code backgrounds a foreground command after ~180 s; start long gates with `cmd >log 2>&1 & echo pid=$!` and wait with repeated `timeout 165 tail --pid=<pid> -f /dev/null` (Bash timeout 175000). Don't end your turn to wait.

## Output
1. Write `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/review-2/review.json`: `{"round": 2, "scope": "full", "from": "b9e59335d1a4e8fb6ea84c79d02259bc6834078f", "head": "a1491e5b32a9f083fab2251336c75eb953b5a6ff", "findings": [{"id": "R2-1", "severity": "P0|P1|P2|P3", "file_line": "...", "claim": "...", "scenario": "<5+ words: who does what, what goes wrong>"}]}` (empty `findings` when clean). Every P0–P2 needs a concrete real-use `scenario`.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in --base b9e59335d1a4e8fb6ea84c79d02259bc6834078f /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k` — exit 2 means your file is wrong: fix it. Exit 0/1/3 is the referee's verdict, not yours to act on.
3. Return as text (no other report files): `{verdict: clean|findings, findings[{id, severity, file_line, claim, scenario, evidence}], ac_status[{ac, accepted, test, screenshot, evidence}], gates[{name, exit}], found_else[], skill_lessons[]}`. AC11 is `not_run` (Justin's).
- Other bugs outside this story: `found_else`, one line each with severity and evidence.
- **skill_lessons:** If you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`); `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind, what it checks, where it runs). An empty list is the normal answer.
- End with `MAIN SESSION: check and save these skill_lessons now.`

## Earlier round (read after your own first pass, not before)
- Round 1: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/review-1/review.json` (one P2, R1-1, and three P3s R1-2..R1-4 that were deliberately not fixed; they are in `evidence/1k5ntzu0b0k/follow-ups.md`).
- Fixer's answer to R1-1: fixed in `a1491e5` ("a server without the renew path asks for a new sign-in"): when the renew call itself is answered 404 or 405, the client forgets the saved sign-in and returns `ErrLoginRequired`; a 404/405 on an ordinary call keeps the sign-in. Tests `TestRenewOnAServerWithoutRenewalSignsOut`, `TestOlderServerEndsARenewingSignIn`, control `TestOrdinaryCallAnsweredNotFoundKeepsTheSignIn`. Fixer ruling, not yet confirmed: this is an exception to the plan's D6 "anything else → try later" row; no revoke is sent. Judge whether the fix is right and complete, and whether a real server with the story could ever answer 404/405 on renew (e.g. a reverse proxy, a path prefix, a mid-upgrade restart).
- A finding repeating an earlier one needs `repeats` and a `new_fact`.
- Round 1's client gate logs may have been overwritten by the other reviewer (shared scratch folder): rerun the gates yourself.
