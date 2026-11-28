# Issue tracker: Local Markdown

Issues for this repo live as markdown files in `.scratch/`.

Workflow types use `docs/agents/issue-labels.md`; defaults are in [issue-labels.md](issue-labels.md).

## Conventions

- One feature per directory: `.scratch/<feature-slug>/`
- Issues are one file per coherent outcome at `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01`. One feature may need just one issue; the worker chooses internal steps.
- `Type:` records the shared workflow type. `Status:` records `open`, `claimed`, `resolved`, or `cancelled`. `Worker:` links an active session when there is one.
- Comments and conversation history append to the bottom of the file under a `## Comments` heading

## When a skill says "publish to the issue tracker"

Create a new file under `.scratch/<feature-slug>/` (creating the directory if needed).

## When a skill says "fetch the relevant ticket"

Read the file at the referenced path. The user will normally pass the path or the issue number directly.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a file with one **child** file per ticket.

- **Map**: `.scratch/<effort>/map.md` (the Destination / Notes / Decisions-so-far / Delivery / Fog body).
- **Child ticket**: `.scratch/<effort>/issues/NN-<slug>.md`, numbered from `01`, with the question, action, or executable brief in the body. A `Type:` line records the ticket type (`research`/`prototype`/`grilling`/`task`/`implementation`/`bug`); a `Status:` line records its lifecycle. A standalone issue uses the same format without a map.
- **Blocking**: a `Blocked by: NN, NN` line near the top. A ticket is unblocked when every prerequisite it lists is satisfied. Read outcomes: `cancelled` is not a supplied prerequisite, and a saved report may still leave a question open.
- **Frontier**: scan `.scratch/<effort>/issues/` for files that are open, unblocked, and unclaimed, with no active worker; first by number wins. Check the recorded blocker before launching work.
- **Claim**: set `Status: claimed`, add `Worker:` when known, and save before work begins. Inspect an existing claim before launching another worker.
- **Resolve**: append the answer or completion evidence under `## Comments`, set `Status: resolved` only when the type's completion condition is met, and update the map index if there is one. Decisions/tasks go to Decisions-so-far; implementation/bug progress goes to Delivery. A full-stop PR is ready for merge, not completed delivery. PR-backed work requires actual merge and the brief's completion condition; non-PR work uses the agreed verified outcome. For cancellation or duplicates, use `Status: cancelled` with a reason and any replacement link.
