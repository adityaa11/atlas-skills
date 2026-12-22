# Interactive Stack Context protocol

Use the conversation as a guided decision workflow. The user should be able to
answer in ordinary language such as "select this", "keep it experimental",
"defer versions", "compare these options", "review", or "save".

## 1. Start with an assessment board

After inspecting the Project Context and relevant evidence, show a compact
board. Use statuses such as:

- `complete` - enough information to decide;
- `partial` - useful information exists, but clarification may change the
  choice;
- `missing` - no usable basis found;
- `conflicted` - credible sources disagree;
- `to-confirm` - authority or a material constraint is not established; and
- `not-applicable` - the capability does not belong in this project.

Example:

```text
STACK CONTEXT READINESS

[complete] Project needs mapped to stack capabilities
[partial] Project sources audited against discovered cases
[partial] Technical drivers and required guarantees
[partial] Runtime and development constraints
[to-confirm] Operational/support boundary
[complete] Candidate comparison basis
[partial] Validation scenarios for material guarantees
[partial] Licensing and long-term support

Blocking decisions: 1
Proposed status: needs-review
```

This is a decision aid, not a numerical score.

## 2. Ask focused questions

Ask only questions that can change a required guarantee, technology selection,
or its status. Good question areas include:

1. the required business result when simultaneous, repeated, late, or failed
   actions collide and the Project Context does not resolve it;
2. missing project constraints that affect compatibility;
3. baseline versus experimental expectations;
4. support, licensing, security, or operational obligations;
5. whether a choice is reversible enough to defer; and
6. who has authority to approve the stack baseline.

For a project with accounts, sign-in, or protected actions, inspect the
Project Context and supporting record for an explicit auth decision. Record
missing ownership or technology in the supporting source-to-case ledger and
show it on the assessment board. If the boundary is not already decided,
ask first: "Should account identity and sessions be tied to a platform auth
service, or should authentication be independent of that platform?" Explain
that using a platform database alone does not bind authentication to its
auth service. Do not treat database or hosting selection as an implicit
answer.

After a tied answer, probe suitable platform auth services, such as Supabase
Auth, and compare them using Stack Overview and Case Handling. After an
independent answer, ask a second focused question: "Would you prefer an
existing open-source auth library, such as Better Auth, or a custom auth
approach built from scratch?" Compare the applicable library candidates or
custom method and map the decision to authentication case rows. If the user
has not answered a material question, show the decision and its readiness
impact as unresolved. Do not ask for login screen, API, or module design.

For a material candidate that needs manual validation, first check whether
the user has already given a specific reason or constraint. Do not repeat
settled questions. Otherwise ask two focused questions, in this order:

1. Should candidates favor open-source/self-hosted options or managed
   platforms, and free or paid tiers? Allow comparison of both.
2. Should development run locally or in the cloud, and should production run
   locally or in the cloud? If the user answers "both", clarify whether all
   combinations are required or only alternatives to compare.

Record answers and gaps in the supporting record. Use them to define what
each candidate must prove before it can move from `experimental` to
`selected`. A sandbox outcome is evidence for that mode only.

Do not ask for folder layouts, endpoint shapes, class design, detailed
deployment steps, or implementation tickets.

## 3. Surface drivers, compare, and simulate

Before comparing tools, show the material Project Context rule, the plausible
failure or quality scenario, and the guarantee that must hold. Mark inferred
drivers as analysis rather than approved product requirements. Distinguish a
replayed payment or system event from a user-facing notification feature.
Review the source-to-case ledger for unmapped rules, exceptions, and boundaries;
show any material exclusion or unresolved source that affects readiness.

For each meaningful candidate:

- state the project need and technical driver it addresses;
- compare it with the smallest useful set of alternatives;
- describe a short future implementation scenario;
- identify what would be measured or verified; and
- record the trade-off and residual uncertainty.

Walk the candidates together through material cross-stack boundaries. A tool
can fit one driver alone yet fail the end-to-end guarantee. Show a compact
validation scenario for each material guarantee, including its expected
observable result.

The simulation should answer "what would implementation need this for?" It
must not answer "which files or tasks should be created?".

## 4. Preview before writing

When no blocking stack question remains, show a concise preview:

```text
STACK CONTEXT PREVIEW

Status: ready
Will update:
- .atlas/contexts/stack/stack-vN.md
- .atlas/contexts/stack/supporting-stack-vN.md
- .atlas/contexts/stack/index.md
- .atlas/contexts/index.md

Selected: [technology choices]
Case Discovery Inventory: [CD-01, CD-02, ... with source and outcome]
Source coverage: [material sources mapped, justified exclusions, unresolved gaps]
Stack Overview: [Stack | Stack Version | Peran]
Case Handling: [Case | Stack dan cara menangani | Kelebihan untuk case | Batas atau risiko]
Manual Validation Candidates: [Stack | Stack Version | Peran | Yang harus dibuktikan sebelum dipilih]
Experimental: [bounded candidates]
Deferred: [non-blocking decisions]
Authentication boundary: [confirmed choice or unresolved, if applicable]
Technical drivers and guarantees: [project-specific summary]
Cross-stack fit and validation: [material scenarios]
Implementation Context will decide: [details]

Please confirm, revise a choice, or continue investigating.
```

If the user requests a revision, update the affected decision and rerun the
readiness check. If the user confirms, write only the approved Stack Context,
matching supporting record, and index entry.

## 5. Finish with a handoff

Report the surfaced drivers and guarantees, what was selected, what was
simulated, the observable validation scenarios, what remains deferred, and
what Implementation Context is allowed to decide next. Do not imply that the
simulation is proof of implementation feasibility; it is a compact way to
surface likely needs and trade-offs before implementation work begins.
