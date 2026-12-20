# win-state-check: one shared Windows-state check that names a changed startup entry (Mini)

**Pipeline:** Mini. **Repo:** the setup repo `~/.claude-setup.git` (work tree `$HOME`). **Base:** setup `main` at `e03bab90` (2026-12-20 19:03 UTC; it moves with every `sync.sh`: record the real base in task 0). **Evidence:** `E=~/.hermes/plans/claude-setup/evidence/win-state-check/` (the planner's prototype and its runs are in `E/planner/`). No ClickUp card. No Leorna code changes.

## Questions for Justin (each has a ⭐ default; "go" takes the defaults)

1. **Language.** ⭐ **Python** (`win-state.py`): it counts a name's length in characters (not bytes), compares lists that hold the same masked name twice, puts a time limit on each Windows call, and turns a crash into exit 2 rather than exit 1 ("CHANGED"). The planner's prototype hit exactly that crash. Or bash (`win-state.sh`), like the agents' copies.
2. **Short names.** ⭐ Names of 5 or more characters show the **first 3 letters plus the length** (`Ste***(5)`), the same as earlier evidence. Names of 2 to 4 characters show only their first letter (`A***(4)`), and a 1-character name shows nothing (`***(1)`). That way no name is ever printed whole. Or always show the first 3, which prints a 3-letter name in full.
3. **A hash of each Run value's data.** ⭐ **Yes, 12 hex characters** (`data=887e5789e3a3`). Today two of Justin's 16 Run values mask to the same `com***(24)`, and only the data hash tells them apart. It also shows a changed command behind an unchanged name. Or no hash per value, with only the section hash.

## Playback

Agents that run native Windows test programs through WSL interop record Justin's Windows state before and after each run. Each agent writes its own `win-state.sh`. Most record the Run key only as a count and a hash. So when the list went 17 → 16 during story 3's AC9 Windows test (1k5ntzu0b0u reviews 7–8), nobody could name the entry. Build **one shared, read-only script in the leorna skill**:
- **`snap`** writes the Credential Manager, HKCU Run, Startup folder, user PATH and `HKCU\Software\Leorna\Test` state to a file. Names are masked and data is hashed. Each read is retried when it comes back empty.
- **`diff`** prints which masked entries appeared or vanished between a before file and an after file, and exits non-zero on any change.

Then point the gates notes and the brief rule at it. This also covers enforce-backlog lines 522, 523, 527 and 531 (retry an empty read, READ-FAILED instead of a false change, masked Run names, a before/after diff).

## Design

**Place:** `~/.hermes/skills/software-development/leorna/scripts/win-state.py` (agents call it as `~/.claude/skills/leorna/scripts/win-state.py`, the skill's link), mode 755, beside `proofs.sh`, `union.py` and `nolinux.py`. Its test: `scripts/win-state.test.sh` in the same folder. Python 3 standard library only (the desktop has 3.14.4).

**Usage:**
- `win-state.py snap <file>` reads the state and writes `<file>` (overwriting it). Stdout gets the header and section lines only, without item lines.
- `win-state.py diff <before> <after>` compares two snap files.
- Anything else prints `usage: win-state.py snap <file> | win-state.py diff <before> <after>` to stderr and exits 2.

**Environment:** `WIN_STATE_SYS32` (default `/mnt/c/Windows/System32`; the tests point it at fakes), `WIN_STATE_TRIES` (default 5), `WIN_STATE_SLEEP` (default 2 seconds between tries).

**Reads (the only Windows calls it makes):**

| Section | Call (absolute path under `WIN_STATE_SYS32`, cwd `/mnt/c/Windows/Temp` when it exists, stdin `/dev/null`, 60 s limit) | A good read | An absent thing |
|---|---|---|---|
| `cred` | `cmdkey.exe /list` | exit 0, holds `Target:` or `* NONE *`, and every `Target:` has its `Type:` (a half listing is read again) | — |
| `run` | `reg.exe query HKCU\Software\Microsoft\Windows\CurrentVersion\Run` | exit 0 and a `HKEY_CURRENT_USER\` line | exit ≠ 0 with `ERROR:` in the output → `count=0 key=missing` |
| `startup` | `cmd.exe /c echo %APPDATA%`, then `wslpath -u` (from PATH), then list `<that>/Microsoft/Windows/Start Menu/Programs/Startup` from Linux | the echo prints `X:\…` | folder not there → `count=0 folder=missing` |
| `path` | `reg.exe query HKCU\Environment /v Path` | a `    Path    REG_…` line | `ERROR:` → `type=none count=0` |
| `test` | `reg.exe query HKCU\Software\Leorna\Test` | exit 0 and a `HKEY_CURRENT_USER\` line; subkeys are its `HKEY_CURRENT_USER\Software\Leorna\Test\<name>` lines | `ERROR:` → `count=0 key=missing` |

A read that isn't good (empty output, an exit code ≠ 0 without `ERROR:`, a timeout, the wrong shape) is retried up to `WIN_STATE_TRIES` times in all, `WIN_STATE_SLEEP` apart. Empty output with exit 1 is a **failed read, never "missing"**.

**Parsing:**
- Run values: `^    (.+?)    (REG_[A-Z_]+)(?:    (.*))?$`. Names with spaces and empty data both work.
- Credential targets: the `Target:` text after its last `target=` when it has one, matching earlier records. Then the `Type:`. The `User:` goes only into the section hash.

**Mask:** a name of n characters shows its first 3 characters when n ≥ 5, its first 1 when 2 ≤ n ≤ 4, and none when n = 1. Then `***(n)`. n counts characters.

**File format (v1):** a header, then per section one head line and its sorted item lines:
```
# win-state v1 2026-12-20T19:03:18Z
cred read=ok tries=1 count=11 sha=fc2c28a796dd
cred item git***(22) type=Generic
run read=ok tries=1 count=16 sha=8fe6bfb42aac
run item Ste***(5) REG_SZ data=887e5789e3a3
startup read=ok tries=1 count=3 sha=e0314ca237e1
startup item des***(11)
path read=ok tries=1 sha=764370336b95 type=REG_SZ entries=14
test read=ok tries=1 count=0 sha=e3b0c44298fc key=missing
```
- `sha` is 12 hex characters of the sha256 of the section's **sorted** raw records:
  - run: name, type, data
  - cred: target, type, user
  - startup and test: the names
  - path: type and value

  So a reorder is not a change, but a rename hidden by the mask is.
- `data=` is 12 hex characters of the sha256 of that value's data.
- A failed section is the line `<section> read=FAILED tries=<n>` with no items.
- After the file is written, snap prints `READ FAILED: <sections>` and exits 3. Otherwise it exits 0.

**Never printed** (in the file, on stdout or on stderr): a whole Run value name, a whole Startup file name, a whole credential target or Leorna test-key name (masked as above), any value data, credential user names, PATH entries, or raw command output. On a crash, stderr gets only `win-state: failed: <exception type>`.

**Diff output:** one line per section, then a verdict as the last line.
- `<section> unchanged <key=value…>` when the sha and the items are equal.
- Otherwise `<section> changed: count <b> -> <a>`, then one line per item: `<section> vanished <item>` and `<section> appeared <item>`. These are counted as multisets, so two equal `com***(24)` items are two items.
- Then `<section> <key> <b> -> <a>` for each other key that differs (path `type`, `entries`, `key`, `folder`).
- When nothing visible differs but the sha does: `<section> changed inside a masked name or a hashed value (same masked list, different hash)`.
- A section whose before or after read failed prints `<section> not comparable: the <before|after|before and after> read failed`.

The verdict lines, in priority order:

| Last line | Exit | When |
|---|---|---|
| `NOT COMPARABLE: <sections>[; CHANGED: <sections>]` | 3 | a section in either file failed to read |
| `CHANGED: <sections>` | 1 | every section was compared and at least one changed |
| `SAME` | 0 | every section was compared and nothing changed |

A file that is missing, unreadable or not `# win-state v1`, and any crash, exit 2: **never 1**.

**How agents use it** (this text goes in gates.md):
```
W=~/.claude/skills/leorna/scripts/win-state.py
python3 $W snap <evidence>/win-state-<label>-before.txt    # exit 3: snap again, never compare a failed read
… the native Windows run …
python3 $W snap <evidence>/win-state-<label>-after.txt
python3 $W diff <evidence>/win-state-<label>-before.txt <evidence>/win-state-<label>-after.txt   # SAME / CHANGED / NOT COMPARABLE
```

**Not in scope:** finding out why Justin's Run list goes 17 ↔ 16 (the next native run's diff will name the entry), a wrapper that runs the native program, and editing earlier evidence or past briefs.

## Acceptance criteria (all proposed: the request gave none)

Each test is in `scripts/win-state.test.sh`. Run one with `bash <worktree>/.hermes/skills/software-development/leorna/scripts/win-state.test.sh <name>`; it passes when it prints `ok 1 - <name>`. Without names, the file runs the offline tests (all but `ac7_real_desktop_snap_is_masked`), numbered TAP. The tests run on fakes: `reg.exe`, `cmdkey.exe` and `cmd.exe` are bash scripts in a `mktemp -d` folder, with `WIN_STATE_SYS32` pointing at it. A fake `wslpath` comes first on PATH. The fakes print fixture text with `\r\n` line ends and log each call to `calls.log`, and `WIN_STATE_SLEEP=0`. Only AC7 reads the real desktop, and only reads. Nothing here is visual, so each AC's evidence is a terminal capture of its run. No `(live)` ACs.

- AC1 (proposed): Given a Run key whose values are named `Steam`, `A`, `Abcd`, `My App Helper`, `Über Tool`, `com.squirrel.Alpha` and `com.squirrel.Bravo`, where the last two have the same data, when `snap` runs, then the file holds `run read=ok tries=1 count=7` and the item lines `Ste***(5)`, `***(1)`, `A***(4)`, `My ***(13)`, `Übe***(9)` and **two** `com***(18)` lines, each item with its type and a 12-hex `data=` hash. No fixture name of 2 or more characters and no fixture data string appears in the file or on stdout. Test: `ac1_snap_masks_run_values`.
- AC2 (proposed): Given fake Credential Manager entries (three targets with their `User:` lines), Startup files `desktop.ini` and `Slack.lnk`, a `REG_EXPAND_SZ` PATH with 3 entries and `HKCU\Software\Leorna\Test` subkeys `TestAlpha` and `TestBravo`, when `snap` runs, then the file holds `cred … count=3` (with masked target items and their types), `startup … count=2` (`des***(11)`, `Sla***(9)`), `path … type=REG_EXPAND_SZ entries=3` and `test … count=2` (`Tes***(9)` twice). No user name, PATH entry, whole file name, whole target or whole test-key name appears. When the Leorna key is absent (`ERROR:` from the fake), the file holds `test read=ok tries=1 count=0 sha=… key=missing`. Test: `ac2_snap_records_other_state_masked`.
- AC3 (proposed): Given a before snap with 17 Run values and an after snap with the same values minus `Steam`, when `diff` runs, then it prints `run changed: count 17 -> 16` and `run vanished Ste***(5) REG_SZ data=<hash>`, and its last line is `CHANGED: run` with exit 1. Swapped, it prints `run appeared Ste***(5) …`. When only one of the two equal `com***(18)` values is gone, it prints exactly one `run vanished com***(18)` line. Two snaps of the same state, one with the values in another order, give `SAME` with exit 0. Test: `ac3_diff_names_vanished_and_appeared_run_entries`.
- AC4 (proposed): Each of these changes alone gives exit 1 and the last line `CHANGED: <that section>` with its named line:
  - a credential added (`cred appeared …`)
  - a Startup file removed (`startup vanished …`)
  - PATH data changed with the same entry count (`path changed`)
  - PATH type changed (`path type REG_SZ -> REG_EXPAND_SZ`)
  - a Leorna test key added (`test appeared …`)
  - `Steam` renamed to `Stexm` with the same data (`run changed inside a masked name or a hashed value …`)

  Test: `ac4_diff_catches_every_section_and_hidden_changes`.
- AC5 (proposed): With `WIN_STATE_TRIES=3`:
  - A Run read that comes back empty (exit 1, no output) twice and then good gives `run read=ok tries=3` with exit 0.
  - Empty three times gives `run read=FAILED tries=3`, the stdout line `READ FAILED: run` and exit 3.
  - A `cmdkey` listing that has a `Target:` without its `Type:` is read again.
  - `diff` of a failed file against a good one prints `run not comparable: the before read failed`, its last line starts `NOT COMPARABLE: run`, and it exits 3, never `SAME` and never `CHANGED`.

  Test: `ac5_empty_reads_retry_then_fail_closed`.
- AC6 (proposed): A full `snap` calls only these five lines, as the fakes' `calls.log` records them: `cmdkey.exe /list`, `reg.exe query HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, `reg.exe query HKCU\Environment /v Path`, `reg.exe query HKCU\Software\Leorna\Test` and `cmd.exe /c echo %APPDATA%`. No arguments, an unknown mode, a missing file and a non-win-state file each exit 2 with nothing on stdout. Test: `ac6_only_reads_windows_and_bad_input_is_exit_2`.
- AC7 (proposed): On the Windows desktop, a real `snap` (read-only) exits 0 with all five sections `read=ok`. Its `run count` equals the number of value lines in a direct `reg.exe query` of the Run key (read again once on a mismatch, because the list changes by itself). No real Run value name of 4 or more characters appears whole in the file or on stdout: the test keeps the names in a variable and prints only counts. And `diff` of the file with itself gives `SAME`, exit 0. The test runs only when named. Test: `ac7_real_desktop_snap_is_masked`.
- AC8 (proposed): The leorna skill points every agent at the script:
  - `references/gates.md` names `scripts/win-state.py snap` and `win-state.py diff`.
  - gates.md no longer holds the old do-it-yourself wording (`save a masked name list (first 3 chars + length) before and after each Windows run` and `record each entry's type, masked name start and length with the count`).
  - The `SKILL.md` line that says which `repeat-mistakes.md` files to read also names `scripts/win-state.py`.

  Test: `ac8_docs_point_to_the_script`.

**Mutants the builder shows are caught** (each in a fresh scratch copy of the script, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, with the test named after it):

| ID | Mutation | Caught by |
|---|---|---|
| M1 | show 3 characters for names of 2 to 4 | `ac1` |
| M2 | print the whole name | `ac1` |
| M3 | drop `data=` | `ac1`, `ac3` |
| M4 | count bytes, not characters | `ac1` (`Über Tool`) |
| M5 | `range(1, tries)` (one try short) | `ac5` |
| M6 | treat an empty exit 1 as `key=missing` | `ac5` |
| M7 | diff compares counts only | `ac3` (no `vanished` line), `ac4` (rename at the same count) |
| M8 | diff with sets, not multisets | `ac3` (two equal `com***(18)`) |
| M9 | sha over unsorted records | `ac3` (reorder) |
| M10 | a crash exits 1 | `ac6` |
| M11 | a `read=FAILED` section is compared as count 0 | `ac5` |
| M12 | diff ignores the sha (items only) | `ac4` (`Steam` → `Stexm`) |

## Touched files (setup repo, `$HOME`-relative)

1. `.hermes/skills/software-development/leorna/scripts/win-state.py` is new, mode 755.
2. `.hermes/skills/software-development/leorna/scripts/win-state.test.sh` is new.
3. `.hermes/skills/software-development/leorna/references/gates.md`, three lines (folded, not appended):
   - **Line 14** ("A HKCU Run value that comes and goes"): replace "and save a masked name list (first 3 chars + length) before and after each Windows run so the entry can be named" with "and let `win-state.py diff` (Windows state receipts, below) name the entry that came or went".
   - **Line 27** ("Windows state receipts"): its first two sentences (the empty `cmdkey` hash and the half-empty reads) become the recipe from "How agents use it" above, in one sentence plus the code line `python3 ~/.claude/skills/leorna/scripts/win-state.py snap|diff …`. Name what it records, that it only reads, that it retries an empty read (5 tries) and gives `NOT COMPARABLE` (exit 3) rather than a false change, and that `diff`'s last line is `SAME`/`CHANGED: <sections>`/`NOT COMPARABLE`. Keep the empty-hash fact as the reason, in a few words: "(an empty read hashes to `01ba4719…`/`e3b0c442…`: 1k5ntzu0b0q fixer 4, verifier 5)". The `%LOCALAPPDATA%` sentence stays as it is.
   - **Line 31's sentence** "A before/after `cmdkey /list` count can differ … (same review)": replace its second half with "`win-state.py diff` names the entry (type and masked name); snap again a few minutes later before calling it a change (same review)".
4. `.hermes/skills/software-development/leorna/SKILL.md` line 83: add to the end of the existing sentence "; any role that runs a native Windows program records Windows state before and after with `~/.claude/skills/leorna/scripts/win-state.py` (`references/gates.md`, "Windows state receipts"), and its brief says so."

Line numbers are as of `e03bab90`. Find each line by its quoted words, since `main` moves.

## Tasks (builder, Opus 5.5 xhigh; test-first; one commit a task)

0. **Worktree and base.** Run `git --git-dir=$HOME/.claude-setup.git worktree add ~/.claude-setup-wt/win-state-check -b win-state-check main` (as earlier setup stories did). Record `git -C ~/.claude-setup-wt/win-state-check rev-parse HEAD` in `E/base.txt`. Check that the three gates.md lines and the SKILL.md line still hold the quoted words. If not, stop and report.
1. **The test file, red.** Write `win-state.test.sh` in the style of `feature-dispatch/scripts/pipeline-rules.test.sh`:
   - It uses `set -uo pipefail`, finds the script and the checkout root from its own path (`HERE`; the root is `HERE/../../../../..`), and prints numbered TAP.
   - The offline list is `ac1` to `ac6` and `ac8`. `ac7` runs only when named.
   - It builds the fakes in `mktemp -d`. The planner's fake set (`E/planner/fakes.sh`) is a working start: a fake `reg.exe` with a call counter for "empty for the first N calls" (`FAKE_EMPTY`), a fake `cmdkey.exe`, a fake `cmd.exe` and a fake `wslpath`. Make one fixture folder per case.
   - It removes its temp folder on exit.

   Run all eight tests on the worktree. Each prints `not ok`, because the script doesn't exist (ac8 because the docs don't name it). Save that run to `E/red.log`. Commit.
2. **The script, green.** Write `win-state.py` to the design above. `E/planner/win-state.py` is the planner's prototype: it read the real desktop (16 Run values, all masked, 0 whole names found, `diff` of a snap with itself `SAME`) and passed the fake retry runs, so start from it. It lacks nothing in the design that the planner knows of, but the tests decide. Make it executable. Rerun until the seven offline tests print `ok`. Then run `ac7` once on the desktop. It only reads. Save each to `E`. Commit.
3. **The docs.** Make the four edits under "Touched files". `ac8` goes green. Commit.
4. **Mutants.** M1 to M12 as listed, into `E/mutations.log`. Each must print `not ok` for its test. A survivor is a stop: report it.
5. **Evidence.** On the final head, write one log per AC: the first line `HEAD=<sha>`, then the named test's output, and the last line `EXIT=<rc>`. Add one terminal-capture image per AC (`E/ac<N>.png`, showing the run only: no test name banner, no SHA), per `ac-verification.md`. Stop at `ready-for-review` with the head SHA. Don't merge, sync or push, and don't edit live `~/.hermes`/`~/.claude` files.

## After acceptance (not the builder)

- **Finisher (Opus 5.5 high):** rebase on local setup `main`. gates.md is edited often by lessons and the dream, so expect conflicts there; keep both meanings. For a pure rebase, write the rebase receipt (`ac-verification.md`, "Setup-repo stories": from the finisher's rebase to the merge, nobody runs `sync.sh`).
- **Main session:** run `git --git-dir=$HOME/.claude-setup.git merge --ff-only win-state-check`, then `~/.claude/setup/sync.sh`. Check that `python3 ~/.claude/skills/leorna/scripts/win-state.py snap <scratch>/x.txt` exits 0 on the desktop.
- **Docs & records:** in `~/.hermes/plans/claude-setup/enforce-backlog.md`, change lines 522, 523, 527 and 531 from `offered` to `built (win-state-check)`. From then on, briefs for any role that runs native Windows programs say "record Windows state with `~/.claude/skills/leorna/scripts/win-state.py` (gates.md, Windows state receipts)" instead of listing what to record.

## Risks

- **Windows in another language:** the shape checks read English `cmdkey` (`Target:`, `Type:`, `* NONE *`) and `reg` (`ERROR:`) words. Justin's desktop is English. In another language, every read comes back `FAILED` and `diff` says `NOT COMPARABLE`: the safe side, not a false `SAME`.
- **Masked names can collide** (`com***(24)` twice today). The data hash and the section hash keep them apart and catch a rename hidden by the mask. The diff names the masked entry, not the program behind it.
- **Other sessions change Windows state at the same time** (Docker sign-ins, other agents' tests). The script names the change but can't attribute it. gates.md's "Windows state shared with other sessions" line still applies.
- **`main` moves:** task 0 checks the quoted words, and the finisher's rebase handles the rest.

## Proof (planner's prototype, 2026-12-20, `E/planner/`)

- **Real desktop, read-only:** `snap` took 1.8 s, and all five sections were `read=ok tries=1`: cred 11, run 16, startup 3, path REG_SZ with 14 entries, test key missing. The 16 Run items were all masked, with two `com***(24)`. A direct `reg.exe` read found **0** Run value names whole in the file. `diff` of two consecutive snaps gave `SAME` with exit 0.
- **On copies of those files:** dropping the `Ste***(5)` item gave `run vanished Ste***(5) REG_SZ data=…` and `CHANGED: run` with exit 1. A `read=FAILED` run section gave `run not comparable: the after read failed` and `NOT COMPARABLE: run` with exit 3. No arguments gave the usage line and exit 2.
- **The first prototype crashed** in `diff` with a Python traceback and **exit 1**, which reads as "CHANGED". Hence the crash → exit 2 rule and M10.
- **Fakes with `WIN_STATE_TRIES=3`:** an empty Run read twice gave `run read=ok tries=3`. Three times gave `run read=FAILED tries=3` and `READ FAILED: run`. The masks came out as `***(1)`, `My ***(6)`, `Ste***(5)`, `git***(22)` and `des***(11)`. `calls.log` held exactly the five read calls.

## Approved (Justin, 2026-12-20: "go") — ⭐ answers: Q1 Python, Q2 shorter masks for short names, Q3 12-hex data hash per Run value. Pipeline Mini; every role Opus 5.5.
- 2026-12-20: ACCEPTED (8/8, review 1 clean, verifier + blind auditor), rebased pure to 549eba7, merged ff into setup main and synced; live snap on desktop exit 0, self-diff SAME. Follow-ups: evidence/win-state-check/follow-ups.md (P3s kept by Justin).
