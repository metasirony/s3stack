---
name: wayfinder
description: "Веди большую работу через карту issues: grilling, research, prototype, task, implementation и bug. Связывай решения с исполнением и учитывай результаты отдельных рабочих чатов."
disable-model-invocation: true
---

A loose idea has arrived, too big for one agent session, and wrapped in fog: the way from here to the **destination** isn't visible yet. Wayfinding is about finding that way, not charging at the destination. This skill charts the way as a **shared map** on the repo's issue tracker, then works its **tickets**: decisions that clear the route, practical tasks that unblock it, and implementation or bug fixes that deliver the destination.

The destination varies per effort, and naming it is the first act of charting: it shapes every ticket. It might be a decision to lock before work starts, a delivered feature, or a change made in place like a data-structure migration. The map is domain-agnostic: engineering work, course content, whatever fits the shape.

## Plan and coordinate execution

Wayfinder carries an effort from open questions to the **destination**. A planning-only destination ends when the way is clear; a delivery destination ends when the agreed change is delivered and checked. Use **Notes** for standing preferences and the agreed execution mode, not to repeat requirements already held by tickets.

The map coordinates the work; separate worker sessions investigate, prototype, implement, and review. In T3 Code, follow [meta-orchestrator](../../../../mine/meta-orchestrator/SKILL.md) for worker launch and result handling. Creating a ticket does not itself launch a worker or authorize a merge.

A clear request can become one standalone ticket without a map or an interview. Work created elsewhere follows the same ticket rules when it becomes relevant to this effort.

## Refer by name

Every map and ticket is an issue, so it has a **name**: its title. In everything the human reads (narration, the map's Decisions-so-far), refer to it by that name, never by a bare id, number, or slug. A wall of `#42, #43, #44` is illegible; names read at a glance. The id and URL don't vanish; a name wraps its link, but they ride _inside_ the name, never stand in for it.

## The Map

The map is a single issue on this repo's issue tracker, carrying the configured map label (`wayfinder:map` by default), the canonical artifact. Its tickets are child issues of the map.

The map is an **index**, not a store. It lists the decisions made and delivery progress, and points at the tickets that hold their detail; a decision lives in exactly one place, its ticket, so the map never restates it, only gists it and links.

**Where the map, its child tickets, blocking, and frontier queries physically live is tracker-specific.** Read the repo's configured issue tracker and issue-label mapping. Consult the tracker doc's "Wayfinding operations" section for how _this_ repo expresses them. If no tracker has been configured, use the [local-markdown tracker](../setup-matt-pocock-skills/issue-tracker-local.md) for this effort; `/setup-matt-pocock-skills` can record a different choice for future sessions. Labels default to [issue-labels.md](../setup-matt-pocock-skills/issue-labels.md).

### The map body

The whole map at low resolution, loaded once per session. Open decision tickets are **not** listed: they are open child issues, found by query. **Delivery** indexes implementation and bug tickets so their progress stays visible.

```markdown
## Destination

<what reaching the end of this map looks like: the decision or delivered change this effort is finding its way to. One or two lines; every session orients to it before choosing a ticket.>

## Notes

<domain; skills every session should consult; standing preferences for this effort>

## Decisions so far

<!-- the index: one line per resolved decision/task ticket, enough to judge relevance, then zoom the link for the detail the ticket holds -->

- [<resolved decision/task ticket title>](link): <one-line gist of the answer>

## Delivery

<!-- one line per implementation or bug ticket: the outcome, current progress, and links to its worker and PR when available; detail stays on the ticket -->

## Not yet specified

<!-- see "Fog of war": in-scope fog you can't ticket yet; graduates as the frontier advances -->

## Out of scope

<!-- see "Out of scope": work ruled beyond the destination; closed, never graduates -->
```

### Tickets

Each ticket is a **child issue** of the map; the tracker's issue id is its identity. A standalone request uses the same format without a parent. For research, prototype, or grilling, its body is the question:

```markdown
## Question

<the decision or investigation this ticket resolves>
```

For a task, state the action and the condition it unblocks. For implementation or bug work, use [ISSUE-BRIEF.md](ISSUE-BRIEF.md): the intended outcome and important decisions, not a prescribed sequence of edits. One substantial outcome can remain one ticket across worker continuations and internal subagents.

Each ticket carries one workflow type, one of `research`, `prototype`, `grilling`, `task`, `implementation`, `bug` (see [Ticket Types](#ticket-types)). Use the configured issue-label mapping. The map itself carries `wayfinder:map` by default. Readiness follows from the brief, satisfied dependencies, and the current blocker.

A session **claims** a ticket by assigning it to the dev driving the map, **first**, before the worker starts, so concurrent sessions skip it. Record the worker-session link when there is one, and check an existing claim before launching another worker. An open, unassigned ticket without an active worker is unclaimed.

Blocking uses the tracker's **native** dependency relationship: essential because it renders the frontier _visually_ in the tracker's own UI, so the human sees what's takeable without opening the map. Only a tracker that lacks native blocking falls back to a body convention. A ticket is **unblocked** when its prerequisites are satisfied; the **frontier** is the open, unblocked, unclaimed children, the edge of the known. A closed blocker is a cue to read its outcome: cancellation or an unresolved report does not supply the missing decision or deliverable.

For a question, the answer isn't part of the body; it's recorded on resolution (see [Work through the map](#work-through-the-map)). For delivery work, the body holds the current brief and comments hold progress, PR links, and the completion evidence. Assets created while resolving a ticket are linked from the issue, not pasted in.

## Ticket Types

Work is either **HITL** (human in the loop, worked _with_ a human who speaks for themselves) or **AFK**, driven by the agent alone. This describes the current work, not an additional set of labels. A HITL decision only resolves through that live exchange; the agent never stands in for the human's side of it (a grilling agent that answers its own questions has broken this). An AFK ticket can still encounter a real access or product blocker; record what is needed and continue independent work.

- **Research** (AFK): Reading documentation, third-party APIs, or local resources like knowledge bases to surface a fact a decision waits on. Resolved by a worker that reads and applies the `research` skill. Use when knowledge outside the current working directory is required.
- **Prototype** (HITL): Raise the fidelity of the discussion by making a cheap, rough, concrete artifact to react to (an outline, a rough take, a stub, or UI/logic code). Read and apply [prototype](../prototype/SKILL.md). Links the prototype as an asset. Use when "how should it look" or "how should it behave" is the key question.
- **Grilling** (HITL): Conversation for consequential human decisions. Read and apply `grill-me`. When the user asks to wrap up and capture the result, follow [finish-grilling](../../../../mine/finish-grilling/SKILL.md). A saved report with a blocking choice still open does not resolve the ticket; a pause stops the interview without forcing a report.
- **Task** (HITL or AFK): Practical work that must happen before another ticket can proceed: nothing to decide, prototype, or research, but the discussion is blocked until it's done. Signing up for a service so its API can be judged, provisioning access, moving data so its shape can be seen. It earns its place by unblocking a decision or another ticket; feature delivery and defect repair have their own types below. The agent drives it alone where it can (AFK); otherwise it hands the human a precise checklist (HITL). Resolved when the work is done; the answer records what was done and any resulting facts (credentials location, new URLs, row counts) later tickets depend on.
- **Implementation** (AFK once consequential decisions are settled): Deliver a new feature or agreed change. Create an executable issue using [ISSUE-BRIEF.md](ISSUE-BRIEF.md) from a clear request or the available research, prototype, discussion, or reports. No particular preceding activity or number of reports is required. The worker chooses its own implementation steps and subagents.
- **Bug** (AFK when the failure and intended behavior are clear): Repair an existing defect, including a concrete set of related findings from review. Include the failure or findings, expected behavior, and evidence that the fix works. Use `diagnosing-bugs` when the cause needs investigation. Keep findings on an active PR with that PR by default; create a separate bug issue for distinct follow-up work without assigning the same fix twice.

Implementation and bug workers use `full-stop` or `full-send` according to the user's execution request. `full-stop` leaves the PR open; `full-send` includes merge only when explicitly requested. Human and agent contributors can take either type. For work without a PR, state its actual completion condition in the brief.

## Create or adopt a request

Use the same intake for a new request, an existing issue, or findings from another session. Read [ISSUE-INTAKE.md](ISSUE-INTAKE.md) when creating or adopting one: verify relevant claims, find existing work, and choose the next useful action. Already-settled decisions need no new interview. Preserve an issue's identity when it already represents the requested outcome.

## Fog of war

The map is _deliberately_ incomplete: don't chart what you can't yet see. Beyond the live tickets lies the **fog of war**: the dim view of decisions and investigations you can tell are coming but can't yet pin down, because they hang on questions still open. Resolving a ticket clears the fog ahead of it, graduating whatever's now specifiable into fresh tickets, one at a time, until the destination is reached. Once a delivery outcome is clear, create its implementation or bug ticket; its internal build steps belong to the worker, not to a new layer of map tickets.

The map's **Not yet specified** section is where that dim view is written down: the suspected question, the area to revisit later. It's the undiscovered frontier _toward_ the destination: everything here is in scope, just not sharp enough to ticket. Write as loosely or as fully as the view allows; it doubles as a signpost for collaborators reading where the effort is headed.

**Fog or ticket?** The test is whether you can state the question precisely now, _not_ whether you can answer it now.

- **Ticket when** the question is already sharp, even if it's blocked and you can't act on it yet.
- **Not yet specified when** you can't yet phrase it that sharply. Don't pre-slice the fog into ticket-sized pieces: it's coarser than a ticket, and one patch may graduate into several tickets, or none, once the frontier reaches it.

**Not yet specified** excludes what's already decided (Decisions so far), what's already a live ticket, and what's out of scope (the next section).

## Out of scope

Fog only ever gathers _toward_ the destination. The destination fixes the scope, so work beyond it is **out of scope**: it isn't fog, and it doesn't belong in **Not yet specified**. It gets its own **Out of scope** section on the map: work you've consciously ruled out of _this_ effort. Scope, not sharpness, lands it here.

Out-of-scope work never graduates (the frontier stops at the destination), so it returns only if the destination is redrawn, and then as a fresh effort, not a resumption.

Ruling something out of scope is a scoping act, not a step on the route. When a ticket that already exists turns out to sit past the destination (mis-scoped in while charting, or exposed by a resolution), **close it** (a closed ticket is unambiguously off the frontier) and leave one line in the **Out of scope** section: the gist plus why it's out of scope, linking the closed ticket. It stays out of **Decisions so far**, which records the route actually walked; a scope boundary isn't a step on it.

## Invocation

Three entry points: chart a large effort, work through an existing map, or create/adopt a standalone request. A worker session owns one coherent outcome; the coordinating session may handle several tickets and worker results. Separate outcomes become separate tickets when they can be delivered or discussed independently.

### Chart the map

User invokes with a loose idea.

1. **Name the destination.** Reuse the agreed goal; read and apply [grill-me](../../productivity/grill-me/SKILL.md) when consequential choices remain, to pin down what this map is finding its way to: the decision or delivered change. The destination fixes the scope, so it's settled first.
2. **Map the frontier.** Explore **breadth-first**: fan out across the whole space rather than deep on any one thread, surfacing the open decisions and the first steps takeable now. Ask the human only about consequential choices the available materials cannot settle. **If this surfaces no fog** and one clear outcome covers the work, create or adopt a standalone ticket instead of a map; proceed with execution when already requested.
3. **Create the map** (configured map label): Destination and Notes filled in, Decisions-so-far indexing any existing accepted reports, Delivery indexing any existing delivery work, the fog sketched into **Not yet specified**.
4. **Create or adopt the tickets you can specify now** as child issues of the map, then wire blocking edges in a **second pass** (issues need ids before they can reference each other). Write cross-references in that pass too, with real ids: a placeholder `#<n>` auto-links to an unrelated issue. Wiring sorts them into the frontier and the blocked; everything you can't yet specify stays in the fog: the **Not yet specified** section.
5. **Prepare the next work.** Identify independent research, prototype, grilling, task, implementation, or bug tickets that can start now. In T3 Code, use meta-orchestrator for authorized worker launches; reuse an already-approved launch plan rather than requesting approval again.
6. Stop after charting unless the user also requested execution. If execution is authorized, continue with the ready work.

### Work through the map

User invokes with a map (URL or number). A ticket is **optional**: without one, you pick the next useful ticket, not the user.

1. Load the **map**: the low-res view, not every ticket body. Reconcile relevant outside work as described below before choosing or creating work.
2. Choose the ticket. If the user named one, use it. Otherwise take the first frontier ticket in order. If it waits on the human, surface the actual decision or blocker and continue independent work. **Claim it** before a worker starts; leave merely proposed work unclaimed.
3. Work it as the type its configured workflow label names (see [Ticket Types](#ticket-types)). Read the configured type metadata, not just the prose. **Zoom as needed**: fetch the full body of any related or closed ticket on demand; read the skills named in the `## Notes` block and apply them according to the current harness's invocation rules. Read the existing materials before requesting another interview; grill only for consequential choices that remain unresolved.
4. Record the outcome:
   - **Decision or task resolved:** post the answer as a **resolution comment**, **close** the issue, and **append a context pointer** to the map's Decisions-so-far. Reuse an existing finish-grilling report instead of posting the same report twice. If a required choice or action remains open, keep the issue open and record its blocker.
   - **Delivery work:** link the worker, PR, and verification on the ticket and update **Delivery**. A full-stop result is ready for merge, not yet delivered. Close as completed when the change is actually merged and the brief's completion condition is met, or when the agreed non-PR outcome is verified. A closed, unmerged PR is not completed work.
   - **Cancelled or superseded:** leave the reason and relevant replacement link, close as not planned where the tracker supports it, and update the map accordingly.
5. Add newly-surfaced tickets (create-then-wire); graduate any fog the answer has made specifiable, clearing each graduated patch from **Not yet specified** so it lives only as its new ticket. If the answer reveals that a ticket (this one or another) sits beyond the destination, **rule it out of scope** rather than resolving it on the route. If the decision invalidates other parts of the map, update or close those tickets with the reason, preserving their discussion.

The user may run unblocked tickets in parallel, so expect other sessions to be editing the tracker concurrently.

### Reconcile outside work

The map is not the only way work enters the project. Before assigning related work, inspect relevant issues, worker reports, PRs, and commits, including work done without Wayfinder. Match by behavior and outcome, not just title. Link existing work instead of creating a duplicate, and update the map's index without copying its discussion. An unrelated fix needs no new map ticket.

Check the actual result: a PR can be open, merged, or closed without merge; a report can finish a session without resolving its question. Reopen or revise the remaining work when the evidence leaves part of the agreed outcome unfinished. Update the affected entries rather than scanning the entire project's history on every turn.
