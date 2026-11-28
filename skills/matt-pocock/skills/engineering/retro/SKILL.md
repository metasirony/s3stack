---
name: retro
description: "Conduct a retrospective on a coding session."
disable-model-invocation: true
---

The user has asked for a retrospective. Examine the session to understand what helped, what went wrong, and which changes to the agent's workflow or environment would improve future runs.

## Steps

1. Read [writing-for-agents](../../productivity/writing-for-agents/SKILL.md) for the writing style guide.

2. Read the session the user specifies. For a T3 Code chat, use `t3_thread_read`; include the linked environment's `environmentId` when needed. If no session is specified, use the current one. Follow relevant links to worker chats, issues, PRs, and commits when they are needed to understand an incident.

3. Identify concrete episodes that affected the outcome or required avoidable user intervention. Trace what happened, what information was available, why the agent chose that action, and why existing instructions, checks, or review did not prevent the problem. Distinguish observed facts from hypotheses.

   Look for candidates for improvement in these categories.

- **Navigation**: how easy was it for the agent to find the right files? Are there hidden dependencies between files? Would a **navigation pointer** make it easier? _Use when_ the session took a long time to find a piece of information.
- **Automated checks**: could a repeatable check have caught an observed mistake? Read the repo's existing checks and CI first. Identify whether the useful check is missing, broken, or was not run. Recommend automation when its benefit justifies its maintenance and execution cost.
- **Review effectiveness**: did review miss a consequential defect? Determine whether the cause was missing context, unclear task criteria, insufficient inspection, or a gap in automated checks. Recommend a targeted change to the review brief, relevant skill, or existing checks.
- **Instructions**: did conflicting, unclear, or excessive instructions contribute to the problem? Identify the relevant instruction and propose a focused correction where that behavior is defined.
- **Tool economy**: did the agent make expensive tool calls that could be streamlined? Is there any custom tooling (CLI's, MCP's) that is particularly token-inefficient? _Use when_ the agent made an expensive tool call.
- **No-ops**: look for instructions in steering files that don't modify the agent's behavior. _Use when_ the steering files are large and unwieldy.
- **Information access**: look for opportunities to increase the agent's access to information. Teeing dev server logs, readonly access to third-party services. _Use when_ a crucial piece of information was not available to the agent.

4. Present worthwhile improvements in order of impact. For each, connect the observed episode, its cause or remaining uncertainty, and the proposed change. Explain how the change would help. Implement changes within the scope the user has authorized.

## Reference

Base the analysis on the session and relevant artifacts. Inspect code and existing configuration when needed to verify a cause.

Place an improvement where it changes the behavior: task context, a relevant skill or instruction, an automated check, or tool setup. Prefer the smallest change that addresses the demonstrated cause.
