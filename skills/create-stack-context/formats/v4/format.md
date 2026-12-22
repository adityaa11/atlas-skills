# Stack Context format v4

Use this format for a new reader-facing
`.atlas/contexts/stack/stack-vN.md`.
`create-stack-context@v4` is the format version; `vN` in the filename is the
document revision. On refresh, migrate an older format as a complete new
revision and preserve its previous pair.

```md
# Stack Context — <project name>

## Project Baseline and Decision Boundary

## Case Discovery Inventory

### CD-01 <short title>

<trigger, outcome, source>.

## Stack Overview

| Stack | Stack Version | Peran |
| --- | --- | --- |
| **Example** | <verified version or N/A> | <conceptual role> |

## Case Handling

| Case | Stack dan cara menangani | Kelebihan untuk case | Batas atau risiko |
| --- | --- | --- | --- |
| [CD-01 — <short title>](#cd-01-short-title) | [Example](#stack-overview) <specific contribution> | <case-specific benefit> | <case-specific limitation> |

## Cross-Stack Behavior and Trade-offs

## Validation Scenarios and Residual Risks

## Deferred Decisions and Implementation Handoff
```

Keep these seven top-level headings in order. The overview lists every
selected named technology and material method once, with version and role.
It answers which stack is in the baseline without repeating a long case list
in any overview cell. Keep experimental or deferred candidates distinguishable
in the handoff and supporting record; do not imply they are selected.
Leave a blank line before every `##` and `###` heading, including between a
case description and the next case heading or top-level section.

Give each `CD-XX` a concise title in a Markdown heading. Case Handling has
one row per material case, including an explicitly unresolved case when no
stack has been chosen. Link the complete case label to Case Discovery. Link
each named stack or method in Case Handling to the Stack Overview heading.
Explain what each linked component contributes, then state the case-specific
advantage and limitation or risk. Avoid generic product marketing. Expand
case ranges into individual links. Validation scenarios should refer to
their case using the case heading fragment. Do not use raw HTML anchors in
tables or case headings; renderers may display them as text.

Use actual named technologies or material methods in Stack Overview. For a
versioned selected technology, record a researched version or supported
release line and verify compatibility and relevant critical advisories. If
evidence does not support a safe version, write `Unverified — <reason>` and
carry the uncertainty into the handoff. For a versionless method, write
`N/A — method`. Record evidence, dates, claim states, selection statuses,
alternatives, and the source-to-case ledger in the matching supporting record.
The context index links the current pair and records format, readiness, and
exact source-code commit.
