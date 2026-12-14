---
name: leorna-pr-flow-per-repo-and-merge-status
description: Leorna PR flow (Justin, 2026-12-12) — bring main into each branch, one agent per repo in parallel for cross-repo stories; cards to in progress at build start and complete on merge (Sprint 12 board)
metadata:
  type: feedback
---

When making a Leorna PR, first bring the latest `main` into the story branch (a merge, then review and a full recheck). When one story has branches in both repos (client and control plane), run one agent per repo in parallel for each step (bring main in, merge, checks), not one after the other. When Justin merges a story's PR, move its ClickUp card(s) to "complete" (status only; a comment still needs "post").

**Why:** Justin, 2026-12-12: "make it so that when merged it will update its status on clickup and make next pr", and "if a user story is in different branches like one is in the client and the other is in the control plane run multiple agents and also make sure branch is updated … merge and all, one for client and one for control plane".

**How to apply:** after opening a PR, watch its state with a Bash `run_in_background` until-loop on `gh pr view <n> --json state` (one notice, no expiry; a Monitor dies after 30 min and needs re-arming) and on MERGED move every card of the story to complete; tell Justin in one line. Justin checks the Sprint 12 **board**, which also shows Improvement Ideas and Bugs cards by their own list status (2026-12-14: "update it to make sure it matches directly where we are right now"): set a story's cards to "in progress" when its build starts and "complete" on merge. On 2026-12-14 I added "in progress" and "complete" (type done) to the Improvement Ideas list (id 901423340471), which had neither. Related: [[finisher-brief-shared-notes]], [[leorna-no-reverify-while-main-moves]].
