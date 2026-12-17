# FIXER brief, after review round 1: 1k5ntzu0b0k persistent sign-in — leorna-client

**Role:** FIXER for Leorna story `1k5ntzu0b0k` (Engineers stay signed in to the client until they sign out), pipeline Full. **Model/effort:** Opus 5.5, high.

## What to fix

The round-1 client review (`~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/review-1/review.json`) and the referee printed:

```
R1-1  P2  login/renew.go:184  A renewal answered 404 or 405 (a control plane rolled back, or reinstalled, without device sessions) falls into the default 'try later' branch for ever: the record is kept, Status reports Authenticated+Offline ('The server can't be reached right now. Leorna keeps trying.') and every call fails with 'could not renew the sign-in right now; you are still signed in', so the engineer is never asked to sign in again. revokeDevice (signin.go:257) already treats 404/405 as a rolled-back server; renew should end the saved sign-in (ErrLoginRequired) the same way.
REVIEW AGAIN: 1 P0-P2 finding(s) in review-1 at d54eeb2: fix them, then review again (Full: round 2 reviews the whole story from b9e5933; Mini: review the fix commits)
```

Fix only the P0–P2 lines (R1-1). The P3s (R1-2, R1-3, R1-4) are not yours: they go to follow-ups unless fixing R1-1 makes one of them trivially part of the same change (say so if you touch one).

- Worktree: `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in` (the builder has finished; work there), branch `feat/1k5ntzu0b0k-persistent-sign-in`, head `d54eeb22af5f210077dca4acd7dec0145243479f`, base `b9e59335d1a4e8fb6ea84c79d02259bc6834078f` (Yan's PR #55; no upstream, never push).
- Approved plan (the spec, read-only): `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/plan-approved.md`. Don't change behaviour the plan fixes unless the finding requires it; if the fix contradicts the plan (e.g. D6's renew table), make the ruling, write it as "My ruling, not yet confirmed" and say so.
- Control plane for AC runs: build its binary read-only from `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in` at `b3c8dfd4ba6de1c8f0284b1de34d779f459181df` (a separate reviewer is reviewing that repo now; don't touch it), and `0494fca` for AC9.

## How

1. Load skills and say so: `leorna` (fixer rules), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`. Read `leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.
2. Verify the finding yourself first (`receiving-code-review`): reproduce it with a failing test. If it is wrong, push back with evidence instead of changing code.
3. Fix test-first: the new test fails on `d54eeb2` for the stated reason, then passes. Prove the new guard can fail with an overlay mutant (under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`). Make sure 404/405 on renew can't sign out a user on a server that does have the story (only the renew endpoint's own absence counts), and that AC9's fallback still holds.
4. Commit `fix(1k5ntzu0b0k): …` (one commit per finding), identity from `~/.gitconfig` (never override, no AI attribution lines, never commit `CLAUDE.md`, no `.github/` change).
5. Re-run on the new head: `make check`, `node --test scripts/*-ui.test.cjs`, `make lint audit`, and every AC test AC1–AC10 by name against the control-plane binaries (each with its own throwaway database and HOME, `-timeout`). Save logs with real exit codes to `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/fixer-1-client/`. Host setup as in the plan's "Host prerequisites" (Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5`; short real TMPDIR `~/.cache/b0k-fix1-client/t` (literal; no other agent uses it); Chrome needs `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`). Long commands: start in the background and poll in the foreground in steps under 3 minutes; don't end your turn to wait.
6. Stop at `ready-for-next-review`. Never push, open a PR, merge or post to ClickUp; never print tokens or send server URLs anywhere; never touch Justin's real `~/.claude`, `~/.codex` or Leorna sign-in.

- **Runaway memory (Windows desktop):** SIGTERM / exit 143 / 137 / "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result; rerun under the cap above.
- Other problems you find: `found_else`, one line each with severity and evidence; don't fix them.
- **skill_lessons:** if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a 'Skill lessons' section, naming the skill (or `memory`). `enforce` is `none`, or a one-line proposal for a check (kind, what it checks, where it runs). An empty list is the normal answer.

## Return

`{name, status: ready-for-next-review|stopped, findings[{id, verdict: fixed|pushed_back, test, commit, evidence}], rulings[], head, gates[{name, exit}], ac_status[{ac, accepted, test, screenshot, evidence}], found_else[], skill_lessons[]}` (AC11 `not_run`, Justin's). End with `MAIN SESSION: check and save these skill_lessons now.`
