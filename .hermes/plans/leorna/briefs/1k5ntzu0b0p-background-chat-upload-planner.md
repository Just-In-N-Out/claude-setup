# Brief: PLANNER — 1k5ntzu0b0p background chat upload (Full pipeline)

**Role:** planner. You write a plan only: no code, no branches, no commits, no pushes, no ClickUp writes. **Model:** Fable 5.2, effort high.

**Skills to load, in order:** `leorna` (do its Step 1 context load; as a planner you fetch GitHub `main` and record SHAs but do not fast-forward the shared main checkouts), `engineering-best-practices`, `implementation-planning`, plus `security-best-practices`, `privacy-compliance-guard`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations`.

## The story

ClickUp card **1k5ntzu0b0p** "Coding chats upload to Leorna in the background, with secrets removed" (Sprint 13). Read it from ClickUp. It has no ACs: you write **proposed** numbered ACs (AC1, AC2…), one named test each, each with a one-line verification, and tag `(live)` only an AC that truly needs Justin's real server, the app window or his real sign-in (prefer agent-run checks against a dev control plane in a scratch HOME, as story 1 did).

Part 2 of 5 of "autonomous context switching". Background and every decision Justin made: `~/.hermes/plans/leorna/context-autoswitch-research.md` (read all of it, including "Justin's decisions", the notes and the card list). Part 1 (persistent sign-in, card 1k5ntzu0b0k) is built and in final verification; read its approved plan `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/plan-approved.md` and design on its sign-in (shared saved sign-in, file lock, renewal) rather than redoing it. Don't plan parts 3–5 (switch command, terminal hooks, upload-settings UI), but design so they can reuse this: part 5 adds the settings screens and per-folder/per-chat choices; this story needs the stored settings and the rules the helper obeys (default and what happens before part 5's UI exists).

## What Justin decided for this story

- A small background helper starts at login (no window; the desktop app need not be open), on Windows, macOS and Linux; WSL users run it inside WSL too.
- It watches Claude Code and Codex chat files and uploads only new messages, in batches every few minutes. **Cursor is out of scope.**
- Chats upload by default, but only what the user allowed (the three modes: Folders I choose / Ask me for each new folder / All new chats; per-folder switches; private chats; pause). **No chats from before installation** unless the user picks them (part 5's "Add older chats").
- **Secrets are removed on the computer before anything is uploaded** (keys, tokens, passwords, `.env` contents). Decide and justify the approach and its limits.
- Offline or server down: a local queue, uploaded later; nothing lost.
- Chats are private to the uploader until shared; a chat in a recognised project folder is filed under that project, others upload with no project.
- Server: incremental upload (today every upload re-sends the whole chat, `leorna-client/handoff/upload.go`), keep chats **1 year**, users can **delete** an uploaded chat, a **company admin switch** to turn chat upload on/off. Admins see only what is uploaded.
- Two computers continuing the same chat may split into two copies: accepted.
- Check whether `POST /v1/client/context/events` accepts the client pass's scope (`bundle:read usage:write`) or needs a scope change; say what you found with file:line.
- Justin asked about scale (a million users across companies) and said it's fine as is: note scale risks (renew limiter, AI summary cost, storage growth, everyone starting at 9am) under Risks, without adding a load-test AC.

## Repos and bases

- Story 1 is not merged yet. Propose bases on story 1's heads so this story can use the sign-in: client `feat/1k5ntzu0b0k-persistent-sign-in` (worktree `~/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in`, head `8170bb8…`, itself on Yan's draft PR #55 `b9e5933`), control plane `feat/1k5ntzu0b0k-persistent-sign-in` (head `b3c8dfd…`, on `main` `0494fca`). Re-check those heads (story 1 may still get a fix commit) and say how this story follows them. Branch `feat/1k5ntzu0b0p-background-chat-upload` in each repo.
- OpenAPI is the only link between the repos. Plan contract changes, migrations (rollback notes; story 1 took `000040`), tenant isolation, and the client's regenerated API.

## Output

Write `~/.hermes/plans/leorna/1k5ntzu0b0p-background-chat-upload.md`: questions for Justin at the top (⭐ recommended answer each), playback, current behaviour with file:line evidence, design, numbered proposed ACs each with one named test and a verification line, tasks per repo in build order (builder split), migrations and contract changes, security and privacy notes, OS caveats (start-at-login, file watching, WSL), risks (incl. scale), assumptions, follow-ups, completion contract. Complete enough that a fresh builder builds it without redesigning. Plain English for Justin (non-native English reader): short sentences.

Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions, and the plan path.

## Rules

- Read-only except the plan file. Search the main checkouts with `git grep`; read branches with `git show <ref>:<path>`; don't check out branches in shared checkouts or story worktrees. Scratch: `~/.cache/b0p-planner/` (literal).
- **Memory (Windows desktop):** SIGTERM / exit 143/137 / "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.
- **skill_lessons:** list reusable lessons as `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. `enforce` is `none` or a one-line check proposal. An empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
