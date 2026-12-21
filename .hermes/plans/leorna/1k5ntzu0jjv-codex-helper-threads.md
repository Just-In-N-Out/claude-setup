# Codex helper threads are not chats — 1k5ntzu0jjv

Card: [Codex's background helper threads are not treated as chats](https://app.clickup.com/t/1k5ntzu0jjv), Bug, Sprint 13, status "to do". Client only. **The card has no ACs. All ACs below are proposed by the planner.**

Pipeline: Full. "Plan now, build later" (Justin, 2026-12-20): the builder starts only after stories 3, 4 and 5 are accepted.

## Questions for Justin (each has a ⭐ recommended answer; "go" approves the plan, the proposed ACs and every ⭐)

**Q1. Do a helper thread's messages go to Leorna at all?**
- ⭐ **A. No. They are dropped.** A helper thread is never uploaded, never listed, never switched. Only the main chat is a chat.
- B. They upload on their own, but hidden from every list.
- C. They are folded into the main chat's pack.

Why ⭐ A:
- Story 2's approved plan already says it (Choices, item 13): "Sub-agent transcripts and archived Codex chats are not uploaded." Today's upload of Codex helper threads breaks that decision.
- Claude Code already works this way: its sub-agent files are never read (proof below).
- The main chat holds everything you typed and everything Codex answered to you. The helper thread holds only the helper's own work.
- On this desktop, 168 of your 191 Codex files are helper threads. They are 79 % of all Codex bytes (642.6 MB of 815.5 MB). A helper thread has no message from you, so each one shows as "Untitled chat".
- B needs a new "hidden" mark. `chats.db` may not change its format (an older Leorna refuses a newer file), and the server's lists would still show them without a control-plane change. C changes packs and summaries on the server. Both are bigger stories.

**Q2. What happens to helper threads that a test build already uploaded?**
- ⭐ **A. Leorna deletes those copies from Leorna by itself, once, then forgets them.** It uses the same delete as your own "Delete from Leorna". If the server cannot be reached, it tries again in the next round.
- B. Leorna only forgets them on this computer. The copies stay on the server until the company's clean-up removes them, or until someone deletes them.

Why ⭐ A: these copies were never meant to be there (Q1). The files on your disk are not touched. Note: no released build has uploaded any. Only test builds of stories 2 to 5 can have done it. If you ran such a build with "all chats" and your real Codex home, up to 168 helper threads may be on your test server. With B, criteria 6 and 7 change: no delete request is sent and the copy stays.

"Do nothing" is not offered: an older row would keep uploading the helper thread's new lines.

**Q3. Can a helper thread ever be switched, when its id is given with `--chat`?**
- ⭐ **A. Never.** `leorna switch claude --chat <helper thread id>` ends with code 1 and says: `That id is a Codex helper thread, not a chat. Leorna does not switch helper threads. Its chat is <main chat id>.` Nothing is sent.
- B. Allowed, but only when the id is given.
- C. The plain sentence "No Codex chat with that id was found on this computer."

Why ⭐ A: it is the same rule everywhere (Q1), and the sentence tells the user which id to use. With B, a helper thread would upload after all, with an empty title.

**Q4. May the verifier and the auditor run the count-only check on your real Codex home?**
- ⭐ **A. Yes.** It only reads. It prints only numbers (how many rows Leorna would record). It needs no sign-in and sends nothing. It writes into a scratch file that the test removes.
- B. No. Then the proof on real data is only my run below (base: 187 rows, fix: 19 rows).

## Status and bases

**Status:** waiting for Justin's "go". Plan only: no code, no branch, no commit, no push, no ClickUp write was made.

**One repo: leorna-client. No control-plane change, no contract (OpenAPI) change, no database change, no page change.** `chats.db` keeps its format (`storeVersion = 1`, story 5 `chatupload/store.go:34-59`). Tests that need a server use story 2's control plane, `feat/1k5ntzu0b0p-background-chat-upload` = `249e35d`.

**Heads read (2026-12-20 00:58 EST, with `git show`, `git grep` and `git log` only; nothing checked out, no worktree touched):**
- Story 2, `feat/1k5ntzu0b0p-background-chat-upload` = `55184f97162874815246de62b600b2915e5268c1`.
- Story 3, `feat/1k5ntzu0b0q-leorna-switch` = `14c64ae97dd5499d0472fd61ecff618b7129277b`.
- Story 4, `feat/1k5ntzu0b0t-switch-exact-chat` = `07caf2d483786b52dc874ecdf7afbf21e9e1387d`. It moved twice while I planned (`cb0ff91` → `d75858b` → `07caf2d`, test files only; every file I cite is unchanged). Lines named "story 4" are from this head.
- Story 5, `feat/1k5ntzu0b0u-choose-chats-upload` = `ad28b3660fbf09cf7435b27f178fbe5c7dab8eb0`. Lines named "story 5" are from this head. My prototype and my probes ran on an export of this head.
- The Codex reader is the same file in stories 2, 3, 4 and 5: `toolconnector/codex/tail.go` (blob `04a1d74`), `toolconnector/codex/chats.go` (blob `99a42d1`), `chatupload/sources/sources.go` (blob `0508d73`). `chatupload/runner.go` is the same in stories 3, 4 and 5 (blob `a48fcf6`).
- GitHub `main` = `df3d620`. It is not a base here.

**The base of this story does not exist yet.** It is story 5's final branch with the final branches of stories 3 and 4 merged in (the combine, a separate step). **The builder reads the combined head again before branching, names it, and checks every line this plan cites.** Two files will differ from my prototype's base: story 3's final `chatupload/switch_locate.go` (blob `920760f`, it adds a Windows upper/lower-case rule, 7 lines) and story 4's `chatupload/switch.go` (it asks the terminal notes first). The builder applies the changes by their anchors, not by line number. New branch: `feat/1k5ntzu0jjv-codex-helper-threads`.

**Stacking rule (Justin, 2026-12-18):** never merge `main`, never bring `main` in. If the combined branch gets a new commit, merge that branch in (a merge, never a rebase) and run the gates and every AC test again. `ac-check.sh --base` and `review-check.sh --base` take the combined head this branch started from, never `origin/main`.

## Playback

When Codex works on a chat, it can start helper threads in the background (sub-agents, reviews). Codex writes each one as its own file next to the real chats. Leorna reads every such file as a chat. So helper threads are uploaded, they can be picked as "the newest chat of this folder" by `leorna switch` and `leorna private`, and they show in the app's lists and counts as "Untitled chat". The fix: one rule in the Codex reader says "this file is a helper thread, not a chat", and every part of Leorna follows it. Claude Code already has this rule and does not change.

## Summary and size

- **One rule, in one place:** the Codex reader looks at the first line of a file. If Codex marked it as a helper thread, the reader refuses it. Upload, the lists, the counts, `leorna switch`, `leorna private` and the app's "Continue my chat" list all read through this reader, so they all follow.
- **Speed:** a helper thread is read no further than its first line, and its file is opened once per run of the program. Today the uploader reads helper threads whole (642.6 MB on this desktop).
- **Clean-up:** rows an older build recorded for helper threads are removed, and an uploaded copy is deleted from Leorna first (Q2).
- **A clear sentence** when a helper thread's id is given with `--chat` (Q3).
- Size: my prototype is a 330-line diff in 5 files (about 190 new lines of product code). Tests and fixtures: about 900 lines and 11 small fixture files. Eight criteria, none is yours to click.
- Rough time: 4 to 6 hours of builder time, gates and deliberate breaks included.

## What a helper thread is (proven with the real Codex 0.165.0 in a scratch home)

I ran the real Codex in a scratch home against a stand-in model server on this computer. It made real helper threads in five ways: from `codex exec` (fresh), from `codex exec` with the chat's history inherited, from the Codex screen, a helper of a helper, and a `codex review` run. No real sign-in, no real model, nothing left running.

Every Codex file starts with one `session_meta` line. This is what tells the two kinds apart:

| | Main chat | Helper thread |
| --- | --- | --- |
| `payload.source` | a text: `"cli"`, `"exec"`, `"vscode"` | an object with the key `subagent`: `{"subagent":{"thread_spawn":{…}}}` or `{"subagent":"review"}` |
| `payload.thread_source` | `"user"` | `"subagent"` |
| `payload.id` | the chat's id | the helper thread's own id |
| `payload.session_id` | the same id | the id of the **main chat**, also for a helper of a helper |
| `payload.parent_thread_id` | not there | the thread that started it (for a helper of a helper: the helper in between) |
| `payload.cwd`, `payload.originator` | the folder, the program | **the same as the main chat's** |
| File name and folder | `sessions/YYYY/MM/DD/rollout-<time>-<id>.jsonl` | **the same pattern, the same folder** |

More facts from the scratch runs:
- A spawned helper thread has **no message from the user**. Its task arrives as an internal record. Its answers are normal answer records (`event_msg` with `item_completed`, item type `AgentMessage`). Leorna reads these as assistant messages (story 5 `toolconnector/codex/chats.go:172-214`). So the helper thread gets an id, a folder and a start time, and an **empty title**.
- A review thread is different: it **has** a user message ("Review the current code changes…"). So it gets a title and looks like a second copy of the chat.
- A helper thread that inherited history has two `session_meta` lines. Only the first line counts.
- Codex's hooks: a main chat fires `SessionStart`. A helper thread fires `SubagentStart` and `SubagentStop`, with `session_id` = the main chat's id and `agent_id` = the helper's id. It never fires `SessionStart`.

Counts on your real Codex home (numbers only, no line was printed): 191 files. 168 are helper threads: all have both marks, all are in the same folder as their main chat, all name their main chat in `session_id`. 23 are main chats: all have `source` as text. 168 of 168 helper threads have at least one answer Leorna would keep and no user message. They belong to 8 main chats. For 4 of these 8, a helper thread changed within 10 minutes of the main chat's last change. 2 helper threads changed later than their main chat.

## Root cause

**One missing check.** The Codex reader's first-line check reads only `type`, `payload.id` and `payload.cwd` (story 5 `toolconnector/codex/tail.go:35-48`). It never looks at `source` or `thread_source`. So a helper thread passes as a chat. `AllRolloutFiles` lists every `rollout-*.jsonl` (`tail.go:130-165`), and `sources.Files` hands them all on (`chatupload/sources/sources.go:70-76`). `git grep -i 'sidechain|subagent|thread_spawn'` finds no Codex helper-thread handling in `chatupload` or `toolconnector/codex` at any of the four heads.

Everything below builds on that reader. Each line was reproduced with a probe test on the export of story 5's head: **9 of 9 probes fail on the base** (`planner/logs/probe-red-ad28b36.log`) and **all 11 pass with the prototype** (`planner/logs/probe-green-prototype.log`).

### Story 2 — upload (1k5ntzu0b0p)

- `Runner.scan` reads each new file through the reader (story 5 `chatupload/runner.go:361`), records it as a chat (`:366-367`) and uploads it (`:394`). `readTail` calls `codex.ReadTail` (`:540`).
- Probe on the base: one main chat and one helper thread → the cycle reports 2 chats, the server holds the helper thread's answer, `chats.db` records the helper thread.
- The cost: each chat may take up to 16 MiB per cycle and a cycle 64 MiB (`runner.go:46`). Helper threads are 79 % of your Codex bytes, so real chats wait behind them.
- On your real Codex home, the product's own `Discover` records **187 rows on the base and 19 with the prototype**, and reads 186.3 MB against 13.5 MB (`planner/logs/probe-realcount.log`; numbers only).
- This breaks story 2's approved choice 13.

### Story 3 — `leorna switch`, and `leorna private` in a folder (1k5ntzu0b0q)

- `folderLocator.Locate` takes the newest file whose folder matches, and lists the others that changed in the last 10 minutes (story 5 `chatupload/switch_locate.go:109-150`). `head` accepts any file with an id and a folder (`:85-92`). The title is the first user message (`:95-107`), so a helper thread has the title "".
- Probe on the base: a helper thread newer than its main chat is **picked**, with the title "", and the main chat is offered as "another chat". With no terminal to ask in, the command stops with code 3.
- `--chat <helper id>` finds the helper thread (`ByID`, `:152-167`) and prints `Switching the Codex chat "" …`.
- `leorna private` in the folder uses the same pick (story 5 `chatupload/private_here.go:35-95`, `:124-146`). Probe on the base: it prints `Marked private: Codex chat "". It is never uploaded.` and marks the **helper thread**. The main chat stays unmarked and keeps uploading. This is the worst case for the user: they believe their chat is private and it is not.

### Story 4 — the chat of this terminal (1k5ntzu0b0t)

- Story 4 never ties a helper thread to a terminal. Its hook reader accepts only `SessionStart` with no `agent_id` (story 4 `chatupload/terminals/notes.go:70-95`). Proof: I fed the hook inputs the real Codex 0.165.0 wrote (two runs) to `terminals.ParseInput`. Exactly one note per run, for the main chat. Every `SubagentStart` and `SubagentStop` was refused (`planner/logs/probe-hook-cb0ff91.log`).
- Story 4 still gets the bug through its fallback: with no note for the terminal, `terminalChats.Find` falls back to story 3's newest-of-folder pick (story 4 `chatupload/terminal_pick.go:51-91`). It skips chats with an empty title, but a review thread has a title.

### Story 5 — the window: lists, counts, "Add older chats", "Keep private" (1k5ntzu0b0u)

- Every list and count comes from the rows in `chats.db` (story 5 `chatupload/store.go:187`; `view_actions.go:105`, `:311`; `view_older.go:47`; the question "N more chats in M folders will upload." at `view.go:260`). `Discover` records every unknown file that has an id and a start time (`chatupload/discover.go:62-71`), without a sign-in.
- Probe on the base: a folder with one main chat and one helper thread shows "2 chats · 0 in Leorna", and the chat list has a row "Untitled chat".

### The app's older list — "Continue my chat"

- `Connector.Chats` and `ReadChat` use the same first-line check (story 5 `toolconnector/codex/chats.go:23-46`, `:52-74`, `:122-164`). The app's page asks for this list through `HandoffChats` (`desktop/handoff.go:136`).
- Probe on the base: the list holds the helper thread with the title "", and `ReadChat` reads it.

## Is Claude Code already safe? Yes.

- `claudecode.AllChatFiles` lists only `projects/*/<session id>.jsonl` (story 5 `toolconnector/claudecode/tail.go:108-147`). Sub-agent files live one level deeper, in `<session>/subagents/`, and are never listed.
- Lines marked `isSidechain` are left out (`toolconnector/claudecode/chats.go:195`).
- Tests already pin both (`toolconnector/claudecode/chats_test.go:126`, `:176`; `tail_test.go:35`, `:216`).
- Your real Claude Code home (numbers only): 17 chat files at the chat level, 1,206 files under `subagents/`, 0 chat files with a sidechain line.
- So nothing changes for Claude Code. The AC tests keep a Claude Code chat in their fixtures as a control.

## The same rule everywhere

- **This story:** a Codex file is a helper thread when its first line has `payload.thread_source` = `"subagent"`, or `payload.source` is an object with the key `subagent`.
- **The usage-limit card (1k5ntzu0jhv, approved):** it says "a Codex main chat only when the first line's `payload.source` is text; an object is a sub-agent". It has its own small function for it.
- The two rules agree on every file the real Codex writes (191 of 191 real files, 11 of 11 scratch files). They differ only for a first line with no `source` at all, and for an object without the key `subagent`: this story calls both a chat. There are 0 such files. This story's rule is the narrow one on purpose: the clean-up of Q2 deletes copies, so it must only match what Codex clearly marked.
- Follow-up (not in this story): the usage-limit card calls `codex.HelperThread` instead of its own check, so there is one rule in one place.

## Design

**D1. The rule lives in the reader** (`toolconnector/codex/tail.go`). New: `ErrHelperThread`, the type `firstLine` with `helper()`, and `HelperThread(path)`. `TailState.head` returns `ErrHelperThread` for a helper thread. Every consumer already treats a reader error as "not a chat", so upload, `Discover`, `Locate`, `ByID`, the window and the app's list follow without their own check. (The name `sessionMeta` is taken in `inject.go:76`, so the new type is `firstLine`.)

**D2. What stays a chat:** `source` as text (`cli`, `exec`, `vscode`, `mcp`, anything else), no `source` at all (older Codex), and Leorna's own files written by a switch (`originator` "leorna", `source` "cli", `inject.go:160`).

**D3. Stop after the first line.** For a new read, `ReadTail` reads the first line alone and returns before reading more. Today it would read on up to the budget even after a refused first line.

**D4. Refuse at any position.** For a read that resumes at a saved position (a row an older build left), `ReadTail` also checks the first line. Without this, an older row would keep uploading the helper thread's new lines (my break A proves it).

**D5. Open a helper thread's file once per run.** `chatupload`'s `readTail` remembers the paths the reader refused, in memory only. Reason, measured from a Windows program through the WSL file share on your real Codex home: listing 191 files takes 13 ms, opening each and reading its first line takes 1.6 to 2.1 s (about 9 ms a file). On local disk it is 7 ms in all. A rollout's first line never changes, so one look per run is enough. The upload round runs every 3 minutes. (`planner/logs/first-line-cost-wsl-share.log`)

**D6. Clean up older rows (Q2 ⭐ A).** At the start of a cycle, after sign-in and the back-off check, the runner looks once at each Codex row's file. For a helper thread: if it was uploaded (`NextSeq > 0`), it calls the existing `Delete` (story 5 `chatupload/status.go:94-107`: mark private, delete on the server, forget the position); "not found" counts as deleted. Then the row is removed. If a delete fails, the row stays and no more deletes are asked for in this cycle. Nothing of such a row is read or sent meanwhile (D4). A file that is a chat is looked at once per run.

**D7. `--chat` with a helper thread's id (Q3 ⭐ A).** `ByID` finds the file by its name ending `-<id>.jsonl`. When the reader refused it, `ByID` asks `codex.HelperThread` and returns a typed answer with the main chat's id. `pick` prints the sentence of Q3 and returns code 1, before anything is sent or written.

**D8. Not changed (on purpose):**
- The `usage` package still counts helper threads' tokens. They are real usage.
- `leorna delete codex <id>` and `leorna private codex <id>` take an id as before.
- Archived Codex files are still not read.
- Story 4's hook reader: it is already right. A test with the real hook inputs is added so it stays right.

### The code (from the prototype; `planner/logs/prototype-ad28b36.patch` is the whole diff and applies to story 5's head)

`toolconnector/codex/tail.go`:

```go
// ErrHelperThread says a rollout is a helper thread (a sub-agent) that
// Codex started from a chat. It is not a chat: it is never listed, read,
// uploaded or switched (story 1k5ntzu0jjv).
var ErrHelperThread = errors.New("codex: the file is a helper thread, not a chat")

// firstLine is what Leorna reads of the session_meta line every rollout
// starts with.
type firstLine struct {
	Type    string `json:"type"`
	Payload struct {
		ID           string          `json:"id"`
		SessionID    string          `json:"session_id"`
		Cwd          string          `json:"cwd"`
		Source       json.RawMessage `json:"source"`
		ThreadSource string          `json:"thread_source"`
	} `json:"payload"`
}

// helper: Codex marks a helper thread's first line with
// "source":{"subagent":…} (a spawned agent, a review) and, since 0.165,
// also with "thread_source":"subagent". A chat a person started has source
// as text ("cli", "exec", "vscode").
func (m firstLine) helper() bool {
	if m.Payload.ThreadSource == "subagent" {
		return true
	}
	var source map[string]json.RawMessage
	if json.Unmarshal(m.Payload.Source, &source) != nil {
		return false
	}
	_, ok := source["subagent"]
	return ok
}

// head reads the session_meta line every rollout starts with.
func (s *TailState) head(raw []byte) error {
	var meta firstLine
	if json.Unmarshal(bytes.TrimSpace(raw), &meta) != nil || meta.Type != "session_meta" || !chat.ValidSessionID(meta.Payload.ID) {
		return errors.New("codex: the chat does not start with session metadata")
	}
	if meta.helper() {
		return ErrHelperThread
	}
	s.SessionID, s.Cwd = meta.Payload.ID, meta.Payload.Cwd
	return nil
}

// HelperThread reads the first line of the rollout at path and reports
// whether it is a helper thread, with the id of the chat it belongs to
// ("" when the line does not name one).
func HelperThread(path string) (mainChat string, helper bool, err error) {
	file, err := os.Open(path)
	if err != nil {
		return "", false, errors.New("codex: could not open the chat")
	}
	defer func() { _ = file.Close() }()
	return helperIn(context.Background(), file)
}

// helperIn is HelperThread for an open file.
func helperIn(ctx context.Context, file *os.File) (mainChat string, helper bool, err error) {
	var meta firstLine
	_, err = chat.TailLines(ctx, file, 0, 1, func(raw []byte) { _ = json.Unmarshal(bytes.TrimSpace(raw), &meta) })
	if err != nil || meta.Type != "session_meta" {
		return "", false, errors.New("codex: could not read the chat")
	}
	if !meta.helper() {
		return "", false, nil
	}
	if main := meta.Payload.SessionID; main != meta.Payload.ID && chat.ValidSessionID(main) {
		return main, true, nil
	}
	return "", true, nil
}
```

In `ReadTail`, the resumed read (D4) and the first line alone (D3):

```go
	if state.Offset > 0 {
		head, err := chat.FirstLineSHA256(file)
		if err != nil {
			return nil, state, errors.New("codex: could not read the chat")
		}
		if info.Size() < state.Offset || head != state.HeadSHA256 {
			state = TailState{Restarted: true}
		} else if _, helper, err := helperIn(ctx, file); err == nil && helper {
			// A helper thread an older Leorna began to read as a chat.
			return nil, state, ErrHelperThread
		}
	}
	var events []toolconnectors.SessionEvent
	readErr := func(err error) ([]toolconnectors.SessionEvent, TailState, error) {
		if ctxErr := ctx.Err(); ctxErr != nil {
			return nil, state, ctxErr
		}
		return nil, state, errors.New("codex: could not read the chat")
	}
	if state.Offset == 0 {
		// The first line alone: a file that is not a chat is not read further.
		var headErr error
		seen := false
		offset, err := chat.TailLines(ctx, file, 0, 1, func(raw []byte) {
			seen = true
			restarted := state.Restarted
			state = TailState{HeadSHA256: chat.HashLine(raw), Restarted: restarted}
			headErr = state.head(raw)
		})
		if err != nil {
			return readErr(err)
		}
		if headErr != nil {
			return nil, state, headErr
		}
		if !seen {
			return nil, state, nil // no complete first line yet
		}
		state.Offset = offset
		maxBytes -= offset
		if maxBytes <= 0 {
			return events, state, nil
		}
	}
	offset, err := chat.TailLines(ctx, file, state.Offset, maxBytes, func(raw []byte) {
		if event, ok := state.apply(raw); ok {
			events = append(events, event)
		}
	})
	if err != nil {
		return readErr(err)
	}
	state.Offset = offset
	return events, state, nil
```

`chatupload/runner.go`, the memory of D5 (in `readTail`, the Codex case) and the clean-up of D6 (called in `cycle` right after the `RetryAfter` check, as `r.forgetHelperThreads(ctx, session)`; `Runner` gets the field `checked map[string]bool`):

```go
// helperThreads holds the paths of the Codex files this program has seen to
// be helper threads. A rollout's first line never changes, so such a file is
// not opened again while the program runs: through the WSL file share one
// open costs about 9 ms (story 1k5ntzu0jjv).
var helperThreads sync.Map

	case codex.ID:
		if _, seen := helperThreads.Load(path); seen {
			return tailResult{}, codex.ErrHelperThread
		}
		// … unchanged …
		events, next, err := codex.ReadTail(ctx, path, state, maxBytes)
		if err != nil {
			if errors.Is(err, codex.ErrHelperThread) {
				helperThreads.Store(path, struct{}{})
			}
			return tailResult{}, err
		}
```

```go
func (r *Runner) forgetHelperThreads(ctx context.Context, session *Session) {
	rows, err := r.Store.chatRows(ctx, session.Company)
	if err != nil {
		return
	}
	if r.checked == nil {
		r.checked = map[string]bool{}
	}
	down := false
	for _, row := range rows {
		key := rowKey(row.Source, row.Tool, row.Path)
		if ctx.Err() != nil || row.Tool != codex.ID || r.checked[key] {
			continue
		}
		_, helper, err := codex.HelperThread(row.Path)
		if err != nil {
			continue
		}
		if !helper {
			r.checked[key] = true
			continue
		}
		if row.NextSeq > 0 {
			if down {
				continue
			}
			if err := Delete(ctx, r.Store, session.Client, session.Company, row.Tool, row.SessionID); err != nil && !errors.Is(err, handoff.ErrNoChat) {
				down = true
				continue
			}
		}
		_ = r.Store.forgetChat(ctx, session.Company, row)
	}
}
```

`chatupload/store.go`:

```go
// forgetChat removes a row that is not a chat, with any mark made for it.
func (s *Store) forgetChat(ctx context.Context, c Company, row chatRow) error {
	_, err := s.db.ExecContext(ctx, `DELETE FROM chats WHERE tenant_id=? AND backend_url=? AND tool=? AND session_id=? AND source IN (?, ?)`,
		c.TenantID, c.BackendURL, string(row.Tool), row.SessionID, row.Source, AnySource)
	if err != nil {
		return errors.New("chat upload: could not remove a chat's record")
	}
	return nil
}
```

`chatupload/switch_locate.go` (inside `ByID`'s loop, after the `head` check) and `chatupload/switch.go` (in `pick`, before the existing "No %s chat with that id" branch):

```go
		if tool == codex.ID && strings.HasSuffix(name, "-"+id+".jsonl") {
			if main, helper, err := codex.HelperThread(file.Path); err == nil && helper {
				return located{}, helperThread{main: main}
			}
		}

// helperThread is ByID's answer for the id of a Codex helper thread: it is
// not a chat, and main is the chat it belongs to ("" when its file does not
// say).
type helperThread struct{ main string }

func (helperThread) Error() string { return "chat upload: the id is a helper thread, not a chat" }
```

```go
		var helper helperThread
		if errors.As(err, &helper) {
			line := "That id is a Codex helper thread, not a chat. Leorna does not switch helper threads."
			if helper.main != "" {
				line += " Its chat is " + helper.main + "."
			}
			r.say(line)
			return located{}, exitFailed
		}
```

The prototype passes `gofmt`, `go vet` and `GOOS=windows go vet` for both packages, and the suites of `./toolconnector/...`, `./chatupload/...`, `./handoff/...` and `./desktop/...` (15 packages `ok`, `planner/logs/proto-suites-ad28b36.log`; the base gives the same 15 `ok`, `planner/logs/base-suites-ad28b36.log`).

## Acceptance criteria

All are **proposed** by the planner; "go" approves them. Each has one named test, a verification line and a "Live check (agent)" line. Words used:
- "A helper thread" is a Codex file whose first line Codex marked as in "What a helper thread is". "A main chat" is every other Codex chat file.
- "The real shapes" are the five kinds the real Codex 0.165.0 wrote in my scratch runs. The fixture files are cut-down copies of those files (`planner/fixtures/`): a spawned helper from `codex exec`, a spawned helper that inherited its chat's history (two `session_meta` lines), a spawned helper from the Codex screen, a helper of a helper, and a review thread (it has a user message).
- "A cycle" is one round of the upload helper (the program without a window, story 2).
- "The window" is the app's real page, opened by story 5's window harness and read like a user reads it.
- "The server count" is the number "Chats stored" on the admin page "Chat upload".

- AC1 (proposed): Given the user is signed in, upload is on for all chats, and the Codex home holds 4 main chats and 5 helper threads in the real shapes (one helper thread with a first line of 23,000 bytes, as long as the real ones), when a cycle runs, then the cycle reports 4 chats, the server holds the messages of the 4 main chats and of nothing else, no request names a helper thread's id or holds a helper thread's text, and `chats.db` holds 4 Codex rows; and when every helper thread's file then grows by one answer and a second cycle runs, then again nothing of them is sent and no row is added; and of the 4 main chats, one was written by Leorna's own switch and one has a first line with no `source` field, and both upload. Test: `TestAC1CodexHelperThreadsAreNeverUploaded`
  - Verification: `go test -v -count=1 -run '^TestAC1CodexHelperThreadsAreNeverUploaded$' ./chatupload/` with the variables of "Per-AC detail"; pass line present, no skip.
  - Live check (agent): run the live driver's step `TestLiveHelperAC1` from a scratch HOME against the live server, with a scratch Codex home of 1 main chat and 3 helper threads. In the browser the server count is exactly 1 higher than before the step. Reading a helper thread's id back from the live server answers "not found". Picture `ac1-live.png`.
- AC2 (proposed): Given a folder with one Codex main chat that changed 30 minutes ago and three helper threads of it that changed 20, 5 and 1 minutes ago, when `leorna switch claude --no-open` runs in that folder with no terminal to ask in, then it prints `Switching the Codex chat "<the main chat's first message>"`, it does not print the list "More than one Codex chat of this folder changed in the last 10 minutes", and the chat sent to the server is the main chat; when `leorna private` runs in that folder, then it prints `Marked private: Codex chat "<the main chat's first message>". It is never uploaded.` and the private mark is on the main chat and on no helper thread; given a folder whose only Codex files are 2 helper threads, then `leorna switch claude` ends with code 1 and its line starts with `No Codex chat was found for this folder.`; and given 2 main chats that changed 3 and 6 minutes ago next to the helper threads, then the list still shows, with exactly those 2 chats, and the command ends with code 3. Test: `TestAC2SwitchAndPrivateTakeTheMainChatWhenAHelperThreadIsNewer`
  - Verification: same command form with this test name; pass line, no skip.
  - Live check (agent): run `TestLiveHelperAC2` from a scratch HOME against the live server: `leorna switch claude --no-open` in a scratch folder with 1 main chat and a newer helper thread. The chat read back from the live server ends with the main chat's last message, and the helper thread's id answers "not found". Picture `ac2-live.png`.
- AC3 (proposed): Given a main chat, a helper thread of it and a helper of that helper, when `leorna switch claude --chat <the helper thread's id>` runs, then it ends with code 1, prints exactly `That id is a Codex helper thread, not a chat. Leorna does not switch helper threads. Its chat is <the main chat's id>.`, sends no request to the server, and writes no file in either tool's home and no row in `chats.db`; with the id of the helper of the helper, the sentence names the same main chat and not the helper in between; with a helper thread whose first line names no chat, the sentence ends after "helper threads."; and `--chat <the main chat's id>` still switches the main chat, and an id that no file has still prints `No Codex chat with that id was found on this computer.` Test: `TestAC3ChatFlagWithAHelperThreadsIDIsRefusedAndNamesItsChat`
  - Verification: same command form with this test name; pass line, no skip.
  - Live check (agent): run `TestLiveHelperAC3` from a scratch HOME against the live server: the command with a scratch helper thread's id. The server count is the same before and after. Picture `ac3-live.png`.
- AC4 (proposed): Given the window and a Codex home with folder A holding 3 main chats and 5 helper threads (1 of the main chats and 2 of the helper threads are from before the user chose what uploads) and folder B holding only 2 helper threads, when the window opens the chat pages, then folder A shows "3 chats", folder B is not shown, the chat list of folder A has 3 rows, no row is "Untitled chat" and no row has a helper thread's id, and "Add older chats" lists 1 chat; and every number on these pages, the question "N more chats in M folders will upload." included, is the same as for the same Codex home without the 7 helper threads. Test: `TestAC4TheWindowNeverListsOrCountsAHelperThread`
  - Verification: same command form with this test name and `LEORNA_TEST_CHROME_BIN` set; pass line, no skip. Screenshot `ac4-window.png` (folder A with "3 chats" and its 3 rows).
  - Live check (agent): run `TestLiveHelperAC4` from a scratch HOME against the live server: it opens the app's real page signed in to the live server, with a scratch Codex home of 1 main chat and 3 helper threads. The page shows the scratch folder with "1 chat" and one row. Picture `ac4-live.png` (the page only: no address bar).
- AC5 (proposed): Given the app's page "Continue my chat" and a Codex home with 2 main chats and 3 helper threads in the chosen project folder, when the page asks for the chats (the bridge call `HandoffChats`), then the Codex list holds exactly the 2 main chats; and when a helper thread's id is asked to be continued, then the answer is the same error as for an id that no file has, and nothing is sent to the server and no chat file is written. Test: `TestAC5TheAppsContinueMyChatListLeavesHelperThreadsOut`
  - Verification: `go test -v -count=1 -run '^TestAC5TheAppsContinueMyChatListLeavesHelperThreadsOut$' ./desktop/`; pass line, no skip.
  - Live check (agent): no server is involved (the list is read from this computer and the test proves that no request is made). The agent runs the same test from the reviewed head with scratch tool homes and saves the terminal picture as `ac5-live.png`.
- AC6 (proposed): Given story 2's real control plane, a signed-in user, and what an older Leorna left behind (`chats.db` rows for 3 helper threads: one uploaded with its copy on the server, one found but never uploaded, one marked private; and the row of 1 uploaded main chat), when one cycle runs, then the uploaded helper thread's copy is gone from the server (its messages and its summaries are gone from the server's stores, and reading it answers "not found"), `chats.db` holds no row for any of the 3 helper threads, the main chat's copy is still in the server's stores and its row is unchanged, and the window data lists 1 chat; and a second cycle changes nothing more. Test: `TestAC6HelperThreadsAnOlderLeornaUploadedAreDeletedAndForgotten`
  - Verification: same command form with this test name and the `LEORNA_E2E_*` variables set; pass line, no skip.
  - Live check (agent): run `TestLiveHelperAC6` from a scratch HOME against the live server. The step first uploads one scratch helper thread the way the older build did and writes its row; in the browser the server count is 1 higher. Then one cycle of the reviewed build runs; the server count is back to the number before, and the helper thread's id answers "not found". The delete is only of the scratch copy this step made, as story 2's live delete step does. Picture `ac6-live.png`.
- AC7 (proposed): Given 2 uploaded helper threads an older Leorna left behind (each row with its saved read position) and a server that answers 503 to every delete, when a cycle runs, then exactly 1 delete request is sent and both rows stay; when both files then grow by one answer and another cycle runs, then nothing of either helper thread is uploaded; and when the server answers again, then the next cycle deletes both copies and removes both rows; and the main chat's copy holds the same 2 messages from start to end. Test: `TestAC7AFailedDeleteKeepsTheRowAndSendsNothingMore`
  - Verification: same command form with this test name; pass line, no skip.
  - Live check (agent): no failing server can be made on the live server. The agent runs the same test from the reviewed head (it uses the test server on this computer) and saves the terminal picture as `ac7-live.png`.
- AC8 (proposed): Given the real Codex installed on this computer, started in a scratch home and pointed at a stand-in model server on this computer, when one `codex exec` run in scratch folder 1 makes a chat that starts a helper thread and one `codex review` run in scratch folder 2 makes a chat with a review thread, then Codex itself wrote 4 files, 2 main chats and 2 helper threads (the test checks this first and names the Codex version when it is not so); and from that scratch home one cycle uploads exactly the 2 main chats, the window data lists 2 chats in 2 folders, `leorna switch claude --no-open` in each of the two folders takes that folder's main chat without showing a list, and story 4's hook, switched on in that scratch home, wrote notes for the 2 main chats and for nothing else. Test: `TestAC8RealCodexHelperThreadsAreLeftOut`
  - Verification: `LEORNA_REAL_TOOLS=1 go test -v -count=1 -run '^TestAC8RealCodexHelperThreadsAreLeftOut$' ./chatupload/`; pass line, no skip; the log names the Codex version.
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head with the Codex installed that day, names its version in the log, and saves `ac8-live.png`.

No criterion needs your own hands. One optional look for you after the live checks: on your PC, the Chats page shows far fewer Codex chats (on this desktop today: 19 instead of 187).

### Per-AC detail

Common environment for every command (from the client worktree):
```sh
export GOTOOLCHAIN=local PATH="$HOME/.local/leorna-toolchain/go1.27.5/bin:$HOME/.local/leorna-toolchain/bin:/usr/bin:/bin"
export GOFLAGS=-mod=vendor GOWORK=off
export TMPDIR="$HOME/.cache/jjv-<role>/t"; mkdir -p "$TMPDIR"
export LEORNA_TEST_CHROME_BIN=<wrapper script, as story 5's "Host prerequisites">   # the window test (criterion 4)
export LEORNA_E2E_SNAPSHOT_DIR=<evidence folder of the role>                         # where ac4-window.png is written
# criterion 6 also needs story 5's LEORNA_E2E_* variables
# (control-plane binary built from 249e35d, its manifest, the database, ClickHouse, MongoDB)
# criterion 8 adds the node bin folder to PATH so that `codex` is found
```
A test that cannot find its variables prints `--- SKIP`. **A skip is a failed check**, never a pass. The Go version is the one the combined base's `go.mod` names (1.27.5 today).

**The AC test files build on the base.** They use only what the base has (the runner fixture, the command line, the view, the bridge). They name no new function. So each one fails on the base test by test, not as a build failure. Tests that call the new functions go into their own files (see "Supporting tests").

| Test (run only this one) | Package | Why it fails on the base (shown by my probes on story 5's head) |
| --- | --- | --- |
| `TestAC1CodexHelperThreadsAreNeverUploaded` | `./chatupload/` | The cycle reports the helper threads as chats, the test server holds their answers, `chats.db` records them. |
| `TestAC2SwitchAndPrivateTakeTheMainChatWhenAHelperThreadIsNewer` | `./chatupload/` | The newest helper thread is picked (title ""), the main chat is listed as "another chat", and `leorna private` marks the helper thread. |
| `TestAC3ChatFlagWithAHelperThreadsIDIsRefusedAndNamesItsChat` | `./chatupload/` | The base prints `Switching the Codex chat "" …` and goes on with the helper thread. |
| `TestAC4TheWindowNeverListsOrCountsAHelperThread` | `./chatupload/` | The base counts every helper thread ("2 chats" for 1 main chat and 1 helper thread) and lists "Untitled chat". |
| `TestAC5TheAppsContinueMyChatListLeavesHelperThreadsOut` | `./desktop/` | The base lists the helper threads with the title "" and reads them. |
| `TestAC6HelperThreadsAnOlderLeornaUploadedAreDeletedAndForgotten` | `./chatupload/` | The base sends no delete and keeps all rows. |
| `TestAC7AFailedDeleteKeepsTheRowAndSendsNothingMore` | `./chatupload/` | The base sends 0 delete requests, uploads the new answers, and keeps the rows after the server answers again. |
| `TestAC8RealCodexHelperThreadsAreLeftOut` | `./chatupload/` | The base uploads 4 chats, lists 4, and in each folder the switch shows its list or takes the helper thread. |

Test specs (the planner's probe files are working starting points; they pass on the prototype and fail on the base):
- **Fixtures.** Copy the cut-down real files from `planner/fixtures/` into `toolconnector/codex/testdata/helper-threads/` (11 files, 144 KB; lines of kinds Leorna never reads may be dropped, the first lines stay as they are). A test helper places a fixture into a scratch Codex home under `sessions/YYYY/MM/DD/` and rewrites the folder `/work/app` to the test's folder. The 23,000-byte first line is made by padding `base_instructions.text` of one fixture. Never put real instructions text or anything from a real home into a fixture.
- **Criterion 1.** `newRunnerFixture(t, "all")`, the test server `handofftest`. Main chats: the `codex exec` main chat and the `codex review` main chat from the fixtures, one written the way `inject.go` writes it (`originator` "leorna", `source` "cli"), one from the existing helper `codexChat` (no `source`). Assert `Report.Chats == 4`, `uploadsFor(<each helper id>, 0)` empty, no stored text contains a helper-only text, 4 Codex rows. Add one Claude Code chat as a control: it uploads as before. Starting point: `planner/probes/chatupload/zz_probe_helper_test.go` (`TestProbeUploadLeavesHelperThreadOut`).
- **Criterion 2.** Through `options.CLI` with `cliOptions` and scratch homes; file times set with the existing `touch`. The four parts are four sub-cases with their own folders. Starting points: `TestProbeLocateTakesTheMainChatNotTheHelper`, `TestProbeCommandsTakeTheMainChat`.
- **Criterion 3.** Through `options.CLI`; `Connect` and `StartTool` fail the test when called. Use the depth-2 fixtures for the helper of a helper (its `session_id` is the main chat, its `parent_thread_id` is the helper in between). For "names no chat": a first line whose `session_id` equals its own `id`. Starting point: `planner/probes/chatupload/zz_probe_chatid_test.go`.
- **Criterion 4.** `newViewFixture`, scratch homes, `newWindow(t, view).open("ac4-window.png", …)` reading the folder rows, the chat rows and the older list as text. The same readings are taken a second time from a home without the helper threads and compared. Starting point: `TestProbeWindowListsOnlyTheMainChat`.
- **Criterion 5.** In `./desktop/`, with the set-up of `TestHandoffChatsListsChatsWithoutSigningIn`; the bridge's server client fails the test when asked for.
- **Criterion 6.** The real control plane through `newE2E`. "What the older build left" is made by uploading the helper thread's answers with `handoff.UploadNew`, then `saveFound` and `saveProgress` for the row (as `syncOld` in my probe does). Server-side proof with the existing store helpers `heldInStores` and `goneFromStores` (`chatupload/choose_delete_ac_test.go`), not only a "not found" answer.
- **Criterion 7.** `handofftest` with `DeleteStatus = 503`, then 0. The saved read position must be a real one: the file's size and the hash of its first line, so that the resumed read does not start again from 0. Starting point: `planner/probes/chatupload/zz_probe_fail_test.go` (it shows how).
- **Criterion 8.** Skips unless `LEORNA_REAL_TOOLS=1`, like story 4's `TestAC12RealClaudeCodeAndCodexRunTheHook`, and reuses its scratch-home and hook set-up. The stand-in model server is a Go `httptest` server, a port of `planner/scratch-codex/srv.py` (56 lines): it answers `POST /v1/responses` with an event stream. For the chat's first request it sends a `function_call` item with `"namespace":"collaboration"`, `"name":"spawn_agent"` and the arguments `{"task_name":"helper_one","message":"…","fork_turns":"none"}`; then `wait_agent`; then one answer. It answers the helper thread's request with one answer. Without the namespace Codex answers "unsupported call". The scratch `config.toml` sets `check_for_update_on_startup = false`, a provider with `base_url` on 127.0.0.1 and both retry numbers 0, and marks the scratch project folder trusted (`planner/scratch-codex/config.toml`). Codex runs as `codex exec --skip-git-repo-check -s read-only --dangerously-bypass-hook-trust "<prompt>"` in scratch folder 1 and as `codex review --uncommitted` in scratch folder 2 (a git folder with one new file; `codex review` refuses a folder that is not one). Two folders, because two chats of one folder that both changed in the last 10 minutes make the switch show its list. The test kills what it started and looks for leftover `codex` processes by the scratch home in their environment.

## Supporting tests (not ACs; they call the new functions, so they live in their own files)

| Test | File | What it pins |
| --- | --- | --- |
| `TestHelperThreadRuleTellsEveryRealFileApart` | `toolconnector/codex/helper_thread_test.go` | All 11 fixture files: 6 helper threads refused with `ErrHelperThread` and their main chat named, 5 main chats read. Plus made-up first lines: only `thread_source`, only `source.subagent`, an object without `subagent` (a chat), no `source` (a chat), `source` "cli" (a chat). |
| `TestReadTailStopsAtAHelperThreadsFirstLine` | `toolconnector/codex/helper_thread_test.go` | A 500-line helper thread: the reader asks its context at most 3 times; a 500-line chat: at least 500 times. A counting context, so it runs on every system (no pipe file). Starting point: `planner/probes/toolconnector-codex/zz_probe_stop_test.go`. |
| `TestAHelperThreadsFileIsOpenedOncePerRun` | `chatupload/helper_threads_support_test.go` | After one cycle, the helper thread's first line is rewritten to a chat's first line; the next cycle still does not read it. A new chat file is read (control). Starting point: `planner/probes/chatupload/zz_probe_memo_test.go`. |
| `TestHookInputsOfAHelperThreadWriteNoNote` | `chatupload/terminals/helper_thread_test.go` | The hook inputs the real Codex 0.165.0 wrote (copied from `planner/scratch-codex/out-tui/` and `out-depth2/` into testdata, scratch paths rewritten): exactly one note per run, the main chat's. It passes on the base; it keeps story 4 right. |

## Deliberate breaks (run under the memory cap; each must make the named test fail, then be put back)

| # | Break | Killed by |
| --- | --- | --- |
| M1 | `helper()` no longer reads `thread_source` | `TestHelperThreadRuleTellsEveryRealFileApart` |
| M2 | `helper()` no longer reads `source.subagent` | the same test |
| M3 | `head` no longer refuses a helper thread | criteria 1, 2, 4 and 5 |
| M4 | `ReadTail` reads on after a refused first line (the old loop) | `TestReadTailStopsAtAHelperThreadsFirstLine` (proven: 502 asks) |
| M5 | a resumed read no longer checks the first line | criterion 7 (proven: the new answers are uploaded) |
| M6 | the refused path is not remembered | `TestAHelperThreadsFileIsOpenedOncePerRun` (proven) |
| M7 | the row is removed although its delete failed | criterion 7 (proven: the copies stay on the server) |
| M8 | deletes go on after a failed one (`if down && false`) | criterion 7 (2 requests in the failing cycle, not 1) |
| M9 | the server delete is skipped, the row is only removed | criterion 6 and criterion 7 |
| M10 | the clean-up also removes a main chat's row (the helper check dropped) | criterion 6 (the main chat's row and copy) |
| M11 | `ByID` gives the helper answer without asking `HelperThread` | criterion 3 (an id no file has; the main chat's id) |
| M12 | the sentence names `parent_thread_id` instead of `session_id` | criterion 3 (the helper of a helper) |
| M13 | an object `source` without the key `subagent` counts as a helper thread (wider) | `TestHelperThreadRuleTellsEveryRealFileApart` |
| M14 | a helper thread with a text `source` and `thread_source` "subagent" counts as a chat (narrower) | the same test |

## Tasks (one builder, leorna-client, in this order; one commit a task, `fix(1k5ntzu0jjv): …`, each green)

Before the first task: read the combined head again, name it in the evidence folder, check the cited lines, branch `feat/1k5ntzu0jjv-codex-helper-threads` from it. Read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md`.

1. **Fixtures and the red run.** Add the fixture files and the fixture helper. Write the AC test files for criteria 1, 2, 4, 5 and 7 and the criterion-3 file. Run them on the base and save the log (`red-base.log`): every one must print `--- FAIL`, none a build failure. Nothing is committed in this task: each test file is committed with the task that makes it green (criteria 1, 2, 4 and 5 in task 2, criterion 3 in task 3, criterion 7 in task 5).
2. **The reader rule (D1 to D4).** `toolconnector/codex/tail.go` as in "The code". Add `TestHelperThreadRuleTellsEveryRealFileApart` and `TestReadTailStopsAtAHelperThreadsFirstLine`. Green now: criteria 1, 2, 4 and 5 and both supporting tests. Commit the fixtures, the test files of criteria 1, 2, 4 and 5, the two supporting tests and the reader together.
3. **The `--chat` sentence (D7).** `chatupload/switch_locate.go` and `chatupload/switch.go`. Red first: criterion 3's test fails on the sentence. Then green.
4. **Opened once per run (D5).** `readTail` in `chatupload/runner.go`. Red first: `TestAHelperThreadsFileIsOpenedOncePerRun`. Then green.
5. **Clean-up of older rows (D6).** `forgetHelperThreads` and `forgetChat`. Red first: criterion 7's test, and criterion 6's test with the `LEORNA_E2E_*` variables. Then green.
6. **Story 4 stays right.** Add `TestHookInputsOfAHelperThreadWriteNoNote` with the real hook inputs as testdata.
7. **The real Codex (criterion 8).** The Go stand-in server and the test. Show its red run on a scratch export of the base with this test file copied in. Then green on the head with `LEORNA_REAL_TOOLS=1`.
8. **Live drivers.** `chatupload/live_helper_threads_test.go`: `TestLiveHelperAC1`, `TestLiveHelperAC2`, `TestLiveHelperAC3`, `TestLiveHelperAC4`, `TestLiveHelperAC6`, built on `newLive` like story 2's live steps. Run each once with `LEORNA_LIVE_DRY_RUN=1` against the local control plane. They must skip without `LEORNA_LIVE_SERVER_FILE`.
9. **Docs.** `README.md`: one short paragraph each in "Background chat upload", "Choose which chats upload" and "Switch a chat from the terminal" (helper threads are not chats; what the clean-up does; the `--chat` sentence). `toolconnector/codex/README.md`, "Codex chats for a handoff": the first-line rule. Plain words, no server address.
10. **Deliberate breaks.** Run M1 to M14 under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, save the table.
11. **Gates and evidence.** The client's `make check`, `GOOS=windows go vet ./...`, the full suites. One screenshot per criterion: `ac4-window.png` from the window harness, and a terminal picture of the passing run for the others. Stop at `ready-for-review`.

Stop and report instead of guessing when: a cited line is not where the plan says and the code there reads differently; the combined base's `switch.go` no longer has the `--chat` branch in `pick`; the real Codex on the build day does not write the marks of "What a helper thread is".

## Tasks — live checks (after ac-check is satisfied and Justin says his live server is up)

The agent installs the reviewed head on Justin's own live server as the other stories do, and runs the "Live check (agent)" line of each criterion from a scratch HOME. The server's address is only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`. It is never written into this plan, a log, a picture, a PR or ClickUp. Every chat used is a scratch chat. Then the whole-app walk. This story's live checks can run together with the other cards' live checks.

## Security and privacy notes (for the PR text)

- **What kind of data:** a helper thread holds the same kind of text as a chat: prompts, code, tool results. Before this fix it left the computer without the user knowing it was a "chat". After it, it never leaves the computer.
- **Private means private again:** `leorna private` in a folder marks the chat the user means, not a helper thread.
- **The automatic delete (Q2):** it uses the user's own delete call, for their own chat ids, with their own sign-in. The server records it like any delete of one's own chat. No new server call, no new right. It only touches a copy whose local file Codex itself marked as a helper thread. The files on the user's disk are never changed.
- **Fail safe:** if the delete fails, the row stays and is tried again. Nothing more of a helper thread is read or sent meanwhile, at any read position.
- **Nothing new is stored.** `chats.db` keeps its format. The list of refused paths is in memory only.
- **The refusal sentence** prints a chat id in the user's own terminal. An id is not a secret. No path, no title, no text.
- **Fixtures:** made only from scratch runs with made-up texts. `gitleaks` finds nothing in them. They hold no real path, name, address or instruction text.
- **Real homes:** no test reads the user's real `~/.codex` or `~/.claude`. The one count-only check of Q4 only reads, prints numbers and sends nothing.
- No auth change, no new endpoint, no contract change, no CI change.

## OS caveats

- **Windows with WSL:** the Windows helper reads WSL chats through the WSL file share. One open costs about 9 ms there. That is why a helper thread's file is opened once per run (D5).
- **No unix-only test.** The "stops after the first line" test uses a counting context, not a pipe file.
- **File names:** the `--chat` match uses the file name ending `-<id>.jsonl`. Ids are lower-case. Story 3's Windows upper/lower-case rule in `switch_locate.go` is kept as it is.
- **Paths as keys:** the in-memory list uses the path exactly as `sources.Files` gives it, on every system.
- The prototype passes `GOOS=windows go vet` for both packages. No Windows-only code is added.
- A command that dies with SIGTERM, 143, 137 or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result.

## How this relates to the two sibling cards (both approved, both built after stories 3 to 5)

- **Order:** any. All three can be built in parallel from the same combined head and combined once (`feature-dispatch/references/batch-combine.md`). None needs another.
- **Hook-switch card (1k5ntzu0jhu):** it works in the hooks package, `desktop/chats.go` and the pages. This story adds only one new test file in `./desktop/`. No shared product file. The README is the one place where both add text.
- **Usage-limit card (1k5ntzu0jhv):** it adds the package `chatupload/limits/` and `view_offers.go`, and one flag (`--from-offer`) where `switch` reads its words. This story changes `pick` in the same file, 170 lines further down: two different places, a clean merge is expected. Both add README text. Its own "sub-agent" rule agrees with this story's on every real file (see "The same rule everywhere").
- **After the combine:** run this story's criterion 2 and 3 tests and the usage-limit card's switch tests on the combined tree, because both touch `switch.go`.
- **Merge risk:** low. Whichever is combined second resolves the README by keeping both texts.

## Risks

1. **Codex changes its marks in a later version** (0.179 exists; I ran 0.165.0 only). The rule has two marks, and criterion 8 runs the real Codex of the day. If neither mark is there, a helper thread is a chat again, as today; nothing is deleted by mistake.
2. **A user types into a helper thread** (Codex lets you open one). Its messages are then not uploaded and it cannot be switched. 0 of your 168 helper threads have a user message. A follow-up if you want it.
3. **A wrong delete.** It needs a row from an older build **and** Codex's own mark in the file's first line. 23 of your 23 main chats have a text `source`. An unknown kind of `source` is treated as a chat, so it is never deleted.
4. **The stand-in server of criterion 8 breaks with a new Codex** (the tool name or its place may change). The test must then fail with a clear line and the Codex version; the builder adapts the stand-in. The fixtures stay the pinned proof.
5. **The combined base differs from my prototype's base** in `switch_locate.go` and `switch.go`. The changes are small and anchored; the builder re-checks.
6. **Many old copies at once:** the first cycle may send one delete per old copy (up to 168 here). Each is a small request; after one failure it stops until the next cycle.

## Assumptions (for the PR text)

- No released Leorna has uploaded helper threads; only test builds of stories 2 to 5.
- A helper thread's first line names its main chat in `session_id` (seen in 168 of 168 real files and in every scratch run, also for a helper of a helper).
- Other helper kinds Codex may start (compacting, memory) carry the same `subagent` mark. I could make only the spawned and the review kinds.
- A rollout's first line never changes after Codex wrote it.
- `codex fork` or `codex resume` of a helper thread was not probed.
- A server that has the upload has the delete too (both came with story 2).

## Known limits

- Rows from an older build go away at the first cycle after sign-in, not before. Until then the window still lists them.
- If a helper thread's file is gone from the disk, its old row and copy stay (the file cannot be checked any more).
- After a restart, the program looks at each helper thread's first line once again (about 9 ms a file through the WSL share, far less on local disk).

## Follow-ups (not in this story; I propose them, I create no card)

- The usage-limit card uses `codex.HelperThread` instead of its own first-line check.
- Keep the list of refused paths in a small file, if one look per restart ever gets slow.
- Decide what to do when a user types into a helper thread (Risk 2).
- Remove an old row whose file is gone.

## Verification mechanics (orchestrator)

- One repo. `ac-check.sh --repo <client worktree> --base <the combined head the branch started from> --plan <evidence>/plan-approved.md --reviews <evidence> <evidence>/verifier/ac.json <evidence>/auditor/ac.json` covers all eight criteria. None is owed to Justin, so the wanted last line is `ALL ACCEPTED`.
- The base is **not** `origin/main`. `review-check.sh --base` takes the same combined head.
- The verifier and the auditor each build the control-plane binary from `249e35d` and start their own stores as in stories 2 to 5 (criterion 6), set `LEORNA_TEST_CHROME_BIN` (criterion 4) and `LEORNA_REAL_TOOLS=1` with `codex` on PATH (criterion 8). Base logs: the same tests on the base head with the head's test files and fixtures copied in.
- With Q4 ⭐ A they also run the count-only check on the real Codex home (`planner/probes/chatupload/zz_probe_realcount_test.go`, `JJV_REAL_CODEX_HOME`), on the base and on the head, and report the two numbers. It is a receipt, not a criterion.
- If the combined branch moves and is merged in, the base becomes that new head and every AC test runs again.
- Evidence folder: `~/.hermes/plans/leorna/evidence/1k5ntzu0jjv/`. Every role keeps its scratch in `~/.cache/jjv-<role>/`.
- Live checks come after `ac-check.sh` is satisfied, when Justin says his live server is up.

## Host prerequisites (WSL desktop; as stories 4 and 5 list them)

Go 1.27.5 in `~/.local/leorna-toolchain`; the Chrome wrapper for `LEORNA_TEST_CHROME_BIN`; Docker for the control plane's stores; `codex` on PATH for criterion 8 (a node bin folder on this desktop; Codex 0.165.0 today). Mutation runs and any big test run go under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.

## Where the proof is

The planner may write only this plan and its scratch. So the proof is in `~/.cache/jjv-planner/evidence/` (632 KB). **The orchestrator copies it to `~/.hermes/plans/leorna/evidence/1k5ntzu0jjv/planner/`**; this plan calls it `planner/`.

- `planner/fixtures/` — 11 cut-down real Codex 0.165.0 files from five scratch runs (`exec-fresh`, `exec-inherit`, `screen`, `depth2`, `review`), made by `planner/trim-fixtures.py`.
- `planner/scratch-codex/` — the stand-in model server (`srv.py`), the scratch `config.toml`, `hooks.json`, the run script, the hook inputs Codex wrote in each run (`out-*/hook-*.json`), the server logs.
- `planner/probes/` — the probe tests (Go), by package; `m9p/` is the small timing program.
- `planner/prototype-files/` and `planner/logs/prototype-ad28b36.patch` — the prototype.
- `planner/logs/probe-red-ad28b36.log` (9 FAIL on the base), `probe-green-prototype.log` (11 PASS), `proto-suites-ad28b36.log` and `base-suites-ad28b36.log` (15 `ok` each), `probe-fixtures-prototype.log`, `probe-hook-cb0ff91.log`, `probe-realcount.log`, `first-line-cost-wsl-share.log`.
- `planner/counts/` — the count-only scripts for the real homes and their number outputs.

What I did not do: I did not touch the live server, a product worktree, a skill, a memory note or ClickUp. I read your real `~/.codex` and `~/.claude` only to count; no line of them was printed or copied. Every program I started is stopped.

## Completion contract

The story is done when: all eight criteria pass on one reviewed head (verifier and blind auditor, `ac-check.sh` prints `ALL ACCEPTED`); the deliberate breaks M1 to M14 are killed; the gates are green (`make check`, `GOOS=windows go vet ./...`); each criterion has its screenshot; the agent's live checks ran on Justin's live server with one picture per criterion; and the hand-over holds the diff, the PR text, the review prompt and the ClickUp evidence draft. Nothing is pushed, posted or merged without Justin's word. The card's status is Justin's and the orchestrator's to change, as the Sprint 13 rules say.

## Approval

"go" approves this plan, the eight proposed criteria, and the ⭐ answers to Q1, Q2, Q3 and Q4. The build starts later, after stories 3, 4 and 5 are accepted and combined.

## Approved (Justin, 2026-12-20: "yeah go on that") — all ⭐ answers (Q1 drop helper threads everywhere; Q2 Leorna deletes copies an older build uploaded, once; Q3 `--chat <helper id>` always refused, naming the main chat; Q4 checkers may count his real Codex files). Build waits until stories 3–5 are accepted and combined (Justin, 2026-12-20). Every role Opus 5.5.
- 2026-12-21T01:25:22Z Builder dispatched (Opus xhigh) in worktree from story 5 head 3f83b0c (stories 1–4 already inside: no combine needed); card set to in progress. Siblings jhu/jhv/jjv build in parallel, combined once later.
- 2026-12-21T02:46:10Z builder ready-for-review at efe88fb (10 commits, 8/8 ACs, M1–M14 killed). Ruling 4: AC8 hook clause narrowed (Codex 0.166 review sends no SessionStart) → asking Justin. Next: review 1.
- 2026-12-21T02:47:01Z review 1 dispatched (Opus high, full, 3f83b0c..efe88fb).
- 2026-12-21T02:47:56Z Justin: AC8 ruling 4 'Accept it (Recommended)' → evidence/1k5ntzu0jjv/justin-decisions.md (444); review-run hook gap → follow-ups.
- 2026-12-21T03:34:33Z review 1 clean: MOVE ON at efe88fb (4 P3 → follow-ups). Next: verifier.
- 2026-12-21T03:35:17Z verifier dispatched (Opus high, verifier/, head efe88fb).
- 2026-12-21T04:10:36Z verifier clean: ALL ACCEPTED 8/8 self-check on efe88fb. Q4 real-~/.codex count probe refused by auto mode (optional receipt; planner numbers stand). Next: blind auditor.
- 2026-12-21T04:11:21Z blind auditor dispatched (Opus xhigh, auditor/, head efe88fb).
- 2026-12-21T04:41:09Z auditor clean 8/8; ac-check-efe88fb.txt: REVIEWS CLEAN, ALL ACCEPTED 8/8. Next: live check (after siblings? per plan: each story's live check) — live check now.
- 2026-12-21T04:41:41Z Accepted on own head; waits for jhu and jhv acceptance, then the batch combine (batch-combine.md 'already-built branches': combine, per-story delta review/verifier/auditor on the combined head, one live check).
- 2026-12-21T06:32:15Z batch combine dispatched (ctxsw-batch1: jjv → jhu → jhv onto feat/1k5ntzu0jhu-ctxsw-batch1 from 3f83b0c; evidence/ctxsw-batch1/combine-1/).
- 2026-12-21T07:07:38Z combine-1 ready: feat/1k5ntzu0jhu-ctxsw-batch1 at 122aed7 (only style.css conflict, keep both; full gates 0; 28/28 AC tests pass). Next: per-story delta reviews on 122aed7.
- 2026-12-21T07:08:43Z per-story delta review on combined 122aed7 dispatched (jjv r2, jhu r5, jhv r3; Opus high, 1 heavy suite each).
- 2026-12-21T07:19:15Z review 2 on combined 122aed7: clean, MOVE ON (R2-1 P3 helper-rule drift → follow-ups). Verifier waits for jhu/jhv reviews (a fixer would move the head).
- 2026-12-21T07:33:34Z one delta reviewer for fix 0b4dd3d (test-only, one file) writing jhv review-4, jjv review-3, jhu review-6.
- 2026-12-21T07:37:52Z delta review of 0b4dd3d clean for all three (MOVE ON); verifiers dispatched on combined 0b4dd3d (jjv → verifier-2/; Opus high; 1 heavy suite each).
- 2026-12-21T10:51:06Z verifier-2 on combined 0b4dd3d: clean, ALL ACCEPTED 8/8.
- 2026-12-21T11:03:37Z delta review c00baed clean for all three; re-verifiers dispatched on c00baed.
- 2026-12-21T11:10:46Z re-verifier (verifier-3) on c00baed: clean, ALL ACCEPTED 8/8. Blind auditor-3 dispatched (Opus xhigh).
- 2026-12-21T11:36:16Z auditor-3 on c00baed: clean 8/8. ac-check --reviews: ALL ACCEPTED 8 of 8 on c00baed (ac-check-c00baed.txt). Waits for jhu/jhv auditors, then batch live check.
