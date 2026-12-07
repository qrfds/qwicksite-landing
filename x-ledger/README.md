# Ledger spec

The ledger records **verified problems in the live product**, not ideas (those go in `x-TODO.md`) and not planned work (that goes in `x-GOAL.md`).

## Files
- `x-ledger/events-YYYY-MM.jsonl` is the source of truth. It is append-only: one JSON event per line, in the month the event happened. Never edit or delete a line. Corrections are new events.
- `x-LEDGER.md` lists open rows and is **generated**.
- `x-ledger/CLOSED.md` lists closed rows and is **generated**.

`node scripts/ledger.mjs check` exits 1 when the generated files are stale or have been hand-edited.

## Row fields
| Field | Meaning |
|---|---|
| `id` | `L-NNNN`, assigned by the script, never reused |
| `title` | The problem in one line, stated as observed behaviour |
| `bucket` | `ready`: fix is clear, can ship. `care`: fix needs design or carries risk. `decision`: waits on the owner. `watch`: not broken yet, monitor it |
| `severity` | `P0` live outage or data or security risk · `P1` a user-visible break · `P2` degraded experience · `P3` cosmetic |
| `area` | Module or route, e.g. `checkout`, `api/orders`, `seo/sitemap`, `auth` |
| `evidence` | How it was verified: a URL, query, log line or test |
| `fix` | The proposed fix, if known |
| `source` | Who or what found it: audit name, session, user report |

## Events
`add`, `close` (`fixed: <sha>` or `wontfix: <reason>`), `move` (to another bucket), `note`, `reopen`.

## Workflow
1. Search first: `node scripts/ledger.mjs search "<words>"`.
2. Add: `node scripts/ledger.mjs add --title "..." --bucket ready --severity P2 --area checkout --evidence "..." --fix "..." --source "audit 2026-11-25"`.
3. Fix it in a change and close the row **in that same change**: `node scripts/ledger.mjs close L-0007 --fixed <sha>`.
