# REVIEWER brief, round 2 (full): 1k5ntzu0b0p background chat upload — leorna-client

**Role:** fresh, independent REVIEWER, report only. You never saw the build. Change no source, commit nothing; write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/review-2/` and your scratch `~/.cache/b0p-r2cl/` (literal; short real TMPDIR `~/.cache/b0p-r2cl/t`). **Model/effort:** Opus 5.5, high.

## What to review
ClickUp card 1k5ntzu0b0p, "Coding chats upload to Leorna in the background, with secrets removed", client part: a background helper (`--chat-upload-helper`) started at login on Windows/macOS/Linux that reads Claude Code and Codex chat files from where it stopped (also inside running WSL systems), removes secrets before anything is sent (gitleaks 8.30.1 rules + 7 own, every upload path), obeys the user's mode, folders, private chats and pause, keeps progress in a local store as the queue, backs off when offline, hands over after an app update, and honours the company switch, deletes and 409/503 answers.
- Worktree: `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, branch `feat/1k5ntzu0b0p-background-chat-upload`.
- Range: base `8170bb8c48b53d260c67c0ae2808b6dcf3ce8802` (story 1's client head; stacked, never main) .. head `8690d79ac82fb397c322ffffaf4cf6bfc8df1c16`.
- Control plane it runs against: `249e35df0cc9fa17e4ac785d1b9f403905632bdb` (reviewed clean; build your own `git clone --shared` copy for the e2e tests).
- Approved plan (the spec; AC1–AC14 agent-run, AC15 `(live)` = Justin's): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md`. Justin approved every ⭐ (Q1–Q8).
- Builder's 31 rulings ("My ruling, not yet confirmed"): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/builder/INVENTORY.md`. Judge each.
- Notes from the control-plane review for you (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/follow-ups.md`): one stuck chat answering 503 with no Retry-After may hold back every other chat if the client stops the whole cycle on a 5xx; a chat restarted from 0 with fewer messages keeps old higher-numbered messages server-side (matters for the "file replaced" rule).

## Skills to load (say so)
`leorna` (reviewer rules), `engineering-best-practices`, `requesting-code-review` and `code-review-practice` (report only), `security-best-practices`, `privacy-compliance-guard`, `authorized-write-safety`, `mutation-testing-discipline`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Look especially at
- **Privacy:** can any chat text, tool output, thinking, secret, folder name or path reach the server unscrubbed or against the user's choice (mode not chosen, private chat, paused, switch off, chat from before the choice, deleted chat)? Every upload path (helper, manual hand-off, Share title).
- **Secret remover:** rule loading, failure behaviour, what it misses (the plan's D6 limits), performance on 100+ MB chats.
- **Reading:** chats over 32 MiB, files replaced or shortened, partial last lines, WSL (never starts a stopped system, skips Docker), Windows paths.
- **Queue and back-off:** nothing lost or duplicated across restarts, offline, 409/403/503/429, Retry-After; one bad chat not blocking the rest.
- **Process:** single instance lock, hand-over after update, start-at-login entries (Windows Run, LaunchAgent, systemd/autostart) and that tests never touch the real ones.
- Whether the 14 AC tests can fail and match their ACs; realistic edge cases on Windows, macOS and WSL.

## How
- Run the gates on head yourself: Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first, keep `/usr/local/bin`; `docker start leorna-test-pg`; your own ClickHouse/MongoDB containers `b0p-r2cl-*` (removed at the end); Chrome needs `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`; `make check`, `node --test scripts/*-ui.test.cjs`, `make lint audit`, the 14 AC tests by exact name (env per the plan and the builder's INVENTORY). Never edit the worktree; use your own clone if needed. Never touch Justin's real `~/.claude`, `~/.codex`, sign-in, Run key or Credential Manager.
- Memory: SIGTERM/143/137/"Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`); mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Long commands in the background with `timeout 165 tail --pid=<pid> -f /dev/null` waits.

## Output
1. Write `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/review-2/review.json`: `{"round": 2, "scope": "full", "from": "8170bb8c48b53d260c67c0ae2808b6dcf3ce8802", "head": "8690d79ac82fb397c322ffffaf4cf6bfc8df1c16", "findings": [{"id": "R2-1", "severity": "P0|P1|P2|P3", "file_line": "...", "claim": "...", "scenario": "<5+ words: who does what, what goes wrong>"}]}` (empty `findings` when clean). Every P0–P2 needs a concrete real-use scenario. P0/P1: security or privacy hole, guard bypass, false AC, wrong block of normal work; P2: a bug a real person could plausibly hit (Windows, macOS, WSL included) or a test that can't fail; P3: cosmetic, docs, deliberate evasion only.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0p-background-chat-upload --base 8170bb8c48b53d260c67c0ae2808b6dcf3ce8802 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p` and quote its last line.
3. Return as text: `{verdict: clean|findings, findings[...], ac_status[{ac, accepted, test, evidence}], gates[{name, exit}], found_else[], skill_lessons[]}`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`

## Round 2 context
Round 1 (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/review-1/review.json`) found R1-1 (P1, folder switch ignored WSL chats) and R1-2…R1-6 (P2: Windows program identity read late; `-H windowsgui` commands printed nothing; private/delete didn't hold for unfound chats; `scheme://:pw@host` missed; AC10's stopped-WSL clause couldn't fail). Fixer 1's 7 commits `29b7ee6..8690d79` fix them (report and rulings: `.../evidence/1k5ntzu0b0p/fixer-1-client/`; new AttachConsole ruling for R1-3, a `*` source for folder states and private placeholders for R1-1/R1-4; AC5 and AC10 tests strengthened). Review the **whole story** again from `8170bb8` (Full, round 2), confirm each R1 finding is closed, and judge the fixer's three rulings. The fixer could not build the real `leorna-client.exe` for Windows (cgo, no Windows C compiler): its R1-3 proof used `cmd/leorna-chat-helper` linked the same way; judge whether that proof is enough. P3s R1-7…R1-11 are in `follow-ups.md`: don't repeat them unless a new fact changes their severity.
