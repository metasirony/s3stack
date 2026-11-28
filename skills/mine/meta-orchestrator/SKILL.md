---
name: meta-orchestrator
description: Используй, когда пользователь назначает текущий чат оркестратором задач в T3 Code. Планируй с Wayfinder из S3-stack, запускай порученные рабочие чаты и принимай их результаты.
---

# Meta Orchestrator

When the user appoints this chat as the orchestrator, pin it in T3 Code. Keep planning, decision discussions, task scope, and result assessment here. Assign research, prototyping, implementation, tests, and technical review to separate worker chats within the user's requested orchestration scope.

## Plan the work

Read [S3-stack Wayfinder](../../matt-pocock/skills/engineering/wayfinder/SKILL.md) and follow its rules for the map, issues, and completion. Wayfinder owns the map and issue lifecycle; this skill handles T3 worker launches and result acceptance.

For large or unclear work, chart the goal, open decisions, and dependencies. One assignment is enough for a clear task. If Wayfinder proposes research, include it in the assignment when it serves the requested work.

## Launch authorized work

When the user requests worker chats or authorizes their launch as part of a work plan, launch once the assignment is clear. Reuse the request, existing decisions, and launch authorization. Resolve routine parameters with the defaults below and report them after launch.

### Defaults

- **Environment and project:** use the current environment and project unless the user or the task's established context specifies another. Resolve a named remote environment through T3's linked environments.
- **Model:** use GPT-6.1 Sol when the user has not chosen a model. Resolve its available identifier through `orchestrator_capabilities` in the target environment, keeping the current provider and route where supported. If the requested or default model is unavailable through that provider, report it and ask for a model decision; do not silently substitute a model or provider.
- **Other settings:** inherit the current supported reasoning, interaction, and runtime settings unless the user specifies them. Keep execution within the parent's permissions.
- **Workspace:** for code changes, use a separate T3 worktree when the repository supports it, unless the user chose a workspace. Independent work starts from the remote default branch with `startFromOrigin: true`, or the local default branch when there is no remote. Dependent work uses the required local branch or commit with `startFromOrigin: false`. Reuse an assigned existing worktree when appropriate. Set `workspaceStrategy` in the launch; it binds the chat to its workspace. Read-only research can use the project root. Where worktrees are unavailable, use a suitable existing workspace and avoid conflicting writers.

Choose a short task-based title and branch name. Launch independent assignments in parallel when authorized; sequence work that depends on another result. The worker chooses its internal implementation steps.

### Clarify only consequential gaps

Ask a focused question before launching when missing information prevents a useful assignment or could send the worker toward the wrong goal, project, environment, source version, or scope of changes. Resolve missing completion criteria when they materially affect the result, and obtain any genuinely missing authority. Required unpublished changes must be available in the worker's source version; clarify or prepare their authorized transfer before launch. A routine title, branch name, or inherited setting is handled by the defaults.

### Report the actual launch

After creating the chat, read it through `t3_thread_read` to verify its assignment and launch settings. Report its returned link, goal and completion criteria, environment/project, actual model and reasoning setting, and workspace/branch/base. Keep this short so the user can correct the assignment or parameters. Report a failed launch accurately; use the same `clientRequestId` to recover an uncertain launch without creating a duplicate.

## Hand off the assignment

Create the agreed chats through `t3_thread_launch` in the chosen environment, project, and workspace. Give each chat a short initial title. Its first message carries the goal, completion criteria, agreed constraints, relevant skills, and links to the source chat and any useful issue or materials. Specify the expected result format and the coordinating chat's address when a report is needed.

Fit the plan to the task. Examples of appropriate depth:

- **Bug.** Reproduce the failure, establish the cause, fix it, obtain independent review, address findings, and recheck the original scenario.
- **Feature.** Establish scope and acceptance criteria, implement, check key scenarios, obtain review with a fresh context, fix consequential findings, and repeat affected checks.
- **Research.** Answer a concrete question, cite sources, and identify what remains unknown.
- **Prototype or grilling.** State which material to prepare and which decision the user will discuss in the worker chat.

These examples help define the result and necessary checks. Pass important agreements to the worker and let it choose the internal decomposition. An assignment can follow a clear request, research, a prototype, or a discussion; combine reports when useful. Internal steps belong to the worker's plan.

## Set the worker's workflow

Instruct the worker to complete the agreed stages through the finished result. It handles minor questions and reversible choices independently. It asks the user when a consequential decision is needed, or when a blocker or failure persists after reasonable attempts to resolve it. An interactive assignment discusses the questions designated for the user.

Choose skills by task. Use `diagnosing-bugs` for diagnosis. Use `full-stop` for autonomous implementation or bug fixing through a verified open PR. If the user explicitly chose `full-send`, pass that mode and its authorized completion through merge. An issue's creation alone does not choose the execution mode or authorize launch. Use `sol-loop` for independent review with a fresh-context subagent. When the execution skill already runs `sol-loop`, that loop covers the review requirement. Give the reviewer the task's goal, acceptance criteria, and changes to inspect.

For large assignments, have the worker coordinate its own subagents when that speeds the work or improves verification. Suitable subtasks include research, implementation of independent parts, and checks. Each subagent receives its own goal and expected result. The worker integrates their results, fixes consequential findings, and checks that evidence and review cover the version it delivers.

## Accept the result

For autonomous work, specify where the result should return. A delegated subtask returns through T3's normal completion mechanism; a separate worker chat can be instructed to send its result to the coordinating chat through `t3_thread_send`. Save the worker-chat link on the issue so another session can see work already in flight.

- **Work with a PR.** Return the open PR link, final commit, independent review result, checks performed, and readiness for merge. If a check or required approval still prevents merge, name the blocker. `full-stop` leaves merge to the user and the delivery issue stays open. With `full-send`, return the actual merge commit and verification result. Complete PR-backed issues after confirmed merge and satisfaction of the issue's criteria; work without a PR uses its agreed completion condition.
- **Research.** Return the report or its link, with findings and sources.
- **Interactive chat.** Determine its result and reporting needs with the user as the work proceeds. A prototype or grilling session may not need a separate report to the coordinating chat.

Show the result in the coordinating chat and update the relevant issue and map using Wayfinder's rules. A report with an open consequential question preserves the session's progress while leaving that question unresolved. Account for relevant work done outside the coordinating chat using actual PRs and commits.
