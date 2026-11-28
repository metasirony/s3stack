# Skill mechanics

The skill-specific branch of [`writing-for-agents`](SKILL.md): what changes when the document is a skill (frontmatter, the invocation choice, and router skills). Everything else about writing it is the universal reference in `SKILL.md`.

## Invocation

Two choices, trading the two loads:

- A **model-invoked** skill keeps a `description`, so the agent can fire it autonomously, and other skills can reach it. You can still type its name: model-invocation always _includes_ user reach; a description only ever adds agent discovery, never removes the human's. The description is the skill's top-level context pointer; its visibility and context cost depend on what the target harness exposes to the agent. A model-invoked skill whose content is all reference is also one home for shared reference: another skill can invoke it, so reference needed by several skills lives in one place. Configure model invocation using the target harness's supported settings, and write a model-facing description carrying the trigger branches (the pointer-writing rules in `SKILL.md` apply in full).
- A **user-invoked** skill is selected through an explicit user request. Configure this using the target harness's supported invocation settings. Whether its description remains visible, and how other skills can reference it, depends on that harness. Another agent can name the skill in an assignment and ask the recipient to use it. That text does not execute a slash command on the user's behalf or technically force the recipient to invoke it; the recipient follows the harness's invocation rules within the agreed task.

Pick model-invocation only when the agent must reach the skill on its own, or another skill must. If it only ever fires by hand, make it user-invoked using the target harness's supported settings.

Put shared reference material in one authoritative location. Make it reachable from each skill that needs it using references supported by the target harness.

## Splitting by invocation

The invocation cut of splitting (the sequence cut lives in `SKILL.md`): split off a model-invoked skill when you have a distinct leading word that should trigger it on its own (a trigger word you actually use in your prompts), or another skill must reach it. Consider the context cost of the metadata the target harness exposes, so that independent reach earns its place.

## Router skills

When user-invoked skills multiply past what you can remember, that piled-up cognitive load is cured by a **router skill**: one user-invoked skill that names the others and when to reach for each, so the human has one skill to remember instead of many. The router identifies the appropriate skill. Whether it can invoke that skill or should suggest an explicit user invocation depends on the target harness and the skill's invocation policy. Naming a skill in an assignment is a request to the recipient, not a user slash-command invocation or authorization for new work.
