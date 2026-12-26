---
name: test-driven-development
description: "TDD: enforce RED-GREEN-REFACTOR, tests before code."
version: 1.1.1
author: Hermes Agent (adapted from obra/superpowers)
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [testing, tdd, development, quality, red-green-refactor]
    related_skills: [systematic-debugging, subagent-driven-development]
---

# Test-Driven Development (TDD)

## Overview

Load `engineering-best-practices` first. This skill supplies the test-first method
inside its Build loop; inherit the same acceptance, owner, estimate, spent attempts,
authority and stop conditions. Use the repository's runner. No separate tracker,
agent team or new dependency is required.

Write the behavioral test first, observe the intended failure, then make the
smallest sound repair and refactor with relevant tests green. A failure must be
caused by the missing/wrong behavior, not setup; it demonstrates sensitivity to
that case, not complete correctness.

## When to Use

- New features, bug fixes and intentional behavior changes: observed RED before
  implementation is the default and any stricter project rule remains binding.
- Refactoring existing behavior: characterization/regression checks may start
  green. Preserve behavior and use focused sensitivity proof when needed; do not
  introduce a fake defect merely to get RED.
- Docs/config/generated output: use applicable link/schema/generator/build checks;
  use behavioral tests when runtime effects change. Follow the primary skill's
  scope decision instead of asking for another approval for an already covered
  method. Missing required proof is blocked, not permission to skip it.

## Ownership and honest chronology

Never delete user code, reviewed/frozen inputs, predecessor evidence or unrelated
partial work to restart TDD. Preserve unvalidated task-owned code and disclose
post-hoc tests if implementation already exists; do not relabel it test-first.
If a strict RED-first gate is required, recover only the authorized task-owned
baseline in an isolated copy and execute the causal slice there; retained partial
work is not authority to overwrite the real candidate. No automatic rewrite for
ceremony. Record the public caller, unchanged oracle/source identities and real
exits before crediting RED/GREEN.

Reproduce defects only inside the actual path/execution grant. Static review
inspects recorded evidence without running the product. Generic notices do not
refill a launch cap or deadline. Full-suite checks obey the actual allocation;
required gates lacking resources remain blocked and explicitly unrun.

## Red-Green-Refactor Cycle

### RED — Write Failing Test

Write one minimal test showing what should happen.

**Good test:**
```python
def test_retries_failed_operations_3_times():
    attempts = 0
    def operation():
        nonlocal attempts
        attempts += 1
        if attempts < 3:
            raise Exception('fail')
        return 'success'

    result = retry_operation(operation)

    assert result == 'success'
    assert attempts == 3
```
Clear name, tests real behavior, one thing.

**Bad test:**
```python
def test_retry_works():
    mock = MagicMock()
    mock.side_effect = [Exception(), Exception(), 'success']
    result = retry_operation(mock)
    assert result == 'success'  # What about retry count? Timing?
```
The retry loop is real, but this assertion misses retry count. A fake operation
is acceptable; replacing the retry loop itself would avoid testing the contract.

**Requirements:**
- One coherent behavior per test; multiple meaningful assertions are fine.
- Name describes the observable behavior, not internal implementation.
- Keep the system under test real; fake external cost/failure/clock boundaries
  deliberately and state what live integration remains unproven. When an AC is live-only
  (the user runs it), dry-run its test end to end against the offline stub first, so
  plumbing bugs surface before the user's live run (cortexos-memory-hook AC15: 3 found). A logging shim used by parallel callers must write each line with one `printf` (build it in a variable first): several printfs per line interleave and make `grep -c .` undercount calls (cortexos-memory-hook verifier 3: 122 vs 129).

### Verify RED — Watch It Fail

**MANDATORY. Never skip.**

```bash
# Use terminal tool to run the specific test
pytest tests/test_feature.py::test_specific_behavior -v
```

Confirm:
- Test fails (not errors from typos)
- Failure message is expected
- Fails because the feature is missing

**Test passes immediately?** Check whether the defect is reproduced at the real
caller with realistic inputs. An existing-behavior/added-coverage test can
legitimately start green; label it honestly and establish sensitivity when needed.
Do not weaken or distort its oracle to manufacture a failure.

**Test errors?** Diagnose setup within the primary skill's existing time/repair
allowance; an import/fixture failure is not the intended RED (so a test file meant
to go RED on the old tree imports none of the fix's new exports: tests of a new
helper go in their own file; site-menu fixer 1). Narrow or block,
never rerun indefinitely.

**Go: a last look after the subtests** (a deferred check over closures) reports on the outer `t`: `t.Errorf` on a finished subtest panics ("Fail in goroutine after … has completed"), so a real catch ends as a crash, not as the test's own assertion (1k5ntzu0vgd fixer 4).

### GREEN — Minimal Code

Write the simplest code to pass the test. Nothing more.

**Good:**
```python
def add(a, b):
    return a + b  # Nothing extra
```

**Bad:**
```python
def add(a, b):
    result = a + b
    logging.info(f"Adding {a} + {b} = {result}")  # Extra!
    return result
```

Don't add features, refactor other code, or "improve" beyond the test.

Minimal does not mean a test-specific hardcode or omitted acceptance cases.
Generalize to the contract and add relevant boundary/negative cases through
small vertical cycles; never ship a single-example shortcut as the full outcome.

### Verify GREEN — Watch It Pass

**MANDATORY.**

```bash
# Run the specific test
pytest tests/test_feature.py::test_specific_behavior -v

# At the integration/completion boundary, run configured required gates.
# Example only, if this is the repository's actual regression command:
pytest tests/ -q
```

Confirm:
- The unchanged test passes for the expected reason and actually executed
  (Node 22: `node --test '<glob>'` that matches no file prints `# tests 0` and
  exits 0, so quote the pattern and require a count above 0. A test that starts
  `node --test` itself must delete `NODE_TEST_CONTEXT` from the child's env, or the
  child runs nothing and exits 0).
- Affected regression and required project checks pass at their proper boundary;
  do not run every expensive suite after every line or silently omit a required gate.
  Run the quick whole suite (e.g. `npm run check`) right after the targeted tests go
  GREEN and before ledger commits or long gates: targeted ACs can pass while other unit
  tests are red (plugin-parity fixer 3: 11 reds found only at the long gate, two restarts).
- Preserve baseline/new failures, skips/xfails, warnings and retries; exit zero
  or zero executed cases alone is not proof.

**Test fails?** Diagnose the implementation or fixture against the contract; do
not weaken assertions to get green. Fix introduced regressions within the existing
repair allowance; required unresolved checks block completion.

### REFACTOR — Clean Up

After green only:
- Remove duplication
- Improve names
- Extract helpers
- Simplify expressions

Keep tests green throughout. Don't add behavior.

**If tests fail during refactor:** Preserve the failure; restore only your owned
change to its known-green bytes, verify restoration, then take a smaller step
within the inherited allowance. Never reset unrelated working-tree changes.

### Repeat

Next failing test for next behavior. One cycle at a time.

## Avoid Horizontal Slices

Do **not** write all tests first and then all implementation. That is horizontal slicing: RED becomes "write a pile of imagined tests" and GREEN becomes "make the pile pass." It produces brittle tests because the tests are designed before the implementation has taught you what behavior and interface actually matter.

Use vertical tracer bullets instead:

```text
WRONG:
  RED:   test1, test2, test3, test4
  GREEN: impl1, impl2, impl3, impl4

RIGHT:
  RED→GREEN: test1→impl1
  RED→GREEN: test2→impl2
  RED→GREEN: test3→impl3
```

A tracer bullet is one end-to-end behavior slice. It proves the path works, teaches you about the interface, and keeps each next test grounded in what you just learned.

## Evidence and stopping rules

- Test-first gives causal failure evidence for the selected behavior; it does
  not guarantee complete coverage or prove every assertion is sensitive.
- Characterization, later-added tests and documented manual checks are useful
  evidence with different scope. Never invent RED, human acceptance or live
  integration proof from them.
- Use `mutation-testing-discipline` for doubtful sensitivity or critical guards. Even a quick hand-made mutant follows its restore rule: copy the file first and copy it back (then `cmp`), never `git checkout <file>`, which drops uncommitted fixes (speak-coach slice A builder).
  A focused observed regression RED need not trigger another full mutation run.
- Inspect one hypothesis at a time. The primary skill's time/resource/repair
  allowance is shared, not restarted per test or specialist. Preserve failures
  and narrow or block on expiry; no rerun-until-green or delete-and-restart loop.

## Verification Checklist

Before marking the requested milestone complete:

- [ ] Each acceptance/risk has an appropriate check at the right layer.
- [ ] Claimed test-first cases have observed intended RED and unchanged-oracle GREEN;
      characterization/later tests are distinguished honestly.
- [ ] Real caller, relevant boundary/error cases and assertion sensitivity covered.
- [ ] Expected cases actually executed; baseline/new failures, skips and flakes visible.
- [ ] Affected regression, combined integration and required project checks accounted
      for on current source/test identities; missing required gates stay blocked.
- [ ] Owned work preserved, actual commands/results retained and resources cleaned up.

An unmet box needs a specific repair or disclosed blocker, not automatic deletion
or a new clock.

## When Stuck

| Problem | Solution |
|---------|----------|
| Don't know how to test | Write the wished-for API. Write the assertion first. Ask the user. |
| Test too complicated | Design too complicated. Simplify the interface. |
| Must mock everything | Code too coupled. Use dependency injection. |
| Test setup huge | Extract helpers. Still complex? Simplify the design. |

## Hermes Agent Integration

### Running Tests

Use the `terminal` tool to run tests at each step:

```python
# RED — verify failure
terminal("pytest tests/test_feature.py::test_name -v")

# GREEN — verify pass
terminal("pytest tests/test_feature.py::test_name -v")

# Configured regression gate at the appropriate boundary (example only)
terminal("pytest tests/ -q")
```

### With delegate_task

When dispatching subagents for implementation, enforce TDD in the goal:

```python
delegate_task(tasks=[{
    "goal": "Implement the scoped feature using strict vertical TDD",
    "context": """
    Load engineering-best-practices first, then test-driven-development.
    Inherit the parent's acceptance, estimates, spent attempts and stop conditions.
    Follow TDD within the explicit path and execution grant:
    1. Write one failing public-caller test FIRST.
    2. Run its admitted command; retain the expected real RED and input hashes.
    3. Write the minimal owned implementation.
    4. Run unchanged-oracle GREEN and the admitted regression population.
    5. Refactor only within remaining allowance; requalify changed final bytes.
    6. Report real results, exact artifact paths, budget/cleanup and missing gates.
       Commit only when explicitly authorized with an exclusive Git-index owner.

    Supply exact interpreter/cwd/paths, source pins, test commands, integer
    resource/launch limits, deadline/report reserve and stop conditions here.
    Do not infer that an all-tests example overrides a narrower allocation.
    """
}])
```

### With systematic-debugging

Bug found? Write failing test reproducing it. Follow TDD cycle. The test proves the fix and prevents regression.

Never fix bugs without a test.

## Testing Anti-Patterns

- **Testing mock behavior instead of real behavior** — mocks should verify interactions, not replace the system under test
- **Testing implementation details** — test behavior/results, not internal method calls
- **Happy path only** — always test edge cases, errors, and boundaries. For code that recovers saved state after a crash, add seeded random days (type, go back, sync, power cut between answer and save) checked against a small model: they found about 11 losses that 1,000 hand-written cases and 150 breaks had missed (1k5ntzu0vgc fixer 7). A fixture that stamps messages one second apart from `time.Now()` writes times in the future: two such chats compare right on a quiet PC and wrong on a busy one; prove it with a fixed pause between the steps (1k5ntzu0vj1 fixer 8). WSL sets its clock back about twice a minute: put a shown age in the middle of its unit (11 min 30 s) and make no file at the moment the program reads the clock; find such rows by running the suite once with only the program's clock 1 s behind, after seeing a known row turn red (670 rows, 1k5ntzu0vj1 fixer 10) Before the commit run the generator once far beyond the committed count (tens of thousands, in parts with their own seeds): an order fault seen about once in 3,000 days never showed in the committed 1,500 (1k5ntzu0v9x two terminals).
- **An assertion behind a found-element guard** — `if (el && …) assert(…)` checks nothing when the lookup misses: assert the lookup first, then the property (mobile-fit AC6: the FAQ's span check never ran because Elementor folded the wrapper; caught only by a missing screenshot). Likewise an absence check right after a reload (`toBeHidden()`) passes before async UI has appeared: assert the persisted state first, then the absence once the UI has had time to react (speak-coach F1 builder). A test that passed against an instant fake can hide a save race: before a reload or a read of saved data, wait for the app's own "saved" sign, not for the previous screen to vanish (speak-coach F2 builder: `durationMs` 0 once the real pipeline replaced the fake)
- **Brittle tests** — tests should verify behavior, not structure; refactoring shouldn't break them
- **A fake that fails a step on its Nth call** assumes run 1 called that step; when the first failure cancels the others, it may never be called. Key run 2's failure on the run number or a step certain to finish (1k5ntztyumg walk)
- **A negative case that is a no-op for some draws** — transforming random data (e.g. `strings.ToUpper(id[:4])` on a hex id that starts with four digits, ~15% of ids) can leave it unchanged and turn the case positive: assert the transformed value differs, or transform deterministically (1k5ntzu0jhv AC9: failed 12/100, fixed 300/300).
- **A retry that hides a side effect** — when a test gains a retry of a flaky step, keep every side-effect check (a write outside the sandbox, a leaked session) on every attempt, the abandoned one included; only the success checks belong to the attempt that counts. Pin it with a fake case where the abandoned attempt leaves the side effect and the retry is clean (dream-pass R13-1)
- **A skip inside an `ok` run** — a test that counts bytes read through `/proc/self/io` skips on the desktop's WSL kernel, which has no such file. Prove "reads only the start of a file" by behaviour: put words after the limit that would change the result if they were read (1k5ntzu0v9x join). The same holds for names that never ran: a `-run` list built from changed files can name tests behind another system's build tag, and Go exits 0 with "no tests to run" or runs fewer, so compare the number of results with the number of names and report the rest as not run (8 results for 10 names there). To make a file open and then fail to read without a hook in the program: a link to `/proc/self/mem` (reading at 0 and seeking to the end fail) or a file opened write-only (seek works, read fails); a failure after the first good read needs a hook (1k5ntzu0vj1 fixer 11). A new or changed row that skips without a real server counts as unwritten until it ran there once: run it before the commit, not in the final round (1k5ntzu0vj1 part 2: three wrong expectations found 4.5 hours later).
- **A test on recordings with fixed times goes red by the calendar** when its other side is "now minus 24 hours" (1k5ntzu0vj1 AC4: green at 01:31, red on every head from 03:40). Give both sides fixed dates, and before a PR run the suite once with the test program's clock 30 and 400 days ahead (never the PC's clock).
- **A rerun must show that it ran:** in Go `-run` a "/" inside a subtest's name splits the pattern, so the row never starts and the run still says PASS (744 "green" repeats of a row that was red every time; 1k5ntzu0vj1 part 2). Look for the row's own `--- PASS` line, or run the whole parent test.
- **"Cannot be read" has two forms:** take away the rights of the folder too, not only the file's; a shut folder can look like a missing file, and "gone" often loosens a guard (1k5ntzu0vj1 R2-5). And a choice he made needs a row where the same thing is then found in a second place.
- **A row that expects "held" or "refused" needs a twin on the same fixture that must go through;** else a fixture the reader cannot read passes for the wrong reason (made-up Codex forks without line numbers, 1k5ntzu0vj1).
- **A made-up data builder that writes less than the real tool** (only the start of a turn) makes false findings and hides real ones: compare its output with a recording of the real tool first (1k5ntzu0vj1 part 2: the same red tests held one builder fault and one program bug). When it plays another copy of our own program, call the program's real writer and decision function: a hand-written one gave copied messages a new time and wrote where the program refuses to, so it was red for nothing (1k5ntzu0vgc fixer 10).
- **A table over a map** whose rows change shared state proves something else on each run, because the order changes: use a slice (1k5ntzu0vj1 part 2, `fdab0ac`).
- **"Nothing of the account before stays on the page":** compare every element with the page of somebody who had nothing before, and fail on any element no case fills unless it is on a short exception list with a reason. A list of places to check misses the next new place (1k5ntzu0xe6 app fixer 2: found two places the review had not named).
- **Time limits against the clock** — to test that a limit is not too short, compare the deadline the callee received with a time taken just before the request was sent (`deadline.Sub(began) >= limit`), which holds under any load; `time.Until(deadline) > 3s` goes red when the PC stalls (1k5ntzu0xe6 fixer 3: also caught the 5 s, 8 s and 13 s breaks). In Go, run retry pauses and limits in `testing/synctest` with the server in memory (`httptest.NewTestServer`, Go 1.27; a real socket stops the test clock; for today's date, sleep until now inside the bubble): a 3 s stall made the old tests red in 4 of 6 runs, these in 0 of 6 (1k5ntzu0v9x).
- **Races that never race** — a test of work running side by side can pass on buggy code because a fast stand-in never overlaps; slow the transport (answer calls N ms later) and assert the overlap really happened (capture-speed fixer 1). A byte-for-byte check of a file side-by-side workers write in completion order (a record keyed as uploads answer) fails only under load: compare it parsed and prove the loosening with an order-only mutant the old test kills (importer-app builder). Assert a secret box is empty by its length, never by value: a failure diff prints the secret. A test that records a page's request bodies keeps only the fields it asserts, or a RED run's message prints the made-up password into the log (multi-page-scan fixer 1). A byte compare across two stand-ins differing only by port breaks on any digest of text holding the address (substitution can't reach inside a hash): compare such a file by its readable parts (short-class-names builder). For a new module, import it dynamically after a behaviour assertion so the old tree fails by assertion, not import error; likewise an AC browser test makes its own first `expect()` on the feature's UI before any shared setup helper, so the base run fails on the AC's assertion, not inside the helper (speak-coach slice D). To show RED for a browser test of a multi-file fix written first, tar the changed files, write their base versions (`git show <base>:file`), run the specs, then untar and byte-compare; Playwright's `webServer` builds `dist/` once at startup, so source edits made before it starts (even during a pressure wait) leak into it: run each browser gate from a copy per commit (`git archive`, node_modules symlinked), which also gives RED-on-base runs without touching the worktree (speak-coach fixers X, rounds 1–2). Look at each AC's picture before closing: a box-only receipt can't see a part showing inside a hidden box (forms-wpforms: a lone required "*"). A test that answers a child's prompts by matching its accumulated output with an end-anchored pattern types an answer twice when a prompt prints no newline after a piped answer: answer each prompt once from a step list, or have the tool end the line after a non-terminal answer (site-media-upload builder: the password was read as the "yes") To test "the page dies while an async save runs" in a browser, hold the save open from the test: a second IndexedDB connection (`page.evaluate`) with a readwrite transaction on that store kept alive by chained `get()`s makes every later write wait, then `page.reload()`; read other stores meanwhile (speak-coach R2-201). To widen a "lock taken → SQLite store opens" gap with no production hook, have the test hold a write transaction on the same file (`BEGIN IMMEDIATE`; mattn sqlite3 `_txlock=immediate` DSN): the code under test waits on its busy_timeout while the test acts inside the gap, a deterministic RED instead of a sleep overlay (1k5ntzu0b0p fixer 4, 5/5). A cross-process lock around a read-modify-write is proven by starting the competing change (a second instance on the same state) in its own goroutine at an injected point between read and save, with a bounded settle (2 s), then asserting the final state of a serial order; a probe that calls the competitor synchronously inside the locked call can never pass a correct lock (1k5ntzu0b0t fixer 5). The other way round, a hang made quick with a shortened limit goes red on a busy PC when requests that must succeed share that limit: give the short limit only to the requests that must time out, and prove it with only the test slowed (`systemd-run --user --scope -p CPUQuota=50%`). A Go test that counts statements in `pg_stat_activity` filters on its own `application_name`, not on the database: packages run side by side in one test database (1k5ntzu0xe6). In Go, test a "nothing moved for N s" limit inside `testing/synctest` with an in-memory RoundTripper whose Body waits on `time.After` and the request's context: the real 15 s and 2 min limits are asserted exactly in 0 s, while a real-time version fails on a busy PC even at 300 ms (1k5ntzu0v9x fixer 2). A pty test that closes the terminal as soon as the command has ended throws away output nobody has read yet (an empty screen although the program wrote its line): wait, with a bound, for the reader's own end (EIO), then close; to tell such a rare red from a product bug, repeat it on the old and new head under `CPUQuota`, then delay the reader 30 ms (1k5ntzu0vge fixer 4: 74 of 100 red before, 0 after).
- **Code that deletes or empties by saved state** — write the state table before the first run, one column per stored field, and ask what the reader returns for a file that is empty, cut in its first line or away: "no messages, no error" would have emptied a chat (1k5ntzu0vgd R3-1).
- **A rule with many combinations** — generate every combination against a separate small model, and keep the ordinary run short: group the cases by what the rule reads, run the first of each group, and let the complete table (behind a switch) check that every group is in the short one and has one right answer; assert the exact number of groups too, or a story missing from the generator both share stays unseen (1k5ntzu0vj1: 4.9 million runs to 122,161, 101 of 101 breaks still caught). The generator only tries its own grid, so keep beside it a short hand-written list with the rule's smallest unit on each side of every edge and one item more than the generator makes (53 such stories killed 22 breaks that 4.9 million runs let live). When only the model gets faster, compare checksums of cases and answers. When the rule changes, run old and new program over the same table: the new silent wrong answers must be a subset of the old ones.
- **A freed port is not a refused one** — a test that closes its own server to get "connection refused", or picks a free port and starts a server on it later, goes red by chance beside other tests: another server takes the port and answers. Use an in-memory server, keep the port held, or name `127.0.0.1:1`, where nothing listens (1k5ntzu0v9x R6-8: 17 of 800 with few ports). To prove such a red, run the test beside the repo's stopped-server tests in a private network (`unshare -Urn`, `ip link set lo up`, about 6,000 ports in `net.ipv4.ip_local_port_range`; with 1,500 most runs fail for lack of ports) and let the test server log whether each sender's socket is its own (`/proc/net/tcp` inode against `/proc/self/fd`): alone 0 of 8 red, beside 6 of 16, 200 runs alone had shown nothing (1k5ntzu0vgd review 6).
- **Stand-ins that answer differently** — before a test proves that something never contains X (an id, a name), compare the stand-in server's answer field by field with the real handler: one that answers with another id than the real server passes while the product leaks X (1k5ntzu0vge builder 2: the share's own id would have landed in the chat file). In a deadline test the stand-in store returns `ctx.Err()` when the request's time is over, as a real database does, or the test passes on the buggy code. To hold only the first of several concurrent calls in Go use `atomic.Bool` CompareAndSwap, not `sync.Once`, which makes every later caller wait too (1k5ntzu0xe6 fixer 2).
- **Go race tests around a fix's new method (1k5ntzu0b0p fixer 1):** to check what a handler did after its client hung up, cancel, then call `server.Close()` (it waits for every in-flight `httptest` handler), and have the held fake wait on `<-ctx.Done()` after release; to hook a store method only the fix adds, embed the interface in the test wrapper and reach the new method by type assertion (`d.inner.(interface{ NewMethod(...) })`), so the same test file compiles on the base for an honest RED. A RED test for Windows' lazy file identity ("replaced before the first look") must not call the check before the swap, since that call loads the identity and the test passes unfixed; use a separate untouched control file (1k5ntzu0b0p client fixer 1).
- **Bash test idioms that hide a failure** — without `pipefail` (the default in bash and zsh) a gate piped into a filter (`npm run check | grep err; git commit`) loses its exit code and a failing gate gets committed: write each gate to a log and join gates and commit with `&&` (room-pressure builder). Under `set -o pipefail`, `producer | grep -q pat` reads as "no match" at random once the producer writes more than a pipe buffer (about 64 KB): `grep -q` exits at the first match and the producer dies of SIGPIPE, so use `grep pat >/dev/null` or grep a file (dream-trim builder: an 80 KB list failed AC6 once). The same SIGPIPE hits a hook test that feeds stdin with `printf json | bash "$HOOK"`: a hook that exits before reading stdin kills the writer and the pipeline returns 141, only under CPU load, so feed stdin from a file (a here-string works but adds a newline, which changes an exact-bytes or empty-input case) and rerun a new hook suite about 30 times under a short CPU burst, since 9 runs can miss it (dream-pass verifier 1 and fixer 7: 7 of 30 failed under load, 0 of 30 alone). And `cmd && fail "msg" && return 1` prints FAIL and keeps going when `fail` returns 1, so the control never fails on its own: write `if cmd; then fail "msg"; return 1; fi`, grep the whole suite for the rest, and prove each control with an exit-code-only mutant (the checker still prints FAIL but exits 0), since a control that greps the output still passes (dream-trim fixer 1, verifier)

## Final Rule

Claim TDD only for observed intended RED → unchanged-oracle GREEN. Report other
valid verification by its actual method. The primary engineering contract owns
completion; this method does not waive required checks or grant extra execution.
