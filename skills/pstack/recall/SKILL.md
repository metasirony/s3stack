---
name: recall
description: "Reconstruct your recent working context from your own chat history, live state, and the shared record (user reports, prior fixes, incidents), then hand back a tight current-state brief. Use for 'recall my work on X', 'catch me up', 'what have I been working on', 'where did I leave off', before starting or resuming work."
disable-model-invocation: true
---

# Recall

**Before you start or resume work, you rebuild the user's recent working context and hand back a tight capsule of where things stand now and what to do next.**

Keep it tight and on-topic. Read only what the in-scope threads need, then stop.

Your context lives in two records. Your own chat history holds what you did and decided. The shared record holds everything that happened around the same code under other names: the symptoms users keep reporting, the fixes that shipped and got reverted, the errors still firing in prod. That second record lives in source control, the issue tracker, chat and issue channels, long-form docs, and error tracking. A feature with a long bug tail keeps most of its story there, so don't reconstruct it from your transcripts alone.

Chat history lives in T3 Code. Find relevant chats in the current project using the available T3 tools, then read them through `t3_thread_read`. Follow linked worker chats when they contain relevant decisions or results. For chats in a linked environment, pass that environment's `environmentId`.

Cite chats using the links returned by T3.

1. Establish what context the user wants restored: the latest topic, a broader effort, or an existing Wayfinder map. If the user already gave you a sufficient state capsule, use it and skip redundant history mining. Verify facts that may have changed.
2. Lock the scope before searching. Pin the window ("recent" is a real range, default the last 7 days), the topic if named, and the workspace (default the active one. Never read another project's transcripts without being asked). State the scope back. Never quietly turn "all" into "recent N".
3. Search the relevant T3 chat history. For one or two chats, read directly. For a larger set, use parallel subagents to inspect separate groups of chats through the environment's supported delegation tools. Give each a self-contained scope and expected result.

   Search by topic and actual activity dates, then read the relevant parts. Skip unrelated chats and test or evaluation noise. Each investigator returns the user's goal, decisions, open threads, struggles and corrections, and artifacts such as PRs, issues, and branches, with source-chat links. Keep raw transcripts out of the main thread unless they are needed to verify a finding.
4. Sweep the shared record whenever the topic names a feature, file, subsystem, area, or bug. Inspect relevant source control, issues, PRs, and available reports or error tracking for the current state, previous attempts that did not hold, and problems still being reported.

   Use parallel investigators when independent sources justify it; inspect a small set directly. Report unavailable sources that limit the answer. Skip this sweep only for pure activity recall with no named target.

   If the work uses Wayfinder, locate the corresponding existing map in the project's configured issue tracker, such as GitHub Issues. Use its link from the chat when available. Read the map and the linked issues relevant to the requested topic.

   Include the destination, important agreed decisions, current delivery state, and unresolved blockers in the restored context. Reconcile the map with relevant worker-chat results, PRs, and commits, including work done outside the map. A closed PR is not proof of merge.

   Follow older linked sources when they explain a decision still relevant to the work. Restore context without changing the map or issues.
5. Verify against live state. Take the PRs, branches, and tickets that the mining and the sweep surfaced and check local state with `git` and remote state through the environment's configured GitHub or tracker tools. When the answer hinges on what an agent actually did (the tools it ran, files it read, errors it hit), read the full transcript, not just a trimmed local copy.
6. Write the brief to the contract below. Group by thread. Stay on the named topic.

## Output contract

Lead with the capsule, then the thread status, then the problems, then the next move. Deeper detail goes below or gets cut.

- **Capsule.** At most 5 bullets. What this work is and where it stands overall.
- **Threads.** One line each, prefixed with exactly one status tag: `[merged #N]`, `[open PR #N]`, `[in flight <branch>]`, `[verified, uncommitted]`, `[reverted #N]`, or `[planned, not started]`. A thread with no tag is not done yet, so tag it.
- **Problems.** At most 5, the recurring ones. Include the symptoms users keep reporting and any fix that shipped and was reverted, so the next attempt starts where the last one failed.
- **Next move.** The single most useful next action, concrete.

An adjacent feature or ticket stays out unless it blocks this one. When the capsule and thread lines outgrow a screen, cut detail before you cut threads. Write the brief through the **unslop** skill, cite chat findings by their T3 links and shared-record findings by their source (PR #, ticket ID, chat permalink, error-tracker issue), and sanitize private context before any public output.

**Reply:** the brief, to the contract above.
