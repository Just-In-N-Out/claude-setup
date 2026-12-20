# pipeline-all-opus: every pipeline role on Opus 5.5, no more Fable (Mini)

Pipeline: **Mini**. Repo: the setup repo `~/.claude-setup.git` (work tree `$HOME`). Base: `main` at `e03bab90` when planned; `main` moved to `e3b84916` while the plan was written (other sessions' syncs: memory notes, plans, the library patch), and none of the touched files changed (`git diff --name-only e03bab90 e3b84916` checked by file name); the proof from this file's own blocks was rerun on `e3b84916` (`E/planner/proof-from-plan.log`). Planned 2026-12-20 by Opus 5.5 high.

Evidence folder: `~/.hermes/plans/claude-setup/evidence/pipeline-all-opus/` (`E` below). The planner's prototype, logs and scripts are in `E/planner/`.

## Questions for Justin (⭐ = recommended)

1. **FigmaToBricksV2 too?** Its own memory note (`all-opus-high.md`, 2026-11-26) says that project went back to "the original pipeline with Fable". You said "everything".
   - ⭐ **Yes, every project.** The global table has no Fable, and the main session adds a dated 2026-12-20 line to the Figma note after the merge (Docs & records, below).
   - No: FigmaToBricksV2 keeps Fable for its planner and round-1 reviewer; the Figma note stays as it is.
2. **Codex pipeline model.** Codex roles run on `gpt-6-astra` high (`~/.claude/setup/codex/pipeline-model.toml`); Codex can't run Opus, and its header already says the per-role Claude models are "Claude Code only".
   - ⭐ **Leave it.** This job changes the Claude routing only; `~/.codex/AGENTS.md` is rebuilt from the new `CLAUDE.md` by `sync.sh` at the finish.
   - Switch it too (say to which model; `set-pipeline-model.sh` only takes a model from `~/.codex/models_cache.json`).
3. **The stalled `fable-planner-only` story** (branch and worktree `~/.claude-setup-wt/fable-planner-only` at `9f6d93b8`, never merged; it moved round 1 to Opus 5.5 **xhigh** and kept Fable for the planner). This job supersedes it.
   - ⭐ **Retire it:** the main session puts a "Superseded 2026-12-20 by pipeline-all-opus, not merged" line at the top of its plan; branch and worktree stay on disk until you say to delete them.
   - Delete its branch and worktree now (you approve the removal).
4. **Token report.** `feature-dispatch/scripts/token-report/` prices and counts Fable runs (`analyze.py`, `extras.py`, `report.py` and their test). ⭐ **Keep it**: it measures past stories and states no routing. Nothing in this plan touches it.
5. **Round-1 effort.** The brief says Opus 5.5 **high** for round 1 (the dropped `fable-planner-only` plan had xhigh). ⭐ **high**, as written here; say "xhigh" and the planner amends the sentence, rows and AC3.

## Playback

Justin, 2026-12-20: "from now on run everything on opus 5.5 okk no more fable", then "no more fable all opus 5.5". Today (2026-11-10 routing) Fable 5.2 high runs the planner and the round-1 reviewer. After this job no role runs on Fable: the planner and the round-1 reviewer move to **Opus 5.5 high**, and every other role keeps its model and effort. The memory note `all-roles-opus.md` already makes the main session dispatch this way; this job makes every rule file say it, and the routing test keep it so.

The new routing sentence, word for word in every file that states it:

> planner Opus 5.5 high; builder Opus 5.5 xhigh; reviewer every round Opus 5.5 high; fixer Opus 5.5 high; verifier Opus 5.5 high; AC auditor Opus 5.5 xhigh; finisher Opus 5.5 high; pipeline main session Opus 5.5 high

## Acceptance criteria (all proposed: the request gave none)

The three tests are in `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/pipeline-rules.test.sh` (`$T` below, a path relative to the checkout root). Each is run from the worktree as `bash <worktree>/$T <test name>` and passes when it prints `ok 1 - <test name>`. Nothing here is visual: the evidence for each is a terminal capture of that run. No `(live)` ACs.

- AC1 (proposed): Given the story's head, when the routing check runs, then the new routing sentence is word for word in `CLAUDE.md`, feature-dispatch `SKILL.md`, `mini-pipeline.md`, the `leorna` skill and the `review-fix-cadence` skill; both role tables give the Planner and the round-1 Reviewer rows **Opus 5.5** / **high**; the `CLAUDE.md` pipeline paragraph gives `model: "opus"` to every role; the Agent models bullet is dated 2026-12-20 and keeps the 2026-11-10 *Why* cost note marked "replaced 2026-12-20"; none of the 40 retired phrases is left; no rule file or project `CLAUDE.md` copy names Fable outside a `*Why …*` or `*(Superseded …)*` note; and the Codex `AGENTS.md` built from the checkout has the sentence. Test: `routing_text_agrees`
- AC2 (proposed): Given a copy of the story's head with Fable written back outside a dated `*Why …*` or `*(Superseded …)*` note (a role-table row, the routing sentence, a new line in `CLAUDE.md`, a sentence with no role word, in lower or upper case, a numbered step, a board example, the Codex header), when the routing check runs on that copy, then it fails and names the file, and the line for a new sentence; an unchanged copy, and copies that add Fable only inside a dated `*Why …*` or `*(Superseded …)*` note, pass. Test: `no_fable_anywhere`
- AC3 (proposed): Given a copy of the story's head with xhigh written onto the planner or round 1 (the Planner row, the round-1 row, a new sentence naming the planner, "Round 1" or "round-1", `CLAUDE.md` step 5, the pipeline paragraph), when the routing check runs on that copy, then it fails and names the file, and the line for a new sentence; copies that add "The builder runs on Opus 5.5 xhigh.", "The AC auditor runs on Opus 5.5 xhigh." or "Round 10 is never reached at xhigh." pass. Test: `high_for_planner_and_round1`

Not covered, by design (the same limits as check 7 today): a statement split over two sentences or two unindented lines, and a role named by another word ("the first review runs on xhigh").

On the base all three fail (`E/planner/proto-red-base.log`): `routing_text_agrees` with "lacks the routing sentence" in all five files; the other two with "unchanged: routing_text_agrees fails on a right copy".

## What changes, file by file

All files are tracked directly in the setup repo; paths are `$HOME`-relative (in the worktree: `<worktree>/<path>`). Line numbers are today's. The edits are made by one script (block 1 below): 35 edits in 8 files, each refusing unless its old text is there exactly once.

| File | Lines | Change |
|---|---|---|
| `.claude/CLAUDE.md` | 15, 20, 100 | Pipeline paragraph: `builder and AC auditor` xhigh; `planner, every reviewer, fixers, verifier and finisher` `model: "opus"`, `effort: "high"`; date 2026-12-20. Step 5: "every round on Opus 5.5 high". Agent models: the new sentence, `(user, 2026-12-20; replaces 2026-11-10)`, a new `*Why (2026-12-20): …*` with Justin's words, the old note kept as `*Why (2026-11-10 routing, replaced 2026-12-20): …*`; "(Fable and Opus share the Claude subscription)" dropped |
| `.hermes/skills/autonomous-ai-agents/feature-dispatch/SKILL.md` | 29, 88, 94, 98, 100, 107, 109, 110, 114, 115, 119, 283 | Mini summary; "Only these models": Opus 5.5 for every Claude role, Fable kept in a `*(Superseded 2026-12-20: …)*` note; routing heading dated 2026-12-20 and "supersedes the 2026-11-10 table (…)"; the two rows; the one-line routing with the new Why first and the old one marked "replaced 2026-12-20"; "the held Claude (Opus) roles"; "The planner does the architecture"; board example `opus-5.5 high`; the review-order parenthesis; the `claude-fable-5-2` delegation hint dropped; the builder-returns step |
| `…/feature-dispatch/references/mini-pipeline.md` | 16, 20, 22, 28, 32, 36, 38, 40, 44 | Heading date, the two rows, the one-line routing, board example, steps 1 and 3, "an Opus high re-plan", "(applies to every Mini role: all run on Opus)" |
| `…/feature-dispatch/references/model-routing.md` | 9 | "a Claude role (any role in the table)" |
| `…/feature-dispatch/references/review-loop.md` | 11 | "Every round is reviewed by a fresh Opus 5.5 high agent: round 1, …" (2026-12-20) |
| `…/feature-dispatch/references/away-and-recovery.md` | 55 | "(Opus 5.5 xhigh or high, SKILL.md's role table)" |
| `.hermes/skills/software-development/leorna/SKILL.md` | 87, 88 | The routing sentence dated 2026-12-20; "fresh Opus full review 1" |
| `.hermes/skills/software-development/review-fix-cadence/SKILL.md` | 21, 23, 52 | "Opus plan → … fresh Opus full review 1", the routing sentence dated 2026-12-20, "Preserve the approved plan", "Every round is a fresh Opus 5.5 high reviewer." |
| `…/feature-dispatch/scripts/pipeline-rules.test.sh` | throughout | The test (block 2) |

**Left as they are, on purpose:**
- Dated history that names Fable: every `*Why …*` note, the new `*(Superseded 2026-12-20: …)*` note in "Only these models", and "supersedes the 2026-11-10 table (…)". They say what was true then; check 8 leaves them out.
- `scripts/token-report/` and its test (question 4).
- `~/.claude/setup/codex/agents-header.md`, `pipeline-model.toml`, `set-pipeline-model.sh` (question 2). `~/.codex/AGENTS.md` is not tracked; `sync.sh` rebuilds it at the finish.
- Project `CLAUDE.md` copies (`~/.claude/project-docs/*/CLAUDE.md`): none names Fable or a round's model (grep: no hit). The Figma copy says "each on the model and effort the global routing gives its round", still right.
- `~/.claude/skills/leorna/references/gates.md`: the sibling job `win-state-check` edits it; this job does not touch it (no routing text there).
- Lesson lines in library skills that mention the story name "fable-planner-only" (`implementation-planning`, `mutation-testing-discipline`, `code-review-practice`): story names, not routing; the test doesn't scan them.
- Tracked memory notes: changed by the main session after the merge (Docs & records), never by the builder.
- No hook, `sync.sh`, `sync.test.sh`, `codex-parity.test.sh`, `ac-check.test.sh` or `review-check.test.sh` pins the routing words (grep for `fable`, `round-1 reviewer`, `later-round`, `Agent models`: the only hit is `pipeline-rules.test.sh`).

## The test, first

`pipeline-rules.test.sh` changes in these places (block 2 is the complete diff):

1. `ROUTING` is the new sentence (checks 1 and 9).
2. Check 2: the pipeline paragraph must hold `builder and AC auditor` `model: "opus"`/`"xhigh"` and `planner, every reviewer, fixers, verifier and finisher` `model: "opus"`/`"high"`.
3. Check 3: the Planner and round-1 rows are `**Opus 5.5**` / `**high**` and must not say xhigh or Fable; the Builder and AC auditor rows must not say Fable.
4. Check 4: the Agent models bullet holds `2026-12-20` as well as `2026-11-10`.
5. Check 5: 16 retired phrases join `old_phrases` (40 in all), so no Fable routing wording can come back (`planner Fable 5.2 high`, `` `model: "fable"` ``, `Fable plan`, `Reviewer (fresh Fable`, `fable-5.2 high`, `Opus or Fable`, …). None of them is in the history that stays (a phrase like "Fable review" is left out because the kept 2026-11-10 *Why* says "a Fable review $10.21").
6. Check 6: the pins that named Fable now pin the Opus wording, and two new pins hold the kept 2026-11-10 *Why* notes with their "replaced 2026-12-20" mark (61 pins).
7. Check 7: `wrong_pairs` becomes `rule_lines pairs`, and its role words gain the planner and round 1 (`[Pp]lanner|[Rr]ound[ -]1([^0-9]|$)`), so a clause putting xhigh (or Fable) on either is refused. On the base it would flag exactly the 15 Fable routing clauses this job removes, and nothing else (`E/planner` run, see "Proof").
8. **New check 8:** `rule_lines fable` reads every rule file and project copy (wrapped lines joined, dated history left out, as check 7 does) and refuses any line that still says Fable in any letter case. This is the fail-closed rule: with no Fable role left, no grammar has to be read.
9. Check 9 is the old check 8 (the Codex copy), renumbered.
10. Two tests run only when named (they change copies of today's wording, so they would pin it if they ran by default): `no_fable_anywhere` (AC2: 10 copies refused, 3 pass) and `high_for_planner_and_round1` (AC3: 7 refused, 4 pass). Each case copies the files `routing_text_agrees` reads into a fresh `mktemp -d` folder under `$TMPDIR`, makes one change, runs the copy's own test, and checks the result line exactly (`grep -qx`): the planner's first prototype matched `ok 1 - …` as a substring, which `not ok 1 - …` also contains, and a broken copy passed. A passing case removes its folder; a failing one keeps it and says so.

**Mutations of the test itself the builder must show are caught** (`E/planner/mutate.sh`, each in a fresh copy of the worktree's files, never in the worktree; all nine were caught on the planner's prototype, `E/planner/proto-mutations.log`):

| Id | Change to `pipeline-rules.test.sh` | Caught by |
|---|---|---|
| Ta | Check 8 reads nothing (`p=""`) | `no_fable_anywhere`: "no-role-word: routing_text_agrees still passes" |
| Tb | `tolower(l) ~ /fable/` → `l ~ /Fable/` | `no_fable_anywhere`: "lower-case: … still passes" |
| Tc | Drop `[Pp]lanner\|` from the role words | `high_for_planner_and_round1`: "planner-sentence: … still passes" |
| Td | Drop the round-1 alternative | `high_for_planner_and_round1`: "round1-sentence: … still passes" |
| Te | `[Rr]ound[ -]1` → `[Rr]ound 1` | `high_for_planner_and_round1`: "round-1-hyphen: … still passes" |
| Tf | Drop `([^0-9]\|$)` after round 1 | `high_for_planner_and_round1`: "round-10: routing_text_agrees fails on a right copy" |
| Th | Stop leaving out `*Why …*` notes | `routing_text_agrees` on head |
| Ti | Stop leaving out `*(Superseded …)*` notes | `routing_text_agrees` on head |
| Tj | Planner row back to `**Fable 5.2**` | `routing_text_agrees` on head |

Overlap, on purpose: a Fable word in a row or the routing sentence is refused by checks 1, 3 or 5 before check 8 reads it, so removing one of the new `old_phrases` or a row's `-- Fable` is not caught alone (check 8 still refuses the line). They stay as the brief asks, a second net for wrapped text (check 5 reads files flat).

The run is light (about 11 s for the three tests on the prototype, no big diffs); the earlyoom rule still applies to any killed command.

## Tasks (builder, Opus 5.5 xhigh)

Skills: `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the test is the guard). About 25 minutes. Mini's "more than ~3 source files" rule does not apply: eight of the nine files get wording only, from one script.

1. **Worktree.** `git --git-dir=$HOME/.claude-setup.git worktree add ~/.claude-setup-wt/pipeline-all-opus -b pipeline-all-opus main` (as the earlier setup-repo stories did). Record the base: `git -C ~/.claude-setup-wt/pipeline-all-opus rev-parse HEAD`. Baseline: `bash ~/.claude-setup-wt/pipeline-all-opus/$T` prints `ok 1 - routing_text_agrees`. Point `TMPDIR` at a folder of your own under `~/.cache/pipeline-all-opus-builder/` for every run.
2. **Base tallies (the regression gate).** At the base, run `ac-check.test.sh`, `review-check.test.sh`, `~/.claude/setup/codex/codex-parity.test.sh`, `~/.claude/setup/sync.test.sh` and every `~/.claude/hooks/tests/*.test.sh` from the worktree, twice each, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, and save for each suite the sorted names of the tests that passed in either run as `E/base-tallies/<suite>.ok` (the method of `pipeline-token-diet.md` task 0; `existing_suites_pass` reads them).
3. **Red.** Save block 2 to a file outside the worktree and apply it in the worktree: `patch -p1 --dry-run < file`, then `patch -p1 < file`. Run `bash <worktree>/$T routing_text_agrees no_fable_anywhere high_for_planner_and_round1`: three `not ok` (see "Acceptance criteria"). Capture to `E/builder/red.log`.
4. **Green.** Save block 1 to a file outside the worktree and run `python3 file <worktree>`: it prints `35 edits in 8 files` (or names the old text it can't find and writes nothing: then stop and report, `main` has moved under it). Rerun step 3's command: three `ok`. Capture one log and one terminal-capture image per AC to `E/builder/`, file names `ac<n>-<test>-<head7>.log/.png`.
5. **Mutations.** Ta to Tj: `bash E/planner/mutate.sh <worktree> E/builder/mutations.log`. It only reads the worktree: each mutant is made in a fresh copy under `$TMPDIR`. All nine caught.
6. **Regression.** `PIPELINE_RULES_BASE=E/base-tallies systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 bash <worktree>/$T existing_suites_pass` ends `ok 1 - existing_suites_pass`; and the default run `bash <worktree>/$T` prints `ok 1 - routing_text_agrees`. Capture to `E/builder/regression.log`.
7. **Scope gate and commit.** `git -C <worktree> status --porcelain --untracked-files=all` shows the nine files and nothing else (this repo hides untracked files by default). One commit of exactly those nine: `pipeline-all-opus: every role on Opus 5.5; no rule file names Fable outside dated history`. Plain `git commit`, no author override, no AI trailer; `CLAUDE.md` is allowed in this repo. `git -C <worktree> diff --name-only <base> HEAD` lists the nine. Stop at `ready-for-review` with the branch, base and head. The builder does not merge, sync or push, and edits no memory note.

The round-1 reviewer diffs `<base>..HEAD` in the worktree; it runs on Opus 5.5 high (this job's own routing).

## After acceptance (not the builder)

- **Finisher (Opus 5.5 high):** rebase on local `main`; for a pure rebase, the rebase receipt (`ac-verification.md`, "Setup-repo stories": from the finisher's rebase to the merge nobody runs `sync.sh`).
- **Main session:** the `--ff-only` merge (`git --git-dir=$HOME/.claude-setup.git merge --ff-only pipeline-all-opus`), then **Docs & records**:
  - `~/.claude/projects/-home-justin-Leorna/memory/all-roles-opus.md`: "until the rule files are updated (job `pipeline-all-opus`)" → "the rule files say it since <merge commit>".
  - If question 1 is "yes": `~/.claude/projects/-Users-justin-Documents-FigmaToBricksV2/memory/all-opus-high.md` gets a dated line ("2026-12-20: Justin, 'no more fable all opus 5.5': every role on Opus 5.5, planner and round-1 reviewer Opus 5.5 high; the 2026-11-26 Fable table ended") and a new description; its `MEMORY.md` index line says the same; `run-without-stopping.md` line 41's routing parenthesis gets "(then; since 2026-12-20 no Fable)". This also closes `fable-planner-only` follow-up R1-1.
  - If question 3 is "retire": the "Superseded 2026-12-20 by pipeline-all-opus, not merged" line at the top of `~/.hermes/plans/claude-setup/fable-planner-only.md`.
  - Run `~/.claude/setup/sync.sh` once: it rebuilds `~/.codex/AGENTS.md` and pushes. Check: `bash ~/.claude/setup/codex/build-codex.sh --check` exits 0; `grep -c 'reviewer every round Opus 5.5 high' ~/.codex/AGENTS.md` prints at least 1; `bash ~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/pipeline-rules.test.sh` prints `ok 1 - routing_text_agrees` on `$HOME`. The Mac gets it at its next pull.
- A running main session keeps its loaded `CLAUDE.md`; the memory note already routes every role to Opus, so nothing changes for it.

## Risks

- Every agent is now one model family: the second pair of eyes from a different model on plans and round 1 ends. The separate fresh agents and the verifier-then-blind-auditor proofs stay. That is the request; noted so it is a known trade.
- `main` moves with every `sync.sh` from any session. Block 1 refuses a file whose old text is not there exactly once, so a moved `main` shows up as a stop, not a wrong edit; `patch --dry-run` does the same for the test.
- The Mac runs the same test: the new code uses only bash 3.2 features (`${@:2}`, `$(( ))`, no `mapfile` or `declare -A`), POSIX awk (`tolower`, `ENVIRON`, `index`), `grep -qx`, `cp -R src/. dst/` and `mktemp -d <template>`; it was run only on the desktop (GNU tools). The reviewer should read it for BSD differences.
- Skill size: `feature-dispatch/SKILL.md` is 79,520 characters today and grows by about 300 (Hermes' limit is 100,000), so nothing needs moving to `references/`.
- Sibling job `win-state-check` edits the `leorna` skill's `references/gates.md` only; if it also lands a change near `leorna/SKILL.md` lines 87–88, the finisher's rebase shows it.

## Proof (planner's prototype, 2026-12-20)

In a `git archive` copy of `e03bab90`, and again of `e3b84916` from this file's blocks (the touched files and their neighbours), with the two blocks below pulled from this file by a script (one `python` block and one `diff` block, counts asserted) and applied as the tasks say:
- base, the old test: `ok 1 - routing_text_agrees`;
- the new test on the base: `not ok` for all three tests (`E/planner/proto-red-base.log`);
- the new test and the wording edits: `ok 1 - routing_text_agrees`, `ok 2 - no_fable_anywhere`, `ok 3 - high_for_planner_and_round1`, no folder left in `$TMPDIR` (`E/planner/proto-green.log`, `E/planner/proof-from-plan.log`);
- Ta to Tj: each caught as the table says (`E/planner/proto-mutations.log`).

## Block 1: the wording edits

```python
#!/usr/bin/env python3
# pipeline-all-opus: the wording edits. Usage: python3 wording-edits.py <checkout root>
# Each edit replaces text that must occur exactly once in its file; if any old text is missing or
# repeated, nothing is written and the script says which (exit 1).
import sys, pathlib

OLD_R = ("planner Fable 5.2 high; builder Opus 5.5 xhigh; reviewer round 1 Fable 5.2 high, later rounds Opus 5.5 high; "
         "fixer Opus 5.5 high; verifier Opus 5.5 high; AC auditor Opus 5.5 xhigh; finisher Opus 5.5 high; "
         "pipeline main session Opus 5.5 high")
NEW_R = ("planner Opus 5.5 high; builder Opus 5.5 xhigh; reviewer every round Opus 5.5 high; "
         "fixer Opus 5.5 high; verifier Opus 5.5 high; AC auditor Opus 5.5 xhigh; finisher Opus 5.5 high; "
         "pipeline main session Opus 5.5 high")
WHY = ('*Why (2026-12-20): Justin, "from now on run everything on opus 5.5 okk no more fable", '
       'then "no more fable all opus 5.5"; no role runs on Fable any more.*')
FD = ".hermes/skills/autonomous-ai-agents/feature-dispatch"
SD = ".hermes/skills/software-development"

EDITS = {
  ".claude/CLAUDE.md": [
    ('with the model and effort of its role (user, 2026-11-10; "Agent models" below): planner and round-1 reviewer '
     '`model: "fable"`, `effort: "high"`; builder and AC auditor `model: "opus"`, `effort: "xhigh"`; '
     'later-round reviewers, fixers, verifier and finisher `model: "opus"`, `effort: "high"`.',
     'with the model and effort of its role (user, 2026-12-20; "Agent models" below): builder and AC auditor '
     '`model: "opus"`, `effort: "xhigh"`; planner, every reviewer, fixers, verifier and finisher '
     '`model: "opus"`, `effort: "high"`.'),
    ("report only; round 1 on Fable 5.2 high, every later round on Opus 5.5 high)",
     "report only; every round on Opus 5.5 high)"),
    ("- **Agent models (user, 2026-11-10; replaces 2026-11-09):** " + OLD_R + ". Each role is a fresh agent. *Why: in the stories",
     "- **Agent models (user, 2026-12-20; replaces 2026-11-10):** " + NEW_R + ". Each role is a fresh agent. "
     + WHY + " *Why (2026-11-10 routing, replaced 2026-12-20): in the stories"),
    ("at a Claude limit (Fable and Opus share the Claude subscription).", "at a Claude limit."),
  ],
  FD + "/SKILL.md": [
    ("Mini (Fable plan, Opus build, one full fresh Fable review, then the same loop of reviews of the fixes)",
     "Mini (a plan, a build, one full fresh review, then the same loop of reviews of the fixes)"),
    ("Claude: **Opus 5.5** (`claude-opus-5-5[1m]`) and **Fable 5.2** (`claude-fable-5-2`; added 2026-11-09, verify the "
     "live child's model on its first dispatch), both his Claude subscription.",
     "Claude: **Opus 5.5** (`claude-opus-5-5[1m]`), his Claude subscription, for every Claude role. *(Superseded "
     '2026-12-20: Fable 5.2, claude-fable-5-2, added 2026-11-09 for the planner and round-1 reviews; Justin: "no more '
     'fable all opus 5.5".)*'),
    ('**Role routing (Justin, 2026-11-10: "ok yes change this pipeline everywhere", the pipeline-token-diet plan).**',
     "**Role routing (Justin, 2026-12-20, the pipeline-all-opus plan: every role on Opus 5.5; the 2026-11-10 table "
     "with the planner and round 1 moved to Opus 5.5 high).**"),
    ("It supersedes the 2026-11-09 table (a Fable reviewer every round, the verifier on Fable, xhigh fixers),",
     "It supersedes the 2026-11-10 table (planner and round-1 reviewer on Fable 5.2 high; before it, the 2026-11-09 "
     "table: a Fable reviewer every round, the verifier on Fable, xhigh fixers),"),
    ("| Planner (architecture and design) | **Fable 5.2** | **high** |",
     "| Planner (architecture and design) | **Opus 5.5** | **high** |"),
    ("| Reviewer, round 1 (the whole story; separate, fresh), every repo | **Fable 5.2** | **high** |",
     "| Reviewer, round 1 (the whole story; separate, fresh), every repo | **Opus 5.5** | **high** |"),
    ("In one line: " + OLD_R + ". *Why (2026-11-10): since",
     "In one line: " + NEW_R + ". " + WHY + " *Why (2026-11-10, replaced 2026-12-20): since"),
    ("the held Claude (Opus or Fable) roles", "the held Claude (Opus) roles"),
    ("The Fable planner does the architecture and design", "The planner does the architecture and design"),
    ('(`model="fable-5.2 high"`, `model="opus-5.5 xhigh"`, `model="gpt sol-6.1 high"`)',
     '(`model="opus-5.5 high"`, `model="opus-5.5 xhigh"`, `model="gpt sol-6.1 high"`)'),
    ("(round 1 reviewed on Fable 5.2 high, later rounds on Opus 5.5 high, fixes on Opus 5.5 high)",
     "(every round reviewed on Opus 5.5 high, fixes on Opus 5.5 high)"),
    ("`delegation.model 'claude-opus-5-5[1m]'`, or `'claude-fable-5-2'` for a Fable role)",
     "`delegation.model 'claude-opus-5-5[1m]'`)"),
    ("a fresh **Fable 5.2 high full review**", "a fresh **Opus 5.5 high full review**"),
  ],
  FD + "/references/mini-pipeline.md": [
    ("## Roles (Justin, 2026-11-10: same routing as Full)",
     "## Roles (Justin, 2026-12-20: same routing as Full, every role on Opus 5.5)"),
    ("| Planner | **Fable 5.2** | **high** |", "| Planner | **Opus 5.5** | **high** |"),
    ("| Reviewer, round 1 (the one full review; separate, fresh, never saw the build) | **Fable 5.2** | **high** |",
     "| Reviewer, round 1 (the one full review; separate, fresh, never saw the build) | **Opus 5.5** | **high** |"),
    ("In one line: " + OLD_R + ".", "In one line: " + NEW_R + "."),
    ("`fable-5.2 high (mini)`", "`opus-5.5 high (mini)`"),
    ("1. **Planner (Fable 5.2 high).**", "1. **Planner (Opus 5.5 high).**"),
    ("3. **Reviewer (fresh Fable 5.2 high).**", "3. **Reviewer (fresh Opus 5.5 high).**"),
    ("(usually a Fable high re-plan or the Full review order)", "(usually an Opus high re-plan or the Full review order)"),
    ("(applies to every Mini role on Claude, Fable or Opus)", "(applies to every Mini role: all run on Opus)"),
  ],
  FD + "/references/model-routing.md": [
    ("a Claude role (Opus or Fable: any role in the table)", "a Claude role (any role in the table)"),
  ],
  FD + "/references/review-loop.md": [
    ("- Round 1 is reviewed by a fresh Fable 5.2 high agent; every later round (Full's whole-story round 2, the delta "
     "rounds, a full round the referee asks for) by a fresh Opus 5.5 high agent (2026-11-10, `SKILL.md` role table).",
     "- Every round is reviewed by a fresh Opus 5.5 high agent: round 1, Full's whole-story round 2, the delta rounds "
     "and a full round the referee asks for (2026-12-20, `SKILL.md` role table)."),
  ],
  FD + "/references/away-and-recovery.md": [
    ("(Fable 5.2 high or Opus 5.5 xhigh/high, SKILL.md's role table)", "(Opus 5.5 xhigh or high, SKILL.md's role table)"),
  ],
  SD + "/leorna/SKILL.md": [
    ("- **Models by role (Justin, 2026-11-10):** each role is a fresh agent: " + OLD_R + " (",
     "- **Models by role (Justin, 2026-12-20):** each role is a fresh agent: " + NEW_R + " ("),
    ("  - fresh Fable full review 1 → fresh Opus fixer", "  - fresh Opus full review 1 → fresh Opus fixer"),
  ],
  SD + "/review-fix-cadence/SKILL.md": [
    ("(Justin, 2026-11-10 routing; 2026-10-28: loop until clean): **Fable plan → user go → Opus build → fresh Fable full review 1 →",
     "(Justin, 2026-12-20 routing; 2026-10-28: loop until clean): **Opus plan → user go → Opus build → fresh Opus full review 1 →"),
    ("Each role is a new fresh agent on the 2026-11-10 routing: " + OLD_R + ".",
     "Each role is a new fresh agent on the 2026-12-20 routing: " + NEW_R + "."),
    ("Preserve Fable planning,", "Preserve the approved plan,"),
    ("Round 1 is a fresh Fable 5.2 high reviewer; every later round a fresh Opus 5.5 high reviewer.",
     "Every round is a fresh Opus 5.5 high reviewer."),
  ],
}

def main():
    root = pathlib.Path(sys.argv[1])
    out, bad, n = {}, [], 0
    for rel, edits in EDITS.items():
        p = root / rel
        t = p.read_text()
        for old, new in edits:
            c = t.count(old)
            if c != 1:
                bad.append(f"{rel}: old text found {c} times: [{old[:90]}]")
                continue
            t = t.replace(old, new); n += 1
        out[p] = t
    if bad:
        print("\n".join(bad)); print("nothing written"); sys.exit(1)
    for p, t in out.items():
        p.write_text(t)
    print(f"{n} edits in {len(out)} files")

main()
```

## Block 2: the test diff

```diff
--- a/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/pipeline-rules.test.sh
+++ b/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/pipeline-rules.test.sh
@@ -3,6 +3,9 @@
 # pipeline's model routing and changed rules read the same in every file that states them.
 #   bash pipeline-rules.test.sh                    the default run (routing_text_agrees)
 #   bash pipeline-rules.test.sh <test> [<test>…]   just those, numbered TAP: "ok 1 - <test>"
+# Story pipeline-all-opus (~/.hermes/plans/claude-setup/pipeline-all-opus.md, 2026-12-20) moved every role to
+# Opus 5.5: no rule file may name Fable outside dated history (check 8). no_fable_anywhere and
+# high_for_planner_and_round1 change copies of today's wording, so they run only when named.
 # existing_suites_pass (the regression run of the other suites) runs only when named, with
 # PIPELINE_RULES_BASE=<folder of base tallies> (one <suite>.ok per suite: the names of the tests that passed
 # on the base, in either of two runs; ~/.hermes/plans/claude-setup/pipeline-token-diet.md task 0). It runs
@@ -22,7 +25,7 @@
 SD=.hermes/skills/software-development
 CLAUDE_MD=.claude/CLAUDE.md
 # the routing sentence ("The chosen set" in the plan); every file that states the routing carries it word for word
-ROUTING='planner Fable 5.2 high; builder Opus 5.5 xhigh; reviewer round 1 Fable 5.2 high, later rounds Opus 5.5 high; fixer Opus 5.5 high; verifier Opus 5.5 high; AC auditor Opus 5.5 xhigh; finisher Opus 5.5 high; pipeline main session Opus 5.5 high'
+ROUTING='planner Opus 5.5 high; builder Opus 5.5 xhigh; reviewer every round Opus 5.5 high; fixer Opus 5.5 high; verifier Opus 5.5 high; AC auditor Opus 5.5 xhigh; finisher Opus 5.5 high; pipeline main session Opus 5.5 high'
 # every file of "Where the rules are stated" (the Codex copy is built from CLAUDE.md and checked apart)
 RULE_FILES="$CLAUDE_MD
 $FD/SKILL.md
@@ -69,6 +72,22 @@
 → `ac-check.sh` again on the new head
 the AC receipts no longer match
 two fresh Opus reviews
+planner Fable 5.2 high
+reviewer round 1 Fable 5.2 high
+round 1 on Fable 5.2 high
+`model: "fable"`
+Fable plan
+Fable full review
+Fable planner
+Fable 5.2 high full review
+Planner (Fable
+Reviewer (fresh Fable
+Fable high re-plan
+for a Fable role
+Opus or Fable
+Fable and Opus share
+fable-5.2 high
+Preserve Fable planning
 EOF
 }
 # where a pinned statement lives: the file of each key in prose() below
@@ -90,36 +109,38 @@
 claude|The pipeline main session itself runs on Opus 5.5 high (step 1 checks it).
 claude|past 300k with nothing running, asks once per quiet spell for a fresh session
 claude|when that isn't Opus 5.5 high, ask in the same question for `/model opus` and `/effort high` before anything is dispatched
-claude|report only; round 1 on Fable 5.2 high, every later round on Opus 5.5 high)
+claude|report only; every round on Opus 5.5 high)
 claude|(to the round-3 question, "fix" → `"continue": true`; "follow-up" → `"accept"` with those ids, and their lines go to `<evidence>/follow-ups.md`)
 claude|so is, from round 3, a round with only P2 left (fix or follow-up?). No round cap, but the user is asked from round 3 before a P2-only round is fixed.
 claude|if HEAD now differs from the head `ac-check.sh` accepted and the rebase resolved no conflict, the finisher also reruns every agent-run AC's test on the new head into a rebase receipt
 claude|on a pure rebase of the accepted head it accepts the earlier reports, with no new verifier or auditor. Anything else (a rebase that resolved conflicts, a `REBASE  NOT ACCEPTED` line) takes the full path
 claude|with no cap, but from round 3 a round with only P2 left asks the user: fix or follow-up.
 claude|**After a pure rebase (user, 2026-11-10):** a rebase receipt, not a new verifier and auditor.
-fd|Mini (Fable plan, Opus build, one full fresh Fable review, then the same loop of reviews of the fixes)
-fd|The Fable planner does the architecture and design
-fd|no round cap (from round 3 a round with only P2 left asks Justin: fix or follow-up?), each role on the role table (round 1 reviewed on Fable 5.2 high, later rounds on Opus 5.5 high, fixes on Opus 5.5 high)
+claude|*Why (2026-11-10 routing, replaced 2026-12-20): in the stories since 2026-11-09 Fable ran 39% of the agents
+fd|Mini (a plan, a build, one full fresh review, then the same loop of reviews of the fixes)
+fd|*Why (2026-11-10, replaced 2026-12-20): since 2026-11-09 Fable ran 39% of the agents
+fd|The planner does the architecture and design
+fd|no round cap (from round 3 a round with only P2 left asks Justin: fix or follow-up?), each role on the role table (every round reviewed on Opus 5.5 high, fixes on Opus 5.5 high)
 fd|Fixers and the verifier run on Opus 5.5 high, the AC auditor on Opus 5.5 xhigh (Justin, 2026-11-10).
 fd|(xhigh for builder and AC auditor; high for planner, every reviewer, fixer, verifier and finisher)
 fd|  - model: Opus 5.5 high, a fresh agent. Board → `verifying`.
-fd|dispatch round 1 of the review loop, a fresh **Fable 5.2 high full review**
+fd|dispatch round 1 of the review loop, a fresh **Opus 5.5 high full review**
 fd|**REVIEW AGAIN** → an **Opus 5.5 high FIXER now**
 fd|then the next fresh review, on Opus 5.5 high (Full: round 2 is full;
 fd|to the round-3 question ("only P2 left from round 3 on") his "fix" is `"continue": true` and "follow-up" is `"accept"` with those ids
 fd|From round 3 a round with only P2 left is ASK JUSTIN (fix or follow-up?).
 fd|A pure rebase (the same patches in the same order, no merges: `ac-check.sh`'s test) needs no new verifier or auditor on any story since 2026-11-10
-mini|1. **Planner (Fable 5.2 high).**
+mini|1. **Planner (Opus 5.5 high).**
 mini|2. **Builder (Opus 5.5 xhigh).**
-mini|3. **Reviewer (fresh Fable 5.2 high).** Round 1 of the review loop
+mini|3. **Reviewer (fresh Opus 5.5 high).** Round 1 of the review loop
 mini|**REVIEW AGAIN** → an Opus 5.5 high finisher fixes the listed P0–P2
 mini|a fresh Opus 5.5 high delta reviewer (review only
 mini|from round 3 (in Mini, the review of the second fix) a round with only P2 left asks too: his "fix" → `"continue": true`, "follow-up" → `"accept"`
 mini|a pure rebase gets a rebase receipt and `ac-check.sh --rebase-receipt` (`ac-verification.md`), not a new verifier and auditor; a rebase that resolved conflicts takes the full path
 mini|no round cap, but Justin is asked from round 3 when only P2 is left
-mini|(usually a Fable high re-plan or the Full review order)
+mini|(usually an Opus high re-plan or the Full review order)
 mini|each role runs on Full's model and effort
-loop|- Round 1 is reviewed by a fresh Fable 5.2 high agent; every later round (Full's whole-story round 2, the delta rounds, a full round the referee asks for) by a fresh Opus 5.5 high agent
+loop|- Every round is reviewed by a fresh Opus 5.5 high agent: round 1, Full's whole-story round 2, the delta rounds and a full round the referee asks for (2026-12-20
 loop|"fix" → `{"words": "<his reply>", "continue": true}`, so REVIEW AGAIN
 loop|"follow-up" → `{"words": "<his reply>", "accept": ["R3-1", "R3-2"]}`, so those count as ACCEPTED
 loop|brake e (from round 3, only P2 left: the line ends `only P2 left from round 3 on (<ids>): fix or follow-up?`
@@ -131,11 +152,11 @@
 acv|when the rebase resolved no conflict, the finisher writes a **rebase receipt**
 house|a pipeline main session runs on Opus 5.5 high. At step 1 it says which model and effort it is on and, when they differ, asks for `/model opus` and `/effort high`
 house|Past 300k tokens with no agent running, it asks once per quiet spell for a fresh session
-away|(Fable 5.2 high or Opus 5.5 xhigh/high, SKILL.md's role table)
-leorna|  - fresh Fable full review 1 → fresh Opus fixer → fresh Opus full review 2 → fresh Opus fixer → fresh Opus review of the fix commits → … until `review-check.sh` prints MOVE ON (`review-fix-cadence`; `feature-dispatch` references/review-loop.md) → fresh Opus verifier → blind Opus auditor → `ac-check.sh --reviews`;
-rfc|**Fable plan → user go → Opus build → fresh Fable full review 1 → fresh Opus fixer → fresh Opus full review 2 → fresh Opus fixer → fresh Opus review of the fix commits → … until a review is clean (`review-check.sh`: MOVE ON) → fresh Opus verifier → blind Opus auditor → `ac-check.sh --reviews`
+away|(Opus 5.5 xhigh or high, SKILL.md's role table)
+leorna|  - fresh Opus full review 1 → fresh Opus fixer → fresh Opus full review 2 → fresh Opus fixer → fresh Opus review of the fix commits → … until `review-check.sh` prints MOVE ON (`review-fix-cadence`; `feature-dispatch` references/review-loop.md) → fresh Opus verifier → blind Opus auditor → `ac-check.sh --reviews`;
+rfc|**Opus plan → user go → Opus build → fresh Opus full review 1 → fresh Opus fixer → fresh Opus full review 2 → fresh Opus fixer → fresh Opus review of the fix commits → … until a review is clean (`review-check.sh`: MOVE ON) → fresh Opus verifier → blind Opus auditor → `ac-check.sh --reviews`
 rfc|**Dispatch a scoped fresh Opus fix promptly
-rfc|Round 1 is a fresh Fable 5.2 high reviewer; every later round a fresh Opus 5.5 high reviewer.
+rfc|Every round is a fresh Opus 5.5 high reviewer.
 rfc|**Use a fresh Opus fixer for each `REVIEW AGAIN` list**
 rfc|Returned actionable blockers advance to a fresh Opus fixer
 rfc|  - (e) from round 3, a round with only P2 left (no P0 or P1) → ASK JUSTIN: fix (`"continue": true`) or follow-up (`"accept"`, and the lines go to `follow-ups.md`) (Justin, 2026-11-10).
@@ -148,16 +169,19 @@
 header|| The per-role Claude models and efforts, and the pipeline main session on Opus 5.5 high (`/model opus`, `/effort high`); "Sol 6.1 only as a substitute at a Claude limit" | Claude Code only.
 EOF
 }
-wrong_pairs() { # wrong_pairs <file>…: each clause that pairs a later round, a delta review, a fixer, the verifier or
-                # the main session with Fable or xhigh. Dated history is left out: *Why …* notes, *(Superseded …)*
-                # notes and "supersedes the <date> table (…)". Clauses end at ; , ( ) | → and ". ".
-  # A wrapped line (indented, not a list item or table row) is read with the line it continues.
-  awk 'function check(l, at,   c, n, i) {
+rule_lines() { # rule_lines <mode> <file>…: reads each line (a wrapped line, indented and not a list item or table
+               # row, is read with the line it continues), leaves out dated history (*Why …* notes, *(Superseded …)*
+               # notes and "supersedes the <date> table (…)"), then prints "<file>:<line>: [<text>]" for
+  # mode pairs: each clause (cut at ; , ( ) | → and ". ") that names a planner, round 1, a later round, a delta
+  #             review, round 2, a fixer, the verifier or the main session together with Fable or xhigh;
+  # mode fable: each line that still says Fable, in any letter case (no role runs on Fable since 2026-12-20).
+  awk -v mode="$1" 'function check(l, at,   c, n, i) {
     gsub(/\*Why[^*]*\*/, "", l); gsub(/\*\(Superseded[^)]*\)\*/, "", l)
     gsub(/supersedes the [0-9-]+ table \([^)]*\)/, "", l)
+    if (mode == "fable") { if (tolower(l) ~ /fable/) print at ": [" l "]"; return }
     n = split(l, c, /[;,()|]|→|\. /)
     for (i = 1; i <= n; i++)
-      if (c[i] ~ /[Ll]ater[ -]rounds?|[Dd]elta|round 2|[Ff]ixe[rs]|[Vv]erifier|main session/ && c[i] ~ /Fable|xhigh/)
+      if (c[i] ~ /[Pp]lanner|[Rr]ound[ -]1([^0-9]|$)|[Ll]ater[ -]rounds?|[Dd]elta|round 2|[Ff]ixe[rs]|[Vv]erifier|main session/ && c[i] ~ /Fable|xhigh/)
         print at ": [" c[i] "]"
   }
   FNR == 1 { if (buf != "") check(buf, at); buf = "" }
@@ -166,8 +190,10 @@
     if (buf != "") check(buf, at)
     buf = $0; at = FILENAME ":" FNR
   }
-  END { if (buf != "") check(buf, at) }' "$@"
+  END { if (buf != "") check(buf, at) }' "${@:2}"
 }
+wrong_pairs() { rule_lines pairs "$@"; }   # a planner, round 1, a later round, a fixer, … beside Fable or xhigh
+fable_left() { rule_lines fable "$@"; }    # Fable named anywhere outside dated history
 flat() { tr '\n\t' '  ' <"$1" | tr -s ' '; }   # flat <file>: the text on one line, each run of spaces one space
 
 fail() { echo "FAIL: $*"; return 1; }
@@ -213,19 +239,18 @@
   # 2. the Agent tool's values in CLAUDE.md's pipeline paragraph
   t=$(one $CLAUDE_MD '**The pipeline.**') || { echo "$t"; return 1; }
   holds "CLAUDE.md's **The pipeline.** paragraph" "$t" \
-    'planner and round-1 reviewer `model: "fable"`, `effort: "high"`' \
     'builder and AC auditor `model: "opus"`, `effort: "xhigh"`' \
-    'later-round reviewers, fixers, verifier and finisher `model: "opus"`, `effort: "high"`' || return 1
+    'planner, every reviewer, fixers, verifier and finisher `model: "opus"`, `effort: "high"`' || return 1
   echo "# 2. CLAUDE.md's pipeline paragraph gives each role its model: and effort: values"
   # 3. the two role tables
   for f in $FD/SKILL.md $FD/references/mini-pipeline.md; do
-    row "$f" Planner '**Fable 5.2**' '**high**' || return 1
-    row "$f" Builder '**Opus 5.5**' '**xhigh**' || return 1
-    row "$f" 'Reviewer, round 1' '**Fable 5.2**' '**high**' || return 1
+    row "$f" Planner '**Opus 5.5**' '**high**' -- xhigh Fable || return 1
+    row "$f" Builder '**Opus 5.5**' '**xhigh**' -- Fable || return 1
+    row "$f" 'Reviewer, round 1' '**Opus 5.5**' '**high**' -- xhigh Fable || return 1
     row "$f" 'Reviewer, later rounds' '**Opus 5.5**' '**high**' -- xhigh Fable || return 1
     row "$f" Fixer '**Opus 5.5**' '**high**' -- xhigh Fable || return 1
     row "$f" Verifier '**Opus 5.5**' '**high**' -- xhigh Fable || return 1
-    row "$f" 'AC auditor' '**Opus 5.5**' '**xhigh**' || return 1
+    row "$f" 'AC auditor' '**Opus 5.5**' '**xhigh**' -- Fable || return 1
   done
   row $FD/SKILL.md Finisher '**Opus 5.5**' 'high' -- xhigh Fable || return 1
   echo "# 3. the role tables of SKILL.md and mini-pipeline.md give every role its model and effort"
@@ -235,7 +260,7 @@
   t=$(one $CLAUDE_MD '7. **Finish:**') || { echo "$t"; return 1; }
   holds "CLAUDE.md step 7" "$t" '--rebase-receipt' 'pure rebase' || return 1
   t=$(one $CLAUDE_MD '- **Agent models') || { echo "$t"; return 1; }
-  holds "CLAUDE.md's Agent models bullet" "$t" '2026-11-10' || return 1
+  holds "CLAUDE.md's Agent models bullet" "$t" '2026-11-10' '2026-12-20' || return 1
   holds "CLAUDE.md" "$(cat "$SRC/$CLAUDE_MD")" '300k' || return 1
   holds "main-chat-housekeeping.md" "$(cat "$SRC/$FD/references/main-chat-housekeeping.md")" '300k' || return 1
   holds "review-loop.md" "$(cat "$SRC/$FD/references/review-loop.md")" 'only P2 left from round 3 on' 'follow-up' || return 1
@@ -243,7 +268,7 @@
   holds "mini-pipeline.md" "$(cat "$SRC/$FD/references/mini-pipeline.md")" '--rebase-receipt' 'only P2' || return 1
   t=$(one $SD/review-fix-cadence/SKILL.md '  - (e)') || { echo "$t"; return 1; }
   holds "review-fix-cadence's brake (e)" "$t" 'only P2' || return 1
-  echo "# 4. the round-3 question, the rebase receipt, the 2026-11-10 date and the 300k rule are stated"
+  echo "# 4. the round-3 question, the rebase receipt, the 2026-11-10 and 2026-12-20 dates and the 300k rule are stated"
   # 5. no older pairing or replaced rule is left, in a rule file or a project's CLAUDE.md copy
   for f in $(scan_files); do   # read flat, so a phrase wrapped over two lines is still found
     t=$(flat "$SRC/$f")
@@ -265,11 +290,16 @@
 EOF
   [ $bad = 0 ] || return 1
   echo "# 6. the $(prose | grep -c '^') prose statements of a role's model, effort or changed rule read as pinned"
-  # 7. no clause anywhere else pairs a later round, a fixer, the verifier or the main session with Fable or xhigh
+  # 7. no clause anywhere else pairs the planner, round 1, a later round, a fixer, the verifier or the main session
+  #    with Fable or xhigh
   p=$(cd "$SRC" && wrong_pairs $(scan_files))
   [ -z "$p" ] || { fail "a role paired with the wrong model or effort: $p"; return 1; }
-  echo "# 7. no rule file or project CLAUDE.md copy pairs a later round, a fixer, the verifier or the main session with Fable or xhigh"
-  # 8. the Codex copy, built from this checkout's CLAUDE.md and header
+  echo "# 7. no rule file or project CLAUDE.md copy pairs the planner, round 1, a later round, a fixer, the verifier or the main session with Fable or xhigh"
+  # 8. no role runs on Fable: no rule file or project CLAUDE.md copy names Fable outside dated history
+  p=$(cd "$SRC" && fable_left $(scan_files))
+  [ -z "$p" ] || { fail "Fable named outside a *Why …* or *(Superseded …)* note: $p"; return 1; }
+  echo "# 8. no rule file or project CLAUDE.md copy names Fable outside dated history"
+  # 9. the Codex copy, built from this checkout's CLAUDE.md and header
   S=$(mktemp -d "${TMPDIR:-/tmp}/pipeline-rules-test.XXXXXX") || { fail "mktemp"; return 1; }
   CODEX_HOME="$S/codex" CODEX_BUILD_RULES="$SRC/$CLAUDE_MD" bash "$SRC/.claude/setup/codex/build-codex.sh" \
     || { fail "build-codex.sh failed (test folder $S kept)"; return 1; }
@@ -285,7 +315,7 @@
 $(prose)
 EOF
   [ $bad = 0 ] || { echo "# test folder $S kept"; return 1; }
-  echo "# 8. the Codex AGENTS.md built from this checkout has the routing sentence, CLAUDE.md's pinned statements and none of the old phrases"
+  echo "# 9. the Codex AGENTS.md built from this checkout has the routing sentence, CLAUDE.md's pinned statements and none of the old phrases"
   rm -rf "$S"
 }
 
@@ -334,6 +364,69 @@
   rm -rf "$S"
 }
 
+# ---- named only: changed copies of this checkout must fail routing_text_agrees (story pipeline-all-opus) ----
+T_REL=$FD/scripts/pipeline-rules.test.sh
+copy_checkout() { # copy_checkout <dir>: the files routing_text_agrees reads (rule files, project copies, Codex build)
+  local d=$1 f
+  for f in $(scan_files) $T_REL; do mkdir -p "$d/$(dirname "$f")"; cp "$SRC/$f" "$d/$f" || return 1; done
+  mkdir -p "$d/.claude/setup/codex" && cp -R "$SRC/.claude/setup/codex/." "$d/.claude/setup/codex/"
+}
+swap() { # swap <copy> <file> <old> <new>: replaces the one line part <old> (it must be there exactly once)
+  local c n
+  c=$(grep -cF -- "$3" "$1/$2"); [ "$c" = 1 ] || { fail "swap: [$3] is in $2 $c times, want 1"; return 1; }
+  OLD=$3 NEW=$4 awk '{ i = index($0, ENVIRON["OLD"]); if (i) $0 = substr($0, 1, i - 1) ENVIRON["NEW"] substr($0, i + length(ENVIRON["OLD"])); print }' \
+    "$1/$2" >"$1/$2.new" && mv "$1/$2.new" "$1/$2"
+}
+add() { printf '\n%s\n' "$3" >>"$1/$2"; }   # add <copy> <file> <line>: a new paragraph at the end of the file
+case_run() { # case_run <want> <name> <expected text> <change> <args>…: <want> refused|passes
+  local want=$1 name=$2 exp=$3 C out; shift 3
+  C=$(mktemp -d "${TMPDIR:-/tmp}/pipeline-rules-case.XXXXXX") || { fail "mktemp"; return 1; }
+  copy_checkout "$C" || { fail "$name: copy failed ($C kept)"; return 1; }
+  [ "$1" = none ] || "$1" "$C" "${@:2}" || { fail "$name: the change was not made ($C kept)"; return 1; }
+  out=$(cd "$C" && bash "$C/$T_REL" routing_text_agrees 2>&1)
+  if [ $want = passes ]; then
+    printf '%s\n' "$out" | grep -qx 'ok 1 - routing_text_agrees' || { fail "$name: routing_text_agrees fails on a right copy ($C kept): $(printf '%s' "$out" | grep FAIL | head -3)"; return 1; }
+  else
+    printf '%s\n' "$out" | grep -qx 'not ok 1 - routing_text_agrees' || { fail "$name: routing_text_agrees still passes ($C kept)"; return 1; }
+    case $out in *"$exp"*) ;; *) fail "$name: it failed, but not with [$exp] ($C kept): $(printf '%s' "$out" | grep FAIL | head -3)"; return 1 ;; esac
+  fi
+  rm -rf "$C"; echo "# $name: $want"
+}
+
+no_fable_anywhere() { # AC2: Fable written back anywhere outside dated history fails, and names where
+  local R=$FD/references S1=$FD/SKILL.md M=$FD/references/mini-pipeline.md L=$SD/leorna/SKILL.md
+  local RFC=$SD/review-fix-cadence/SKILL.md n
+  case_run passes unchanged '' none || return 1
+  n=$(grep -c '' "$SRC/$R/review-loop.md")
+  case_run refused planner-row "$S1, row [| Planner" swap "$S1" '| Planner (architecture and design) | **Opus 5.5** |' '| Planner (architecture and design) | **Fable 5.2** |' || return 1
+  case_run refused round1-row "$M, row [| Reviewer, round 1" swap "$M" 'never saw the build) | **Opus 5.5** |' 'never saw the build) | **Fable 5.2** |' || return 1
+  case_run refused routing-sentence "$L lacks the routing sentence" swap "$L" 'planner Opus 5.5 high; builder' 'planner Fable 5.2 high; builder' || return 1
+  case_run refused claude-md-line "$CLAUDE_MD:" add "$CLAUDE_MD" '- The planner may run on Fable 5.2 high.' || return 1
+  case_run refused no-role-word "Fable named outside a *Why …* or *(Superseded …)* note: $R/review-loop.md:$((n + 2))" add "$R/review-loop.md" 'Use Fable when Opus is busy.' || return 1
+  case_run refused lower-case "$FIGMA_DOCS:" add "$FIGMA_DOCS" 'the agents of this project run on fable.' || return 1
+  case_run refused upper-case "$RFC:" add "$RFC" 'Board label: FABLE-5.2 HIGH.' || return 1
+  case_run refused numbered-step "$M:" add "$M" '6. **Finisher (Fable 5.2 high).** Hands over.' || return 1
+  case_run refused board-example "$S1" swap "$S1" '`model="opus-5.5 high"`' '`model="fable-5.2 high"`' || return 1
+  case_run refused codex-header ".claude/setup/codex/agents-header.md:" add .claude/setup/codex/agents-header.md 'Codex roles may use Fable.' || return 1
+  case_run passes why-note '' add "$S1" '*Why (2026-12-21): the Fable era ended.*' || return 1
+  case_run passes superseded-note '' add "$R/review-loop.md" '*(Superseded 2026-12-21: Fable once ran reviews.)*' || return 1
+}
+
+high_for_planner_and_round1() { # AC3: xhigh on the planner or round 1 fails; xhigh on the builder or AC auditor passes
+  local R=$FD/references S1=$FD/SKILL.md M=$FD/references/mini-pipeline.md L=$SD/leorna/SKILL.md W='a role paired with the wrong model or effort: '
+  case_run passes unchanged '' none || return 1
+  case_run refused planner-row "$S1, row [| Planner" swap "$S1" '| Planner (architecture and design) | **Opus 5.5** | **high** |' '| Planner (architecture and design) | **Opus 5.5** | **xhigh** |' || return 1
+  case_run refused round1-row "$M, row [| Reviewer, round 1" swap "$M" 'never saw the build) | **Opus 5.5** | **high** |' 'never saw the build) | **Opus 5.5** | **xhigh** |' || return 1
+  case_run refused planner-sentence "$W$R/review-loop.md:" add "$R/review-loop.md" 'The planner runs on Opus 5.5 xhigh.' || return 1
+  case_run refused round1-sentence "$W$L:" add "$L" 'Round 1 runs on Opus 5.5 xhigh.' || return 1
+  case_run refused round-1-hyphen "$W$FIGMA_DOCS:" add "$FIGMA_DOCS" 'round-1 reviews use xhigh effort.' || return 1
+  case_run refused step5 "$CLAUDE_MD lacks [report only; every round on Opus 5.5 high)]" swap "$CLAUDE_MD" 'report only; every round on Opus 5.5 high)' 'report only; every round on Opus 5.5 xhigh)' || return 1
+  case_run refused pipeline-paragraph "**The pipeline.** paragraph lacks" swap "$CLAUDE_MD" 'verifier and finisher `model: "opus"`, `effort: "high"`' 'verifier and finisher `model: "opus"`, `effort: "xhigh"`' || return 1
+  case_run passes builder-xhigh '' add "$R/review-loop.md" 'The builder runs on Opus 5.5 xhigh.' || return 1
+  case_run passes auditor-xhigh '' add "$R/review-loop.md" 'The AC auditor runs on Opus 5.5 xhigh.' || return 1
+  case_run passes round-10 '' add "$R/review-loop.md" 'Round 10 is never reached at xhigh.' || return 1
+}
+
 n=0; failed=0
 run() {
   local t=$1 out rc
```

**Not built (Justin, 2026-12-20): Opus only for that one conversation, efforts unchanged; the rule files keep the 2026-11-10 routing.**
