#!/bin/bash
# bring-in-3 1k5ntzu0b0t: the leorna skill's step 7 bring-in checks on merge commit $1.
set -u
M=$(git rev-parse "$1"); P1=$(git rev-parse "$M^1"); P2=$(git rev-parse "$M^2"); B=$(git merge-base "$P1" "$P2")
EV=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/bring-in-3; T=$(mktemp -d); fail=0
echo "merge=$M ours=$P1 theirs=$P2 base=$B"
git diff --name-only $B $P1 | sort > $T/ours; git diff --name-only $B $P2 | sort > $T/theirs
comm -12 $T/ours $T/theirs > $T/both; comm -23 $T/ours $T/theirs > $T/oursonly; comm -13 $T/ours $T/theirs > $T/theirsonly
echo "files: ours $(wc -l < $T/ours), theirs $(wc -l < $T/theirs), both $(wc -l < $T/both): $(tr '\n' ' ' < $T/both)"
echo "## 1. every file changed on one side only equals that side's blob (deletions by ls-tree)"
blob() { git ls-tree "$1" -- "$2" | awk '{print $3}'; }
for side in ours theirs; do src=$P1; [ $side = theirs ] && src=$P2; n=0 bad=0
  while read -r f; do n=$((n+1)); a=$(blob $src "$f"); b=$(blob $M "$f"); if [ "$a" != "$b" ]; then echo "  DIFFERS: $f ($side)"; bad=$((bad+1)); fi; done < $T/${side}only
  echo "  $side-only: $n files, $bad differ"; [ $bad = 0 ] || fail=1; done
echo "## 2. files whose merged content differs from both parents = the both-sides set"
git diff --name-only $P1 $M | sort > $T/d1; git diff --name-only $P2 $M | sort > $T/d2; comm -12 $T/d1 $T/d2 > $T/dboth
echo "  differ from both: $(tr '\n' ' ' < $T/dboth)"; if cmp -s $T/dboth $T/both; then echo "  EQUAL to the both-sides set"; else echo "  NOT EQUAL"; fail=1; fi
echo "## 3. merge-tree's conflicted paths are exactly the hand-resolved files, with 0 markers"
mt=$(git merge-tree --write-tree --name-only $P1 $P2); tree=$(head -1 <<<"$mt"); sed -n '2,/^$/p' <<<"$mt" | grep . | sort -u > $T/conf
git diff --name-only $tree $M^{tree} | sort > $T/hand
echo "  merge-tree conflicted: $(tr '\n' ' ' < $T/conf)"; echo "  merged tree differs from merge-tree's tree in: $(tr '\n' ' ' < $T/hand)"
cmp -s $T/conf $T/hand && echo "  EQUAL" || { echo "  NOT EQUAL"; fail=1; }
while read -r f; do echo "  markers in $f: $(git show $M:$f | grep -cE '^(<<<<<<<|=======$|>>>>>>>)')"; done < $T/hand
echo "## 4. both-sides files: clean ones equal git merge-file's result; hand-resolved ones are the exact union"
while read -r f; do git show $P1:$f > $T/o; git show $B:$f > $T/b; git show $P2:$f > $T/t; git show $M:$f > $T/m
  if git merge-file -p $T/o $T/b $T/t > $T/clean 2>/dev/null; then cmp -s $T/clean $T/m && echo "  $f: git's clean 3-way result, EQUAL" || { echo "  $f: clean merge but merged blob DIFFERS"; fail=1; }
  else git merge-file -p --diff3 $T/o $T/b $T/t > $T/d3; echo "  $f: hand-resolved:"; python3 $EV/scripts/union.py $T/d3 $T/m | sed 's/^/    /'; [ ${PIPESTATUS[0]} = 0 ] || fail=1; fi
done < $T/both
echo "## 5. story 4's own patch survived (per file, -U0, index and @@ lines stripped)"
strip() { grep -vE '^(index |@@ |diff --git )'; }
n=0 same=0
while read -r f; do n=$((n+1)); git diff -U0 $B $P1 -- "$f" | strip > $T/a; git diff -U0 $P2 $M -- "$f" | strip > $T/c
  if cmp -s $T/a $T/c; then same=$((same+1)); else echo "  DIFFERS: $f"; diff $T/a $T/c | head -20 | sed 's/^/    /'; fi; done < $T/ours
echo "  $same of $n story-4 files carry the identical -U0 patch on top of story 3's head"
echo "## 6. story 3's patch survived the same way (base->theirs vs ours->merge)"
n=0 same=0
while read -r f; do n=$((n+1)); git diff -U0 $B $P2 -- "$f" | strip > $T/a; git diff -U0 $P1 $M -- "$f" | strip > $T/c
  if cmp -s $T/a $T/c; then same=$((same+1)); else echo "  DIFFERS: $f"; diff $T/a $T/c | head -20 | sed 's/^/    /'; fi; done < $T/theirs
echo "  $same of $n story-3 files carry the identical -U0 patch on top of story 4's head"
rm -rf $T; [ $fail = 0 ] && echo "PROOFS: all hard checks OK" || echo "PROOFS: FAILED"
