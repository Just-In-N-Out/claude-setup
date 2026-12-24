#!/usr/bin/env python3
# (copied by bring-in-3 1k5ntzu0b0t from story 1k5ntzu0b0q verifier 7: honours _<os>_test.go file names, which make.py missed)
# nolinux.py <tree> <outdir>: an -overlay that makes a Linux host vet the test files a cgo build on another
# system compiles. From build tags, not a hand list: a test file built on this Linux host (linux, cgo) but
# not on another cgo system becomes an empty package file; one built on another cgo system but not here is
# laid in with its build line removed. Prints each change.
import json, os, re, sys
tree, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
OSES = {"linux","darwin","windows","freebsd","netbsd","openbsd","android","ios","plan9","solaris","illumos","aix","dragonfly","js","wasip1"}
def evalc(expr, tags):
    py = re.sub(r"[A-Za-z0-9_.]+", lambda m: "True" if m.group(0) in tags else "False", expr)
    py = py.replace("&&", " and ").replace("||", " or ").replace("!", " not ")
    return eval(py)
def built(path, text, goos):
    tags = {goos, "cgo", "unix"} if goos != "windows" else {goos, "cgo"}
    base = os.path.basename(path)[:-len("_test.go")]
    parts = base.split("_")
    if parts[-1] in {"amd64", "arm64", "386", "arm"} and len(parts) > 1 and parts[-2] in OSES:
        parts = parts[:-1]  # _<os>_<arch>_test.go is that OS's file too (1k5ntzu0jhv verifier 7)
    if parts[-1] in OSES and parts[-1] != goos:
        return False
    m = re.search(r"^//go:build (.+)$", text, re.M)
    return evalc(m.group(1), tags) if m else True
rep, n = {}, 0
for root, dirs, files in os.walk(tree):
    dirs[:] = [d for d in dirs if d not in ("vendor", ".git", ".claude", "node_modules", "frontend")]
    for f in files:
        if not f.endswith("_test.go"):
            continue
        p = os.path.join(root, f); text = open(p, encoding="utf-8").read()
        here, there = built(p, text, "linux"), built(p, text, "darwin")
        pkg = re.search(r"^package (\w+)", text, re.M).group(1)
        if here and not there:
            q = os.path.join(out, "e%03d.go" % n); n += 1
            open(q, "w").write("package %s\n" % pkg); rep[p] = q
            print("left out:", os.path.relpath(p, tree))
        elif there and not here:
            if re.search(r"_(darwin|windows)_test\.go$", f):
                continue
            q = os.path.join(out, "t%03d_test.go" % n); n += 1
            open(q, "w").write(re.sub(r"^//go:build .+\n", "", text, count=1, flags=re.M)); rep[p] = q
            print("laid in:", os.path.relpath(p, tree))
json.dump({"Replace": rep}, open(os.path.join(out, "overlay.json"), "w"))
print("entries:", len(rep))
