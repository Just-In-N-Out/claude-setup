# UX REVIEWER brief: can the Leorna desktop app be simpler, with fewer buttons? — leorna-client

**Role:** UX reviewer, report only. Change no source, commit nothing. **Model/effort:** Opus 5.6, high. Write only into `/home/justin/.hermes/plans/leorna/evidence/ux-review-2026-12-21/` and scratch `~/.cache/ux1/` (literal; TMPDIR `~/.cache/ux1/t`; delete it at the end).

## What Justin asked
"can you run an agent to check for me whether we can make it UI and UX friendly, less buttons and everything?" We read "it" as the Leorna desktop app (the client's window), first of all the Chats pages the context-switching stories added: uploads and "Choose chats"/"What uploads", the terminal hook card and switch, usage-limit offers, private chats, "Continue my chat". Then the rest of the window: sign-in, Sync, tools, settings. Not the server's admin console.

## Source
Head `bacd80cc82b8d5034770bae58b9d228e05a2add4`, in your own `git clone --shared` of `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1` under your scratch (a fixer is writing in that worktree: read nothing uncommitted there, and never write to it).

## How to look
- **See the real pages, don't judge from code alone.** Start from the pictures of the running app: `evidence/ctxsw-batch1/live/walk/`, `evidence/1k5ntzu0jjv/live/`, `1k5ntzu0jhu/live/`, `1k5ntzu0jhv/live/`, `1k5ntzu0b0*/live/`. For a state they don't show, open the app's page in Chrome with a made-up bridge, the way the `desktop/` Chrome tests do, with made-up names and folders. Check normal and narrow window widths, and light and dark if the app has both.
- **Count, per page and per state:** buttons, links and switches; words on screen; how many questions the user is asked before the thing they came for happens; how many places set the same thing.
- **Walk these jobs as a new engineer who knows nothing about Leorna**, and write each step down: sign in and get tools synced; let chats upload; keep one chat private; choose which folders upload; switch a chat to the other tool; answer a usage-limit offer; turn the terminal hook on, then off; find out why a chat didn't upload.
- **Ask of every control:** who needs it, how often, and what breaks if it goes? Can a good default, a single switch, a menu or an "undo" replace it? Is the label plain words? Are two controls the same thing?

## Limits
- **Keep the safety promises.** Nothing uploads without the user's choice, secrets are removed, a private chat stays private, the terminal hook writes a settings file only after a yes, and a refused file is explained. A proposal that removes a question must say how that promise still holds.
- **Check the approved ACs** (`evidence/<id>/plan-approved.md` for 1k5ntzu0b0k, b0p, b0q, b0t, b0u, 0jjv, 0jhu, 0jhv): name every AC a proposal would change, by story and number.
- Accessibility: keyboard order, focus, contrast, names of controls, for the pages you change.

## Output
1. `report.md`, in plain words for a reader who isn't a designer:
   - one-paragraph answer: can it be simpler, and what is the biggest win;
   - a table of pages: controls now → controls after, words now → after;
   - the proposals, ranked by how much they help against how big they are (S, M, L), at most 10. Each says what the user sees today, what changes, why, which ACs it touches, which files, and any risk;
   - what is already good and should stay;
   - what is broken or confusing (real bugs apart from taste, with steps to see them).
2. **Before and after pictures for the top 3 to 5 proposals:** `before-<n>.png` (the real page) and `after-<n>.png` (a mock-up in the app's own styles, from a scratch HTML copy), at the same size. Look at each one yourself before you finish.
3. Pictures show only the page and made-up data: no email, server address, tenant id, computer name, user-name path or token, and no notes or labels drawn on them. Crop or remake any that do.

## Skills (load all, and say so)
`leorna` (skip its Step 1 context load), `ux-frontend-workbench`, `design:design-critique`, `design:ux-copy`, `frontend-accessibility-audit`.

## Rules
Never push, post, or write to ClickUp. Never touch the live server, Justin's real `~/.claude`/`~/.codex`, his sign-in, or Leorna's real Windows places; never run `claude`, `codex` or a release build of the app. A fixer runs heavy tests on this computer: run nothing heavy, one Chrome at a time, no database containers. Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{status, answer (3 sentences), top_proposals[{n, title, size, controls_before, controls_after, acs_touched, before, after}], bugs[], found_else[], files[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
