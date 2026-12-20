#!/usr/bin/env python3
"""win-state.py: a masked, read-only record of the Windows state that native test runs must leave alone,
and a diff that names what appeared, vanished or changed.

  win-state.py snap <file>            read the state through WSL interop and write <file> (overwriting it)
  win-state.py diff <before> <after>  compare two snap files; the last line is the verdict

Sections: cred (Credential Manager, cmdkey /list), run (the HKCU ...\\CurrentVersion\\Run values), startup
(the user's Startup folder), path (the user PATH, HKCU\\Environment Path) and test (the subkeys of
HKCU\\Software\\Leorna\\Test). It only reads: the five calls are cmdkey.exe /list, three reg.exe query
commands and cmd.exe /c echo %APPDATA%.

Names are masked as their first 3 characters and their length (Ste***(5)); a name of 2 to 4 characters shows
only its first character (A***(4)) and a 1-character name none (***(1)). Run value data, credential users and
PATH entries are never written: only 12 hex digits of their sha256 are. Each section line carries the sha of
the section's sorted raw records, so a reorder is no change but a rename hidden by the mask is.

A read that comes back empty, cut short or in the wrong shape is read again (WIN_STATE_TRIES in all, 5 by
default, WIN_STATE_SLEEP seconds apart, 2 by default); one that never comes back good is recorded as
read=FAILED, never as "missing". An existing registry key with nothing in it answers one bare line: it is
recorded as key=empty only when every try answers that.

Exit codes. snap: 0 every section read, 3 a section failed to read (the file is still written).
diff: 0 SAME, 1 CHANGED: <sections>, 3 NOT COMPARABLE: <sections> (a failed read on either side).
Both: 2 for bad usage, a missing or malformed file, or any crash, never 1.
Environment: WIN_STATE_SYS32 (default /mnt/c/Windows/System32), WIN_STATE_TRIES, WIN_STATE_SLEEP.
"""
import collections
import hashlib
import os
import re
import subprocess
import sys
import time

RUN_KEY = r"HKCU\Software\Microsoft\Windows\CurrentVersion\Run"
TEST_KEY = r"HKCU\Software\Leorna\Test"
SECTIONS = ("cred", "run", "startup", "path", "test")
USAGE = "usage: win-state.py snap <file> | win-state.py diff <before> <after>"
NOT_FOUND = "unable to find the specified registry key or value"   # reg.exe's error for a missing key or value
VALUE_RE = re.compile(r"^    (.+?)    (REG_[A-Z_]+)(?:    (.*))?$")  # a value line of reg.exe query
CALL_LIMIT = 60   # seconds for one Windows call
BLANK = object()  # a reg.exe query that answered exit 0 with only a bare line: an existing, empty key
MISSING = object()  # reg.exe's not-found error


class BadInput(Exception):
    """A snap file that is missing a part or is not a win-state v1 file: exit 2."""


def mask(name):
    n = len(name)  # characters, not bytes
    show = 3 if n >= 5 else (1 if n >= 2 else 0)
    return "%s***(%d)" % (name[:show], n)


def h12(records):
    """12 hex digits of the sha256 of the records, sorted (one record: the sha256 of that text)."""
    return hashlib.sha256("\n".join(sorted(records)).encode("utf-8", "replace")).hexdigest()[:12]


def call(exe, *args):
    """Run one Windows program read-only; (exit code, stdout + stderr without \\r) or None."""
    sys32 = os.environ.get("WIN_STATE_SYS32", "/mnt/c/Windows/System32")
    cwd = "/mnt/c/Windows/Temp" if os.path.isdir("/mnt/c/Windows/Temp") else "/"
    try:
        p = subprocess.run([os.path.join(sys32, exe), *args], cwd=cwd, stdin=subprocess.DEVNULL,
                           capture_output=True, timeout=CALL_LIMIT)
    except (OSError, subprocess.SubprocessError):
        return None
    return p.returncode, (p.stdout + p.stderr).decode("utf-8", "replace").replace("\r", "")


def reg_query(*args):
    """reg.exe query: its text when it listed the key, MISSING, BLANK, or None for a bad read."""
    r = call("reg.exe", "query", *args)
    if r is None:
        return None
    rc, out = r
    if rc != 0:
        return MISSING if (out.startswith("ERROR:") and NOT_FOUND in out) else None
    if out and not out.strip():
        return BLANK
    if not re.search(r"^HKEY_CURRENT_USER\\", out, re.M):
        return None
    return out


def read_cred():
    r = call("cmdkey.exe", "/list")
    if r is None or r[0] != 0 or not ("Target:" in r[1] or "* NONE *" in r[1]):
        return None
    entries, targets = [], 0
    for line in r[1].split("\n"):
        key, sep, val = line.strip().partition(":")
        if not sep:
            continue
        val = val.strip()
        if key == "Target":
            targets += 1
            entries.append({"target": val.rpartition("target=")[2] if "target=" in val else val})
        elif key == "Type" and entries and "type" not in entries[-1]:
            entries[-1]["type"] = val
        elif key == "User" and entries and "user" not in entries[-1]:
            entries[-1]["user"] = val
    if targets != len(entries) or any("type" not in e for e in entries):
        return None  # half a listing: read again
    items = ["%s type=%s" % (mask(e["target"]), e["type"]) for e in entries]
    raw = ["\t".join((e["target"], e["type"], e.get("user", ""))) for e in entries]
    return items, raw, []


def read_run():
    out = reg_query(RUN_KEY)
    if out is None or out is BLANK:
        return out
    if out is MISSING:
        return [], [], [("key", "missing")]
    items, raw = [], []
    for line in out.split("\n"):
        m = VALUE_RE.match(line)
        if m:
            name, typ, data = m.group(1), m.group(2), m.group(3) or ""
            items.append("%s %s data=%s" % (mask(name), typ, h12([data])))
            raw.append("\t".join((name, typ, data)))
    return items, raw, []


def read_startup():
    r = call("cmd.exe", "/c", "echo", "%APPDATA%")
    if r is None or r[0] != 0:
        return None
    win = r[1].strip()
    if not re.match(r"^[A-Za-z]:\\[^\n]*$", win):
        return None
    try:
        p = subprocess.run(["wslpath", "-u", win], stdin=subprocess.DEVNULL, capture_output=True,
                           timeout=CALL_LIMIT)
    except (OSError, subprocess.SubprocessError):
        return None
    lin = p.stdout.decode("utf-8", "replace").strip()
    if p.returncode != 0 or not lin.startswith("/"):
        return None
    folder = os.path.join(lin, "Microsoft", "Windows", "Start Menu", "Programs", "Startup")
    if not os.path.isdir(folder):
        return [], [], [("folder", "missing")]
    names = os.listdir(folder)
    return [mask(n) for n in names], names, []


def read_path():
    r = call("reg.exe", "query", r"HKCU\Environment", "/v", "Path")
    if r is None:
        return None
    rc, out = r
    if rc != 0:
        if out.startswith("ERROR:") and NOT_FOUND in out:
            return None, [], [("type", "none"), ("entries", "0")]
        return None
    m = re.search(r"^    Path    (REG_[A-Z_]+)(?:    (.*))?$", out, re.M | re.I)
    if not m:
        return None
    value = m.group(2) or ""
    entries = [e for e in value.split(";") if e]
    return None, [m.group(1) + "\t" + value], [("type", m.group(1)), ("entries", str(len(entries)))]


def read_test():
    out = reg_query(TEST_KEY)
    if out is None or out is BLANK:
        return out
    if out is MISSING:
        return [], [], [("key", "missing")]
    names = re.findall(r"^HKEY_CURRENT_USER\\Software\\Leorna\\Test\\(.+?)\s*$", out, re.M | re.I)
    values = ["\t".join(("value", m.group(1), m.group(2), m.group(3) or ""))
              for m in map(VALUE_RE.match, out.split("\n")) if m]  # values under the key: in the sha only
    return [mask(n) for n in names], names + values, []


READS = (("cred", read_cred), ("run", read_run), ("startup", read_startup), ("path", read_path),
         ("test", read_test))


def retry(read):
    """Run read() until it gives a result: (result, tries); (None, tries) when no try was good."""
    tries = max(1, int(os.environ.get("WIN_STATE_TRIES", "5")))
    pause = float(os.environ.get("WIN_STATE_SLEEP", "2"))
    blanks = 0
    for i in range(1, tries + 1):
        try:
            res = read()
        except OSError:
            res = None
        if res is BLANK:
            blanks += 1
        elif res is not None:
            return res, i
        if i < tries:
            time.sleep(pause)
    if blanks == tries:
        return ([], [], [("key", "empty")]), tries  # every try agreed: the key is there, with nothing in it
    return None, tries


def snap(path):
    lines = ["# win-state v1 %s" % time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())]
    heads = [lines[0]]
    failed = []
    for sec, read in READS:
        res, tries = retry(read)
        if res is None:
            heads.append("%s read=FAILED tries=%d" % (sec, tries))
            lines.append(heads[-1])
            failed.append(sec)
            continue
        items, raw, extra = res
        head = ["%s read=ok tries=%d" % (sec, tries)]
        if items is not None:
            head.append("count=%d" % len(items))
        head.append("sha=" + h12(raw))
        head.extend("%s=%s" % kv for kv in extra)
        heads.append(" ".join(head))
        lines.append(heads[-1])
        lines.extend("%s item %s" % (sec, i) for i in sorted(items or []))
    with open(path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    for line in heads:
        print(line)
    if failed:
        print("READ FAILED: " + " ".join(failed))
        return 3
    return 0


def load(path):
    """(head, items) of a snap file: head[section] is its key=value dict, items[section] its item lines."""
    with open(path, encoding="utf-8") as f:
        lines = f.read().split("\n")
    if lines and lines[-1] == "":
        lines.pop()
    if not lines or not lines[0].startswith("# win-state v1 "):
        raise BadInput("%s is not a win-state v1 file" % path)
    head, items = {}, {s: [] for s in SECTIONS}
    for line in lines[1:]:
        sec, _, rest = line.partition(" ")
        if sec not in items:
            raise BadInput("%s holds a line of no section" % path)
        if rest.startswith("item "):
            items[sec].append(rest[5:])
            continue
        pairs = rest.split()
        if sec in head or not pairs or not all("=" in kv for kv in pairs):
            raise BadInput("%s has a bad %s line" % (path, sec))
        head[sec] = dict(kv.split("=", 1) for kv in pairs)
    for sec in SECTIONS:
        h = head.get(sec)
        if h is None:
            raise BadInput("%s has no %s line" % (path, sec))
        if h.get("read") == "ok":
            if "sha" not in h or ("count" in h and h["count"] != str(len(items[sec]))):
                raise BadInput("%s: the %s section is cut short" % (path, sec))
        elif h.get("read") != "FAILED" or items[sec]:
            raise BadInput("%s has a bad %s line" % (path, sec))
    return head, items


def minus(a, b):
    """The items of a that b lacks, counted as multisets (two equal masked items are two items)."""
    return sorted((collections.Counter(a) - collections.Counter(b)).elements())


def shown(key, d):
    if key in d:
        return d[key]
    return "present" if key in ("key", "folder") else "none"


def diff(before, after):
    hb, ib = load(before)
    ha, ia = load(after)
    changed, broken = [], []
    for sec in SECTIONS:
        b, a = hb[sec], ha[sec]
        bad = [w for w, h in (("before", b), ("after", a)) if h["read"] != "ok"]
        if bad:
            print("%s not comparable: the %s read failed" % (sec, " and ".join(bad)))
            broken.append(sec)
            continue
        kb = {k: v for k, v in b.items() if k not in ("read", "tries", "sha")}
        ka = {k: v for k, v in a.items() if k not in ("read", "tries", "sha")}
        if b["sha"] == a["sha"] and sorted(ib[sec]) == sorted(ia[sec]) and kb == ka:
            print(" ".join(["%s unchanged" % sec] + ["%s=%s" % kv for kv in sorted(ka.items())]))
            continue
        changed.append(sec)
        ck = "count" if ("count" in kb or "count" in ka) else "entries"
        print("%s changed: %s %s -> %s" % (sec, ck, shown(ck, kb), shown(ck, ka)))
        gone, new = minus(ib[sec], ia[sec]), minus(ia[sec], ib[sec])
        for x in gone:
            print("%s vanished %s" % (sec, x))
        for x in new:
            print("%s appeared %s" % (sec, x))
        other = [k for k in sorted(set(kb) | set(ka)) if k != ck and kb.get(k) != ka.get(k)]
        for k in other:
            print("%s %s %s -> %s" % (sec, k, shown(k, kb), shown(k, ka)))
        if not gone and not new and not other and kb.get(ck) == ka.get(ck):
            print("%s changed inside a masked name or a hashed value (same masked list, different hash)" % sec)
    if broken:
        print("NOT COMPARABLE: " + " ".join(broken) + ("; CHANGED: " + " ".join(changed) if changed else ""))
        return 3
    if changed:
        print("CHANGED: " + " ".join(changed))
        return 1
    print("SAME")
    return 0


def main(argv):
    try:
        if len(argv) == 3 and argv[1] == "snap":
            return snap(argv[2])
        if len(argv) == 4 and argv[1] == "diff":
            return diff(argv[2], argv[3])
        print(USAGE, file=sys.stderr)
        return 2
    except BadInput as e:
        print("win-state: %s" % e, file=sys.stderr)
        return 2
    except Exception as e:  # a crash must never exit 1, which reads as CHANGED
        print("win-state: failed: %s" % type(e).__name__, file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv))
