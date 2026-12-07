---
description: Claim and build the next goal from x-GOAL.md, following the claim protocol
argument-hint: "[goal-id]  (optional; default: first claimable goal)"
---

You are executing the build queue in `x-GOAL.md`. Follow this protocol exactly. The project rules and verify commands are in `AGENTS.md` (imported by `CLAUDE.md`).

## 1. Identify yourself
Pick a short session name without spaces, such as `cc-checkout-1`. Run every command below with it:

```
export GOAL_SESSION_ID="<name>"
```

## 2. Choose a goal, never pick one by hand
1. `node scripts/goal-claim.mjs status`
2. If `$ARGUMENTS` names a goal id, use it. Otherwise use the **first** goal marked `CLAIMABLE`.
3. If nothing is claimable, report which goals are blocked and by what. Stop there.
4. Re-run `status` right before claiming, then `node scripts/goal-claim.mjs claim <id>`. If the claim fails, re-read `status` and choose again.
5. A claim idle for more than six hours may be taken over with `claim <id> --force`. Log the takeover in the period log.

## 3. Build
1. Read the goal body and the ledger rows and TODO items on its `**Closes:**` line.
2. For code changes, enter a worktree (`EnterWorktree`), as `AGENTS.md` requires.
3. Build to the goal's acceptance criteria and pass the verify commands in `AGENTS.md`.
4. Anything you find and do not fix becomes a ledger row: `node scripts/ledger.mjs add ...`. A new idea becomes a `[3]` item in `x-TODO.md`.
5. If the goal is wrong or blocked on an owner decision, stop. Add a `decision` ledger row, explain the problem in the period log, and leave the goal claimed. Do not decline it yourself. Only an owner ruling declines a goal.

## 4. Before merging
`node scripts/goal-claim.mjs precheck <id>`. It confirms the claim is still yours and prints the Closes checklist.

## 5. Close, in the same change that ships
1. `node scripts/ledger.mjs close <L-id> --fixed <sha>` for each ledger row the goal closes.
2. Flip each TODO item the goal closes to `[x]`.
3. Append a `## §N — <date> — <goal id> <title>` entry to the current `x-log-YYYY-MM.md`. Read the last heading first: §N is global and never reused. Say what shipped, what was deferred, and which ledger rows you added.
4. `node scripts/goal-claim.mjs complete <id> --sha <sha>`. If that finishes the section, the script archives it.
5. Run `node scripts/ledger.mjs check` and `node scripts/goal-claim.mjs verify`. Both must pass.

`x-GOAL.md` takes claims and completions only. All commentary goes in the log.
