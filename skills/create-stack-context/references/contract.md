# Stack Context contract

This contract defines the semantic boundary and readiness test for a Stack
Context. It is a decision aid, not a mandatory heading layout.

## What Stack Context owns

Stack Context is the project-level record of which technologies are selected
for later implementation and why. It first surfaces the technical failure and
quality scenarios implied by the Project Context, then translates their
required guarantees into stack decisions without expanding into
implementation design.

The reader-facing record first inventories discovered cases as consecutive
`CD-XX` items, then lists selected named technologies or material methods in
a compact Stack Overview and maps them to cases in Case Handling. Each selected versioned technology needs a
researched version or supported release line, with compatibility and critical
advisory evidence in the supporting record. Required capabilities are reasons
for choices, not substitutes for choices. An undecided material role needs a
specific reason that could change the choice.

Named candidates that still require manual proof belong in Manual Validation
Candidates, outside the selected overview. Record each candidate's role,
version evidence or explicit uncertainty, observable proof gate, and the
Project Context cases it must satisfy. Keep it `experimental` until evidence
and the user's constraints justify a new selection decision.

It may define:

- project-specific technical drivers and the invariants or quality responses
  they require;
- stack layers or capability groups;
- selected technologies and their intended conceptual roles;
- experimental candidates and their evaluation purpose;
- deferred and excluded options;
- rationale, alternatives, trade-offs, and decision risks;
- compatibility and non-functional considerations;
- a bounded implementation simulation;
- observable validation scenarios and residual risks; and
- unresolved decisions that Implementation Context must revisit.

It must not define:

- source-code structure or package boundaries;
- concrete APIs, database schemas, deployment topology, or infrastructure
  manifests;
- exact implementation tasks or delivery sequencing;
- detailed configuration or version pinning without explicit evidence; or
- requirements that are not grounded in the Project Context.

## Decision record

Each meaningful choice should be understandable through this mapping:

```text
Project rule or constraint
  -> failure or quality scenario
  -> required guarantee and capability
  -> candidate options
  -> selected status
  -> conceptual role
  -> rationale and evidence
  -> cross-stack consequences
  -> validation scenario, trade-offs, and residual uncertainty
```

Use a compact evidence marker for consequential claims. Never cite a source
that was not inspected. A technology may be selected while a version or
specific implementation pattern remains deferred.

Treat inferred technical risks as analysis, not as new approved product
requirements. A replayed external event may justify idempotent processing;
it does not by itself establish a user-facing notification feature.

## Source-to-case coverage

The matching supporting record contains a coverage ledger bound to the exact
Project Context revision and its supporting record. Each row names a material
source by stable `OUT`/`REQ`/`SC` ID or precise document location, states the
source rule or boundary, and records one disposition: linked `CD-XX` IDs,
`no material stack case` with a reason, or `unresolved` with its decision and
readiness impact. Use `DEL` and scope information to bound the inventory.
Keep distinct sources traceable even when they share a case. Do not turn every
Project Context statement into a case or treat an inferred failure mode as a
new approved product requirement.

For account-bearing projects, probe authentication by default. If the Project
Context does not specify its stack boundary or technology, record that gap in
the supporting source-to-case ledger and ask whether account identity and
session authority should be tied to a platform auth service or independent
of it. Database or hosting selection alone does not settle this boundary.
For a tied choice, probe platform auth services and represent the selected
service in Stack Overview and its case contribution in Case Handling. For an independent choice, ask whether to use
an existing open-source library or a custom method built from scratch, then
represent the selected library or method in Stack Overview and Case Handling. Record
sources, decision status, trade-offs, and unresolved answers in the
supporting record. Keep authentication cases distinct from authorization
cases when their guarantees and validation outcomes differ.

Coverage is checked in both directions: every material source has a
disposition, and every discovered case has a source, required guarantee,
stack handling or explicit unresolved decision, and observable validation.
An independent second pass over workflows, exceptions, transitions, and
external boundaries should identify omissions before readiness is assigned.
This is bounded coverage of the recorded Project Context, not proof that all
possible real-world failures have been found.

## Selection statuses

- `selected` - chosen as the current project baseline for later implementation.
- `experimental` - allowed for bounded evaluation, not a baseline dependency.
- `deferred` - relevant option or decision intentionally postponed.
- `excluded` - not allowed for the current baseline, with a reason when the
  exclusion is material.

## Claim states

- `user-intent` - explicitly requested or decided by the user;
- `observed` - verified in the repository or environment;
- `documented` - supported by inspected project material or authoritative
  documentation;
- `inferred` - a reasonable interpretation that still needs confirmation;
- `unknown` - material information is unavailable; and
- `conflicted` - credible sources disagree.

Keep claim state separate from selection status. For example, a technology can
be `selected` by explicit user intent while its performance claim remains
`unknown`.

## Readiness states

- `draft` - candidate choices are not coherent enough to review;
- `needs-review` - useful choices exist, but a material constraint, conflict,
  or authority question can change the selection;
- `ready` - the stack is selected at the intended level, rationale and
  trade-offs are visible, and remaining unknowns are non-blocking or clearly
  deferred; and
- `stale` - a material change in Project Context or project constraints
  invalidates the recorded stack.

Require a researched version or supported release line for each selected
versioned technology before marking Stack Context `ready`; exact patch pins
may remain for implementation when the verified line is sufficient. Do not
require implementation details or complete architecture. The implementation
team must be able to see what is selected, why, which versions were checked,
and what remains undecided.

## Minimum readiness test

The Stack Context is sufficient when:

- every selected technology maps to a Project Context need and, where
  applicable, a surfaced technical driver;
- the source-to-case ledger covers every material Project Context source on
  the recorded revision, with no unclassified source or blocking gap;
- case IDs are consecutive and every material case has one Case Handling row
  linked to Case Discovery and mapped to a Stack Overview row or an explicit
  unresolved decision;
- every selected versioned technology has a researched version or supported
  release line, plus a recorded compatibility and critical advisory check;
- every material driver has a required guarantee and a selection, bounded
  evaluation, or visible deferral;
- important capability gaps have a status rather than being silently ignored;
- each candidate that requires a manual run has a visible proof gate, and
  unresolved open-source/platform, cost-tier, or development/production
  environment preferences are recorded with their readiness impact;
- selected and experimental technologies are distinguishable;
- the selected pieces work together across material boundaries;
- the simulation and validation scenarios explain expected future use and
  observable results without becoming an implementation plan;
- material trade-offs and alternatives are visible;
- compatibility, licensing, support, or operational risks are recorded when
  relevant; and
- no unresolved stack-level question blocks the next context-aware action.

