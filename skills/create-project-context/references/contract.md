# Project Context contract

This contract defines trace records, claim states, and readiness for Project
Context. The version selected through the registries defines the artifact
headings and their order. Project Context is a project request stated through
operational needs: why the change is needed, what product and working result
are requested, who uses it, what work and consequential decisions it must
support, what will be delivered, and how the result will be checked. It may name
an existing technology or integration when that fact changes the project
boundary or transition. It does not own architecture, stack selection,
implementation decomposition, backlogs, or tickets.
## Trace records and links

Write outcomes, requested capabilities, deliverables, and acceptance conditions
as ordinary language in their owning sections of `project-vN.md`. Do not put
Atlas trace codes such as `REQ-04 (DEL-01)`, `OUT-01`, or `SC-01` in the
reader-facing request. Assign stable `OUT-01`, `DEL-01`, `REQ-01`, and
`SC-01` IDs in the matching `supporting-project-vN.md` instead. Its trace
table points each ID to the corresponding statement or heading in the project
request and records its source or authority. Each `DEL` links to an `OUT`;
each `OUT` links to a plausible `DEL` or a recorded coverage gap; each
`REQ` links to the applicable `DEL` when known; and each `SC` links to an
`OUT` and relevant `REQ`. Track missing links in the supporting document
without inventing policy or placing placeholders in the request.

On refresh, retain existing IDs and links in the supporting document for
unchanged records. Give IDs to accepted unlabeled records and allocate new
numbers without renumbering or reusing retired IDs. If a record is split or
merged, explain the mapping there so downstream references remain
understandable. Do not change an existing user decision merely to make the
trace graph complete.

Project Context keeps `DEL`, `REQ`, and `SC` at the level needed to express the
project request. Preserve a source-stated rule, state transition, calculation,
eligibility condition, or exception when it changes the promised operational
behavior; it can be more specific than a capability label. Do not generate
field inventories, screens, records, or decision logic merely because a
generic product category suggests them. Implementation Context owns deliverable
decomposition; ticket creation owns executable acceptance criteria and proof
rows.

## Claim states

Use claim states instead of flattening all information into a single voice:

- `user-intent` — explicitly supplied target or decision;
- `observed` — directly verified current repository state;
- `documented` — supported by inspected project material;
- `inferred` — reasonable interpretation that still needs confirmation;
- `unknown` — material information is unavailable; and
- `conflicted` — credible sources disagree.

For consequential claims, record a compact source or evidence marker in the matching `supporting-project-vN.md`, keyed by stable ID or distinctive heading. Never cite a source that was not inspected. Keep observed current state and target intent separate in the request; keep conflicts, candidates, unresolved decisions, confirmation history, and readiness in the supporting document and review. External research can inform options, but it cannot authorize a project decision on the user's behalf. The reader-facing `project-vN.md` describes the requested project rather than the conversation that produced it. If a material fact is missing, do not fill its place with "not decided" or "to confirm" prose in `project-vN.md`.

The supporting document must link to its specific `project-vN.md` and remain a
usable review record. It distinguishes user decisions from assistant proposals,
records meaningful probing and the evidence or finding it produced, and lists
the focused confirmations still needed with their impact. Preserve decision
history on refresh without turning every chat message into a new entry.

## Readiness states

- `draft` — the project model is not yet coherent enough to review.
- `needs-review` — useful content exists, but a material question, conflict, missing authority, missing boundary, or trace gap blocks confidence.
- `ready` — the project is defined, bounded, governed, and evaluable; remaining unknowns are explicitly classified as non-blocking or deferred.
- `stale` — a material change has invalidated the recorded project model.

## Minimum readiness test

The Project Context is sufficient when all of these are true:

- project identity, rationale, and intended outcomes are understandable;
- the document reads as a coherent operational request rather than a survey of
  possible features or a list of unanswered project-management questions;
- the end-product vision covers the main actors, start-to-finish interaction, and consequential boundaries or exceptions;
- deliverables, scope, and non-goals are distinguishable, and material outcome coverage gaps are resolved or explicitly classified;
- user responsibilities and permissions are clear where they affect the
  requested work; project decision authority is stated only where established
  or material to a specific blocking decision;
- source-supported product rules, constraints, dependencies, and boundaries
  that change the requested work are visible;
- current state and target intent are not confused;
- project success can be observed and is linked to intended outcomes; and
- no unresolved project-level question blocks a usable interpretation of the
  request or its acceptance basis.

The number of pages, filled headings, technical decisions, or enumerated
unknowns is not a readiness measure. An unstated budget, stack, sponsor,
integration, or detailed module policy does not by itself block readiness. A
formally complete outline with an unresolved decision that changes the
requested operational result is still `needs-review`.

Readiness is metadata in the index and supporting document, not a paragraph or status
banner in the request. A document can be a useful project request while its
supporting document still records a blocking gap.
