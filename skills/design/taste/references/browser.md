# Browser workflow

Use the browser tools, fallback rules, machine, and agent-owned profile required by the active environment instructions. This workflow governs browser actions in Taste and its supporting resources, including screenshots, diagnostics, asset capture, live overlays, and browser-backed helper commands.

## Connection and ownership

- When the environment requires T3 preview tools, check `preview_status` first and follow that environment's opening and fallback rules.
- When routed to Executor Agent Browser, check its `status` on the chosen machine and use its configured agent Chrome profile. Use Playwright for page actions and Chrome DevTools for console, network, and performance diagnostics.
- Choose visibility from the machine's rules: a visible agent Chrome on Omarchy, headless on a VPS when that is the configured route. Keep the user's desktop and focus intact.
- Continue in a suitable agent tab or create one through those tools. Use the project's running dev server or an appropriate local static URL. Keep the user's personal browser profile separate.
- Close only the tabs and helpers this task owns when the environment requires cleanup. Leave the shared agent browser and its persistent profile available.

## Checks and helpers

Run source-only checks locally. For rendered checks, use the configured browser to inspect the page at the requested viewports, exercise interactions, inspect DOM and computed styles, collect console/network findings, capture screenshots, and measure performance when the available tools support it.

Taste browser checks and asset captures use the managed adapter: packaging consistency/layout, interface checks, screenshots, performance, and the finish gate execute their existing checking code through the browser controlled by Executor Agent Browser. They create background tabs for the run and close only those tabs. They never launch or terminate Chrome or select another profile.

Read [Verification by purpose](verification.md) to choose packaging or interface coverage before arming the gate.

## Run the Taste checks

Use this adapter only when Executor Agent Browser is the permitted browser route on the chosen machine. The project, coordinator, and browser must be on the same machine. First check Agent Browser `status`. The adapter uses its Playwright execution tool and a browser-level CDP session for diagnostics, without connecting directly to a debug port.

1. Run the coordinator locally in a yielded exec session. Choose `consistency`, `layout`, `interface`, `screenshot`, `performance`, or `gate`; `--args-json` contains the original checker's arguments. For example:

   ```bash
   node <taste-skill>/scripts/run-in-agent-browser.mjs \
     --check consistency --cwd <absolute-project-path> \
     --args-json '["index.html","--widths","1440,390","--quick","--json"]' \
     --browser-code <browser-readable-artifact-path>/taste-check.js \
     --output-file <project-artifact-path>/taste-check.json
   ```

2. Through Executor, call the chosen machine's Agent Browser `browser_run_code_unsafe` tool with `filename` set to the generated browser-code file. Use an artifact location that tool is allowed to read. The generated function carries CDP requests through a loopback-only queue to the existing browser session; it does not import host modules inside the browser tool. Keep the call running through completion, then read the coordinator's result and the checker's artifacts. The coordinator starts its checker only when this controller connects.
3. Respect the checker exit code: `0` means successful completion, `1` means findings, and `2`, a signal, or a timeout means failure to complete. The finish gate also has its documented `GATE:` verdict; `OFF` is not a passed check. Never turn a transport error into a visual pass.

For the finish gate, arm it locally first with `node <taste-skill>/scripts/gate.mjs --start <page-or-local-url> --mode <packaging-or-interface>`, then run `--check gate` through the coordinator. It relays its child checkers through the same browser. Run the managed gate explicitly before delivery.

Screenshots retain the original capture/stitching code. Performance retains the measurements and budgets, but runs in the configured browser's actual rendering environment. Compare timings under the same browser/machine settings; they are not field data or a measurement under forced CPU rendering. Record headless/visible mode and the machine with the result.

## Asset captures and measurements

Use the same coordinator and browser-code execution for these helpers:

| Runner `--check` | Engine | Example engine arguments |
| --- | --- | --- |
| `moments` | `scripts/moments.mjs` | `["shoot","--only","<id>","--out","<artifact-dir>"]` |
| `scenes` | `assets/scenes/_demo/shoot.mjs` | `["shoot","--only","<id>","--out","<artifact-dir>"]` |
| `effects` | `scripts/effects.mjs` | `["shot","--url","<local-url>","--out","<capture.png>"]` |
| `backgrounds` | `assets/backgrounds/check.mjs` | `["--palettes","<id>","--grounds","<id>","--json","<result.json>"]` |
| `posters` | `assets/objects/product-render/make-posters.mjs` | `["<absolute-spec.json>","--variants","three-quarter","--grounds","light"]` |
| `icons` | `scripts/icons.mjs` | `["measure"]` |

These engines use the configured browser too. Their rendering characteristics come from that browser and machine. The icon measurement command updates the kit's icon index; poster generation
writes beside the product spec. Use them when those maintained assets need regeneration,
and put project-specific specs in the project's copied kit. Other captures take an output
path. `--profile` is a scratch-path argument where accepted; the configured browser
profile always comes from the environment. For a long render, set coordinator `--timeout-ms`
and the engine's supported timeout to an appropriate bounded duration.

Where the environment mandates another browser route or lacks the execution/CDP operations
this adapter needs, use its required tools for applicable checks and report unavailable
automated coverage. Helpers follow the same routing and permission rules as the skill.

## Evidence

Record which page, viewport, interaction, and browser session produced each finding. Share only screenshots and measurements actually captured. Use the environment's required presentation tools when showing a result to the user.
