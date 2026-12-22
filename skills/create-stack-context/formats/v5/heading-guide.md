# Stack Context v5 heading guide

Keep the reader-facing record concise. Put detailed evidence, status, and
decision history in its matching supporting record.

## `## Project Baseline and Decision Boundary`

Identify the exact Project Context revision, product journeys, material
constraints, and the stack decision boundary. Do not add product rules.

## `## Case Discovery Inventory`

List consequential cases before stack choices. Use consecutive `CD-XX` IDs
and short titles in Markdown `### CD-XX Title` headings. Each case states a concrete trigger,
required outcome, Project Context source, and whether a failure mode is an
inference. Split cases with different outcomes. Leave a blank line before
every case heading, including after the preceding case description, so the
viewer separates cases clearly.

## `## Stack Overview`

Use exactly `Stack | Stack Version | Peran`. List each selected language,
framework, runtime, database, library, service, or material method once.
Describe its conceptual role in one short phrase. Do not put case IDs,
case-specific pros and cons, or long explanations in this table. Use a
researched version or supported line for versioned selected technologies;
`N/A — method` is for versionless methods. Use plain Markdown text in table
cells; raw HTML anchors may appear literally in the document viewer.

## `## Case Handling`

Use exactly `Case | Stack dan cara menangani | Kelebihan untuk case | Batas
atau risiko`. Give each material case one row. Link the case title to its
Case Discovery heading. Link every stack or method named in the handling cell
to the Stack Overview heading. Name each component's contribution, then
explain the combined advantage and limitation for that case. This table is
the case-specific rationale for the overview choices. Keep the cell readable
and avoid repeating the full Case Discovery text. Mark a case unresolved
explicitly if no stack has been selected for it.

## `## Manual Validation Candidates`

Use exactly `Stack | Stack Version | Peran | Yang harus dibuktikan sebelum
dipilih`. List only named candidates whose fit depends on a manual test or
provider-specific confirmation. State what each test must demonstrate, the
observable acceptance result, and evidence to retain. Keep candidate status
`experimental` until the proof and relevant user constraints are resolved.
Compare candidates against the same project cases, but do not claim a local
simulator proves a production gateway. Record verified release information
or `Unverified — <reason>`; never invent a service version. Link case IDs to
Case Discovery and candidate names to supporting evidence when useful.

## `## Cross-Stack Behavior and Trade-offs`

Explain important interactions across storage, external services,
background work, identity, and audit boundaries. Link references to the
selected stack rows and material cases when the link helps navigation.

## `## Validation Scenarios and Residual Risks`

For each material case, give a compact observable scenario with trigger,
expected result, and evidence. Link its case label to the Case Discovery heading. Do not
claim a thought experiment proves implementation fit.

## `## Deferred Decisions and Implementation Handoff`

Name unresolved stack choices, evidence or authority needed, readiness
impact, and what Implementation Context may elaborate. Link stack and case
references when they point to records in this document.

## Supporting record and completion check

Keep a source-to-case ledger bound to the exact Project Context revision.
Each material source has a `CD-XX`, justified `no material stack case`, or
`unresolved` disposition. Verify both directions: every case has a source,
one Case Handling row, an observable validation scenario, and a selected
stack mapping or explicit unresolved decision; every selected Stack Overview
row participates in at least one Case Handling row. Every manual candidate
has a concrete proof gate and remains outside the selected overview. Check all links
and links, version research, cross-stack compatibility, and readiness before
writing the context index.
