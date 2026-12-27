# Fixer brief: the MacBook paper after review 1 (card 1k5ntzu13x7)

**Role:** fresh fixer. No repo change, no commit, no push. Paths under `/home/justin/.hermes/plans/leorna/`.
**You change:** the files in `evidence/1k5ntzu13x7/mac-paper/` (`switch-on-mac-mac-run.md`, `m0-guard.sh`, `m1-tools.sh`, `m1_test.go.txt`, their tests). First copy the four files as they are to `mac-paper/v1/`.
**Findings:** `evidence/1k5ntzu13x7/mac-paper/review-1.md` (1 P1, 12 P2, 7 P3). **Read also** the writer's brief `briefs/1k5ntzu13x7-mac-paper-writer.md` (its protection rules stay in force) and the plan `evidence/1k5ntzu13x7/plan-approved.md`. Code: head `4a2bbfb4e4a0c98086b98a58622427be555971d9` in `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined` (read only).

## Do
1. Check each finding before you change anything (code, script run here, macOS' or Claude Code's documentation); push back with evidence where it is wrong. Fix all valid ones, the P3s too: they are small. For script faults: first a red row in the tests, then the cure, then all old rows again on zsh 5.9 and bash 3.2.
2. **R1-13 and R1-3 first.** After your fix no line may, with any variable empty, unset or set by his own machine (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `ZDOTDIR`, `XDG_*`, `HOME`), reach his real home, his real helper entry, or his login session (`launchctl bootout` without a service name). Add a check that runs before anything starts and fails closed.
3. **R1-2:** how text is typed. Choose the safest way that works without more rights than needed, say what macOS will ask Justin for and why, and give a way without it (he types; how many lines, how many minutes).
4. **R1-11:** the guard may note size and time of his real chat files, never their names' titles, text or a listing in a synced folder.
5. **Questions:** as the review says: 3 and 4 only when needed, 1 without its second half, plus the typing. His test server has no project of its own: the share step makes "Website" and takes it away again, or uses what he names; write both.
6. Read the whole paper once from top to bottom as the session that has to follow it, and as Justin reading his part. New sum of minutes.
STATUS stays NOT READY; "main" installs the files. No heavy runs; scratch `~/.cache/mfix/`, deleted at the end.
**Skills (load, say so):** `leorna`, `receiving-code-review`, `test-driven-development`, `privacy-compliance-guard`.
Return `{status, fixed[{id, what, proof}], pushed_back[{id, why}], questions_for_justin[], minutes{M0, M1, Justin}, skill_lessons[{skill, lesson, evidence, enforce}]}`; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
