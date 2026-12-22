# Plan, part 1 of 1k5ntzu0vj1: a Codex copy opens with his model and thinking level

The design and the criterion are taken word for word from `1k5ntzu0vj1-small-fixes.md` (approved by Justin on 2026-12-21, to be built first). That plan is the full one: read its "The Codex copy opens on another setting", "Base, order and shared files", "Security and privacy" and "Risks". This file exists so that `ac-check.sh` can check part 1 alone.

**Real use:** Justin types `leorna switch codex` in Ubuntu in a long chat of several days, and goes on in Codex with the model and level he always uses.

## Design

**D3. Codex opens a new copy with his settings.** Leorna adds `-c model=<model> -c model_reasoning_effort=<level>` to `codex resume <id>`. The values come from the newest chat Codex itself wrote in the same Codex home (its last `turn_context`; not a Leorna copy, not a helper thread). None there → the top-level `model` and `model_reasoning_effort` in `config.toml`. None there either → no flags, as today. Each value must match `^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$`, or it is left out.
Used in all places that open or print the command: the switch, the script inside Ubuntu (one new result line `settings: <model> <level>`, checked by the script with the same pattern), Continue and Import in the app, and "Ready. Continue with:". For a new copy, and for a copy whose Codex turns have no level saved (below). (amended 2026-12-21)
Permissions are never read, written or passed.
Proven with real Codex 0.179.0: both flags together work, and the copy keeps model and level when it is opened again without flags. (amended 2026-12-21)
**A copy he already opened** has turns with no level saved. When Leorna opens such a chat again, its last `turn_context` names no level, so it gets the flags too. Only a chat whose last `turn_context` names a level keeps its own settings. (amended 2026-12-21)

## Acceptance criterion

- AC3 (proposed): Given Codex chats of his with model A and level xhigh, a newer Leorna copy and a newer helper thread, when a chat is switched to Codex, then Codex is started with `resume <id> -c model=A -c model_reasoning_effort=xhigh`, in this terminal, through the Ubuntu script, and in the command the app and "Ready. Continue with:" show. With no chat of his own the values come from `config.toml`; with none there, no flags are added. A value with a space, a quote, a `;` or 65 characters is left out, and one of 64 is used. The copy's file holds no `turn_context` and no permission. A switch to Claude Code gets no flags.
  - Test: `TestSmallFixesAC3CodexOpensTheCopyWithHisSettings` (`chatupload/small_fixes_settings_ac_test.go`)
  - Verify: the started command lines are compared whole; the script runs in a real `sh` with a stand-in `codex`.
  - Live check (agent): real Codex 0.179.0 with the AI stand-in: the request of a new chat and of a copy name the same model and level.

Breaks its test must catch:

| Break | Must fail in |
| --- | --- |
| Take the newest file, also a Leorna copy or helper thread; skip `config.toml`; pass values unchecked; limit 63 or 65; leave the flags out in the script, the app or the printed line (three breaks); write a `turn_context` | the test above |

One more test, beside the criterion: a copy that was opened before and has no level saved gets the flags; one with a level saved gets none.

## Tasks

1. Test first, red on the base for the right reason: the start line has no flags.
2. New `toolconnector/codex/settings.go`: his newest own chat's model and level, then `config.toml`, with the pattern check. It uses `AllRolloutFiles` and does not change `codex/tail.go`.
3. `chatupload/switch.go` (start line and "Ready" line), `chatupload/command/wsl.go` (the `settings:` line, checked again in the script), `desktop/handoff.go` (the command on the page).
4. README lines, focused tests, then `make check` behind the memory gate.
5. First live run before review 1: real Codex 0.179.0 with the AI stand-in, long chats, before and after. The scripts are in `evidence/1k5ntzu0vj1/planner/tools/`.

**Base:** the accepted head of 1k5ntzu0v9x. **Branch:** `feat/1k5ntzu0vj1-codex-settings`. **Evidence:** `evidence/1k5ntzu0vj1/part1/`. `main` is never merged in. Nothing is pushed or posted without Justin's word.
