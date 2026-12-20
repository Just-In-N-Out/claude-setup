---
name: setup-repo-pathspecs
description: In the setup repo (git --git-dir=~/.claude-setup.git, work tree $HOME) archive/ls-tree pathspecs are relative to the current folder — run them from $HOME
metadata:
  type: reference
---
`git --git-dir=$HOME/.claude-setup.git archive <rev> .claude/CLAUDE.md` run from a scratch folder fails with "pathspec did not match", and `ls-tree` prints nothing, which looks like the files are gone from main. Run them as `(cd ~ && git --git-dir=$HOME/.claude-setup.git archive <rev> <paths>)` (pipeline-all-opus planner, 2026-12-20). Related: [[concurrent-sessions-share-skill-files]]
