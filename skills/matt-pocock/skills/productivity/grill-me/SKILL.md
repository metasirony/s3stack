---
name: grill-me
description: Sharpen a plan, decision, or idea through an interview. Use when the user asks to be grilled or a planning workflow needs consequential human decisions. A concrete task with agreed requirements can proceed without an interview.
---

# Grill Me

Interview the user until the decisions needed for the current task are clear.
Work from the conversation, the relevant issue, and the actual code. The same
interview works with or without a repository; it does not require a glossary,
ADRs, or a project documentation setup.

## Work the decision tree

Map the decisions and their dependencies. Keep the tree inside the agreed task:
questions about hypothetical future work do not extend this interview.

Work in rounds. The frontier is the consequential decisions whose prerequisites
are already settled. Ask the independent questions on that frontier together,
number them, and give a recommended answer with its reason. Phrase each so a
simple "yes" can accept the recommendation. Questions depending on an unanswered
question wait for its answer.

Finding facts is the agent's job. Inspect the available code, tools, and sources
before asking the user for information you can obtain yourself. Research or a
prototype can settle an uncertainty that conversation cannot. While a fact is
being investigated, continue with independent questions.

Put product and preference decisions to the user. Distinguish accepted answers
from recommendations and unresolved questions. Leave reversible implementation
details to the implementer when the agreed constraints are enough to choose them.

After each round, update the decisions and recompute the frontier. Reuse answers
already given; another session does not need to repeat this interview when it
has a sufficient record of the agreed result.

## Finish or pause

The interview is ready to finish when the goal, boundaries, necessary decisions,
and acceptance criteria are clear enough for the next work. Say so instead of
inventing another branch to explore.

If the user asks to finish, pause, or stop, stop asking interview questions at
once, even if the tree is incomplete. Preserve the distinction between what was
agreed and what remains open. Finishing the interview alone does not start
implementation, create worker chats, or publish a report.

When the user asks to wrap up and capture the result, follow
[finish-grilling](../../../../mine/finish-grilling/SKILL.md) to confirm the main
ideas and save a compact report. A request only to pause or stop ends the
questions without starting that reporting step.
