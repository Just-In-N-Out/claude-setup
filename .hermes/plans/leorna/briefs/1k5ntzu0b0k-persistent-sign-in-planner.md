# Brief: PLANNER — 1k5ntzu0b0k persistent sign-in (Full pipeline)

**Role:** planner. You write a plan only: no code, no branches, no commits, no pushes, no ClickUp writes.

**Skills to load, in order:** `leorna` (do its Step 1 context load; as a planner you fetch GitHub `main` and record SHAs but do not fast-forward the shared main checkouts), `engineering-best-practices`, `implementation-planning`, plus the control-plane specialists `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations`.

## The story

ClickUp card **1k5ntzu0b0k** "Engineers stay signed in to the client until they sign out" (Sprint 13). Read it from ClickUp. It has no ACs: you write **proposed** numbered ACs (AC1, AC2…), one named test each, and tag `(live)` only an AC that truly needs Justin's real server, the app window or his real sign-in (prefer agent-run checks against a dev server in a scratch HOME, see the `leorna` skill).

Part 1 of 5 of "autonomous context switching". Background and every decision Justin made: `~/.hermes/plans/leorna/context-autoswitch-research.md` (read all of it, including "Justin's decisions" and the notes after it). The other four cards (background upload, `leorna switch`, terminal hooks, upload settings UI) depend on this one; don't plan them, but design so they can reuse the sign-in.

## What Justin decided for this story

- Sign-in lasts **with no time limit until the user signs out** (or is removed by an admin / the computer is revoked). Today: 1-hour token, no refresh (`leorna-control-plane/internal/clientauth/service.go` `TokenTTL`, `leorna-client/login/manager.go` `validToken`/`stored`, client README "Scoped desktop login").
- Discussed approach (verify, improve or argue against it with evidence): keep a short-lived access token and add a long-lived refresh credential issued at device approval, rotated on every use with reuse detection that revokes the device's chain, bound to the device proof the flow already uses, revocable by sign-out and by admin; stored only in OS secure storage; silent renewal in the client.
- The desktop app, a future background helper process and a future `leorna` CLI must be able to share one saved sign-in, and only one may renew at a time (rotation races would revoke the chain). Plan for that (e.g. cross-process lock or a server grace window) even though the other processes come in later stories.
- Admins should be able to see and revoke signed-in computers, if it fits this story's size; otherwise propose it as a follow-up card.
- Scope check: the client token scope is `bundle:read usage:write`; check which scopes the context endpoints need now and whether this story should change scope (probably not; say so).

## Repos and bases

- **leorna-client:** Justin chose to build on Yan's UI redesign, draft PR #55. Base = local branch `feat/context-autoswitch` at `b9e5933` (= `origin/feat/client-user-friendly-ui-20261216`, which contains `main` `df3d620`). It has no upstream on purpose. Propose the story branch `feat/1k5ntzu0b0k-persistent-sign-in` from it; note in the plan what happens if PR 55 changes or merges first.
- **leorna-control-plane:** base = `main` (`0494fca` at the time of this brief; re-check GitHub). Story branch `feat/1k5ntzu0b0k-persistent-sign-in`.
- OpenAPI is the only link between the repos (`contracts/control-plane.openapi.yaml` and the client's copy `api/control-plane.openapi.yaml`). Plan the contract change, migrations (with rollback/renumber notes), tenant isolation tests and the client's regenerated API.

## Output

Write `~/.hermes/plans/leorna/1k5ntzu0b0k-persistent-sign-in.md` with: questions for Justin at the top (with your ⭐ recommended answer each), playback, current behaviour with file:line evidence, design, numbered proposed ACs each with one named test, tasks per repo in build order, migrations and contract changes, security notes (threats: stolen refresh token, reuse, cross-tenant, sign-out while offline, admin removal), Windows/macOS/Linux secure-storage caveats, risks, assumptions, follow-ups. Complete enough that a fresh builder builds it without redesigning. Plain English for Justin (non-native English reader): short sentences.

Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions, and the plan path.

## Rules

- Read-only except the plan file. Search the main checkouts with `git grep` (a recursive grep reads sibling worktrees). Read branches with `git show <ref>:<path>`; don't check out branches in the shared main checkouts.
- **Memory (Windows desktop):** a command that dies with SIGTERM, exit 143/137 or "Killed" may be an earlyoom kill. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result, and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.
- **skill_lessons:** list reusable lessons (a gotcha, an approach that worked after one failed, a skill step that was wrong or missing) as `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory yourself. `enforce` is `none` or a one-line proposal for a check (kind, what it checks, where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`
