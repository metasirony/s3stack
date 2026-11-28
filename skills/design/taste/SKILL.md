---
name: taste
description: "Проектирует, создаёт и улучшает визуальные поверхности: сайты и лендинги, рабочие веб-интерфейсы и native-приложения. Используй для дизайна, UX-разбора, адаптивности, доступности и визуальной проверки; выбирай между привлекательной упаковкой и удобным рабочим интерфейсом по задаче пользователя."
---

# Taste

Build something made for this product and the people using it: a clear point of view,
production-grade implementation, and craft verified in the rendered result.
`<skill>` means the directory containing this file. Browser helpers require Node 22+.

## Two modes

The mode names what success looks like on this surface or region.

| Mode | User's goal | Design priority | Read |
| --- | --- | --- | --- |
| **Packaging** | Understand the offering, want it, take the next step | Attractive composition, clear proposition, convincing real material, a coherent visual world | [packaging.md](references/packaging.md) |
| **Working interface** | Complete a task or understand information, repeatedly | Clear navigation, useful representations, familiar controls, precise feedback and comfortable density | [working-interface.md](references/working-interface.md) |

Choose from the purpose of the surface, rather than the project's category. A product's
landing page is packaging; its editor is a working interface. A landing page's booking
form follows working-interface interaction rules inside its packaging composition.
A working app still deserves beautiful type, colour, alignment and detail.

For a mixed surface, name which regions serve which purpose and apply each mode there.
Let working controls fit their task; let presentation earn attention. Choose the automated
check scope as described in [verification.md](references/verification.md).

## Start from the actual project

Read the request and relevant implementation, available assets, existing visual evidence,
and project instructions. Identify the audience, main task, constraints and mode. Reuse
the project's stack, components, tokens, terminology and established behavior where they
serve the request. An empty web project can use the packaging starter or a small app shell,
according to its purpose.

**The brief wins.** Honor pinned aesthetics, eras, materials, fonts and palettes.
**Refinement preserves; redesign replaces.** Refinement keeps the incumbent identity,
behavior and content outside the requested change. Redesign keeps product truth, content,
function, platform affordances and constraints while replacing the visual direction.
Inspect the existing rendered surface before deciding what to preserve.

Use existing product/design notes when useful. When the user asks to think through the
design first, or this is long-term product work, offer once whether they want optional
`PRODUCT.md` and `DESIGN.md` for continuity across chats and iterations. Respect their
existing answer. Planning can stay in chat; documents are never prerequisites to design
or implementation. Create or maintain them when requested or already authorized.

## Design and implement

Load the selected mode's reference before designing. Read additional resources only for
the part being worked on:

- **Packaging:** its guide routes to the existing composition, copy, photography, motion,
  component and effects library. Preserve the client's facts and identity; use real assets
  or clearly reported stand-ins. Follow the guide's page plans and checks for full new pages;
  scope a refinement to the region the user asked to change.
- **Working interface:** read [interface-copy.md](references/interface-copy.md) when changing
  labels, forms, help or feedback. Read [interface-resilience.md](references/interface-resilience.md)
  for forms, data-heavy screens, asynchronous flows, responsive adaptation or hardening.
  Apply relevant edge cases to the affected flow.
- **Native iOS/iPadOS:** read [ios.md](references/ios.md).
  **Native Android:** read [android.md](references/android.md). These are platform guides
  within the chosen mode. Verify native builds on the corresponding simulator or device.

For new work, resolve the task and information structure, choose a visual direction,
then build a coherent surface. For critique, inspect the current result and explain the
most consequential findings with evidence. For refinement, make the smallest coherent
change that satisfies the request. When alternatives would help the user decide, present
meaningfully different compositions or task structures rather than palette-only variants.

Keep one system of spacing, type, colour roles and component behavior. Use real content
and realistic boundary cases while designing. Match the representation to the information:
text, tables, charts, timelines or diagrams according to what the user needs to understand.
Show feedback and explanation where they help a decision or recovery; keep routine use light.

## Verify and finish

Read [browser.md](references/browser.md) before browser work and
[verification.md](references/verification.md) before selecting automated checks.
Use the configured agent browser: visible persistent agent Chrome on Omarchy,
the configured headless agent browser on a VPS. Preserve the user's focus and browser profile.

Look at the rendered result at the sizes it ships at. Exercise the affected user journey,
keyboard/focus behavior and relevant loading, empty, error and recovery states. Batch the
findings from one inspection, fix them, then repeat the affected checks. A checker verdict
covers its stated checks; finish the visual and task-based review as well.

Report what changed, what was actually verified and any remaining defect, stand-in asset
or unavailable check. Share only screenshots and measurements actually captured.
