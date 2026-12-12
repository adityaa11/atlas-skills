# Project Context Format v1 heading guide

This guide tells the [skill](../../SKILL.md) what to write under the
nine headings selected in [Format v1](format.md). The Atlas headings
are an interoperability choice, not an external standard's outline.

## Generation rules

Keep the headings in the Format v1 order. Use supported, project-specific
content, scaled to complexity. A short project may need only a few sentences
per section. Add `###` subsections for a material domain or transition;
never add generic filler. All nine headings appear and are assessed, but a
section does not need a positive item when a supported check finds none.
Distinguish that finding from an unexamined gap. A missing material fact
remains `unknown` or `to-confirm`, with an effect on readiness. A genuinely
irrelevant section briefly says why it does not apply.

When a purpose is not yet satisfied, use the description and check to develop
a supported candidate statement or focused options for the user. In a
provisional artifact, label this material as suggested or inferred and keep
it separate from accepted `OUT`, `DEL`, `REQ`, and `SC` records. The interactive
review should explain the proposal's evidence and the decision needed, rather
than only naming the missing field.

| V1 heading | Definition | Purpose and check |
| --- | --- | --- |
| `## Project overview and rationale` | Concise account of the intended product, main actors, significant interactions and operating setting, the present problem or opportunity, and why the project is needed. For an existing system, include the relevant current baseline and transition. | Give the reader **what and why** together before objectives. Require `### End-product vision`: describe the complete intended user-visible experience across the main actors, from entry to meaningful finish, including consequential boundaries and exceptions. Link relevant `OUT` and `DEL` records without creating another requirements or deliverables list. Use other `###` subsections only when useful. |
| `## Objectives and expected benefits` | Accepted `OUT` records describing intended changes, and the value expected from them. | Show what changes for users or the organization and why it matters. Do not confuse an outcome with a deliverable or invent a quantitative target. |
| `## Scope and deliverables` | High-level `DEL` outputs, inclusions, exclusions, non-goals, and affected boundary. | Make the promise and its limit clear. Each accepted `DEL` should support an `OUT`; do not decompose it into tickets or implementation packages. |
| `## Stakeholders and decision authority` | Users, sponsor, maintainer, approver, contributors, and accountable decision owners where supported. | Show who is affected, who supplies evidence, and who may resolve a conflict or approve scope. Do not infer approval from authorship. |
| `## High-level product requirements` | Accepted, consequential product behaviors or invariants as `REQ` items with source/authority and relevant `DEL`. | Preserve rules that later design must satisfy. Use implementation-free statements where possible; detailed specifications and solution choices belong later. |
| `## Project success criteria` | Observable `SC` conditions linked to `OUT` and relevant `REQ`. | State how the project result will be judged. Separate project success from ticket acceptance, test commands, or deliverable counts. |
| `## Assumptions and constraints` | Unverified premises and known imposed limits on the project or solution, typed distinctly. | Show what is believed and must be validated versus what is fixed. Put external prerequisites under Risks and dependencies. |
| `## Risks, dependencies, and open decisions` | Possible adverse events, external prerequisites, active issues when relevant, and unresolved choices with owner or trigger. | Expose what may block or change the project. Do not silently treat a deferred choice as an accepted requirement. |
| `## Evidence and status` | Inspected source index, compact claim-state markers, conflicts, source baseline, readiness, drift triggers, and the next review focus when the draft needs user input. | Let downstream skills tell what is supported and current, and let a later Project Context session resume from the outstanding focus. Keep substantive claims in their owning sections; do not cite sources not inspected. |

## Cross-section checks

1. Overview explains the intended product and need; its `### End-product vision`
   covers the main actors, start-to-finish interaction, and consequential
   boundaries or exceptions. Objectives names intended
   change and value; Scope names
   bounded outputs; Success criteria judges the result. Link records rather
   than repeat claims.
2. Describe the current baseline once in the overview. Use a focused
   `### Current state and transition` only if the preservation or migration
   boundary needs detail.
3. Each material `OUT` has a plausible `DEL` or a visible gap. Each accepted
   `DEL` supports an `OUT`. Each `SC` judges an `OUT`. Each `REQ` has a
   source/authority and applicable `DEL` when known. Stable IDs are Atlas
   conventions, not source-template fields.
4. A filled outline is not `ready` if a material product boundary, authority,
   expected result, or success test is missing.
