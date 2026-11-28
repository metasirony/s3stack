# Verification by purpose

Read [browser.md](browser.md) for the configured browser route and managed runner.
The runner's check name selects an engine; the surface's purpose selects which engine applies.

## Packaging

For a full packaging page, keep the original consistency, layout, copy and finish-gate
checks. They enforce the packaging guide's section rhythm, hero, visual material and motion
as well as common quality checks. Run the gate explicitly through the managed runner:

```bash
node <skill>/scripts/gate.mjs --start <page-or-local-url> --mode packaging
```

Then use runner `--check gate`. Give the gate its kind/category/primary arguments when known.
Use `--check consistency` or `--check layout` for focused packaging checks between iterations.

## Working interface

Arm the gate with the interface mode, then run it through the same managed browser:

```bash
node <skill>/scripts/gate.mjs --start <page-or-local-url> --mode interface
```

Use runner `--check interface` for a focused check, with arguments such as
`["index.html","--widths","1440,390,320","--json","--out","<artifact-dir>"]`.
It checks page overflow, visible control names and field labels, image alternatives and
failed image loads, positive tabindex, duplicate ids, document language/title, and heading
order. Small touch targets are warnings to inspect in context. Runtime exceptions fail.

The interface gate runs these checks and source integrity checks. Its report names the
automated coverage and the packaging checks that are not applicable. Hero choreography,
section height, photography quotas and marketing copy lint are outside this mode.

Manually verify the affected task end to end, including navigation and filter scope,
keyboard focus/escape, readable contrast, zoom/text expansion, loading/empty/error states,
form validation, overlays, reduced motion and responsive rearrangement. Use existing project
accessibility or end-to-end checks where available. Record which states were exercised;
an automated PASS does not establish UX quality or complete accessibility coverage.

## Mixed surfaces and narrow refinements

For a page with substantial working UI and packaging regions, use the interface engine
for common automated checks and review packaging regions against their guide in the browser.
Report the packaging automated checks as not run on that mixed scope. Run a full packaging
gate on a dedicated packaging route when one exists. Check the form or interactive region's
states separately even when it lives inside an otherwise packaging page.

For a narrow refinement, verify the changed behavior and affected visual regions; report
pre-existing page-wide findings separately. Native surfaces use their platform's build,
simulator/device and accessibility tooling rather than the web engines.

## Evidence

Capture useful full-screen or region screenshots and measure performance through runner
`--check screenshot` / `--check performance` when relevant. Keep page, viewport, state,
machine and browser mode with the result. Report transport failures and unavailable
coverage explicitly. Fix observed defects and repeat the affected check.
