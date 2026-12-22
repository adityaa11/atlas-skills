# Stack Context format v2

Use this format for a new reader-facing
`.atlas/contexts/stack/stack-vN.md`.
`create-stack-context@v2` is the historical format version; `vN` in the
artifact filename is its document revision. New and refreshed Stack Contexts
use the latest format resolved by the skill. Preserve this specification only
to interpret historical v2 artifacts.

```md
# Stack Context — <project name>

## Project Baseline and Decision Boundary

## Technical Drivers and Required Guarantees

### <project-specific failure or quality scenario>

## Stack Decisions

### <capability or stack layer>

## Cross-Stack Behavior and Trade-offs

## Validation Scenarios and Residual Risks

## Deferred Decisions and Implementation Handoff
```

Keep these six top-level headings in order. Add only scenario and capability
subheadings supported by this project. Use the
[heading guide](heading-guide.md) to assess each heading's purpose, not merely
its presence. The document must let a reader follow this chain:

```text
Project Context rule or constraint
  -> failure or quality scenario
  -> required guarantee and capability
  -> compared stack options and selection status
  -> cross-stack consequence
  -> observable validation and residual risk
```

The technical-driver section may identify a consequential inferred risk, but
must distinguish it from an approved product requirement. Describe the
scenario, consequence, required guarantee, and capability without prescribing
files, APIs, schemas, deployment topology, or task steps. A stack decision
must point back to at least one driver or explicit Project Context constraint.
Relevant drivers must receive a decision or a visible blocking/deferred status.
Do not add a component solely because it is common in similar systems.

For each meaningful stack choice, state the technology or bounded technology
category, its conceptual role, `selected`/`experimental`/`deferred`/`excluded`
status, rationale, relevant alternative, material trade-off, and evidence or
uncertainty. Simulate how selected and experimental choices would support a
project scenario; the validation section names the observable result that
would test that fit. A pattern such as idempotent processing or transactional
event publication is a candidate mechanism when the scenario warrants it,
not a universal required component.

Keep source locations, claim states, decision and review history, pending
confirmations, readiness, format version, and exact source-code commit in the
matching `.atlas/contexts/stack/supporting-stack-vN.md`. It begins with a relative
link to its exact `stack-vN.md` and identifies the exact Project Context path,
revision. The reader-facing Stack Context names
that Project Context baseline and states decisions directly; it must not carry
chat history or drafting notes.

The `.atlas/contexts/index.md` links the current matching Stack
Context pair and records `create-stack-context@v2`, readiness, and source-code
commit. Preserve previous revision links. Treat an existing `stack.md` as a
legacy artifact until an explicit migration.
