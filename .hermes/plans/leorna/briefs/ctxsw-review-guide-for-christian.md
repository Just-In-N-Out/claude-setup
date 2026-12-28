# Brief: the review guide for Christian and his agent (one markdown file)

**Role:** writer, fresh. You write ONE file and commit it; no code change, no push, no post. Paths under `/home/justin/.hermes/plans/leorna/` unless full.
**His words (2026-12-28):** "We're going to push this entire branch on GitHub so Christian can review it. For Christian, create a markdown file for his agent, which goes over the design decisions, the design architecture, some assumptions that we made, some limitations … Anything for Christian's agent that he should know, as he is the CTO of Leorna, so him and his agent can review it and check out everything. And in the markdown file you should state what we're still working on and what we still have, small fixes and small bugs that we still need to work on."
**Reader:** an AI agent with the repo open that has seen none of our notes, and a CTO who reads the first screen. They must be able to check every claim.

## File
`docs/context-switching-review-guide.md` in the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined` (branch `feat/1k5ntzu13x7-mac-joined`, code head `503f4d371929b2dbad9b301578e84684b9a75cfc`, already on GitHub). One commit `docs(1k5ntzu0vj1): a guide for reviewing context switching`, git's own author, no AI line. Copy to `ctxsw-review-guide.md` in the plans folder.

## Contents, in this order
1. **First screen:** what it is in three sentences; state in one line per point (built, reviewed, seen live on `4a2bbfb`, small fixes on top reviewed but not yet verified by a second pair and not seen live; Mac paused; no PR yet); what we ask of the reviewer; where to start reading (5 to 8 files, in order).
2. **Scope:** the 16 stories as a table (title, what it does, main package, status). Card ids are fine here.
3. **Architecture:** the parts (terminal command, app, helper, hook in the tools' settings, notes file, server endpoints, storage), a mermaid flow for switch, for background upload, for share/import/take back; which data lies where (this PC, server: which database, how long), which way each goes and what protects it (HTTPS, sign-in, secrets removed before sending).
4. **Design decisions:** each with the choice, why, what we turned down, and where in the code. At least: a new chat file in the other tool's own format instead of a summary; text only, no tool steps or pictures; through the server and not straight across; never write into a chat Codex made; how a switch back finds the same chat; how the chat of a terminal is known and when it asks; the hook and trust; ask-first upload choices, folder rules, private; removal of secrets by shape; offers at a usage limit; Windows program serving Ubuntu through the share; take-back deletes the server copy; size limits; sign-in sessions that renew.
5. **Assumptions:** what we take for true about Claude Code's and Codex's undocumented file formats and hooks (which versions tested: read them from the evidence), Windows/WSL, the server, the company's setup. What breaks if one is wrong, and which test would show it.
6. **Security and privacy:** who can read what, stated straight; what we'd like to have looked at hardest.
7. **Limitations:** the ones that matter to a person first, from `evidence/ctxsw-final/known-limits/LIMITS.md` (say which are cured by `503f4d3`: B3's reminder, B4's sentence, part of B16), shortened, all of (a), (b) and (d) named, (c) as a short list.
8. **What is still open,** as a table (what, how bad, state): 
   - to decide by Justin: `leorna private` with one later Codex chat of a tab whose hook isn't trusted takes it without asking (review finding R1-1);
   - found and not fixed: the other findings of `evidence/1k5ntzu0vj1/part3/review-1/review.json`, the live run's cosmetic finds, the follow-ups in `evidence/*/follow-ups.md` and `evidence/*/*/follow-ups.md` that a user or reviewer would care about (grouped, deduplicated, cured ones left out: check in the code);
   - still to do: independent verification and a short live check of the last nine commits; the Mac (nothing run on a real Mac); a real usage limit; Codex 0.180.0 (tested with 0.179.0); steps a person must do (sign out and in with a code); GitHub's 20-minute job limit against about 22 minutes for `make check` at its size (proposal: two jobs; not changed); the points of 9.
9. **How the two repos fit together, and what a merge needs:** server work is on `feat/1k5ntzu0xe6-revoke-deletes-copy` in `leorna-control-plane`, head `b712447`, **not pushed yet** (say so; "main" corrects the line if that changes). It is 34 commits behind main, conflicts in 4 files, and **main has a migration 000040 of its own while ours are 000040 and 000041: ours must be renumbered**. The client branch contains `b9e5933`, which isn't on main: find out which open PR it belongs to (#55?) and say what that means for the order. Which goes first, what an older client or server does with the newer other side. Check all of this yourself with read-only git and `gh`.
10. **How to check it:** commands for build, tests (fast, whole, single criteria), how to run it against a server on one's own computer, how tests with the real tools are kept off the internet and off real chats; test counts and what is NOT covered by automated tests.
11. **Questions for Christian:** decisions where his view would change something (at most 6).

## Rules
- Every technical claim is checked in the code of `503f4d3` or `b712447` and carries `path` or `path:line`; test names are real. What only comes from our notes is marked as such. No praise, no numbers without a source, no promise of dates.
- Our evidence folders aren't on GitHub: name no local path, no "see evidence/…"; put the fact into the text.
- **Not in the file:** server address, tenant or project ids, emails, user folders, PC name, tokens, the live server's state beyond "a test server, since deleted", other people's names except Christian and Justin, how many AI agents worked on it, anything about videos. A weakness is described so that a reviewer can judge it; the repo is private to the company.
- Plain English, short sentences, tables where they help. Aim for a file that an agent reads in one go: at most about 700 lines.
- Light load: reading, git and `gh` reads only; no test runs beyond listing tests. Don't run `sync.sh`, don't edit skills or memory.
**Skills (load, say so):** `leorna`, `engineering-best-practices`, `reverse-engineer-architecture`, `privacy-compliance-guard`, `git-commit-rules`.
## Return
`{status, commit, file, lines, claims_from_notes_only[], open_items[{what, how_bad, state}], things_main_should_know[], skill_lessons[{skill, lesson, evidence, enforce}]}`; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
