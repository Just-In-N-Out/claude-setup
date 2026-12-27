# Brief: one list of everything context switching does not do (promised to Justin before the PR)

**Role:** writer, read only everywhere but `evidence/ctxsw-final/known-limits/`. No tests, no queue, no commit, no post. Paths under `/home/justin/.hermes/plans/leorna/`. Version: `4a2bbfb4e4a0c98086b98a58622427be555971d9` in `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined`; server `b712447`.
**Why:** he was promised ONE list of all known limits before the PR. Today they lie in about 60 files, many cured since.

**Sources:** `evidence/1k5ntzu0vj1/part2/builder-3/known-limits.md`, `held-for-no-reason.md`, `second-count-limits.md`; every `follow-ups.md` (`evidence/*/follow-ups.md`, `evidence/*/*/follow-ups.md`); `evidence/ctxsw-live-final/limit-16mb.md` and the "Known, no fault" line of its `RUN.md`; `evidence/ctxsw-final/approved-later-words.md`; `evidence/ctxsw-known-being-fixed.md`; the "told him" and "limits" lines in `ctxsw-batch1-handoff.md`; "accepted limits" in each `evidence/<id>/plan-approved.md` and `justin-decisions.md`.

**For every entry:** is it still true at the version above? Read the code or the test that settles it (file:line). Cured → out, into a short appendix "cured since" with the commit. Doubtful → say so, don't guess. The same limit from several files once, with all its sources.

**Write two files:**
1. `LIMITS.md`, for Justin and his team: plain words, no card ids, no code names, no server address or names. Groups: (a) what you can meet in normal use; (b) privacy: when something could go up or stay up that you might not expect, every one, however rare; (c) rare cases; (d) not proven yet (Mac, a second company, a real usage limit …). Each: what you do, what happens, what you can do instead, is anything lost (yes or no). (a) and (b) sorted by how likely it is. At the top five lines: the ones that matter most.
2. `limits-with-sources.md`, for agents: the same numbers, source files, file:line, smallest cure, size (small, medium, large), and which are only gaps in tests (those not in LIMITS.md, one line with their count).
Everything in (a) or (b) that Justin was never told or never approved: a list of its own in your report, because he decides on it before release.

**Skills (load, say so):** `leorna`, `engineering-best-practices`, `privacy-compliance-guard`.
## Return
`{status, files[], counts{a, b, c, d, cured, tests_only}, never_told_him[], doubtful[], skill_lessons[{skill, lesson, evidence, enforce}]}`; an empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
