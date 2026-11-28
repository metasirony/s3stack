---
name: ask-me
description: "Подскажи, какой скилл или процесс S3-stack подходит к текущей задаче: ask me, что использовать дальше."
disable-model-invocation: true
---

# Ask Me

You don't remember every skill, so ask.

Before stating what a skill does or recommending a step be skipped, read that skill's SKILL.md: the summaries here are for orientation only.

When choosing a skill for the current situation, read the relevant section of [SKILL-CATALOG.md](SKILL-CATALOG.md). It covers the available skills by purpose and links to their instructions.

A **flow** is a path through the skills. Wayfinder connects decisions and execution when work needs tracking; a clear request can go straight to a worker. Everything else is standalone, or a vocabulary layer that runs underneath.

## Choose the next move

Recommend the next useful action from the user's current goal,
agreed decisions, available evidence, and work already in flight.
Explain why this action fits the situation and what result it should produce.

Before recommending autonomous execution, check that the intended
outcome, consequential constraints, and completion criteria are clear
enough to act. Reuse what is already settled in the conversation,
issues, and existing materials.

Leave reversible implementation choices to the worker. Missing facts
the worker can investigate belong in the assignment. Surface unresolved
product choices when they materially change the result.

A clear task can proceed directly to execution. Recommend an interview,
research, prototype, or additional review when it resolves a specific
uncertainty or verifies a consequential claim.

Prefer one concrete next move. Suggest a combination of skills when
each contributes a distinct result the next step needs. An ordinary
action can be the right recommendation too.

When the user asks for guidance, give the recommendation and its reason.
Carry out the work when the user's request already includes execution.

## The main flow

1. **`/grill-me`** sharpens the current task by interview, with or without a repository. It resolves the consequential decisions needed for the next work. Clear tasks can proceed without an interview.
2. **Branch: can you settle every question in conversation?** If a question needs a runnable answer (state, business logic, a UI you have to see), use **`/prototype`** to answer it with throwaway code. If the user wants a separate T3 chat, pass the question, agreed constraints, relevant skills, and source links in its assignment; bring the findings back to the original discussion or issue. **`meta-orchestrator`** handles agreed worker launches when this chat is coordinating the work.
3. **Record and execute the outcome.** Use **`/wayfinder`** for a map, a new executable issue based on a clear request or available findings, or an existing request that needs sorting out. It uses the same ticket types for its own work and requests arriving elsewhere. A clear task can proceed directly without a map or a new interview.

   **`/full-stop`** owns implementation through a verified open PR. **`/full-send`** owns it through merge when explicitly requested. Both let the worker choose internal steps and subagents.

   In T3 Code, **`meta-orchestrator`** handles worker launches and result acceptance; Wayfinder owns the map and issue lifecycle. Review and proof follow the chosen execution skill. Reach for **`/sol-loop`** when you want an independent review and correction loop.

4. **`/retro`** examines a session when the user wants to improve how
   future work is performed. Use concrete incidents to investigate
   what helped, what failed, and why existing instructions, checks,
   or review did not prevent the problem. Recommend targeted changes
   to the workflow or environment, grounded in those findings.

### Context hygiene

Preserve the agreed decisions and source links in the task discussion, relevant issue, or existing report before transferring work or clearing context. Pass the next agent its goal, constraints, completion criteria, relevant skills, and source links in the assignment. Workers can start fresh from that context; planning need not fit into one uninterrupted conversation. Use a phase boundary for compaction or handoff (see Phase boundaries).

## On-ramps

A starting situation that generates work, then merges onto the main flow.

- **Bugs and requests piling up** → **`/wayfinder`**. It reads existing issues, verifies consequential claims, checks related code and work, and prepares the next useful action. The same process handles issues created in the planning chat and requests that arrived elsewhere.

- **Something's broken** → **`/diagnosing-bugs`**. For the hard ones: the bug that resists a first glance, the intermittent flake, the regression that crept in between two known-good states. It refuses to theorise until it has a **tight feedback loop** (one command that already goes red on *this* bug), then fixes with a regression test.

  If the session exposed a recurring process problem or required
  avoidable user intervention, suggest `/retro` to investigate it.
  If diagnosis reveals that the code cannot be tested through a useful
  interface, consider `/improve-codebase-architecture`.

- **A huge, foggy effort: a greenfield project or a huge feature build, too big for one session** → **`/wayfinder`**. It charts a **shared map** of questions and delivery work. Research, prototype, grilling, and practical tasks clear uncertainty; implementation and bug tickets carry agreed outcomes through execution. The map indexes decisions and delivery progress until its destination is reached.

  A clear request, research, prototype, or completed discussion can feed an executable issue. Several sources can be combined when useful. Wayfinder links the available material and important decisions; the worker chooses how to build the result. Work done outside the map is reconciled when relevant, rather than repeated.

## Codebase health

Not feature work, just upkeep.

- **`/improve-codebase-architecture`** runs whenever you have a spare moment to keep the codebase good for agents to operate in. It surfaces **deepening opportunities**; picking one _generates an idea_ you can take into the main flow at `/grill-me`. It's the survey that finds the candidates; **`/codebase-design`** (below) is the bench you design the chosen one on.

## Vocabulary underneath

A model-invoked reference that runs *beneath* the other skills. Reach for it directly when the **words**, not the process, are the problem; or let the skills above pull it in.

- **`/codebase-design`** is the deep-module vocabulary (module, interface, depth, seam, adapter, leverage, locality) for designing a module's *shape*: a lot of behaviour behind a small interface at a clean seam. `/improve-codebase-architecture` uses it to describe the opportunities it finds.

## Phase boundaries

A **phase** is a chunk of work inside a session: the grilling, the implementation, the QA. At the **boundary** between two of them you have five options, and picking between them is the fuzziest decision in this whole map:

- **Continue**: stay put. Costs nothing, loses nothing.
- **`/clear`**: empty the window, when nothing here matters to what's next.
- **T3 chat**: when the user requests a separate worker chat, launch it through T3 Code with the goal, agreed decisions, constraints, completion criteria, relevant skills, and source links. Follow `meta-orchestrator` when this chat coordinates the workers.
- **Subagent**: send a tightly-scoped task to its own window and get a report back.
- **`/compact`** compresses this context and seeds a fresh session with it. The **default**, at the bottom of the tree rather than the first reach.

Read [PHASE-BOUNDARIES.md](PHASE-BOUNDARIES.md) for the ordered tree: the five questions, the reasoning behind each branch, and why the primary-source cost makes **Continue** the one to rule out first. Make the decision **at** a boundary; mid-phase, continue or split the rest into subagents.

## Useful combinations

Offer a combination when the current task benefits from both results.
Recommend the next step when it becomes useful; these are optional
patterns, not a sequence every task must follow.

- **`in-your-own-words` → user confirmation → `sharpen`**
  Use before handing off an important assignment. First confirm the
  intended goal, then improve the methods and verification in its prompt.

- **`why` → `improve-codebase-architecture`**
  Use when considering refactoring code whose unusual structure may
  have an important reason. Recover the recorded trade-offs first,
  then assess present friction against those constraints.

- **`prototype` → `taste`**
  Use when the user has chosen an interaction or layout through a
  throwaway experiment. Pass the chosen variant and the reasons for
  choosing it into the design and implementation of the finished
  surface. Keep the validated behavior while bringing the UI to
  the required quality.

- **`writing-fragments` → `writing-shape` or `writing-beats`**
  Use when the user has ideas but no settled article. Collect the raw
  material first, then choose paragraph-by-paragraph shaping or a
  beat-by-beat journey. Preserve the raw material as the source.

- **`writing-for-agents` → `unslop`**
  Use when instructions have the right behavior but their wording
  still needs editing. Establish clear steps, conditions, and
  references first, then remove writing patterns while preserving
  every requirement, exception, and invocation rule.

## Precondition

**`/setup-matt-pocock-skills`**: record the issue tracker and shared workflow labels for the repo. Custom issue trackers also work. Without a configured tracker, Wayfinder can use local Markdown.
