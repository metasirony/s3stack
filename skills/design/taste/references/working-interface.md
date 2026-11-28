# Working interface

Design for repeated use: users learn the screen once, then spend attention on their work.
Begin with the task, navigation, work areas, data, and available actions. Visual identity
contributes type, palette, density, and a distinctive detail while familiar controls remain
familiar. Expression serves the task, state, and affordances.

## Information and navigation

Choose the representation that lets the user answer the question: a table for comparing
records, a chart for change over time, a timeline for sequence, a diagram for relationships,
a list for scanning, and prose for explanation. Show units, scope, filters and meaningful
states. A changing headline metric benefits from recent history and a marked change.
Use realistic task content in mockups; keep demonstration data distinguishable from live facts.

Keep location, next action, selection and filter scope clear. Put filters over what they scope.
Use the platform's standard controls and navigation. Keep frequent actions close to the work;
reveal uncommon detail progressively. On a familiar screen, labels and feedback should carry
the interaction without repeated introductions or marketing headlines.

Reading and help belong here too: the reader's question leads. Keep a calm reading column
(about 60–75 characters on the web), clear section hierarchy and wayfinding. Code, tables,
notes and figures use forms readers already understand; the visual identity lives in the frame.

## The product slop test

Familiarity is often a feature here. The test is whether a category-fluent user can trust the interface immediately or must pause at every subtly-off component.

Product UI's failure mode isn't flatness, it's strangeness without purpose: over-decorated buttons, mismatched form controls, gratuitous motion, display fonts where labels should be, invented affordances for standard tasks. The bar is earned familiarity. The tool should disappear into the task.

## Typography

- **One family is often right.** Product UIs don't need display/body pairing. A well-tuned sans carries headings, buttons, labels, body, data.
- **Fixed rem scale, not fluid.** Clamp-sized headings don't serve product UI. Users view at consistent DPI, and a fluid h1 that shrinks in a sidebar looks worse, not better.
- **Tighter scale ratio.** 1.125–1.2 between steps is typical. More type elements here than on brand surfaces; exaggerated contrast creates noise.
- **Line length still applies for prose** (65–75ch). Data and compact UI can run denser; tables at 120ch+ are fine.

## Color

Use a restrained palette by default. A coloured shell, meaningful data series, or a distinct onboarding surface can earn stronger colour when hierarchy remains clear.

- State-rich semantic vocabulary: hover, focus, active, disabled, selected, loading, error, warning, success, info. Standardize these.
- Accent color used for primary actions, current selection, and state indicators only, not decoration.
- A second neutral layer for sidebars, toolbars, and panels (slightly cooler or warmer than the content surface).

## Layout

- Responsive behavior is structural (collapse sidebar, responsive table, breakpoint-driven columns), not fluid typography.

## Components

Implement the states each component actually needs: default, hover, focus, active, disabled, selected, loading, error. Match the states to its behavior; a static navigation link needs no invented loading state.

- Preserve layout during loading. Use a skeleton for content whose structure is known, a progress indicator for a running operation, and determinate progress when available.
- Empty states that teach the interface, not "nothing here."
- Consistent affordances across the surface. Same button shape. Same form-control vocabulary. Same icon style.
- Overlays escape their container. An absolutely positioned dropdown inside an `overflow: hidden` or `overflow: auto` ancestor gets clipped; reach for `<dialog>`, the popover API, `position: fixed`, or a portal.

## Motion

- 150–250 ms on most transitions. Users are in flow; don't make them wait for choreography.
- Motion conveys state, not decoration. State change, feedback, loading, reveal: nothing else.
- No orchestrated page-load sequences. Product loads into a task; users don't want to watch it load.

## Keep the task clear

- Decorative motion that doesn't convey state.
- Inconsistent component vocabulary across screens. If the "save" button looks different in two places, one is wrong.
- Display fonts in UI labels, buttons, data.
- Reinventing standard affordances for flavor (custom scrollbars, weird form controls, non-standard modals).
- Heavy color or full-saturation accents on inactive states.
- Modal as first thought. Modals are usually laziness. Exhaust inline / progressive alternatives first.

## Familiarity and density

Product can afford things brand surfaces can't.

- System fonts and familiar sans defaults.
- Standard navigation patterns: top bar + side nav, breadcrumbs, tabs, command palettes.
- Density. Tables with many rows, panels with many labels, dense information when users need it.
- Consistency over surprise. The same visual vocabulary screen to screen is a virtue; delight is saved for moments, not pages.
