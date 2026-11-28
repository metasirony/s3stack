# Writing executable issues

Use this for `implementation` and `bug` issues, whether created from a clear
request, research, a prototype, a discussion, reports, or review findings.
The issue body is the current brief;
comments and linked reports preserve its sources and progress.

## From intent or findings to an issue

Read the available sources, including any open questions, and inspect related
code and work already in flight. A clear request needs no preceding grilling
session or report. One research result or prototype can be enough; combine
several sources only when the outcome draws on them. State one substantial
outcome. Preserve the
accepted decisions; a recommendation or unanswered question is not an agreement.
Resolve contradictory requirements with the user only when they change the
outcome. The worker chooses reversible implementation details.

Restate the goal and main decisions briefly using
[in-your-own-words](../../../../pstack/in-your-own-words/SKILL.md) when understanding
has not already been confirmed. The user confirms those ideas, not a second
review of the full written issue. Creating the issue does not launch a worker.

## Principles

Describe **what** should change and how to recognize success. Preserve important
interfaces or constraints where already agreed; let the worker explore the code
and choose the implementation. Code paths can be useful evidence, not a mandatory
edit list. Keep the issue compact and link the source reports instead of copying
them. Separate independently deliverable outcomes when useful, not every internal
implementation step.

## Template

Keep the headings in English and write the prose in Russian. Keep all headings;
leave empty sections blank. This is an executable brief, not the report from an
individual grilling session.

```markdown
# Task
The intended outcome and enough current behavior to understand the change.
For a bug: the observed failure or concrete review findings, with reproduction
steps or existing evidence when available.

## Agreed
Accepted decisions, important limits, and observable completion criteria.

## Open
Unresolved choices, missing information or access, and what they actually block.
Leave routine implementation choices to the worker.

## Materials
Links to source reports, relevant code evidence, prototypes, and existing work.
```

An issue is ready to start when the outcome, important constraints, and completion
criteria are clear enough, and its prerequisites are satisfied. Missing facts an
agent can investigate are part of the work; unresolved product choices that
change the outcome remain real blockers. Do not infer readiness from a type label
or from an empty Open section alone.
