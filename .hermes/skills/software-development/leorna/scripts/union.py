#!/usr/bin/env python3
# bring-in-3 1k5ntzu0b0t: proves a hand-resolved file is exactly both sides' edits.
# usage: union.py <diff3 output file> <merged blob file>
# Each conflict region of `git merge-file -p --diff3 ours base theirs` is replaced by the union of
# base->ours and base->theirs. Both regions here are insertions at one point (base part empty),
# so the union is ours+theirs or theirs+ours; any region with a non-empty base part is reported
# (an overlapping edit is a design choice, not proven here). Prints which order each region took.
import sys, itertools
d3 = open(sys.argv[1]).read().split('\n')
merged = open(sys.argv[2]).read()
parts, regions, i = [[]], [], 0
while i < len(d3):
    l = d3[i]
    if l.startswith('<<<<<<< '):
        o, b, t = [], [], []; i += 1
        while not d3[i].startswith('||||||| '): o.append(d3[i]); i += 1
        i += 1
        while d3[i] != '=======': b.append(d3[i]); i += 1
        i += 1
        while not d3[i].startswith('>>>>>>> '): t.append(d3[i]); i += 1
        regions.append((o, b, t)); parts.append([]); i += 1; continue
    parts[-1].append(l); i += 1
for n, (o, b, t) in enumerate(regions):
    if b:
        print('region %d: base part not empty (%d lines): an overlapping edit, NOT PROVEN' % (n + 1, len(b))); sys.exit(2)
ok = None
for orders in itertools.product(['ours+theirs', 'theirs+ours'], repeat=len(regions)):
    out = list(parts[0])
    for (o, b, t), order, rest in zip(regions, orders, parts[1:]):
        out += (o + t) if order == 'ours+theirs' else (t + o)
        out += rest
    if '\n'.join(out) == merged:
        ok = orders; break
if ok is None:
    print('NOT the union of both sides: the merged blob differs from every order'); sys.exit(1)
for n, ((o, b, t), order) in enumerate(zip(regions, ok)):
    print('region %d: base empty; ours +%d lines, theirs +%d lines; merged = %s (exact union)' % (n + 1, len(o), len(t), order))
print('UNION OK: %d region(s); everything outside them is git\'s clean 3-way result' % len(regions))
