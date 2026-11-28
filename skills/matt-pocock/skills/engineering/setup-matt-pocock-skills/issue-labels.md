# Issue Labels

All issues use the same workflow vocabulary, whether created by Wayfinder or
adopted from another session. This file maps workflow types to tracker labels;
behavior and completion rules live in Wayfinder, not in this mapping.

| Workflow type | Label in our tracker | Meaning |
| --- | --- | --- |
| map | wayfinder:map | Index of a substantial effort |
| research | wayfinder:research | Investigate facts needed for the work |
| prototype | wayfinder:prototype | Make an artifact to test a design question |
| grilling | wayfinder:grilling | Settle consequential choices with the human |
| task | wayfinder:task | Perform a practical action that unblocks other work |
| implementation | wayfinder:implementation | Deliver a new feature or agreed change |
| bug | wayfinder:bug | Repair existing behavior or concrete review findings |

Use one workflow type per issue; the map uses map instead of a child type.
Edit the tracker-label column to reuse the repo's preferred names. Unrelated
project labels may coexist.

Open/closed state, claims, dependencies, and linked worker/PR progress describe
the lifecycle. Record an actual human or access blocker on the issue. Closing
as not planned or duplicate includes the reason and a replacement link where
relevant. A closed prerequisite still needs a suitable outcome to unblock work.
