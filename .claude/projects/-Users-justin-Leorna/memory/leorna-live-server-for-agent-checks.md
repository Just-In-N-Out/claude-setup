---
name: leorna-live-server-for-agent-checks
description: From Sprint 12 (2026-12-09) Justin plans a live Leorna server of his own so agents check their changes live; rules carried over from the Sprint 11 hunt
metadata:
  node_type: memory
  type: project
  originSessionId: f787f966-0a4a-44d1-9c65-c94c3179caa5
  modified: 2026-12-09T20:51:16.956Z
---

Justin (2026-12-09) plans to spin up a **live server** for Sprint 12 polish work ([Polish: Install, first-run & Org](https://app.clickup.com/t/1k5ntztwv91)) so agents check the changes they make on a real install, not only in tests. Not running yet as of 2026-12-09.

Rules that held on the Sprint 11 hunt (1k5ntztwv8w, server in his own Scaleway project Justin-Test, deleted 2026-12-07) and apply again:
- His own fresh project, never the shared team DEV server or anyone else's.
- "I am not going to run anything, you do the running": agents run the installer and the walks; Justin only signs in to Scaleway and picks the project.
- Agents never delete cloud resources: Justin clicks every delete, then checks leftovers (MongoDB, ClickHouse and the IAM apps survive "Delete instance"; see bug [Launcher teardown leaves IAM apps, API keys and policies behind](https://app.clickup.com/t/1k5ntztyx6q)).
- The server's address and tenant id live only in a mode-600 file under `~/.hermes/plans/leorna/evidence/<card id>/live/` and never appear in chat, ClickUp, commits, images or team messages.
- Install gotchas: `own-control-plane-install.md` in the leorna-client memory folder.

**Every story, every check (Justin, 2026-12-18):** "for every check we do a live server … the bot or agent goes in and clicks live." Local named tests stay as the gates; on top, each story's build is installed on his own live server (local image mode, the reviewed candidate) and an agent clicks each AC through live in a real browser, plus one whole-app walk ([[live-click-through-agents]]). Planners write a "Live check (agent)" line per AC.

**Live from the start, with real-shaped data (Justin, 2026-12-21):** "I need the context switching to work from the get-go… we weren't performing live checks and running it live, the agents should start doing that." Live checks had run, but only at the end and only with short made-up chats, so his first real switch (5-day, summarized chat) failed. Now a first live run happens right after the builder, before review 1, with data shaped like his (`ac-verification.md`, "First live run").

**How to apply:** when he says the server is up, give each verifier/auditor brief the live checks the planner wrote ([[leorna-pi3-cards-planner-writes-acs]]). A live check that needs his hands is a `(live)` AC.

**Gotchas from story 2's live check (2026-12-19):** the client live drivers read `LEORNA_LIVE_SERVER_FILE` whole as the company address, so pass a mode-600 file holding only the address, never the KEY=VALUE `server.env`. On a server installed with a cloud directory, Dev Admin (the demo sign-in) can't be added to a team (the member picker lists only directory people), so a live check needing "a project the demo person can open" can't run on a fresh server: planners say where that project comes from or keep the driver free of it.

**Copy of a real chat:** give it a new session id before it is uploaded (only the top-level `sessionId`/`session_id`/`cwd`). The demo sign-in is the same person as his own uploads and the server keys a chat by that id, so an unchanged copy overwrites his stored chat and the clean-up delete removes it. Pick a new UUID whose sha256 starts with the same 4 hex digits as the old id's: Claude Code hides a `<pasted_content>` tag only when its id is those 4 digits, so any other id shows raw tags (about 65,000 tries, instant; `evidence/1k5ntzu0v9x/live-first/tools/mkcopy.py`). Count the chats before and after (real-use run, 2026-12-21: 123 → 144 → 123).

**The normal runs skip the real tests (Justin, 2026-12-21: "run the real server and everything to double-check… the agents go in, they click live tests on the live windows"):** the client suite skips about 50 `TestLive…` tests (they need `LEORNA_LIVE_SERVER_FILE`) and 3 `LEORNA_REAL_TOOLS=1` tests, so a green `make check` or e2e says nothing about them. On each final or combined head an agent runs all of them against his own live server, plus the main path clicked in the real Windows window. Tests that switch something for the whole company run last, when no other live check is going. Brief to reuse: `~/.hermes/plans/leorna/briefs/ctxsw-live-suite-2026-12-21.md`.

**Live is the standard (Justin, 2026-12-21: "from now on I want everything to be tested on a live server with live terminals and everything. I don't want fake tests or fake stuff"):** an AC counts as proven only by a live run (his own server, real Claude Code and Codex in real terminals, the real Leorna window, real-shaped data).
**Why:** green automated tests hid two bugs that only live runs found: his long chat was cut, and the real app lost the refusal sentence.
**How to apply:** automated tests stay as a fast guard, but never report "it works" from them; say per AC what was proven live and what wasn't, and why (`ac-verification.md`, "Live is the proof").
