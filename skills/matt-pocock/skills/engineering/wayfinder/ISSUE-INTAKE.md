# Create or adopt a request

Use one intake for Wayfinder's own issues, incoming requests, and work discovered
in another session. Read existing decisions first; a sufficient brief can proceed
without another interview.

1. **Read the request and sources.** Read the issue body and relevant comments,
   reports, labels, and linked work. Inspect the relevant code and evidence.
2. **Find prior work.** Search by intended behavior as well as wording. Check for
   an existing issue, active worker, PR, or implementation. Read the reasons on
   relevant rejected or superseded issues. Link and reuse existing work; don't
   assign the same outcome twice.
3. **Verify consequential claims.** For a bug, attempt the reproduction or inspect
   the concrete review evidence. Distinguish reproduced, supported but not yet
   reproduced, and insufficient information. An agent can own further diagnosis;
   missing reproduction does not automatically mean asking the user. For a named
   PR, inspect its diff and actual status before deciding what remains.
4. **Choose the next useful work.** Use the types in
   [Ticket Types](SKILL.md#ticket-types). Keep an existing issue's identity when
   the requested outcome is unchanged. A standalone bug or implementation needs
   no parent map. A blocker does not change a delivery ticket's type; create a
   separate question only when it merits its own outcome. Use grilling only for
   human decisions, research for facts, and
   a prototype when a concrete artifact is needed to decide.
5. **Record enough to act.** Questions hold their question; practical tasks hold
   their action and completion condition; delivery work uses
   [ISSUE-BRIEF.md](ISSUE-BRIEF.md). Record actual blockers and dependencies.
   If nothing remains to do, close with the evidence or reason; distinguish
   completed, duplicate, and not planned. Keep rejection reasons with the issue.

Review findings on an active implementation PR normally stay in its review loop.
A separate bug issue is appropriate for a distinct follow-up outcome; link the
source PR and findings, and make clear which work remains there.
