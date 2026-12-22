# Stack Context format v1

This format defines the reader-facing `.atlas/contexts/stack/stack-vN.md`. The
document revision `vN` is independent of the format version
`create-stack-context@v1`.

```md
# Stack Context — <project name>

## Project and Decision Scope

## Stack Decisions

### <capability or stack layer>

## Cross-Stack Fit and Trade-offs

## Implementation Simulation

## Deferred Decisions and Handoff
```

Use the capability headings needed by the project, not a universal list of
technologies. For each consequential choice, identify its Project Context need,
selection status (`selected`, `experimental`, `deferred`, or `excluded`),
conceptual role, rationale, meaningful alternative, and trade-off. The
simulation describes the capability, validation evidence, and likely replacement
point without specifying files, APIs, tasks, or deployment steps.

Keep sources, claim states, user decisions and confirmations, unresolved
questions, readiness, format version, and exact source-code commit in the
matching `.atlas/contexts/stack/supporting-stack-vN.md`. That companion starts with a
relative link to `stack-vN.md` and identifies the exact Project Context
revision used, including its path. The reader-facing
Stack Context should stand alone as a technology decision record; it should
not contain chat history or drafting commentary.

The `.atlas/contexts/index.md` links the current matching Stack
Context pair and records `create-stack-context@v1`, readiness status, and
source-code commit. Preserve previous revision links when a new revision is
created. Existing `stack.md` files remain legacy records until an explicit
migration; inspect their structure and preserve their decision history.
