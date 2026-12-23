# Left for later: entries of the video chats in Codex's and Claude Code's own files (23 December 2026)

All on Windows, under `C:\Users\Admin`. They stay because Codex's desktop app and a Claude process were open during the clean-up.
Remove them only when no Codex and no Claude program is open on Windows. Copy each file first, take out only these entries, and check that everything else is the same as before.

1. `.codex\history.jsonl`, two whole lines:
   - `{"session_id":"01a2a351-bce0-7c57-8676-dd36ca071526","ts":1798037392,"text":"leorna switch codex"}`
   - `{"session_id":"01a2a366-72d0-7b4f-9291-57e56459d65e","ts":1798037878,"text":"cls; cd C:\\demo\\recipes"}`
2. `.codex\session_index.jsonl`, two whole lines:
   - `{"id":"01a2a351-bce0-7c57-8676-dd36ca071526","thread_name":"Switch to Leorna Codex","updated_at":"2026-12-23T14:50:12.5304779Z"}`
   - `{"id":"01a2a366-72d0-7b4f-9291-57e56459d65e","thread_name":"Navigate to recipes directory","updated_at":"2026-12-23T14:58:02.7665807Z"}`
3. `.codex\state_5.sqlite`, Codex's chat list: table `threads`, column `id`, four rows:
   - `01a2a351-bd0d-777f-9eeb-5bd406a98498` ("Help me build a small recipe site", `C:\demo\rehearsal`)
   - `01a2a351-bce0-7c57-8676-dd36ca071526` ("Switch to Leorna Codex", `C:\demo\team\daylist`)
   - `01a2a363-2710-7b5f-a928-e44b1e7e3d24` ("Help me build a small recipe site", `C:\demo\recipes`)
   - `01a2a366-72d0-7b4f-9291-57e56459d65e` ("Navigate to recipes directory", `C:\demo\recipes`)

   and table `thread_read_receipts`, column `thread_id`: `01a2a351-bce0-7c57-8676-dd36ca071526` and `01a2a366-72d0-7b4f-9291-57e56459d65e`.
4. `.claude.json`: under `projects`, the whole key `C:/demo/recipes` (it holds `"hasTrustDialogAccepted": true` and the counters of that one visit).

Not to be removed: `.codex\.sandbox-bin\codex-command-runner-0.180.0.exe`. Codex put it there itself.
- live checker 2026-12-23: 4 Codex chats under C:\demo\… are still in Windows Codex's own list or record; same condition: only with his Codex closed.
