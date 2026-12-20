#!/usr/bin/env bash
# Acceptance tests for story win-state-check (~/.hermes/plans/claude-setup/win-state-check.md): one shared,
# read-only record of the Windows state native test runs must leave alone (win-state.py snap), and a diff
# that names the entry that appeared or vanished (win-state.py diff).
#   bash win-state.test.sh                    the offline tests (every test but ac7), numbered TAP
#   bash win-state.test.sh <test> [<test>…]   just those: "ok 1 - <test>"
# The offline tests run win-state.py against fakes: reg.exe, cmdkey.exe and cmd.exe are bash scripts in a
# mktemp -d folder that WIN_STATE_SYS32 points at, and a fake wslpath comes first on PATH. They answer from a
# fixture folder (FAKE_FIX) with \r\n line ends and log each call to calls.log. ac7_real_desktop_snap_is_masked
# runs only when named: it reads (never writes) the real Windows desktop through WSL interop and prints only
# counts, never a real Run value name or its data.
# Everything under test comes from this file's own checkout (the story worktree, or $HOME once merged).
set -uo pipefail
HERE=$(cd "$(dirname "$0")" && pwd)
SRC=$(cd "$HERE/../../../../.." && pwd)     # the checkout root ($HOME-relative layout)
W="$HERE/win-state.py"
L=.hermes/skills/software-development/leorna

OFFLINE="ac1_snap_masks_run_values ac2_snap_records_other_state_masked ac3_diff_names_vanished_and_appeared_run_entries ac4_diff_catches_every_section_and_hidden_changes ac5_empty_reads_retry_then_fail_closed ac6_only_reads_windows_and_bad_input_is_exit_2 ac8_docs_point_to_the_script empty_key_is_recorded_only_when_every_try_agrees other_reg_errors_are_failed_reads"

T=$(mktemp -d "${TMPDIR:-/tmp}/win-state-test.XXXXXX") || { echo "Bail out! mktemp"; exit 2; }
trap 'rm -rf "$T"' EXIT

RUN_KEY='HKCU\Software\Microsoft\Windows\CurrentVersion\Run'
NOTFOUND='ERROR: The system was unable to find the specified registry key or value.'

fail() { echo "FAIL: $*"; return 1; }
last() { awk 'NF { l = $0 } END { print l }' "$1"; }
h12() { printf '%s' "$1" | sha256sum | cut -c1-12; }   # 12 hex of the sha256 of a text (a value's data)
has() { # has <file> <line>: the file holds that exact line
  grep -qxF -- "$2" "$1" || fail "$(basename "$1") has no line [$2]"
}
has_re() { # has_re <file> <ERE>: a whole line of the file matches
  grep -qxE -- "$2" "$1" || fail "$(basename "$1") has no line matching [$2]"
}
absent() { # absent <file> <text>…: none of the (fake fixture) texts is in the file
  local f=$1 s; shift
  for s in "$@"; do
    if grep -qF -- "$s" "$f"; then fail "$(basename "$f") holds [$s], which it must mask or leave out"; return 1; fi
  done
}
items() { grep -E "^$2 item " "$1" | LC_ALL=C sort; }   # items <file> <section>: its item lines, sorted

# --- the fakes -------------------------------------------------------------------------------------------
fakes() { # fakes <dir>: the fake Windows commands; exports FAKE, WIN_STATE_SYS32, PATH, WIN_STATE_SLEEP=0
  local d=$1
  mkdir -p "$d/sys32" "$d/bin"
  : > "$d/calls.log"
  cat > "$d/answer" <<'EOF'
#!/bin/bash
# answer <name>: the fixture's reply ($FAKE_FIX/<name>.*), counting calls in <name>.n.
#   <name>.first: the reply to the first call only, exit 0 (a half listing, a bare line)
#   <name>.empty = N: calls up to the Nth (after a .first) exit 1 with no output (a failed interop read)
#   <name>.err: another error, on stderr, exit 1 (every call)
#   <name>.txt: the reply, exit 0; none: reg's not-found error, exit 1
k=$1; d=$FAKE_FIX
n=$(( $(cat "$d/$k.n" 2>/dev/null || echo 0) + 1 )); echo "$n" > "$d/$k.n"
if [ -f "$d/$k.first" ] && [ "$n" -eq 1 ]; then sed 's/$/\r/' "$d/$k.first"; exit 0; fi
if [ -f "$d/$k.empty" ] && [ "$n" -le "$(cat "$d/$k.empty")" ]; then exit 1; fi
if [ -f "$d/$k.err" ]; then sed 's/$/\r/' "$d/$k.err" >&2; exit 1; fi
if [ -f "$d/$k.txt" ]; then sed 's/$/\r/' "$d/$k.txt"; exit 0; fi
printf 'ERROR: The system was unable to find the specified registry key or value.\r\n' >&2
exit 1
EOF
  cat > "$d/sys32/reg.exe" <<'EOF'
#!/bin/bash
printf 'reg.exe %s\n' "$*" >> "$FAKE/calls.log"
case "$*" in
  'query HKCU\Software\Microsoft\Windows\CurrentVersion\Run') k=run ;;
  'query HKCU\Environment /v Path') k=path ;;
  'query HKCU\Software\Leorna\Test') k=test ;;
  *) printf 'ERROR: Invalid syntax.\r\n' >&2; exit 1 ;;
esac
exec "$FAKE/answer" "$k"
EOF
  cat > "$d/sys32/cmdkey.exe" <<'EOF'
#!/bin/bash
printf 'cmdkey.exe %s\n' "$*" >> "$FAKE/calls.log"
exec "$FAKE/answer" cred
EOF
  cat > "$d/sys32/cmd.exe" <<'EOF'
#!/bin/bash
printf 'cmd.exe %s\n' "$*" >> "$FAKE/calls.log"
exec "$FAKE/answer" appdata
EOF
  cat > "$d/bin/wslpath" <<'EOF'
#!/bin/bash
[ "$#" -eq 2 ] && [ "$1" = -u ] && [ "$2" = 'C:\Users\Fake\AppData\Roaming' ] || exit 1
printf '%s\n' "$FAKE_FIX/appdata"
EOF
  chmod +x "$d/answer" "$d"/sys32/* "$d/bin/wslpath"
  export FAKE=$d WIN_STATE_SYS32=$d/sys32 PATH="$d/bin:$PATH" WIN_STATE_SLEEP=0
  unset WIN_STATE_TRIES
}

# the Run values of AC1: the two com.squirrel values hold the same data
STEAM_DATA='"C:\Program Files (x86)\Steam\steam.exe" -silent'
A_DATA='C:\Tools\a-tool.exe --quiet'
HELPER_DATA='"C:\Program Files\MyApp\helper.exe" /background'
UBER_DATA='C:\Über\uebertool.exe'
SQUIRREL_DATA='C:\Users\Fake\AppData\Local\Squirrel\Update.exe --processStart "Squirrel.exe"'
run_ac1() { # the AC1 Run key listing (reg.exe query's shape)
  printf '\n%s\n' 'HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Run'
  printf '    Steam    REG_SZ    %s\n' "$STEAM_DATA"
  printf '    A    REG_SZ    %s\n' "$A_DATA"
  printf '    Abcd    REG_EXPAND_SZ    \n'
  printf '    My App Helper    REG_SZ    %s\n' "$HELPER_DATA"
  printf '    Über Tool    REG_SZ    %s\n' "$UBER_DATA"
  printf '    com.squirrel.Alpha    REG_SZ    %s\n' "$SQUIRREL_DATA"
  printf '    com.squirrel.Bravo    REG_SZ    %s\n' "$SQUIRREL_DATA"
  printf '\n'
}
cred_3() { # three Credential Manager entries with their users (cmdkey /list's shape)
  cat <<'EOF'

Currently stored credentials:

    Target: LegacyGeneric:target=git:https://github.com
    Type: Generic
    User: fakeuser-gh
    Local machine persistence

    Target: Domain:target=fakehost.example
    Type: Domain Password
    User: FAKEDOMAIN\fakeuser-dom

    Target: WindowsLive:target=virtualapp/didlogical
    Type: Generic
    User: 02fakeliveid
    Local machine persistence


EOF
}
fixture() { # fixture <dir>: a complete fake state (AC1's Run key, 3 credentials, 2 Startup files,
            # a REG_EXPAND_SZ PATH of 3 entries, no Leorna test key)
  local f=$1 st
  mkdir -p "$f"
  run_ac1 > "$f/run.txt"
  cred_3 > "$f/cred.txt"
  printf '\n%s\n    Path    REG_EXPAND_SZ    %s\n\n' 'HKEY_CURRENT_USER\Environment' \
    '%USERPROFILE%\fakebin;C:\FakeTools\one;C:\FakeTools\two;' > "$f/path.txt"
  printf '%s\n' 'C:\Users\Fake\AppData\Roaming' > "$f/appdata.txt"
  st="$f/appdata/Microsoft/Windows/Start Menu/Programs/Startup"
  mkdir -p "$st"
  printf '[.ShellClassInfo]\n' > "$st/desktop.ini"
  printf 'fake link\n' > "$st/Slack.lnk"
}
copy_fixture() { rm -rf "$2"; cp -r "$1" "$2"; rm -f "$2"/*.n; }   # copy_fixture <from> <to>: a fresh copy
snap() { # snap <fixture dir> <file>: win-state.py snap against that fixture, stdout and stderr in <file>.out/.err
  FAKE_FIX=$1 python3 "$W" snap "$2" >"$2.out" 2>"$2.err"
}
wdiff() { # wdiff <before> <after> <out>: win-state.py diff, stdout in <out>, stderr in <out>.err
  python3 "$W" diff "$1" "$2" >"$3" 2>"$3.err"
}

# --- AC1 -------------------------------------------------------------------------------------------------
ac1_snap_masks_run_values() {
  local S=$T/ac1 rc want
  fakes "$S"; fixture "$S/fix"
  snap "$S/fix" "$S/a.txt"; rc=$?
  [ "$rc" -eq 0 ] || { fail "snap exited $rc, want 0 ($(cat "$S/a.txt.err"))"; return 1; }
  has_re "$S/a.txt" 'run read=ok tries=1 count=7 sha=[0-9a-f]{12}' || return 1
  has_re "$S/a.txt.out" 'run read=ok tries=1 count=7 sha=[0-9a-f]{12}' || return 1
  want=$(LC_ALL=C sort <<EOF
run item Ste***(5) REG_SZ data=$(h12 "$STEAM_DATA")
run item ***(1) REG_SZ data=$(h12 "$A_DATA")
run item A***(4) REG_EXPAND_SZ data=e3b0c44298fc
run item My ***(13) REG_SZ data=$(h12 "$HELPER_DATA")
run item Übe***(9) REG_SZ data=$(h12 "$UBER_DATA")
run item com***(18) REG_SZ data=$(h12 "$SQUIRREL_DATA")
run item com***(18) REG_SZ data=$(h12 "$SQUIRREL_DATA")
EOF
)
  [ "$(items "$S/a.txt" run)" = "$want" ] \
    || { fail "the run items differ; want:"; printf '%s\n' "$want"; echo "got:"; items "$S/a.txt" run; return 1; }
  [ "$(grep -E '^run item ' "$S/a.txt")" = "$want" ] || { fail "the run items are not written sorted"; return 1; }
  [ "$(grep -c '^run item com\*\*\*(18) ' "$S/a.txt")" = 2 ] || { fail "want two com***(18) items"; return 1; }
  if grep -q ' item ' "$S/a.txt.out"; then fail "stdout holds item lines"; return 1; fi
  for f in "$S/a.txt" "$S/a.txt.out"; do
    absent "$f" Steam Abcd 'My App Helper' 'My App' 'Über Tool' 'Über' com.squirrel squirrel \
      "$STEAM_DATA" steam.exe "$A_DATA" a-tool.exe "$HELPER_DATA" helper.exe "$UBER_DATA" uebertool.exe \
      "$SQUIRREL_DATA" Update.exe || return 1
  done
  echo "# 7 Run values, 7 masked items (two com***(18)), no fixture name or data in the file or on stdout"
}

# --- AC2 -------------------------------------------------------------------------------------------------
ac2_snap_records_other_state_masked() {
  local S=$T/ac2 rc f
  fakes "$S"; fixture "$S/fix"
  printf '\n%s\n\n%s\n%s\n\n' 'HKEY_CURRENT_USER\Software\Leorna\Test' \
    'HKEY_CURRENT_USER\Software\Leorna\Test\TestAlpha' 'HKEY_CURRENT_USER\Software\Leorna\Test\TestBravo' \
    > "$S/fix/test.txt"
  snap "$S/fix" "$S/a.txt"; rc=$?
  [ "$rc" -eq 0 ] || { fail "snap exited $rc, want 0 ($(cat "$S/a.txt.err"))"; return 1; }
  has_re "$S/a.txt" 'cred read=ok tries=1 count=3 sha=[0-9a-f]{12}' || return 1
  [ "$(items "$S/a.txt" cred)" = "$(LC_ALL=C sort <<'EOF'
cred item git***(22) type=Generic
cred item fak***(16) type=Domain Password
cred item vir***(21) type=Generic
EOF
)" ] || { fail "the cred items differ:"; items "$S/a.txt" cred; return 1; }
  has_re "$S/a.txt" 'startup read=ok tries=1 count=2 sha=[0-9a-f]{12}' || return 1
  [ "$(items "$S/a.txt" startup)" = "$(printf 'startup item Sla***(9)\nstartup item des***(11)')" ] \
    || { fail "the startup items differ:"; items "$S/a.txt" startup; return 1; }
  has_re "$S/a.txt" 'path read=ok tries=1 sha=[0-9a-f]{12} type=REG_EXPAND_SZ entries=3' || return 1
  has_re "$S/a.txt" 'test read=ok tries=1 count=2 sha=[0-9a-f]{12}' || return 1
  [ "$(items "$S/a.txt" test)" = "$(printf 'test item Tes***(9)\ntest item Tes***(9)')" ] \
    || { fail "the test items differ:"; items "$S/a.txt" test; return 1; }
  for f in "$S/a.txt" "$S/a.txt.out"; do
    absent "$f" fakeuser-gh fakeuser-dom FAKEDOMAIN 02fakeliveid \
      git:https://github.com github.com fakehost.example fakehost virtualapp/didlogical didlogical \
      desktop.ini Slack.lnk Slack \
      '%USERPROFILE%' fakebin FakeTools 'C:\FakeTools\one' \
      TestAlpha TestBravo || return 1
  done
  # the Leorna test key absent: reg's not-found error is "missing", read once
  rm -f "$S/fix/test.txt" "$S/fix"/*.n
  snap "$S/fix" "$S/b.txt"; rc=$?
  [ "$rc" -eq 0 ] || { fail "snap without the test key exited $rc, want 0"; return 1; }
  has "$S/b.txt" 'test read=ok tries=1 count=0 sha=e3b0c44298fc key=missing' || return 1
  if grep -q '^test item ' "$S/b.txt"; then fail "a missing key has items"; return 1; fi
  echo "# cred 3, startup 2, path REG_EXPAND_SZ 3 entries, test 2 then missing; no user, entry or whole name"
}

# --- AC3 -------------------------------------------------------------------------------------------------
RUN17_NAMES='OneDrive|Discord|Docker Desktop|Spotify|EpicGamesLauncher|MicrosoftEdgeAutoLaunch_0F3A|GoogleDriveFS|Teams|Zoom|Logi Options|Razer Synapse|NVIDIA Broadcast|Battle.net|electron.app.Fake'
run_17() { # run_17 [<name to leave out>] [reverse]: 17 Run values (Steam, two equal com.squirrel, 14 more)
  local skip=${1:-} order=${2:-} n
  {
    printf '    Steam    REG_SZ    %s\n' "$STEAM_DATA"
    printf '    com.squirrel.Alpha    REG_SZ    %s\n' "$SQUIRREL_DATA"
    printf '    com.squirrel.Bravo    REG_SZ    %s\n' "$SQUIRREL_DATA"
    printf '%s\n' "$RUN17_NAMES" | tr '|' '\n' | while IFS= read -r n; do
      printf '    %s    REG_SZ    "C:\\Fake\\%s.exe" --autostart\n' "$n" "$n"
    done
  } | { if [ -n "$skip" ]; then grep -vF "    $skip    "; else cat; fi; } \
    | { if [ "$order" = reverse ]; then tac; else cat; fi; } > "$T/run17.$$"
  printf '\n%s\n' 'HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Run'
  cat "$T/run17.$$"; rm -f "$T/run17.$$"
  printf '\n'
}
ac3_diff_names_vanished_and_appeared_run_entries() {
  local S=$T/ac3 rc steam
  fakes "$S"; fixture "$S/a"
  run_17 > "$S/a/run.txt"
  copy_fixture "$S/a" "$S/b"; run_17 Steam > "$S/b/run.txt"
  copy_fixture "$S/a" "$S/c"; run_17 com.squirrel.Bravo > "$S/c/run.txt"
  copy_fixture "$S/a" "$S/d"; run_17 '' reverse > "$S/d/run.txt"
  for x in a b c d; do snap "$S/$x" "$S/$x.txt" || { fail "snap $x exited $?"; return 1; }; done
  has_re "$S/a.txt" 'run read=ok tries=1 count=17 sha=[0-9a-f]{12}' || return 1
  steam="Ste***(5) REG_SZ data=$(h12 "$STEAM_DATA")"
  # Steam gone
  wdiff "$S/a.txt" "$S/b.txt" "$S/ab"; rc=$?
  [ "$rc" -eq 1 ] || { fail "diff 17 -> 16 exited $rc, want 1"; cat "$S/ab"; return 1; }
  has "$S/ab" 'run changed: count 17 -> 16' || return 1
  has "$S/ab" "run vanished $steam" || return 1
  [ "$(grep -cE '^run (vanished|appeared) ' "$S/ab")" = 1 ] || { fail "want one vanished line only"; cat "$S/ab"; return 1; }
  [ "$(last "$S/ab")" = 'CHANGED: run' ] || { fail "last line [$(last "$S/ab")], want [CHANGED: run]"; return 1; }
  # swapped: Steam back
  wdiff "$S/b.txt" "$S/a.txt" "$S/ba"; rc=$?
  [ "$rc" -eq 1 ] || { fail "diff 16 -> 17 exited $rc, want 1"; cat "$S/ba"; return 1; }
  has "$S/ba" 'run changed: count 16 -> 17' || return 1
  has "$S/ba" "run appeared $steam" || return 1
  [ "$(last "$S/ba")" = 'CHANGED: run' ] || { fail "last line [$(last "$S/ba")], want [CHANGED: run]"; return 1; }
  # one of the two equal com***(18) values gone
  wdiff "$S/a.txt" "$S/c.txt" "$S/ac"; rc=$?
  [ "$rc" -eq 1 ] || { fail "diff without one com value exited $rc, want 1"; cat "$S/ac"; return 1; }
  [ "$(grep -c '^run vanished com\*\*\*(18) ' "$S/ac")" = 1 ] \
    || { fail "want exactly one [run vanished com***(18)] line"; cat "$S/ac"; return 1; }
  has "$S/ac" "run vanished com***(18) REG_SZ data=$(h12 "$SQUIRREL_DATA")" || return 1
  [ "$(last "$S/ac")" = 'CHANGED: run' ] || { fail "last line [$(last "$S/ac")], want [CHANGED: run]"; return 1; }
  # the same state, the values in another order
  wdiff "$S/a.txt" "$S/d.txt" "$S/ad"; rc=$?
  [ "$rc" -eq 0 ] || { fail "diff of a reordered list exited $rc, want 0"; cat "$S/ad"; return 1; }
  [ "$(last "$S/ad")" = SAME ] || { fail "last line [$(last "$S/ad")], want [SAME]"; return 1; }
  has "$S/ad" 'run unchanged count=17' || return 1
  echo "# vanished and appeared Ste***(5), one of two com***(18), a reorder is SAME"
}

# --- AC4 -------------------------------------------------------------------------------------------------
ac4_one() { # ac4_one <variant> <section> <named line>: diff base -> variant exits 1, names it, ends CHANGED: <section>
  local S=$T/ac4 v=$1 sec=$2 line=$3 rc
  snap "$S/$v" "$S/$v.txt" || { fail "snap $v exited $?"; return 1; }
  wdiff "$S/base.txt" "$S/$v.txt" "$S/d-$v"; rc=$?
  [ "$rc" -eq 1 ] || { fail "$v: diff exited $rc, want 1"; cat "$S/d-$v"; return 1; }
  has "$S/d-$v" "$line" || { cat "$S/d-$v"; return 1; }
  [ "$(last "$S/d-$v")" = "CHANGED: $sec" ] \
    || { fail "$v: last line [$(last "$S/d-$v")], want [CHANGED: $sec]"; cat "$S/d-$v"; return 1; }
  echo "# $v: $line"
}
ac4_diff_catches_every_section_and_hidden_changes() {
  local S=$T/ac4 B bad=0
  fakes "$S"; B=$S/base; fixture "$B"
  printf '\n%s\n    Path    REG_SZ    %s\n\n' 'HKEY_CURRENT_USER\Environment' 'C:\a;C:\b;C:\c' > "$B/path.txt"
  snap "$B" "$S/base.txt" || { fail "snap base exited $?"; return 1; }
  # every change is checked, a failing one doesn't stop the rest (each names its own FAIL line)
  # a credential added
  copy_fixture "$B" "$S/cred"
  { cred_3 | sed '$d'; printf '    Target: LegacyGeneric:target=https://index.docker.io/v1/\n    Type: Generic \n    User: fakeuser-docker\n    \n\n'; } > "$S/cred/cred.txt"
  ac4_one cred cred 'cred appeared htt***(27) type=Generic' || bad=$((bad + 1))
  # a Startup file removed
  copy_fixture "$B" "$S/startup"; rm "$S/startup/appdata/Microsoft/Windows/Start Menu/Programs/Startup/Slack.lnk"
  ac4_one startup startup 'startup vanished Sla***(9)' || bad=$((bad + 1))
  # PATH data changed, the same number of entries
  copy_fixture "$B" "$S/pathdata"
  printf '\n%s\n    Path    REG_SZ    %s\n\n' 'HKEY_CURRENT_USER\Environment' 'C:\a;C:\b;C:\d' > "$S/pathdata/path.txt"
  if ac4_one pathdata path 'path changed inside a masked name or a hashed value (same masked list, different hash)'; then
    has "$S/d-pathdata" 'path changed: entries 3 -> 3' || bad=$((bad + 1))
  else bad=$((bad + 1)); fi
  # PATH type changed, the same data
  copy_fixture "$B" "$S/pathtype"
  printf '\n%s\n    Path    REG_EXPAND_SZ    %s\n\n' 'HKEY_CURRENT_USER\Environment' 'C:\a;C:\b;C:\c' > "$S/pathtype/path.txt"
  ac4_one pathtype path 'path type REG_SZ -> REG_EXPAND_SZ' || bad=$((bad + 1))
  # a Leorna test key added
  copy_fixture "$B" "$S/testkey"
  printf '\n%s\n\n%s\n\n' 'HKEY_CURRENT_USER\Software\Leorna\Test' 'HKEY_CURRENT_USER\Software\Leorna\Test\TestAlpha' \
    > "$S/testkey/test.txt"
  ac4_one testkey test 'test appeared Tes***(9)' || bad=$((bad + 1))
  # Steam renamed to Stexm, the same data: the masked list is the same, the hash is not
  copy_fixture "$B" "$S/rename"; sed 's/^    Steam    /    Stexm    /' "$B/run.txt" > "$S/rename/run.txt"
  if ac4_one rename run 'run changed inside a masked name or a hashed value (same masked list, different hash)'; then
    if grep -qE '^run (vanished|appeared) ' "$S/d-rename"; then fail "rename: shows as an item change"; bad=$((bad + 1)); fi
  else bad=$((bad + 1)); fi
  [ "$bad" -eq 0 ] || { fail "$bad of 6 changes not named as they should be"; return 1; }
}

# --- AC5 -------------------------------------------------------------------------------------------------
calls() { grep -cxF -- "$2" "$1/calls.log"; }   # calls <fake dir> <line>: how many times that call was made
ac5_empty_reads_retry_then_fail_closed() {
  local S=$T/ac5 rc
  fakes "$S"; export WIN_STATE_TRIES=3
  # empty twice, then good
  fixture "$S/two"; echo 2 > "$S/two/run.empty"
  snap "$S/two" "$S/two.txt"; rc=$?
  [ "$rc" -eq 0 ] || { fail "empty twice then good: snap exited $rc, want 0"; cat "$S/two.txt.out"; return 1; }
  has_re "$S/two.txt" 'run read=ok tries=3 count=7 sha=[0-9a-f]{12}' || return 1
  [ "$(calls "$S" "reg.exe query $RUN_KEY")" = 3 ] || { fail "want 3 Run reads"; return 1; }
  echo "# empty, empty, good: run read=ok tries=3, exit 0"
  # empty three times
  : > "$S/calls.log"; fixture "$S/three"; echo 3 > "$S/three/run.empty"
  snap "$S/three" "$S/three.txt"; rc=$?
  [ "$rc" -eq 3 ] || { fail "empty three times: snap exited $rc, want 3"; cat "$S/three.txt.out"; return 1; }
  has "$S/three.txt" 'run read=FAILED tries=3' || return 1
  if grep -q '^run item ' "$S/three.txt"; then fail "a failed read has items"; return 1; fi
  has "$S/three.txt.out" 'READ FAILED: run' || return 1
  [ "$(calls "$S" "reg.exe query $RUN_KEY")" = 3 ] || { fail "want 3 Run reads"; return 1; }
  has_re "$S/three.txt" 'cred read=ok tries=1 count=3 sha=[0-9a-f]{12}' || return 1
  echo "# empty three times: run read=FAILED tries=3, READ FAILED: run, exit 3"
  # a cmdkey listing with a Target: but no Type: is read again
  : > "$S/calls.log"; fixture "$S/half"
  cred_3 | awk '!(/Type: Domain Password/)' > "$S/half/cred.first"
  snap "$S/half" "$S/half.txt"; rc=$?
  [ "$rc" -eq 0 ] || { fail "half listing then good: snap exited $rc, want 0"; return 1; }
  has_re "$S/half.txt" 'cred read=ok tries=2 count=3 sha=[0-9a-f]{12}' || return 1
  [ "$(calls "$S" 'cmdkey.exe /list')" = 2 ] || { fail "want 2 cmdkey reads"; return 1; }
  echo "# a Target: without its Type: is read again: cred read=ok tries=2"
  # diff with a failed read: never SAME, never CHANGED
  wdiff "$S/three.txt" "$S/two.txt" "$S/d1"; rc=$?
  [ "$rc" -eq 3 ] || { fail "diff failed -> good exited $rc, want 3"; cat "$S/d1"; return 1; }
  has "$S/d1" 'run not comparable: the before read failed' || return 1
  case $(last "$S/d1") in 'NOT COMPARABLE: run'*) ;; *) fail "last line [$(last "$S/d1")]"; return 1 ;; esac
  wdiff "$S/two.txt" "$S/three.txt" "$S/d2"; rc=$?
  [ "$rc" -eq 3 ] || { fail "diff good -> failed exited $rc, want 3"; return 1; }
  has "$S/d2" 'run not comparable: the after read failed' || return 1
  wdiff "$S/three.txt" "$S/three.txt" "$S/d3"; rc=$?
  [ "$rc" -eq 3 ] || { fail "diff failed -> failed exited $rc, want 3"; return 1; }
  has "$S/d3" 'run not comparable: the before and after read failed' || return 1
  for d in d1 d2 d3; do
    case $(last "$S/$d") in 'NOT COMPARABLE: run'*) ;; *) fail "$d: last line [$(last "$S/$d")]"; return 1 ;; esac
    if grep -qE '^(SAME|CHANGED: )' "$S/$d"; then fail "$d says SAME or CHANGED"; return 1; fi
  done
  echo "# a failed read on either side: run not comparable, NOT COMPARABLE: run, exit 3"
}

# --- AC6 -------------------------------------------------------------------------------------------------
ac6_only_reads_windows_and_bad_input_is_exit_2() {
  local S=$T/ac6 rc want
  fakes "$S"; fixture "$S/fix"
  [ -x "$W" ] || { fail "win-state.py is not executable"; return 1; }
  snap "$S/fix" "$S/a.txt" || { fail "snap exited $?"; return 1; }
  want=$(LC_ALL=C sort <<'EOF'
cmdkey.exe /list
reg.exe query HKCU\Software\Microsoft\Windows\CurrentVersion\Run
reg.exe query HKCU\Environment /v Path
reg.exe query HKCU\Software\Leorna\Test
cmd.exe /c echo %APPDATA%
EOF
)
  [ "$(LC_ALL=C sort "$S/calls.log")" = "$want" ] \
    || { fail "the Windows calls differ; got:"; cat "$S/calls.log"; return 1; }
  echo "# a full snap made exactly the five read calls"
  printf 'not a win-state file\n' > "$S/other.txt"
  mkdir -p "$S/adir"
  bad() { # bad <label> <args>…: exit 2, nothing on stdout
    python3 "$W" "${@:2}" >"$S/bad.out" 2>"$S/bad.err"; rc=$?
    [ "$rc" -eq 2 ] || { fail "$1: exit $rc, want 2"; return 1; }
    [ ! -s "$S/bad.out" ] || { fail "$1: stdout is not empty"; return 1; }
    [ -s "$S/bad.err" ] || { fail "$1: nothing on stderr"; return 1; }
    echo "# $1: exit 2, nothing on stdout"
  }
  export FAKE_FIX=$S/fix
  bad 'no arguments' || return 1
  has "$S/bad.err" 'usage: win-state.py snap <file> | win-state.py diff <before> <after>' || return 1
  bad 'an unknown mode' list "$S/a.txt" || return 1
  bad 'snap without a file' snap || return 1
  bad 'a missing file' diff "$S/a.txt" "$S/nothing-here.txt" || return 1
  bad 'a non-win-state file' diff "$S/other.txt" "$S/a.txt" || return 1
  bad 'a snap into a folder (a crash)' snap "$S/adir" || return 1
  has_re "$S/bad.err" 'win-state: failed: [A-Za-z]+' || return 1
  [ "$(grep -c '' "$S/bad.err")" = 1 ] || { fail "a crash printed more than one stderr line"; return 1; }
}

# --- AC7 (the real desktop, read-only; only when named) --------------------------------------------------
ac7_real_desktop_snap_is_masked() {
  local S=$T/ac7 rc try direct want got names n checked=0 found=0 sec
  mkdir -p "$S"
  unset WIN_STATE_SYS32 WIN_STATE_TRIES WIN_STATE_SLEEP
  [ -x /mnt/c/Windows/System32/reg.exe ] || { fail "no /mnt/c/Windows/System32/reg.exe: not the Windows desktop"; return 1; }
  for try in 1 2; do
    python3 "$W" snap "$S/real.txt" >"$S/real.out" 2>"$S/real.err"; rc=$?
    direct=$(cd /mnt/c/Windows/Temp && /mnt/c/Windows/System32/reg.exe query "$RUN_KEY" </dev/null 2>/dev/null | tr -d '\r')
    want=$(printf '%s\n' "$direct" | grep -cE '^    .+    REG_[A-Z_]+')
    got=$(sed -nE 's/^run read=ok tries=[0-9]+ count=([0-9]+) .*$/\1/p' "$S/real.txt")
    [ "$rc" -eq 0 ] && [ "$want" = "$got" ] && break
    echo "# try $try: snap exit $rc, run count [$got] in the snap, $want in a direct read: reading both again"
  done
  [ "$rc" -eq 0 ] || { fail "the real snap exited $rc"; cat "$S/real.out" "$S/real.err"; return 1; }
  [ "$want" -gt 0 ] || { fail "the direct read found no Run values: nothing to compare"; return 1; }
  [ "$want" = "$got" ] || { fail "run count $got in the snap, $want in a direct read"; return 1; }
  for sec in cred run startup path test; do
    has_re "$S/real.txt" "$sec read=ok tries=[0-9]+ .*" || return 1
  done
  cat "$S/real.out"
  # every real Run value name of 4 or more characters: never whole in the file or on stdout (counts only)
  names=$(printf '%s\n' "$direct" | python3 -c 'import re,sys
for l in sys.stdin.read().split("\n"):
    m = re.match(r"^    (.+?)    (REG_[A-Z_]+)(?:    (.*))?$", l)
    if m and len(m.group(1)) >= 4: print(m.group(1))')
  while IFS= read -r n; do
    [ -n "$n" ] || continue
    checked=$((checked + 1))
    if grep -qF -- "$n" "$S/real.txt" "$S/real.out" "$S/real.err"; then found=$((found + 1)); fi
  done <<< "$names"
  echo "# $want Run values in a direct read, $got in the snap; $checked names of 4+ characters checked, $found found whole"
  [ "$checked" -gt 0 ] || { fail "no names of 4+ characters were checked"; return 1; }
  [ "$found" -eq 0 ] || { fail "$found real Run value names appear whole"; return 1; }
  wdiff "$S/real.txt" "$S/real.txt" "$S/same"; rc=$?
  cat "$S/same"
  [ "$rc" -eq 0 ] && [ "$(last "$S/same")" = SAME ] || { fail "diff of the snap with itself: exit $rc, [$(last "$S/same")]"; return 1; }
}

# --- AC8 -------------------------------------------------------------------------------------------------
ac8_docs_point_to_the_script() {
  local G="$SRC/$L/references/gates.md" K="$SRC/$L/SKILL.md" flat line p
  [ -f "$G" ] && [ -f "$K" ] || { fail "gates.md or SKILL.md missing"; return 1; }
  flat=$(tr '\n\t' '  ' < "$G" | tr -s ' ')
  for p in 'scripts/win-state.py snap' 'win-state.py diff'; do
    case $flat in *"$p"*) ;; *) fail "gates.md does not name [$p]"; return 1 ;; esac
  done
  for p in 'save a masked name list (first 3 chars + length) before and after each Windows run' \
           "record each entry's type, masked name start and length with the count"; do
    case $flat in *"$p"*) fail "gates.md still holds the old wording [$p]"; return 1 ;; esac
  done
  case $flat in *"cmd.exe /c 'echo %LOCALAPPDATA%'"*) ;; *) fail "gates.md lost the %LOCALAPPDATA% sentence"; return 1 ;; esac
  line=$(grep -F 'leorna/references/repeat-mistakes.md' "$K" | grep -F 'feature-dispatch/references/repeat-mistakes.md')
  [ "$(printf '%s\n' "$line" | grep -c .)" = 1 ] || { fail "want one SKILL.md line naming both repeat-mistakes.md files"; return 1; }
  case $line in *scripts/win-state.py*) ;; *) fail "the SKILL.md repeat-mistakes line does not name scripts/win-state.py"; return 1 ;; esac
  echo "# gates.md names win-state.py snap and diff, the old wording is gone; SKILL.md's read-first line names it"
}

# --- an existing key with nothing in it (exit 0, one bare line) ------------------------------------------
empty_key_is_recorded_only_when_every_try_agrees() {
  local S=$T/empty rc
  fakes "$S"; export WIN_STATE_TRIES=3
  # the Leorna test key exists with no values or subkeys: reg.exe answers one bare \r\n, exit 0, every time
  fixture "$S/e"; printf '\n' > "$S/e/test.txt"
  snap "$S/e" "$S/e.txt"; rc=$?
  [ "$rc" -eq 0 ] || { fail "an empty key: snap exited $rc, want 0"; cat "$S/e.txt.out"; return 1; }
  has "$S/e.txt" 'test read=ok tries=3 count=0 sha=e3b0c44298fc key=empty' || return 1
  [ "$(calls "$S" 'reg.exe query HKCU\Software\Leorna\Test')" = 3 ] || { fail "want 3 test-key reads"; return 1; }
  # a bare reply once, then the real listing: the listing wins
  : > "$S/calls.log"; fixture "$S/once"
  printf '\n' > "$S/once/test.first"
  printf '\n%s\n\n%s\n\n' 'HKEY_CURRENT_USER\Software\Leorna\Test' 'HKEY_CURRENT_USER\Software\Leorna\Test\TestAlpha' \
    > "$S/once/test.txt"
  snap "$S/once" "$S/once.txt"; rc=$?
  [ "$rc" -eq 0 ] || { fail "bare then real: snap exited $rc"; return 1; }
  has_re "$S/once.txt" 'test read=ok tries=2 count=1 sha=[0-9a-f]{12}' || return 1
  # a bare reply, then failed reads: FAILED, never empty
  fixture "$S/mix"; printf '\n' > "$S/mix/test.first"; echo 3 > "$S/mix/test.empty"
  snap "$S/mix" "$S/mix.txt"; rc=$?
  [ "$rc" -eq 3 ] || { fail "bare then failed reads: snap exited $rc, want 3"; return 1; }
  has "$S/mix.txt" 'test read=FAILED tries=3' || return 1
  # missing -> empty is a change
  fixture "$S/m"; snap "$S/m" "$S/m.txt" || { fail "snap m exited $?"; return 1; }
  wdiff "$S/m.txt" "$S/e.txt" "$S/d"; rc=$?
  [ "$rc" -eq 1 ] || { fail "missing -> empty: diff exited $rc, want 1"; cat "$S/d"; return 1; }
  has "$S/d" 'test key missing -> empty' || return 1
  [ "$(last "$S/d")" = 'CHANGED: test' ] || { fail "last line [$(last "$S/d")]"; return 1; }
  echo "# an empty key on every try: key=empty; a bare reply then a listing: the listing; missing -> empty: CHANGED"
}

# --- a reg.exe error other than "not found" is a failed read, never "missing" ----------------------------
other_reg_errors_are_failed_reads() {
  local S=$T/errors rc k
  fakes "$S"; export WIN_STATE_TRIES=2
  fixture "$S/f"
  for k in run path test; do printf 'ERROR: Access is denied.\n' > "$S/f/$k.err"; done
  snap "$S/f" "$S/f.txt"; rc=$?
  [ "$rc" -eq 3 ] || { fail "access denied: snap exited $rc, want 3"; cat "$S/f.txt.out"; return 1; }
  for k in run path test; do has "$S/f.txt" "$k read=FAILED tries=2" || return 1; done
  has "$S/f.txt.out" 'READ FAILED: run path test' || return 1
  if grep -q 'missing' "$S/f.txt"; then fail "an access-denied key reads as missing"; return 1; fi
  echo "# ERROR: Access is denied. on run, path and test: read=FAILED tries=2 each, exit 3"
}

n=0; failed=0
run() {
  local t=$1 out rc
  n=$((n + 1))
  if [ "$(type -t "$t")" != function ]; then echo "not ok $n - $t"; echo "# no such test"; failed=$((failed + 1)); return; fi
  out=$( ( "$t" ) 2>&1 ); rc=$?
  printf '%s\n' "$out" | sed 's/^/#  /'
  if [ $rc -eq 0 ]; then echo "ok $n - $t"; else echo "not ok $n - $t"; failed=$((failed + 1)); fi
}
if [ $# -gt 0 ]; then for t in "$@"; do run "$t"; done; else for t in $OFFLINE; do run "$t"; done; fi
echo "# passed $((n - failed)), failed $failed"
[ "$failed" -eq 0 ]
