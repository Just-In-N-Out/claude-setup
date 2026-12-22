# LIVE MAP brief: what is proven live, what isn't — context switching, leorna-client

**Role:** read-only analyst. Change no source, no plan, no evidence of others. Write only `/home/justin/.hermes/plans/leorna/evidence/ctxsw-live-map/map.md` and `run-list.md`. **Model:** Opus 5.6, effort high. Light work: read files; no builds, no tests, no servers, nothing on Windows.

**Why:** Justin, 2026-12-21: "from now on I want everything to be tested on a live server with live terminals and everything. I don't want fake tests or fake stuff." So each acceptance criterion needs a live proof: his own live server, the real Claude Code and Codex in a real terminal, the real Leorna window, data shaped like his (long, several days old, summarized chats). He must get an honest list.

## Read
- Each story's `plan-approved.md` and `justin-decisions.md` in `/home/justin/.hermes/plans/leorna/evidence/<id>/`: 1k5ntzu0b0k, 1k5ntzu0b0p, 1k5ntzu0b0q, 1k5ntzu0b0t, 1k5ntzu0b0u, 1k5ntzu0jjv, 1k5ntzu0jhu, 1k5ntzu0jhv, 1k5ntzu0v99, 1k5ntzu0v9x (about 113 criteria; count them yourself).
- Live evidence: each story's `live*/`, `winlive*/`, `live-first/`, `live-check*/` folders; `evidence/ctxsw-batch1/winlive/`; the real-window and real-use runs under `evidence/ctxsw-batch1/`; `evidence/ctxsw-live-suite-2026-12-21/` (`logs/SUMMARY.txt`, still running); `/home/justin/.hermes/plans/leorna/ctxsw-batch1-handoff.md`. The live tests' code in the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v99-wsl-continue-chat` (`TestLive…`, `LEORNA_REAL_TOOLS`) shows what they replace with a stand-in.

## `map.md`: one row per criterion
| story | AC | what he would notice (one short line) | proof so far | on which commit | what was a stand-in | gap |
Grades for "proof so far", worst honest one wins:
- **LIVE-APP:** done in the real Windows window or a real terminal with the real tools and his server.
- **LIVE-SERVER:** a real run against his server, but the tool, the window or the terminal was a stand-in (say which). Open the test's code before giving this grade: a `TestLive…` name proves nothing by itself.
- **LOCAL-REAL:** the real program with a local test server.
- **STAND-IN ONLY:** no live proof.
- Data: note where only short made-up chats were used and a long or summarized one could behave differently.
- A proof on an older commit counts only if the code it covers hasn't changed since (`git diff` the files). Say so where it has.

## `run-list.md`: what must still be run live, on the joined head
Group the gaps into as few runs as possible, in the order to do them. Per run: which criteria it proves; the exact steps as a person would do them; Windows folder, Ubuntu folder or both; which chat (a copy of the real one, or made up and how long); what to compare; what must be backed up and put back; **what needs Justin's OK or his hands**; and which other live check it can't share the server or the screen with. Include the five routes already promised (terminal switch, usage-limit offer, Continue, Share, Import) from a Windows and an Ubuntu folder. Then a separate list: **can't be staged live safely**, with the reason and the best proof there is.

## Rules
Never open or quote the text of his chats, his pictures in `private/`, `backup/` or `show-run/`; never write a server address, tenant id, token, email or computer name. Never run `claude` or `codex`. Never push or post. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; empty is normal.

## Return
`{totals per grade, per story one line, the 10 gaps most likely to hurt him, runs[] (one line each), needs_justin[], cannot_be_live[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
