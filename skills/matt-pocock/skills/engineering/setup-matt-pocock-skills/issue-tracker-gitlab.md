# Issue tracker: GitLab

Issues for this repo live as GitLab issues. Follow the environment's service-tool routing, including Executor where required. The [`glab`](https://gitlab.com/gitlab-org/cli) examples below describe operations for environments that permit that CLI.

Workflow types use `docs/agents/issue-labels.md`; defaults are in [issue-labels.md](issue-labels.md).

## Conventions

- **Create an issue**: `glab issue create --title "..." --description "..."`. Use a heredoc for multi-line descriptions. Pass `--description -` to open an editor.
- **Read an issue**: `glab issue view <number> --comments`. Use `-F json` for machine-readable output.
- **List issues**: `glab issue list -O json` with appropriate `--label` filters.
- **Comment on an issue**: `glab issue note <number> --message "..."`. GitLab calls comments "notes".
- **Apply / remove labels**: `glab issue update <number> --label "..."` / `--unlabel "..."`. Multiple labels can be comma-separated or by repeating the flag.
- **Close**: `glab issue close <number>`. `glab issue close` does not accept a closing comment, so post the explanation first with `glab issue note <number> --message "..."`, then close.
- **Merge requests**: GitLab calls PRs "merge requests". Use `glab mr create`, `glab mr view`, `glab mr note`, etc., the same shape as `gh pr ...` with `mr` in place of `pr` and `note`/`--message` in place of `comment`/`--body`.

Infer the repo from `git remote -v`; `glab` does this automatically when run inside a clone.

## Merge requests as a request surface

**MRs as a request surface: no.** _(Set to `yes` if this repo treats external merge requests as feature requests; Wayfinder reads this flag when discovering incoming requests.)_

When set to `yes`, discover external MRs as incoming requests using the same intake as issues. An explicitly named MR can always be inspected. An MR attached to an existing ticket remains that ticket's delivery evidence, not a second request. CLI equivalents where permitted:

- **Read an MR**: `glab mr view <number> --comments` and `glab mr diff <number>` for the diff.
- **List external MR requests**: `glab mr list -O json`, then keep only MRs whose author is not a project member/owner (a contributor's MR, not a maintainer's in-flight work).
- **Comment / label / close**: `glab mr note`, `glab mr update --label`/`--unlabel`, `glab mr close`.

Unlike GitHub, GitLab numbers issues and MRs separately, so `#42` is unambiguous once you know which surface the maintainer means.

## When a skill says "publish to the issue tracker"

Create a GitLab issue.

## When a skill says "fetch the relevant ticket"

Run `glab issue view <number> --comments`.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a single issue with **child** issues as tickets.

- **Map**: a single issue labelled `wayfinder:map`, holding the Destination / Notes / Decisions-so-far / Delivery / Fog body. `glab issue create --label wayfinder:map`. (On GitLab tiers with native epics, an epic may hold the map instead; a labelled issue works everywhere.)
- **Child ticket**: an issue carrying `Part of #<map>` at the top of its description, linked to the map (`glab issue create --linked-issues <map> --link-type relates_to`), and a workflow label from the shared mapping (`research`/`prototype`/`grilling`/`task`/`implementation`/`bug`). Standalone issues use the same types without a parent. Once claimed, the ticket is assigned to the driving dev.
- **Blocking**: GitLab's **native blocking link**, the canonical, UI-visible representation. Add it with the `/blocked_by #<n>` quick action, posted as a note (`glab issue note <child> --message "/blocked_by #<blocker>"`). Native blocking links are a Premium/Ultimate feature; on the free tier (or where unavailable) fall back to a `Blocked by: #<n>, #<n>` line at the top of the description. A ticket is unblocked when every prerequisite is satisfied; inspect closing outcomes so cancellation does not masquerade as completion.
- **Frontier query**: list the map's children with `glab api projects/:id/issues/<map>/links`, keeping open issues that carry a configured workflow label. Drop any with an open or unsatisfied prerequisite (a native dependency or the `Blocked by` line), an assignee, or an active worker; first in map order wins. Check the recorded blocker before launching work. Standalone issues use the same readiness check without a map query.
- **Claim**: assign the issue and record the worker-session link before work begins. CLI equivalent where permitted: `glab issue update <n> --assignee @me`. Inspect an existing claim before launching another worker.
- **Resolve**: comment with the answer or completion evidence, close only when the type's completion condition is met, and update the map index if there is one. Decisions/tasks go to Decisions-so-far; implementation/bug progress goes to Delivery. A full-stop MR stays open for merge and the delivery issue remains open. Verify actual merge and the brief's completion condition before completing MR-backed work. Cancellation and duplicates close with the reason.
