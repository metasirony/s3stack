# The finish gate

A build is not finished while the checker still finds a FAIL it could fix. The gate lists
what is open and counts rounds, so the build iterates for real and still ends.
Read [verification.md](verification.md) for scope and [browser.md](browser.md) for execution.

## Arm and run

Arm locally, choosing the mode from the surface's purpose:

```bash
node <skill>/scripts/gate.mjs --start index.html --mode packaging
node <skill>/scripts/gate.mjs --start http://localhost:5173/ --mode interface
```

Then execute the gate through the managed runner with `--check gate` and engine arguments
`[]`. Packaging can add `--kind`, `--category` and `--primary` when arming. A built project
can name `dist/index.html --root dist`; rebuild before checking. The target must be a local
file or a dev-server URL on localhost, 127.0.0.1, [::1], *.localhost or *.test.

`--start` updates an open build without resetting its rounds. `--start --new` begins a new
build; `--rounds N` (default 3) is set then. The mode is stored with the build and reused by
later runs. Packaging's `start.mjs deal` also arms an otherwise unarmed folder.

## Coverage

- **Packaging:** consistency at 1440 and 390 (including the narrow-screen pass), layout at
  1440×900 and 390×844, copy lint and source integrity. The quick consistency run leaves
  some full interaction/motion checks to the browser review. Packaging's `hero-enter` and
  `moment-none` warnings count as gate failures.
- **Working interface:** common rendered checks at 1440, 390 and 320 plus source integrity.
  Coverage and remaining manual review appear in the report. Packaging checks are not
  applicable to this engine. See [verification.md](verification.md) for its exact scope.
- **Source integrity:** modified kit assets and code that changes the page to evade checking
  are reported. Keep project-specific UI in the project's own components and styles; maintain
  the kit separately. An unchanged bundled motion helper's automation detection can produce
  a `gaming-suspect` finding: inspect the source and explain it precisely if waived.

A gate verdict covers those checks. Review the actual task, interactions, visual result,
accessibility and relevant states as well.

## Findings and waivers

Fix confirmed failures and repeat the affected checks. A false positive can be waived in
`.taste-skill/waivers.json`:

```json
[{ "check": "one-section", "target": "section#visit", "reason": "the check counts the phone bar as part of the section" }]
```

A waiver covers one finding: name its check and a unique part of its location (3+ characters,
or the whole short location), with a reason of at least 12 characters. A broad target matching
several findings is ignored. Each copy hit is separate; a repeated-copy-device finding needs
its whole printed location. The gate lists every waiver for the delivery report. `kit-edited`
and `checker-gaming` cannot be waived; more than five waivers is itself a failure.

## Rounds and result

State lives under the project's `.taste-skill/`. A changed page, mode or waiver set starts
a round; rerunning unchanged input reuses the result. A quick run is an interim look and
never closes the build. At the final round, stop fixing and report the remaining findings.
A passed build or a final OPEN result renames `build.json` to `build.done.json`.

| Verdict | Meaning and next action |
| --- | --- |
| `GATE: PASS` | Automated checks pass; complete the visual/task review and report evidence. |
| `GATE: FAIL <n>` | Fix confirmed findings, then run again within the round limit. |
| `GATE: OPEN <n>` | Rounds exhausted; report open findings and waivers. |
| `GATE: QUICK <n>` | Interim look; run without `--quick` to finish. |
| `GATE: SETUP` | Arm a target the browser can open, then run. |
| `GATE: ERROR` | Checks could not complete; report the failure and coverage gap. |
| `GATE: OFF` | No active build was checked. |
| `GATE: DONE` | The user explicitly ended the build; report their decision and open findings. |

Only when the user asks to stop or ship as it is, `gate.mjs --done "<their words>"` records
that decision (12+ characters). Run the managed gate explicitly before delivery. Its browser
adapter closes run-owned tabs and leaves the shared agent browser and profile available.
