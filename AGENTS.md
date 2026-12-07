# quicksite-gain-momentum

The qwicksite.com landing site (Next.js; remote `qrfds/qwicksite-landing`). Docs: `README.md`, `PRODUCTION_SEO_DEVOPS_CHECKLIST.md`.

## Project Tracking

Six root files, one job each (workspace standard: the `project-tracking` skill). Everything a session learns or decides lands in exactly one of them:

- **`x-TODO.md`**: ideas and owner commitments. Markers (legend at the top): `[1]` intended, built only through a goal or on a direct ask; `[2]` waits on an owner decision, never built; `[3]` idea, inert; `[x]` shipped. Unmarked legacy items count as `[2]`. Items carry ids `T-NNNN`.
- **`x-LEDGER.md`**: every verified problem in the live product, grouped Ready to ship, Needs care, Owner decisions and Watch. Generated from `x-ledger/*.jsonl` by `scripts/ledger.mjs` (spec: `x-ledger/README.md`). Closed rows sit in `x-ledger/CLOSED.md`. Never hand-edit the generated Markdown.
- **`x-GOAL.md`**: the build queue that `/goal` executes, holding live goals only. When the last goal in a section is completed or declined, `scripts/goal-claim.mjs` moves the whole section to `x-GOAL-archive.md`, the append-only history. Protocol: `.claude/commands/goal.md`; spec: `tools/goal-ledger/` in the workspace.
- **`x-log-YYYY-MM.md`**: the live period log, currently `x-log-2026-12.md`. Every session appends `## §N` entries as it goes. `§N` is global and never reused, so read the last heading before minting one. The first session to write in a new month closes the old period first: it digests the month into `x-Worklog.md`, freezes the old file with top and tail banners, opens the next file at the next §, and moves this pointer. Closed, never appended to: `x-log-2026-11.md`.
- **`x-Worklog.md`**: the durable record of period digests and architectural decisions, with no per-change entries.
- **`x-DevNotes.md`**: setup, gotchas and action items, plus owner-only decisions under the parked heading at its top.

**How work moves through them.**

1. **Capture.** An audit or review adds its findings to the ledger with `node scripts/ledger.mjs add` before it ends. Check the ledger first (`node scripts/ledger.mjs search <text>`) so known findings are not collected twice. A problem found mid-task and not fixed then is a ledger row too. An idea or owner commitment goes to `x-TODO.md`.
2. **Queue.** Approved work is built on the owner's direct ask, or written as a goal when it is multi-step, should run unattended or can run in parallel. A goal batch is a dated `## YYYY-MM-DD — <title>` section of `### Goal N — Outstanding — <title>` goals. Every goal carries `**Depends on:** <ids|none>` (the test: does it read, extend or assume code another goal writes?) and, when it finishes ledger rows or TODO items, a `**Closes:**` line naming them. A second section on a date that already has one continues its numbering. Run `node scripts/goal-claim.mjs verify` after writing goals.
3. **Build.** Goals are claimed, never picked. Run `export GOAL_SESSION_ID="<name>"`, then for each goal: `status`, `claim <id>`, build, `precheck <id>` right before merging, `complete <id>`. Re-read with `status` before every claim. Never hand-edit a status heading. An owner ruling against a goal is `decline <id> --note "<ruling>"`. A claim idle for six hours can be taken over with `--force`; log the takeover.
4. **Close, in the change that ships.** Close each ledger row (`node scripts/ledger.mjs close <id> --fixed <sha>`), complete the goal (it prints its `Closes:` line as the checklist and archives the section once every goal in it is finished), flip the TODO item to `[x]`, and append a `§N` entry to the period log. `x-GOAL.md` takes claims and completions only. Commentary goes to the log.

## Rules

- **Isolate code edits in worktrees.** Before non-trivial code changes, use `EnterWorktree` to isolate work from parallel sessions and the owner's working copy. Skip it when already under `.claude/worktrees/`, for read-only work or questions, outside a git repo (the tool fails gracefully there), or when only self-contained non-code files change (`.md`, `.txt`, planning docs, `image-prompts/*`, `x-*.md`). Worktrees lack untracked files: copy the gitignored env files (`.env`, `.env.local`) from the repo root when the task needs `npm run dev` or another server that exercises the runtime.
