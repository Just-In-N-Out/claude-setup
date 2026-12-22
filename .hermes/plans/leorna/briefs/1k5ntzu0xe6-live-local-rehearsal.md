# LIVE CHECKER brief: the server update of 1k5ntzu0xe6, rehearsed on a local server with real databases

**Role:** fresh live checker, report only: change no source, commit nothing. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/` unless they start with `~`.
**Why:** Justin's own server is updated next from `249e35d` to `4e90e86dbf6c9fb5139be25d767661e2cb631b28`, and he asked: "Just make sure we don't ruin anything or like destroy any server or anything". This run proves on this PC, with the real server program and real PostgreSQL, ClickHouse and MongoDB, that the update does what the card says and touches nothing else, and that going back works. **His own server, and every other server, is off limits in this run:** no request to it, don't open `server.env`.

## Set up
- Both server programs built from your own shared clones of `~/Leorna/leorna-control-plane` (clean vcs stamp): `249e35df0cc9fa17e4ac785d1b9f403905632bdb` and `4e90e86dbf6c9fb5139be25d767661e2cb631b28`. Run each as the real program (`cmd/control-plane`, dev mode, on 127.0.0.1), not as a test handler, against one set of databases of your own: a Postgres database in `leorna-test-pg`, a ClickHouse and a MongoDB container `xe6l-*` with the versions his server uses (`leorna-control-plane-workflow` notes and `evidence/1k5ntzu0b0k/live/install-record.md`).
- The real client: `/home/justin/.cache/lj2/x/leorna-linux-9138137` (copy it, don't touch that folder) and the client's own functions, as `evidence/ctxsw-live-joined-2/tools/` drives them, in a scratch HOME. Chats: made-up ones, and copies of the scrambled long chats the other live checker made (597 and 1,273 messages, no real words): `~/.cache/lj2/`, copy only, never write there. Two companies and at least three people, so that "only the right one" can be seen.
- The admin pages in headless Chrome for the pictures. Nothing on Windows, no window: a live run uses Justin's screen.

## Do, in this order
1. **On the old version:** background uploads, five shares of long chats, two of them taken back, one chat shared twice, a share by a person who is then removed, a Share that fails because of the cut (first part; also try the END part, nobody has seen that one live), a teammate's import. Write down exact counts and a fingerprint of every chat, upload and share in all three databases.
2. **Backup and update as his server gets it:** take a full copy of the databases (`pg_dump` and so on), read it back into a second database and compare; stop the old program; start the new one on the same databases. Health and readiness before and after.
3. **Right after the update:** the same counts and fingerprints. Nothing may differ.
4. **`evidence/1k5ntzu0xe6/builder/live-steps.md` parts D, D2 and E** on this local server, word for word, criteria 1 to 5 and 7 to 9, also E's broken-database cases. Follow the text as the agent on his server will: every place where it is unclear, wrong or impossible is a finding.
5. **The first night after the update:** run the clean-up as the program itself starts it, if you can bring its time forward without changing the code; else say how you started it. Exactly the taken-back shares go, nothing else, by fingerprint, in every company.
6. **Go back to `249e35d`** on the same databases: it starts, old chats open, a share works. Then forward again.
7. **Two at once:** two take-backs of one share, a take-back during an import, a share while its chat is still uploading.
8. **What the person sees** in the real client for each: the exact sentence.

## Output
`evidence/1k5ntzu0xe6/live-local/`: `report.md`, `counts-before.json`, `counts-after.json`, logs without tokens, and one picture per criterion (nothing drawn on it; no user or computer name, address, token, tenant id or email). Return `{status, steps[{n, result, evidence}], ac_status[{ac, result}], differences[], live_steps_corrections[], findings[{severity, what, scenario, evidence}], what_justin_must_click[], minutes_for_his_server, found_else[], skill_lessons[]}`. `what_justin_must_click`: for his own server, read the install record and say in plain words which clicks only he can do (sign in, project, backup in the Scaleway console) and how long they take.
Local proof counts as live proof for criteria 3, 4 and 9 only; the others still need his server.

## Load and rules
Builds and long runs only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time; the running server and small requests need no turn. `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` for each program. Scratch `~/.cache/xe6l/`, `TMPDIR=/tmp/xe6l`; at the end stop what you started, `docker rm -fv` your containers, drop your databases, delete the scratch (it holds passwords). Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Every program gets an empty HOME of its own. Never push, post, merge, or touch the cloud, the story branch or Justin's real `~/.claude`/`~/.codex` (never run `claude` or `codex` with the real HOME). Never print tokens; no `set -x` around them.
Skills (load, say so): `leorna`, `engineering-best-practices`, `authorized-write-safety`, `privacy-compliance-guard`, `backend-data-migrations`; read `live-acceptance-setup.md`, `gates.md` and both `references/repeat-mistakes.md` files.
**skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
