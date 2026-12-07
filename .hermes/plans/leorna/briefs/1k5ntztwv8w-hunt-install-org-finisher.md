# FINISHER brief (pipeline step 7): Hunt: Install, first-run & Org (ClickUp 1k5ntztwv8w)

**Role:** FINISHER for Leorna story "1k5ntztwv8w-hunt-install-org". Pipeline: Full. Model: Opus 5.5, effort high. You are a fresh agent. You do the plan's task **H1** (hand-over and records, the filled teardown list, the installer reopened so Justin can delete the server) and stop. You never push, never post to ClickUp, never delete anything in the cloud.

## Where things are

- **Approved plan, amended (read it whole first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztwv8w/plan-approved.md`. Yours: "What only Justin does", task H1, "Evidence and images", "Docs & records", "Other things found", "Amendment 1 after approval" (the closing comment must carry its sentence), the install sections and "What agents may do on the hunt's server".
- **State:** `ac-check.sh` on head `f64289434d2e3f9cf67f651e50fdb02a74f0ee22` of the local-only hunt repo `/home/justin/Leorna/1k5ntztwv8w-hunt` says `READY FOR THE USER: 4 of 6 ACs proven; live ACs owed to the user: AC4 AC6` (`evidence/1k5ntztwv8w/ac-check-2.txt`). Reviews clean (`review-3/`). 29 findings are filed in ClickUp (ids in `findings/F-*.json` and `evidence/1k5ntztwv8w/filer/handback.md`); one baseline comment is on the card.
- **Evidence folder:** `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/`: `verifier/` and `auditor/` (each with `ac.json` and the four AC images), `follow-ups.md`, `justin-j1.json`, `justin-ac1.json`, `builder/handback.md`, `fixer-1/handback.md`, `filer/handback.md`, `review-*/`, `live/server-address.txt` (mode 600: never print it, never copy it anywhere).
- **Install record:** `~/.hermes/plans/leorna/1k5ntztwv8w-install-sheet.md`. **Builder's scratch, kept for you:** `~/.cache/1k5n-b/` (`win`: the installer exe used for the hunt; `x`: its start scripts; `driver`).

## Skills to load first, in this order (say so in your first steps)

1. `leorna` (its hand-over, evidence and server rules; nothing is pushed, there is no PR in this story)
2. `engineering-best-practices`
3. `receiving-code-review`
4. `git-commit-rules`
5. Read `~/.hermes/skills/productivity/clickup-operations/SKILL.md` (a Hermes skill: open it with Read).

Read the notes `live-server-testing.md` and `own-control-plane-install.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/` (server rules, the teardown order, what Delete instance has left behind before).

## Acceptance criteria (state for the hand-over)

- AC1 accepted (walks and filing; one screen covered by the stand-in of Amendment 1). AC2 accepted (rotation walk filed). AC3 accepted (baseline comment). AC5 accepted (nothing fixed, Justin's decision).
- **AC4 (live): the sprint-review demo, owed by Justin.** **AC6 (proposed) (live): the hunt's server deleted, owed by Justin**: he clicks every delete and says "server deleted"; the main session then saves `live/teardown.json`.

## H1, part 1: records (no window opens in this part)

Write into `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/handover/` (create it):

1. **`closing-comment.md`: the card's closing comment, as a draft. Not posted.** Justin posts with "post", later. Format as the `leorna` skill's ClickUp evidence rules and the plan's "Docs & records" say: WHAT WAS DONE / WHAT WAS VERIFIED with one line per criterion, which server was walked (in words, never an address), that nothing was fixed, what was not walked and why, the images, what is still owed (the demo, the server delete until done). It must carry Amendment 1's sentence in plain words: the progress page of the real install was not pictured because the PC turned off, and the install's own log and the same page on a simulated cloud stand in for it. Give the true counts, counted by you from `findings/F-*.json`: 29 filed (16 bugs, 13 ideas); Install, first-run & Org 20 (12 bugs, 8 ideas) to Justin; Content & packs 9 (4 bugs, 5 ideas) to Zayd; 6 duplicates not refiled (4 of Yan's, 2 of Zayd's); 1 dropped by review. If your count differs, yours wins and you say so. Short and plain; no status change is ever asked for.
2. **`images.md`: the image list** for that comment, by the plan's "Evidence and images" table: which file from `verifier/` (or `auditor/`) proves which criterion. Open each image you list (tall ones in bands of at most 1,300 px; this desktop has no PIL or ImageMagick: headless Chrome clips or a short stdlib-Python PNG script): no banner, label, SHA or note drawn on it, no server address, URL bar, tenant id, workspace handle, token or email. Don't edit an image; if one is unfit, say so.
3. **`team-note.md`: a short note for the team** (what the hunt covered, the counts, who owns what, where the click baseline is, what was not covered). Draft only.
4. **`follow-ups.md` already exists in the evidence folder:** read it and add nothing to it; in your report, group what is open for Justin: the three cosmetic points in the filed items (auto-links in three descriptions, the indented lines in the 13 ideas, four items without a Related line to Zayd's neighbours), the 24-minute rotation walk, and the checker's blind spots.

Outside that folder:

5. **Teardown list:** fill the teardown section of `~/.hermes/plans/leorna/1k5ntztwv8w-install-sheet.md`: every resource the install created in project Justin-Test, by kind and name as the install logs give it (registry namespace, serverless container and its namespace, PostgreSQL, MongoDB, ClickHouse, the four API keys and whatever application or policy each sits on), what Delete instance is expected to remove, and what has survived it before (MongoDB, ClickHouse, API keys) and must be checked by hand in the Scaleway console afterwards, in the order to check. No secret, key id, address or tenant id in it. **Do not commit anything in the hunt repo**: its head is the accepted head and stays there; if `install/record.md` in the repo now differs from the sheet, say so in your report and leave it.
6. **Hand-off note:** write `~/.hermes/plans/leorna/1k5ntztwv8w-handoff.md`: the hunt repo head, that the server is still up (project Justin-Test, installed 2026-12-07, costs money daily), what is filed, what Justin owes (delete, "server deleted"; the demo; "post" for the closing comment), and where everything is.
7. **`~/.hermes/plans/leorna/found-else.md`:** append the items of the plan's "Other things found" section and the agents' `found_else` from the hand-backs that are about Leorna itself and not this story's records (one line each, dated, with where it was seen). Read the file first if it exists; add, never rewrite.
8. **Shared Leorna notes:** you may add a dated story-status line and a "Start here" entry for this story to `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/leorna-workflow.md` (the `leorna` skill keeps story state there; re-read the file right before writing, other sessions share it). Don't touch any skill file; the rule "never edit skills or memory yourself" below is about skill lessons.

## H1, part 2: the installer, reopened for Justin's delete (do this last)

- The main session has told Justin a window will open. Start the installer the way the install sheet and `~/.cache/1k5n-b/x` record (from Ubuntu through `powershell.exe`, the same exe in `~/.cache/1k5n-b/win`, on the hunt's own Windows folder), so it opens on the hunt's finished install.
- **Check, without clicking anything that changes state:** the page says "Leorna is installed" (or the installed page), names the hunt's project (Justin-Test), and shows the Delete instance box. Read the page from a second browser connection as the builder did if that is how it was done; never read the installer browser profile's storage, never look at, log or store a credential or token, and never put the server's address in a file, message or report.
- **You never type `delete`, never click Delete instance, never click anything on that page.** If the installer asks for a Scaleway sign-in or a project choice first, stop there and report exactly what the window shows: Justin does that himself. If it opens on anything but the hunt's install, or names another project, close nothing, click nothing, and report.
- Leave the window open for Justin and report what it shows. Don't wait for his click: your job ends when the window is ready.

## Rules

- ClickUp: read-only. Nothing is posted, edited or status-changed. Git: nothing pushed, no PR, no commit in the hunt repo or in `~/Leorna/leorna-control-plane` / `~/Leorna/leorna-client`. Never contact the shared team DEV server or anyone else's server. On the hunt's server itself you do nothing.
- Scratch, if you need any: your own new folder `~/.cache/1k5n-fin/`; remove it by its literal absolute path when done. Don't remove `~/.cache/1k5n-b/` (the installer in it is needed until the delete is done).
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill, not a result. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first and say so if it was.
- You cannot start other agents. No prose report file besides the drafts named above: return the report as text.
- **Skill lessons:** if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill file or lesson yourself: list it in `skill_lessons[{skill, lesson, evidence, enforce}]`, naming the skill (or `memory` for a fact). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind: Claude Code hook, git hook, test, lint, script; what it checks; where it runs). An empty list is the normal answer. That rule covers skills and lessons only: the dated story-status line in `leorna-workflow.md` (point 8) is allowed. End your report with `MAIN SESSION: check and save these skill_lessons now.`

## Report back (plain words)

`{status: handed-over | stopped, stop_reason, files_written[], closing_comment: the draft's text, images[], teardown_list: the list as written, installer_window: {open, what_it_shows, project_named, delete_box_shown, anything_asked_of_justin}, repo_record_differs, owed_by_justin[], open_for_justin[], found_else[], defect_loop_skills[], skill_lessons[]}`. Never include the server address.
