# Review loop: review → fix until a fresh review is clean

Justin, 2026-10-28. The rule (severities, brakes, order) lives in `review-fix-cadence` ("Loop until a review is clean"); this file holds the mechanics: the records, the referee `scripts/review-check.sh`, and what the main session does with each outcome. Applies to Full and Mini, every repo.

*Why:* the pipeline used to stop reviewing after two rounds. In harness-guards, code from fix rounds 2–4 only ever got AC checks, and a fixer found two real bugs by luck. Justin wants it to "help out a ton, but isn't going to be infinite": loop until a review is clean, with brakes that stop a loop that isn't converging.

## Rounds and scope

- Round 1 is a full review of the whole story (`--base..HEAD`). Full: round 2 is full too. Mini: round 2 onward are delta rounds. `review.json`'s `scope` is exactly `full` or `delta` (`review-check.sh` refuses anything else, e.g. `fix`): write that word in the brief's template (1k5ntzu0b0q review 3).
- From round 3 (Mini: round 2), a round reviews only the fix commits since the last review (`<previous round's head>..HEAD`) and what they touch. Anything else the reviewer notices is P3.
- Every round is reviewed by a fresh Opus 5.6 high agent (2026-12-21, `SKILL.md` role table).
- Each reviewer is a fresh agent that never saw the build or an earlier review's work. Rounds after the first get every earlier `review-<k>/review.json` and the fixer's answer to each finding (fixed with test and commit, or rejected with evidence). A delta reviewer also judges each P0–P2 the fixer rejected: when the rejection doesn't hold, it raises the finding again at its severity with `repeats` (brake d then asks Justin, unless it adds a `new_fact`).
- A head goes to its closing review with a finished run of the project's whole CI command (`make check`, EXIT=0, log named after the head), at CI's processor count: runs of the touched tests hide old-behaviour tests in other packages and a package that outgrows Go's 10 minutes (1k5ntzu0v9x R6-F).
- Fixers don't rebase; the finisher does, at the end. If a rebase inside the loop can't be avoided, the next delta reviewer reviews `git range-diff <old base>..<previous head> <new base>..HEAD` instead of `from..head`, and `from` is still the previous round's head. A brief for a moved head names that `from` (the previous review's head, never the rebased copy: site-headline-marker review 5); where `review-check.sh` still refuses the delta (forms-wpforms review 7: the earlier review's own `from` isn't on the new base), the round is `full` from the new base, reviewed by comparing the job's diffs on each base.

## The reviewer's duties

- **Report only:** change no source, commit nothing, and write only into `<evidence>/review-<n>/`, the folder the brief names.
- **Justin's scale** (`review-fix-cadence`): P0/P1, P2 or P3. Every P0–P2 names a concrete real-use `scenario`, 5+ words: who does what, and what goes wrong. With none, the referee counts it as P3.
- **Repeats:** when a finding is the same defect as an earlier round's, set `"repeats": "<earlier id>"`, and `"new_fact"` (5+ words) when you have one, such as "the round-2 fix covers --no-verify but not its =value form". A repeat with no new fact asks Justin.
- **`review.json` is the referee's input**, like `ac.json` is `ac-check.sh`'s, so writing it is allowed: it is not a report file. Claude Code itself refuses a subagent's prose report file (a `summary.md` in evidence was refused: "Subagents should return findings as text"): brief agents to return summaries in their report, and the main session saves them (demo-1, 2026-11-02).
- **Self-check** before handing back: run `review-check.sh` on the evidence folder. Exit 2 means your file is wrong: fix it. Exit 0, 1 or 3 is the referee's verdict, not yours to act on. The referee stops at the first missing earlier record, so when the main session backfills several rounds' records (rounds that ran before this format), it asks for them in round order, not in parallel (902a: review 2's self-check hit "review-1/review.json is missing").
- **Three trees per probe** (delta rounds): convert each probe with base, the previous round's head and head, in one script importing each tree's `src/`. That tells a regression this fix caused from an earlier finding left open or base behaviour, which sets `repeats`/`new_fact` and severity (header-bar review 3). When the fix makes a guard's verdict drive new effects (an evidence row, a report, a restore, a removal), re-probe every earlier P3 accepted as "only the reason text is wrong" for that verdict: the wrong label now has consequences (86bctmuwy review 5: R2-3 became R5-1). When the story adds the module the probes run (web-capture's `src/web`), the base can't run them: use the build's first reviewed head as the oldest tree and say so (web-capture review 3). Go: `git archive <sha> | tar -x` each tree into scratch (no worktree registered) and run `go test -mod=vendor -overlay`; give the probe its own helpers so it builds on a tree without the story's test helpers, and put calls to an API only some trees have in a second overlay file (86bctmuwy review 4). When the fix under review reads file times, a probe that writes its fixtures at probe time gives every file the same time and cannot see the fix: carry the real times over with `os.utime`, and use the folder's birth time (`/usr/bin/stat -c %W`) as a reference the code does not read (dream-pass review 6). When the fix walks the disk again, an in-memory probe cannot see it either: mirror the real paths, times and line counts onto the fixture's disk, with names that sort like the real ones, and give a file a fake agent writes mid-run its own time too (dream-pass review 7).
- Return the usual report as well: `verdict`, the findings, `ac_status` and `skill_lessons`.

## Records

`<evidence>/review-<n>/review.json`, written by the round's reviewer:

```json
{
  "round": 3,
  "scope": "delta",
  "from": "<40-hex sha: full review = the story base; delta = the previous round's head>",
  "head": "<40-hex sha this review covered>",
  "findings": [
    {
      "id": "R3-1",
      "severity": "P2",
      "file_line": ".claude/hooks/git-guard.sh:412",
      "claim": "--no-verify=1 is not read as --no-verify",
      "scenario": "An agent runs git commit --no-verify=1 in a Leorna worktree and the hooks are skipped",
      "repeats": "R2-4",
      "new_fact": "the round-2 fix covers --no-verify but not its =value form"
    }
  ]
}
```

- `round` is the folder's number; folders run `review-1`, `review-2`, … with no gaps. Round 1 is `full`. A full round's `from` is the story base it reviewed from, an older commit of its `head`; a delta round's `from` is the previous round's `head`. Records breaking these exit 2. The delta rounds after the latest full round build on it, so together they cover that full round's `from` to the latest head. When that `from` is not `--base` or an older commit of it (a range recorded from inside the story, a base commit that `sync.sh`'s rebase of local `main` rewrote, or, for an earlier full round, a commit that no longer exists; the latest round's `from` must be a commit, or exit 2), the records are true but don't cover the story now: REVIEW AGAIN, run a full review from `--base`. No delta round clears this; only a full round from `--base` does.
- `id` is `R<round>-<k>`, unique in the file. `severity` is `P0`–`P3`. `file_line` and `claim` are required. `scenario`, `repeats` and `new_fact` are text; `repeats` names an earlier round's id.

`<evidence>/review-<n>/justin.json`, written by the main session after an ASK JUSTIN: `{"words": "<Justin's reply, verbatim>", "accept": ["R3-1"]}` or `{"words": "…", "continue": true}`. It needs `words` and at least one of `accept` (a list) or `continue` (`true` or `false`); anything else exits 2. Write exactly those keys, never a question/answer/meaning record of your own: the next reviewer's self-check then exits 2 (elementor-map review 4).
- `accept`: known limits. Those findings, and later findings that `repeats` them, count as ACCEPTED: not fixed, not counted.
- `"continue": true`: keep going. That round's ASK JUSTIN becomes REVIEW AGAIN.
- When he accepts some and wants the rest fixed, write both. With `accept` alone, the brakes judge the round again on what is left, and may ask again.
- **The round-3 question** (brake e, 2026-11-10: "only P2 left from round 3 on (R3-1, R3-2): fix or follow-up?"): "fix" → `{"words": "<his reply>", "continue": true}`, so REVIEW AGAIN, a fixer, then the next review; "follow-up" → `{"words": "<his reply>", "accept": ["R3-1", "R3-2"]}`, so those count as ACCEPTED, the round is clean, and you append their lines to `<evidence>/follow-ups.md` beside the P3s; a mix ("fix R3-1, R3-2 is a follow-up") → both keys, `"accept": ["R3-2"], "continue": true`.

## The referee

```
~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base <base> <evidence>
```

`<base>` is `git -C <worktree> merge-base HEAD <integration branch>`. It takes one `--repo`, like `ac-check.sh`: in a story spanning two repos, every reviewer writes a `review.json` per repo (`<evidence>/review-<n>/` for the `ac-check.sh` repo, `<evidence>/<other repo>/review-<n>/` for the other, empty findings when clean) and the main session runs the referee once per repo; MOVE ON needs both (86bcm902w planner). Ids stay `R<n>-<k>` in every folder: a repo suffix such as `R3C-1` makes the referee exit 2 (86bcm902w client review 3). It prints one line per finding of the latest round (`<id>  <effective severity>  <file_line>  <claim>  (repeats <id>)`), then the outcome as its last line:

- **`REVIEW AGAIN`** (exit 1): P0–P2 findings are left, the round is clean but HEAD has commits it didn't cover, or the latest full round's `from` isn't on `--base`'s history.
  - **When the line says "run a full review from `<base>`", check this first:** round n+1 is `full` with `from` = `--base`, after the fixer when findings are left. A delta round never clears it: the referee keeps saying it until a full round from `--base` is recorded. A job stacked on another unmerged job trips it whenever that base job is rebased: brief the first round after such a move as full from the new base, never as a delta (forms-wpforms review 3, 2026-11-15).
  - Otherwise, a fixer brief gets the printed lines verbatim and the evidence folder; the fixer verifies each P0–P2 (`receiving-code-review`), fixes the valid ones test-first and stops `ready-for-next-review`. Then the next reviewer's brief gives round n+1, `from` = this round's head (Full's round 2: full, `from` = `--base`), and the earlier folders. For "commits after the reviewed head", dispatch just that review, by the same rule. After round 1 the line names both: "review again (Full: round 2 reviews the whole story from `<base>`; Mini: …)".
- **`MOVE ON`** (exit 0): the latest round has no P0–P2 and its head is HEAD, or HEAD is a pure rebase of it (the same patches in the same order, no merges; `patch-id --verbatim` hashes context too, so a conflict-free rebase onto `main` text within 3 lines of a story hunk still gets REVIEW AGAIN, and that delta review is cheap). Append its P3 lines, and the ACCEPTED P2 lines of a "follow-up" answer, to `<evidence>/follow-ups.md`, then dispatch the verifier (`ac-verification.md`).
- **`ASK JUSTIN`** (exit 3): brake c (no fewer P0–P2 than the round before), brake d (a repeat with no new fact) or brake e (from round 3, only P2 left: the line ends `only P2 left from round 3 on (<ids>): fix or follow-up?`; Full and Mini alike, full and delta rounds alike) tripped; several reasons are joined by `; `. Ask him with the line and the finding lines, dispatch nothing until he answers, write his answer to `review-<n>/justin.json`, and rerun the referee.
- **Exit 2:** bad usage or a bad record, with an `error:` line on stderr. Send the file back to the reviewer that wrote it (SendMessage), or fix the command.

The main session never rules on a finding's severity, and never drops or rewrites a finding: the reviewers and the script do that. When it settles what a rule means (from Justin's words), it writes the rule as one sentence, not as another row, and sends it to the reviewer AND the fixer before anything is built, with two questions: which everyday case would it now treat wrongly, and which approved test says the opposite? Both came back within minutes on 1k5ntzu0vj1 (one found `claude --continue` with nothing typed, the other an approved AC14 step), after five rulings by row had each left the next hole. When the finds are about stored state (what was sent, what is where), stop taking them one by one: the fixer and the reviewer each write the table of states (before, what happens, after, what every button then does) without seeing the other's, and compare. On 1k5ntzu0v9x six cases had come in singly; the comparison agreed on every row and showed the one still missing. Give the table one column per stored field, read from the schema: 1k5ntzu0vgd's left out the saved size and time, and the bug sat there. A model written from the code's words repeats the code's slip; better than any model is an oracle without a rule: play every short sequence of what a person can do, keep only what the program can see, and compare its answer with what was really true (1k5ntzu0vj1 review 4: found two wrong picks that 3.5 million modelled stories had passed).

## After MOVE ON

Every later commit, even a records-only one, needs a fresh delta review (Full's round 2 is full) before the verifier runs on it: a verifier finding, a NOT ACCEPTED round, a rebase that resolved conflicts (to review a docs-only resolution, rebuild it: `git merge-file -p --diff3 <old head file> <old base file> <new base file>`, apply the intended rule per conflict, `cmp` with head's file, and `cmp` the changed lines of `git diff <old head> <new head>` against `git diff <old base> <new base>`; elementor-map review 6; a worktree-isolated reviewer is refused `git merge-file` on paths outside its worktree: save the three files with separate `git show <sha>:<path>` calls into scratch and run `diff3 -m ours base theirs` there, panel-embed-code review 4). `ac-check.sh --reviews <evidence>` enforces it: it runs the referee and refuses a head that no clean review covers. Fixers batch records into their fix commit to keep these reviews few. A pure rebase (the finisher's, no conflict resolved) needs no new review (`--reviews` counts it as covered) and no new verifier or auditor: the finisher writes a rebase receipt and `ac-check.sh --rebase-receipt` accepts the earlier reports (`ac-verification.md`). Where the project keeps its plan in git, a plan amended in the evidence folder mid-loop reaches the branch in a fix commit before the last review round, or else the after-merge finisher brings the repo's plan to the approved copy in its build commit on the integration branch; never as a lone commit after the clean review (site-slider review 3, R3-4).

Before dispatching a fixer or any role that commits on the job's branch, the orchestrator frees the branch name itself: `git worktree list`, then `git -C <finished builder's worktree> checkout --detach` when it is clean at the head. A worktree-isolated agent can't run git against another agent's worktree, so it can't free the name; if one commits on its own `worktree-agent-<id>` branch anyway, move the name with `git branch -f <job branch> <its head>` (hero-photo-first fixer 1).

Mini: the same loop and brakes, with round 1 the only full round (`mini-pipeline.md`).

- **Prove a docs-only rebase resolution** by applying main's own patch (`diff -u <old base file> <new base file>`) with `patch` to the old head's file and `cmp`-ing it with the new head's file: one comparison shows both sides kept (elementor-footer-fit review 3, 2026-11-09). Where the two sides changed adjacent lines, a patch with context conflicts again: use zero-context patches (`git diff -U0 <base> <side> -- f`, then `git apply --unidiff-zero`), each side's change onto the other side's file, and require the rebased file byte for byte both ways. A zero-context patch applies by line number, so trust it only where the other side added or removed no lines above the hunk (it lands at the wrong line with no error, a false DIFFERS or a false SAME); otherwise place that side's lines after a unique anchor line (dream-pass fixer 8, review 10).
