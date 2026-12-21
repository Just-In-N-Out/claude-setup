# ctxsw-batch1 handoff (session notes, not a design doc)

Batch of three stories, combined once (batch-combine "already-built branches"), stacked on story 5 (`3f83b0c`, never main):
- 1k5ntzu0jjv (bug, helper threads), 1k5ntzu0jhu (hook switch in app), 1k5ntzu0jhv (usage-limit offers).
- Combined branch `feat/1k5ntzu0jhu-ctxsw-batch1`, worktree `~/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`, head **c00baed** (122aed7 combine → 0b4dd3d jhv AC12 config fix → c00baed jhu AC6 test fix). Combine evidence: `evidence/ctxsw-batch1/combine-1/`.
- Reviews clean (MOVE ON) at c00baed: jhv review-5, jjv review-4, jhu review-7.
- Verifiers: at 0b4dd3d jjv `verifier-2` clean, jhv `verifier` clean, jhu `verifier` NOT clean (AC6, fixed in c00baed). Re-verifiers on c00baed dispatched: jjv → `verifier-3/`, jhv → `verifier-2/`, jhu → `verifier-2/` (briefs `briefs/<id>-*-reverifier-c00baed-client.md`).
- Justin's decisions: jjv AC8 reading (`evidence/1k5ntzu0jjv/justin-decisions.md`), jhv AC11 login-shell proof by ruling 4 (`evidence/1k5ntzu0jhv/justin-decisions.md`). Guard hook (block codex/claude with real HOME): "Later".

## Status 2026-12-21T11:17Z
- Re-verifiers on c00baed all clean: jjv verifier-3 ALL ACCEPTED 8/8; jhu verifier-2 READY 8/9 (AC9 live); jhv verifier-2 READY 12/13 (AC13 live).
- Blind auditors running: jjv → auditor-3/, jhu → auditor/, jhv → auditor/ (briefs `<id>-*-auditor-combined.md`). Verifier ac.json paths: jjv verifier-3/ac.json, jhu verifier-2/ac.json, jhv verifier-2/ac.json.

## Status 2026-12-21 (latest; supersedes the lines above)
- jjv: ALL ACCEPTED 8/8 on c00baed (`evidence/1k5ntzu0jjv/ac-check-c00baed.txt`; verifier-3 + auditor-3).
- jhu: READY FOR THE USER 8/9 on c00baed (AC9 live owed; verifier-2 + auditor).
- jhv: NOT ACCEPTED 2 of 13 on c00baed (AC8 label only logged; AC10 install/remove steps not run by the AC test). **Fixer brief ready, not yet dispatched:** `briefs/1k5ntzu0jhv-usage-limit-nudge-fixer-3-combined-client.md` (Opus high).
- Live-check brief ready, not yet dispatched: `briefs/ctxsw-batch1-live-check.md` (head inside must be updated to the final head).

## Next (from here)
1. Dispatch the jhv fixer 3. Then one delta review of its commits writing three review.json (jhv review-6, jjv review-5, jhu review-8), like `briefs/ctxsw-batch1-delta-review-c00baed.md`.
2. The head moves, so per batch-combine step 6: re-verify all three on the new head (light re-verifier briefs like `briefs/<id>-*-reverifier-c00baed-client.md`; jhv re-proves AC8 and AC10 in full), then fresh blind auditors (briefs `<id>-*-auditor-combined.md` with head and folder updated: jjv auditor-4, jhu auditor-2, jhv auditor-2), then `ac-check.sh --reviews` per story.
3. Then the batch live check (update the head in its brief), ClickUp poster per card + "in verification", one finisher (drafts only, no PR).

## Next
1. Each re-verifier clean → blind AC auditor per story (Opus xhigh; given only plan-approved.md, worktree, head c00baed, base 3f83b0c, its own folder: jjv `auditor-3/`, jhv `auditor/`, jhu `auditor/`; plus justin-decisions.md where present) → `ac-check.sh --repo <combined wt> --base 3f83b0c --plan <ev>/plan-approved.md --reviews <ev> <verifier ac.json> <auditor ac.json>` per story.
2. All three READY/ACCEPTED → one live check for the batch on Justin's live server (server.env in `evidence/1k5ntzu0b0k/live/`, never print it): each story's "Live check (agent)" lines + whole-app walk; live ACs owed to Justin: jhu AC9, jhv AC13.
3. ClickUp per card: poster uploads verified evidence, main session sets "in verification".
4. One finisher: drafts only (no PR: Justin "I do not want a pr yet").
Model rule this conversation: Opus only (builders/auditors xhigh, others high).
- 2026-12-21T15:45:32Z fixer 3 → 9c4a53b (72dc7e9 AC8 label, 9c4a53b AC10 real install/remove). Delta review brief: briefs/ctxsw-batch1-delta-review-9c4a53b.md (jhv review-6, jjv review-5, jhu review-8). Live check running in parallel at c00baed (test-only diff since).
- 2026-12-21T15:56:36Z delta review clean (jhv review-6, jjv review-5, jhu review-8; MOVE ON at 9c4a53b). Re-verifiers dispatched: briefs/<id>-*-reverifier-9c4a53b-client.md → jjv verifier-4, jhu verifier-3, jhv verifier-3. Next: blind auditors at 9c4a53b (jjv auditor-4, jhu auditor-2, jhv auditor-2), ac-check per story.
- 2026-12-21T16:15:55Z re-verifiers clean on 9c4a53b: jjv verifier-4 ALL 8/8, jhu verifier-3 READY 8/9, jhv verifier-3 READY 12/13. Blind auditors dispatched: briefs/<id>-*-auditor-9c4a53b.md → jjv auditor-4, jhu auditor-2, jhv auditor-2. Live check still running (c00baed build; product identical at 9c4a53b). Next: ac-check --reviews per story with verifier-4/3/3 + those auditors.
- 2026-12-21T16:41:04Z jjv auditor-4 at 9c4a53b NOT clean: AC5 'nothing is sent to the server' counted only handofftest routes (K5s survives). ac-check-9c4a53b.txt NOT ACCEPTED 1 of 8. Next: jjv fixer (test-only) AFTER jhu/jhv auditor-2 finish (they read the worktree at 9c4a53b).
- 2026-12-21T16:55:02Z Justin back; chose portable-compiler Windows build (agent running, briefs/ctxsw-batch1-windows-build.md → evidence/ctxsw-batch1/winbuild/) and Scratch setup for the six owed Windows live ACs (recorded in each justin-decisions.md). Next after build: briefs/ctxsw-batch1-windows-live-check.md. jjv fixer-3 still waits for jhu/jhv auditor-2.
- 2026-12-21T16:58:15Z jhu auditor-2 at 9c4a53b NOT clean: AC1 (no one-tool case; A1-K8 survives), AC8 (stopped-WSL count can't fail; A8-K7 survives). ac-check-9c4a53b.txt NOT ACCEPTED 2 of 9. Windows build done (evidence/ctxsw-batch1/winbuild/, exe in %TEMP%\cb1-win\out). Windows live checker running (briefs/ctxsw-batch1-windows-live-check.md).
- 2026-12-21T17:04:31Z Windows live round 1 stopped at phase 1 (write-set.md: release exe writes fixed real places at window start). Justin OK'd real-setup writes with backup/restore (each justin-decisions.md). Round 2 running: briefs/ctxsw-batch1-windows-live-check-2.md. Combined fixer brief ready (jjv AC5 + jhu AC1/AC8): briefs/ctxsw-batch1-fixer-9c4a53b-client.md, waits for jhv auditor-2.
- 2026-12-21T17:14:59Z jhv auditor-2 at 9c4a53b NOT clean: AC5 (Not-now runs lack Connect/Sources), AC6 (y must keep private), AC8 (newest-first ties), AC10 (real notifier/opener defaults not run). ac-check NOT ACCEPTED 4 of 13. Combined fixer dispatched for jjv AC5 + jhu AC1/AC8 + jhv AC5/6/8/10: briefs/ctxsw-batch1-fixer-9c4a53b-client.md. Next: delta review (jjv review-6, jhu review-9, jhv review-7), re-verifiers, auditors.
- 2026-12-21T17:43:00Z combined fixer done → 4e95603 (3c8630d jjv, d4e03e8 jhu, 4e95603 jhv). NOT test-only: chatupload/limits/notify_windows.go gained the pushToast test seam, so full make check must be rerun on this head (cite nothing from 0b4dd3d) and the reviewer says whether live evidence at c00baed/9c4a53b stands. Delta review: briefs/ctxsw-batch1-delta-review-4e95603.md (jjv review-6, jhu review-9, jhv review-7). If jhv AC10 fails a third blind check: ask Justin.
- 2026-12-21T17:53:48Z Windows live round 2: real app's usage-limit toast reached Windows' list but no pop-up seen in 65 s (open finding, jhv AC13). Justin's 12:53 photo shows the AC10 AUTOMATED TEST's toast ('Leorna test', folder 'my app'), not the app's: NOT evidence for AC13, and never upload it (shows part of the server address and a sign-in code). Told the live checker.
- 2026-12-21T17:58:31Z delta review at 4e95603: jjv review-6 clean, jhu review-9 clean, jhv review-7 one P2 (R7-1, AC10 real starters) → standing 'fix' in justin.json. Reviewer: live evidence from the 9c4a53b exe still stands. Fixer 5 dispatched: briefs/1k5ntzu0jhv-usage-limit-nudge-fixer-5-combined-client.md (native runs wait until leorna-client.exe is gone; runs full make check).
- 2026-12-21 Windows live round 2 done and restored (hashes re-checked by the main session). ACCEPTED: b0u AC16, jhu AC9, jhv AC13 (real pop-up captured 8 s after the line; the notification click went through a small wrapper that set the scratch APPDATA). PARTIAL: b0k AC11 (next day, one-hour reopen, full Sync), b0q AC11 (Windows round trip; real limit), b0t AC13 (Windows round trip; outdated y question). Asked Justin: accept the partials or rerun? %TEMP%\\cb1-win kept until he answers, then delete it and ~/.cache/cb1-wl.
- 2026-12-21 fixer 5 done → 62ab313 (R7-1, R7-2; openConsole seam; full make check EXIT 0 on this head). Delta review dispatched: briefs/ctxsw-batch1-delta-review-62ab313.md (jjv review-7, jhu review-10, jhv review-8). Next: re-verifiers and blind auditors on 62ab313.
