# Skill catalog

Use the section relevant to the current situation. These summaries help select a skill;
read the selected skill's SKILL.md before explaining its behavior or recommending execution.
Follow the current harness's invocation rules, including explicit-only skills.

## Clarify the goal and assignment

- **[grill-me](../../productivity/grill-me/SKILL.md)**: Resolve consequential human decisions through an interview. Work from existing context and stop when the user asks to finish or pause.

- **[in-your-own-words](../../../../pstack/in-your-own-words/SKILL.md)**: Check how the agent understands the user's goal and the problem before committing to a direction.

- **[sharpen](../../../../pstack/sharpen/SKILL.md)**: Strengthen an understood assignment through better source material, methods, experiments, and independent verification, while preserving its scope.

- **[finish-grilling](../../../../mine/finish-grilling/SKILL.md)**: End an interview, confirm the main ideas, and save the agreed result when the user asks to capture it.

## Understand, investigate, and learn

- **[how](../../../../pstack/how/SKILL.md)**: Understand a subsystem's architecture, execution flow, ownership, or where a change should live.

- **[why](../../../../pstack/why/SKILL.md)**: Recover the recorded reasons and trade-offs behind a decision, separating evidence from inference.

- **[research](../research/SKILL.md)**: Delegate reading legwork to a background agent: investigate primary sources and produce a cited Markdown report in the project. The findings can support a discussion or a concrete assignment.

- **[teach](../../productivity/teach/SKILL.md)**: Learn a concept over multiple sessions, using the current directory as a stateful teaching workspace.

## Plan, delegate, and restore context

- **[wayfinder](../wayfinder/SKILL.md)**: Chart a substantial effort, create or adopt a concrete issue, track dependencies and delivery, and reconcile existing work. Clear tasks can proceed without a map.

- **[meta-orchestrator](../../../../mine/meta-orchestrator/SKILL.md)**: Coordinate worker chats in T3 Code. Launch authorized assignments with established defaults, report actual launch parameters, and assess their results.

- **[setup-matt-pocock-skills](../setup-matt-pocock-skills/SKILL.md)**: Record the project issue tracker and shared workflow labels. Custom trackers are supported; Wayfinder can use local Markdown without setup.

- **[recall](../../../../pstack/recall/SKILL.md)**: Reconstruct the broader working context after a break or a change of topic, checking it against current project state.

- **[ketchup](../../../../pstack/ketchup/SKILL.md)**: Catch up on what changed in the current chat and identify decisions or actions waiting on the user.

- **[loop-me](../../in-progress/loop-me/SKILL.md)**: Investigate a recurring activity, design a useful workflow, and carry it into implementation when requested.

- **[bot-create](../../../../mine/bot-create/SKILL.md)**: Configure a persistent bot with its own role, instructions, memory, project, and chat.

## Build, design, and diagnose

- **[prototype](../prototype/SKILL.md)**: Answer one design question through a small throwaway program: a logic/state demo or alternative UI variants. Preserve the experiment on a throwaway branch as a primary source and fold the validated decision into real code.

- **[taste](../../../../design/taste/SKILL.md)**: Design, build, or assess a visual surface. Choose packaging or working-interface guidance from the surface's purpose.

- **[diagnosing-bugs](../diagnosing-bugs/SKILL.md)**: Investigate a hard bug or performance regression with a tight reproducible signal, test hypotheses, fix the cause, and verify the original scenario.

- **[zaebal](../../../../kisa-stack/zaebal/SKILL.md)**: Audit repeated agent failures against the original request, session history, and repository evidence. Route installation, settings, and explicit audit requests separately; a name mention alone starts no audit. Automatic triggers require hook setup; a swarm review requires explicit launch consent.

- **[full-stop](../../../../tstack/skills/full-stop/SKILL.md)**: Complete implementation through a verified open PR ready for the user to merge.

- **[full-send](../../../../tstack/skills/full-send/SKILL.md)**: Complete the delivery cycle through merge when the user explicitly requests this execution mode.

## Review and deliver

- **[sol-loop](../../../../tstack/skills/sol-loop/SKILL.md)**: Run the independent Sol review and correction loop. When an execution skill already includes it, that loop covers its review requirement.

- **[council](../../../../tstack/skills/council/SKILL.md)**: Gather independent opinions from different providers when the user explicitly requests council and the required providers are available.

- **[file-pr](../../../../tstack/skills/file-pr/SKILL.md)**: Prepare and open a concise PR explaining the problem, solution, and useful observed evidence.

- **[babysit-pr](../../../../tstack/skills/babysit-pr/SKILL.md)**: Accompany an open PR through checks and review, verify findings, and address real problems within the requested scope.

- **[leaving-pr-comments](../../../../tstack/skills/leaving-pr-comments/SKILL.md)**: Format comments posted on the user's behalf and verify successful publication before resolving review threads.

- **[takeover](../../../../tstack/skills/takeover/SKILL.md)**: Continue existing work after inspecting its actual state, original goal, review findings, and later corrections.

- **[modernize](../../../../tstack/skills/modernize/SKILL.md)**: Reassess and update an aging PR against its intended base and the current codebase.

- **[maid](../../../../mine/maid/SKILL.md)**: Inspect a finished T3 chat or the current project's worker chats, compare branches and worktrees with GitHub, and propose safe cleanup. Delete only the listed targets after the user's approval.

## Improve architecture and the working process

- **[improve-codebase-architecture](../improve-codebase-architecture/SKILL.md)**: Survey architectural friction and present deepening candidates as a visual report. Discuss the candidate the user selects.

- **[codebase-design](../codebase-design/SKILL.md)**: Use the deep-module vocabulary and design principles to shape interfaces, seams, and testable implementations.

- **[retro](../retro/SKILL.md)**: Examine concrete session incidents and propose targeted improvements to the workflow or environment.

## Write and edit

- **[writing-fragments](../../in-progress/writing-fragments/SKILL.md)**: Collect raw writing material without committing to an article structure.

- **[writing-shape](../../in-progress/writing-shape/SKILL.md)**: Develop raw material into an article paragraph by paragraph, preserving the source material.

- **[writing-beats](../../in-progress/writing-beats/SKILL.md)**: Develop raw material through alternative narrative beats, choosing the next step with the user.

- **[writing-for-agents](../../productivity/writing-for-agents/SKILL.md)**: Write or improve instructions consumed by agents: skills, AGENTS.md, and referenced documents.

- **[unslop](../../../../pstack/unslop/SKILL.md)**: Edit text for AI writing patterns while preserving meaning and the intended tone.

- **[bro](../../../../pstack/bro/SKILL.md)**: Restate the last message simply and concisely, in plain human language without jargon.

- **[sis](../../../../mine/sis/SKILL.md)**: On explicit user request, explain the previous answer as a loving older sister helping her younger brother understand a complex topic.

- **[anime-sis](../../../../mine/anime-sis/SKILL.md)**: On explicit user request, explain the previous answer as a playful anime sister with geek-culture references, and keep that style until the user asks otherwise.
