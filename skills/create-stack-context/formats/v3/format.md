# Stack Context format v3

Use this format for a new reader-facing
`.atlas/contexts/stack/stack-vN.md`.
`create-stack-context@v3` is the format version; `vN` in the filename is the
document revision. On refresh, resolve the latest registered format and
migrate an older artifact as a complete new revision. Never mix headings from
different formats in one revision.

```md
# Stack Context — <project name>

## Project Baseline and Decision Boundary

## Case Discovery Inventory

1. <a id="cd-01"></a>**CD-01 — <short title>** — <specific case discovered from Project Context>.
2. <a id="cd-02"></a>**CD-02 — <short title>** — <specific case discovered from Project Context>.

## Stack Inventory

| Stack | Stack Version | Case to Handle | Pros | Cons |
| --- | --- | --- | --- | --- |
| <named technology or method> | <verified version or N/A> | [CD-01 — <short title>](#cd-01) | <project-specific advantage> | <project-specific drawback> |

## Cross-Stack Behavior and Trade-offs

## Validation Scenarios and Residual Risks

## Deferred Decisions and Implementation Handoff
```

Keep these six top-level headings in order. `Case Discovery Inventory` must
precede `Stack Inventory`. Use consecutive IDs `CD-01`, `CD-02`, and so on,
without gaps. Each case states a concrete trigger and the outcome or guarantee
the project needs, with its Project Context source. Do not invent a product
feature from a technical risk.
Give each case a concise title and stable local anchor. Link every case
reference in `Case to Handle` to its anchor using the ID and title as link
text; expand ranges into individual links.

The `Stack Inventory` table uses exactly the five columns shown, in that
order. Put an actual named language, framework, runtime, database, service,
library, or method in `Stack`, such as `Next.js` or `Idempotency`. Give each
selected material stack component its own row. Do not replace the actual
technology with a category such as "web stack" or "server-side integration".
In `Case to Handle`, reference one or more existing `CD-XX` IDs; every row
must map to at least one case, and every material case must map to at least one
row or be explicitly unresolved in the handoff. `Pros` and `Cons` describe
consequences for the referenced cases, not generic marketing claims.

`Stack Version` records the researched version, supported release line, or
range that is actually recommended. For a versioned selected technology, do
not leave it blank or write an unsupported guess. Check authoritative release,
compatibility, support, and security or bug advisories before recommending a
version. If evidence does not support a safe exact version, write the verified
release line or `Unverified — <reason>` and mark the choice unresolved in the
handoff. For a versionless method such as `Idempotency`, write `N/A — method`.
Do not claim that absence of a found advisory proves absence of bugs.

Keep selection statuses, evidence links, claim states, version research date,
compatibility checks, advisory findings, alternatives, and decision history in
the matching supporting record. State any material experimental or deferred
choice clearly in the reader-facing handoff. The index links the current
matching Stack Context and supporting record and records the format, readiness,
and exact source-code commit.
