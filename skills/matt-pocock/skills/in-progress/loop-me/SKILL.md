---
name: loop-me
description: Grill me about specs for the workflows I want to build, within this workspace.
disable-model-invocation: true
argument-hint: "A workflow to design, or nothing to go find one"
---

Design a useful workflow through a stateful `/grill-me` session, then carry the agreed workflow into implementation when the user wants it built. The implementation may happen in this chat or in a separate worker chat. Use the grilling discipline (relentless, a round of questions at a time, a recommended answer attached to each) aimed at the vocabulary and goal below. Create, edit, and delete specs as the grilling resolves things.

## The loop lens

A **loop** is a recurring pattern in the user's life: their career, their week, their morning, a single repeated activity. Picturing a life as loops within loops reveals how predictable its activities really are, which is what makes them worth **delegating**. Use the lens to find loops worth specifying, and propose ones the user hasn't noticed.

A **workflow** is the spec of one loop, made real. You run a workflow on a loop: the loop is its running instantiation. Workflows live in `workflows/*.md` and are the source of truth.

## Vocabulary

A shared language, reached for only when a workflow calls for it: never a checklist. **Mandate nothing structural**: a workflow needs no AI, no checkpoint, and no schedule unless the grilling shows it does.

- **Trigger**: what fires each run, an **event** (a new email, a new issue) or a **schedule** (every morning). Event-triggering is usually the more efficient.
- **Checkpoint**: a human-in-the-loop point where the user is asked to verify or decide. Some workflows have none and run autonomously; some use no AI at all.
- **Push right**: defer the checkpoint as far as it will go. Do maximal work before involving the human, so they are asked once, late, with everything prepared.
- **Brief**: what a checkpoint presents, a tight, decision-ready summary (what was produced, why, and a link down to the asset itself), never the raw output. The user reads a brief, not a draft. Speed of review is imperative.

## Definition of done

A workflow is ready to implement when its purpose, trigger, expected outcome, consequential constraints, and necessary human checkpoints are clear. Resolve decisions that change the workflow; leave internal technical choices to the implementer.

## Implementation

Once the workflow is clear, briefly recap the agreed behavior and establish whether the user wants to keep designing or implement it. Reuse an already agreed implementation request.

Implement directly when appropriate. When the user requests a separate T3 Code chat, launch it through `t3_thread_launch` in the chosen project, environment, and workspace, following the environment's orchestration instructions. Its assignment carries:

- The workflow's purpose, trigger, and expected outcome.
- Important decisions, constraints, and necessary human checkpoints.
- Completion criteria and the expected result or report.
- Relevant skills and links to the source chat, workflow file, and useful materials.

For code changes, use `full-stop` or `full-send` when the user explicitly requests that mode. For configuring existing services, use the appropriate tools and verify the agreed outcome.

## The workspace

- `workflows/*.md`: one spec per workflow.
- `NOTES.md`: raw notes on the user's world, the tools they use, the channels they process, and their own terminology for both. When context is missing, ask about the tools, channels, and habits relevant to the workflow being designed. Reuse context already available in the conversation and existing materials. Sharpen fuzzy terms into canonical ones as they surface, and record them here.
