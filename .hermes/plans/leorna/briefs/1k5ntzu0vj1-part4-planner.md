# Planner brief: small fixes part 4 (card 1k5ntzu0vj1), the rest of the known small bugs, Mini pipeline

**Role:** planner, fresh. You write a plan, no code. Paths under `/home/justin/.hermes/plans/leorna/`. Plan file: `1k5ntzu0vj1-part4-small-bugs.md`.
**Base:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined`, branch `feat/1k5ntzu13x7-mac-joined`, head `893049328d96e048e0b452be4d9fe147ed6aa3ae` (code head `503f4d3`, then two commits of the review guide for the CTO; it is on GitHub, no PR). Read only for you, short read-only probes in a clone of your own under `~/.cache/p4p/` are fine. Never bring in main, never rebase. Nothing under `.github/`. Never `sync.sh`.

## His words
2026-12-28, after the list of small bugs and open work and the question "Should I fix both privacy bugs now, on this PC only": **"Okay, can you spin up an agent to continue doing the rest of it"**. So the known small bugs are to be fixed, in one small new version.

## To fix
**Privacy:**
1. **R1-1** (`evidence/1k5ntzu0vj1/part3/review-1/review.json`): `leorna private` in a Claude Code tab takes the ONE later Codex chat of a tab whose hook was never trusted. What he was told and wants: "Leorna shows both chats and you pick the right one. Pressing Enter picks nothing."
2. **The clean-up of the background round** (`chatupload/runner.go:251`, `:259`, `sent_before.go:13`, `:65`) runs before the checks for pause, company switch and nothing chosen: it can ask the server about ids of private chats. First prove by a probe what is sent, when. Work out why it stands there (a promise of an earlier story: a chat that was never meant to go up is taken back): which cure keeps that promise and sends no id while paused, off or not chosen, and no id of a private chat Leorna never sent? The comment at `runner.go:268` gets true.
**Small bugs:**
3. R1-2, R1-3, R1-4, R1-7, R1-8 of the same review (R1-5, R1-6: say if they are cheap, else they stay).
4. Windows notifications name "Leorna.Client" as the sender: "Leorna". What happens to entries already registered on a PC?
5. An offer window for an Ubuntu chat asks "Press Enter to close this window." twice (`chatupload/switch_offer.go:33`, `chatupload/limits/console.go:41`).
6. Two shares with the same title look alike in "Shared chat": show the date (does the server send it?).
7. Chats between 16 and 32 MB of text: the app promises 32, the server reads 16 (`leorna-control-plane` at `b712447`), and the message blames the connection. Cheapest true cure in the client: refuse before sending, with a true sentence and number. Raising the server's limit is a question to the CTO already, not this part.
8. A new app on an old server: `leorna switch` says "Your company turned chat upload off" (`chatupload/switch.go:637`): a true sentence.
9. "1 new messages" and the like, if they are still there.
Prove each by reading or a probe first; one that isn't true any more is dropped with proof. Look through `evidence/1k5ntzu0vj1/part3/follow-ups.md`, `part2/follow-ups.md`, `part1/follow-ups.md` for other everyday small bugs of the same size (at most three more; rare ones stay on the list).

## The plan
ACs numbered on from AC33, "(proposed)", each with one named test, breaks, both sides of each number, a picture, and a "Live check (agent)" line; new sentences word for word in one table, short and plain; which older ACs, approved tests and README lines change (amendments written out); which stories are judged again; which lines of `docs/context-switching-review-guide.md` change; what must be seen live (add to L1 to L5 of `part3/builder/live-steps.md`), planned against **a real Leorna server started on this PC** (his cloud test server is deleted), with what that server needs. Questions at the top with a ⭐ answer, only real ones.
**Skills (load, say so):** `leorna` (planner), `engineering-best-practices`, `implementation-planning`, `systematic-debugging`, `privacy-compliance-guard`. **Load on the PC:** at most 8 processors (`taskset -c 0-7`), probes under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, empty HOME.
## Return
`{status, plan_file, acs[], sentences[], amendments[], questions[], dropped[], judge_again[], live_again[], skill_lessons[{skill, lesson, evidence, enforce}]}`; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
