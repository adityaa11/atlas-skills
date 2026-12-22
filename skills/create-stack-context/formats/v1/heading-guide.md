# Stack Context v1 heading guide

Use these headings as an assessment tool. A populated heading is not evidence
that its purpose has been met.

## `## Project and Decision Scope`

Identify the exact Project Context revision being translated, the product
needs and constraints that materially affect the stack, and the boundary of
the present stack decision. Summarize without rewriting the project request.

## `## Stack Decisions`

Group choices by actual project capability or stack layer. For each meaningful
choice, state the technology or bounded category, its selection status,
conceptual role, Project Context need, rationale, and a relevant alternative.
Do not promote an inferred preference into a settled baseline.

## `## Cross-Stack Fit and Trade-offs`

Check the selected pieces together against integration, data flow, operations,
security, privacy, licensing, support, and maintainability only where relevant.
State material risks and the evidence that would resolve them.

## `## Implementation Simulation`

For selected and experimental choices, describe a short future use scenario,
what the implementation would need at a conceptual level, how the choice could
be validated, and where it might be replaced. Keep this distinct from an
implementation plan.

## `## Deferred Decisions and Handoff`

Name the non-blocking stack questions, why they can wait, their decision
triggers, and what Implementation Context may decide. A blocking question keeps
the supporting record and index at `needs-review`.

## Supporting record and index

The matching supporting record links back to the exact `stack-vN.md` and
records the exact Project Context path and revision, sources and claim states,
choice history, approval or confirmation state, readiness, selected format,
and source-code commit. The index must link the matching pair and agree on
format, status, and source commit. Keep revision history discoverable.
