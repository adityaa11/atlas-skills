# Stack Context v2 heading guide

Assess the purpose of each heading against the Project Context and inspected
evidence. A filled heading does not prove its purpose is satisfied. Keep the
reader-facing record concise enough to support a stack decision; put detailed
evidence, claim states, and review history in the matching supporting record.

## `## Project Baseline and Decision Boundary`

Identify the exact Project Context revision, the relevant product journeys,
actors, external systems, and constraints, plus the scope of this stack
decision. Describe what is already established by the Project Context and
what is a stack-level interpretation. Do not rewrite its business workflows or
silently add product features. Verify that a supplied Project Context path
belongs to the validated artifact store and has a matching supporting record
linked through the context index.

## `## Technical Drivers and Required Guarantees`

Start from consequential product transitions and boundaries, then probe only
applicable technical failure or quality scenarios. Look for simultaneous
actions, repeated or out-of-order events, external failures, timeouts, partial
completion, access and trust boundaries, sensitive data and keys, persistent
notifications, auditability, recovery, support, and performance constraints.
These are prompts for discovery, not a mandatory technology catalog.

For each material driver, use a project-specific subheading and answer:

1. Which Project Context rule, workflow, or constraint is the source? If the
   driver is inferred, name the inference and its impact on selection.
2. What trigger or adverse condition could occur, and where in the journey?
3. What observable consequence would violate the project result?
4. What must remain true (the invariant or quality response)?
5. Which technical capability is needed, without choosing a product yet?
6. Is this driver blocking, a bounded evaluation, or safely deferred?

Use a concrete stimulus and expected response; add a measurable threshold
only when the project or inspected evidence supports one. Separate an event
delivery mechanism from a user-facing notification feature. For example,
replayed payment callbacks can justify idempotent processing; they do not by
themselves authorize a user notification inbox or its store. Do not turn a
plausible failure mode into a new business rule without user authority.

## `## Stack Decisions`

Group choices by the capabilities this project actually needs. For each
meaningful choice, link it to a driver above or an explicit Project Context
constraint. State the candidate's conceptual role, its selection status,
the smallest useful set of alternatives, reason for the choice, evidence,
compatibility limits, reversibility, and material cost or operational burden.
An inferred driver may support a recommendation, but an unconfirmed product
feature must not become a `selected` baseline dependency.

Distinguish an implementation mechanism from a product or provider. A required
guarantee may be clear while the mechanism remains experimental or deferred.
Do not choose a database schema, package version, endpoint, hosting topology,
or model configuration here unless the Project Context fixes it.

## `## Cross-Stack Behavior and Trade-offs`

Walk the selected pieces through the important end-to-end scenarios. Explain
where consistency must hold across storage, payments or other integrations,
background work, identity, audit, and operational monitoring when relevant.
Identify incompatible assumptions, single points of failure, and trade-offs
between correctness, complexity, latency, cost, and maintainability. A list of
individually attractive tools does not satisfy this heading. Keep discussion
at the capability and interaction level; leave interface and deployment
design to Implementation Context.

## `## Validation Scenarios and Residual Risks`

For each material guarantee, state a compact scenario that could disprove the
stack recommendation: trigger, expected observable result, and what evidence
would be collected. Simulate selected and experimental choices at a conceptual
level. Include concurrency, replay, timeout, security, or recovery cases only
when they are relevant to this project. Do not claim that a thought experiment
proves feasibility. Record residual risks, confidence limits, and the condition
that would require revisiting the selection. Do not invent numeric acceptance
targets.

## `## Deferred Decisions and Implementation Handoff`

Name each unresolved stack question, why it can wait or why it blocks
readiness, the evidence or authority needed, and its decision trigger. State
which selected capabilities Implementation Context may elaborate. Do not
handoff an unresolved guarantee as if it were already satisfied. Keep
implementation tasks, ticket sequencing, and concrete design out of this
document.

## Supporting record and completion check

The companion links to the exact reader-facing revision and records the source
Project Context pair, source-code commit, format, readiness, claim states,
source locators, alternatives, user decisions, and pending confirmations. The
index links the matching pair and agrees on format, status, and source commit.

Before marking `ready`, check that every selected technology maps to a source
need and technical driver; every material driver has a guarantee and a
selection, evaluation, or visible deferral; the selected pieces work together
under the important scenarios; every material guarantee has an observable
validation scenario; and no unresolved stack-level question blocks the next
context-aware action. A missing provider, package version, or detailed
architecture does not alone block readiness.
