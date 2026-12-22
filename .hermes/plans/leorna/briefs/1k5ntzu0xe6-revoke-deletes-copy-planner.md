# Brief: PLANNER — 1k5ntzu0xe6 "Taking back a shared chat also deletes the copy" (Full pipeline)

**Role:** planner. A plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Opus 5.6, effort high. Full, because it deletes stored data.
**Skills, in order:** `leorna` (its Step 1 context load; record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, `systematic-debugging`, `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations`, `privacy-compliance-guard`.

ClickUp card **1k5ntzu0xe6** (Sprint 13, no acceptance criteria). Justin, 2026-12-22: "Yeah go" to the card, "Yeah build them" to building it. He approves the plan with "go" before the build.

## What is known (check it yourself)
- Share uploads a separate copy of the chat under a random id (`handoff/share.go` in leorna-client).
- Taking the share back (`RevokeHandoffTeamChat` in `desktop/handoff.go`, `handoff.RevokeShare`) only sets `revoked_at` (`internal/store/postgres/context_shares.go`, `RevokeShare`, read at control-plane `249e35d`). The copy stays, and the app can't delete it. Seen live on 2026-12-22: two such copies stayed on Justin's own server.

## What the plan must settle
1. **What a copy is made of:** every place it is stored (Postgres rows, ClickHouse, MongoDB, summaries, search or memory data, files), and what the existing chat delete ("Delete from Leorna", `leorna delete`) already removes. Reuse that way if it is complete; say what it misses.
2. **What is deleted and when:** in the same request or after it; what happens when one store fails halfway; retry; the audit record stays. The owner's own chat is never touched, also when a share points at the original and not at a copy (older shares?): prove which cases exist.
3. **A teammate:** one who already imported keeps their own chat; one who is importing right now gets a clear answer. Who may take back: the rules in `RevokeShare` stay.
4. **Shares taken back before this fix:** clean them up once, or leave them until the yearly limit. ⭐ one, with the risk. Shares whose project or owner was deleted.
5. **What the app says:** after taking back, and when the delete failed. Small text change in the client or none.
6. **Contract:** does the OpenAPI change? An older client against the new server, and a new client against an older server.
7. **Where it is built and proven:** repo, base and order. The client's context-switching branches stack and never take in `main`; the control plane has no story branch open for this work (its server runs `249e35d`). Say which base each part takes and why, and how it is proven **live** on Justin's own server (Justin's rule: only live counts), including who updates that server.

## Output
`~/.hermes/plans/leorna/1k5ntzu0xe6-revoke-deletes-copy.md`: questions at the top (few, each with a ⭐), playback, a "Real use:" line, what happens today with file:line evidence, design, **proposed** numbered criteria (few and sharp; each with one named test, its mutants, a verification line and a live check), tasks in build order, security and privacy, migration and rollback notes, risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader). Small is better: say what you leave out.
Return: the criteria in one line each, the questions with your ⭐, base and order, size, plan path.

## Rules
- Read only, light: no builds of a whole repo, no containers, no live server. Read code with `git show <sha>:<path>` and `git grep <pattern> <sha>`; other agents work in the client's worktrees. Leave the control plane's untracked files alone. Fetch `main` only as the `leorna` skill says.
- Never write a server address, tenant id, token or email anywhere.
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
