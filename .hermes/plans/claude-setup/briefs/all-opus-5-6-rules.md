# RULES EDITOR brief: every pipeline role on Opus 5.6, never Fable

**Role:** you change the pipeline's rule texts and the test that pins them. **Model/effort:** Opus 5.6, high. You edit the live files under `$HOME` (they sync through `~/.claude-setup.git`; don't commit, don't run `sync.sh`: the main session does both after checking).

## What Justin decided (2026-12-21, his words)
"and from now own update the skill for it never to use fable switch everuything to opus 5.6 and the respective strength", and "make sure either xhigh or high depending on what it is".

So each role keeps its effort and every role's model is Opus 5.6:
`planner Opus 5.6 high; builder Opus 5.6 xhigh; reviewer Opus 5.6 high, every round; fixer Opus 5.6 high; verifier Opus 5.6 high; AC auditor Opus 5.6 xhigh; finisher Opus 5.6 high; pipeline main session Opus 5.6 high`
That is the new routing sentence, word for word, wherever the old one stands. In Agent-tool terms every role is `model: "opus"` (it starts `claude-opus-5-6`, confirmed 2026-12-21) with `effort: "xhigh"` for builder and AC auditor and `"high"` for the rest. `model: "fable"` is never used. Every repo, Full and Mini. Nothing else in the pipeline changes: same steps, same fresh agent per role, same review rounds, same Sol-as-substitute rule.

## Files
Start from the test, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/pipeline-rules.test.sh` (its `RULE_FILES`, `ROUTING`, `old_phrases`, `prose`, table rows, `wrong_pairs`; it passes today). Then find every statement with
`grep -rnIiE 'fable|opus[- ]5[.-]5'` over: `~/.claude/CLAUDE.md`, `~/.claude/setup/codex/`, `~/.claude/project-docs/`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/` (`SKILL.md`, `references/*.md`), `~/.hermes/skills/software-development/{leorna,review-fix-cadence,figma-to-bricks}/`, and `~/.claude/skills/*/SKILL.md` for any other skill that names a pipeline role's model.

## How
1. **Test first.** Change the test to the new rule and watch it fail on today's texts: the new `ROUTING`, the table rows, the pinned prose, the three `model:`/`effort:` values in CLAUDE.md's pipeline paragraph, and the old routing sentence plus the old Fable pairings added to `old_phrases`. Add one check: no rule file names Fable, or Opus 5.5, as a model to use now. Dated history may keep the names (a `*Why …*` or `*(Superseded …)*` note, "supersedes the <date> table (…)"), the way `wrong_pairs` already leaves history out. Prove the new check can fail: put one Fable pairing and one "Opus 5.5" back into a scratch copy of the checkout layout, never into the live files.
2. **Then the texts.** Edit in place, keep each file's style, and make the sentences simpler where the split between round 1 and later rounds no longer matters (the review rounds' scope rules stay). In `CLAUDE.md`'s "Agent models" bullet: date it "user, 2026-12-21; replaces 2026-11-10", and shorten the old cost figures to one line of why: Fable took 56% of the tokens for 39% of the agents, and Justin now wants Opus 5.6 only. In `feature-dispatch/SKILL.md`: the "Only these models" paragraph (Claude: Opus 5.6, `claude-opus-5-6[1m]`; the live child's model is verified on Hermes' first dispatch, because only Claude Code has been confirmed), the role-routing paragraph, the table, the one-line sentence, the board examples and the `delegation.model` line. Keep the rules lean: replace lines, don't stack new ones beside old ones.
3. **Leave alone:** `~/.claude/dream/**`, the token-report scripts and their tests (real past prices), `~/.claude/settings.json`, memory folders (`~/.claude/projects/*/memory`, `~/.hermes/memories`), plans, evidence, other briefs, the three `references/repeat-mistakes.md` files, `harness-guards.test.sh`, and everything under `~/Leorna`. If a project's own `CLAUDE.md` copy in `~/.claude/project-docs/` needs the change, change the project's real file too (`~/.claude/setup/projects.tsv` says where) so the two stay equal, and name it in the report.
4. Other sessions edit these files too: re-read each file right before you write it, and change only the lines you mean to.

## Check
- `bash pipeline-rules.test.sh` passes, and `bash ~/.claude/setup/codex/codex-parity.test.sh` gives the same result as before your change (run it first, before editing).
- The grep above shows only dated history; list what is left, each with why.
- Every SKILL.md you touched stays under 100,000 characters (`~/.claude/setup/trim/trim-check.py size`).

## Skills
`engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`.

## Rules
A Leorna fixer runs on this computer at the same time: don't touch its folders (`~/.cache/cb-f7`, `~/Leorna`), and run nothing heavy. Never run `claude` or `codex`. No commits, no pushes.

## Return
`{status, files_changed[{file, what}], test_red, test_green, new_check_can_fail, left_over[{file, line, why}], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
