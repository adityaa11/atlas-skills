# Stack Context v3 heading guide

Assess the purpose of each heading, not just its presence. Keep the
reader-facing document concise; put detailed research and review history in
the supporting record.

## `## Project Baseline and Decision Boundary`

Identify the exact Project Context revision, the product journeys and
constraints that affect stack selection, and the decision boundary. Do not
rewrite business workflows or add unapproved requirements.

## `## Case Discovery Inventory`

List the consequential cases found in the Project Context before selecting
tools. Number them `CD-01`, `CD-02`, ... in order. Each item identifies the
specific event or condition, the outcome that must hold, and a Project Context
source. A case can concern concurrency, replay, timeout, partial external
success, access, recovery, auditability, performance, or another relevant
quality or failure condition. Distinguish documented behavior from inferred
technical risk. Split cases when different outcomes need different handling;
avoid a generic checklist.

Give each case a short, descriptive title beside its ID and a stable local
anchor, such as `1. <a id="cd-01"></a>**CD-01 — Alokasi stok terakhir** — ...`.
Keep the ID stable when only its title or wording is clarified.

Example: `1. <a id="cd-01"></a>**CD-01 — Alokasi stok terakhir** — Dua pengguna menyelesaikan pembayaran untuk stok
terakhir secara bersamaan; alokasi tidak boleh membuat stok negatif (Project
Context, Pengajuan Paket dan Reservasi).`

## `## Stack Inventory`

Use exactly `Stack | Stack Version | Case to Handle | Pros | Cons`. Each row
names a concrete technology or method. A technology is selected to handle the
referenced `CD-XX` cases, and the pros and cons explain its fit for those
cases. Include methods such as `Idempotency` when they are material, and use
`N/A — method` for their version. List material chosen products separately so
the language, framework, runtime, database, and integrations are visible.
Render every case reference as a local link with the same short title, for
example `[CD-01 — Alokasi stok terakhir](#cd-01)`. Expand ID ranges into
individual links so every case can be opened directly. Use `<br>` between
multiple links in a table cell when that makes the mapping easier to scan.

Research a proposed technology's current release and support status,
compatibility with the other selected components, and relevant critical known
bugs or security advisories for the proposed version. Prefer official release
notes, compatibility matrices, support policies, and security advisories.
Record the checked sources and date in the supporting record. Use a version
or supported release line justified by that evidence. If a check cannot be
completed, write `Unverified — <reason>` in `Stack Version`, explain the risk
in `Cons`, and carry the decision into the handoff. Do not present an
experimental candidate as part of the selected baseline.

Check referential integrity: each `Case to Handle` ID exists, each material
case is handled or visibly unresolved, and no selected row lacks a case.

## `## Cross-Stack Behavior and Trade-offs`

Walk the selected components and methods through the important cases. Explain
compatibility and where guarantees cross storage, external services,
background work, identity, and audit boundaries. Identify conflicting
assumptions and material operational costs. Leave detailed architecture and
deployment design to Implementation Context.

## `## Validation Scenarios and Residual Risks`

For each material case, give a compact observable scenario that could disprove
the recommendation. State the trigger, expected result, and evidence to
collect. Do not claim that a thought experiment proves implementation fit.

## `## Deferred Decisions and Implementation Handoff`

Name unresolved stack and version choices, why they remain open, what evidence
or authority will settle them, and whether they block readiness. Explain what
Implementation Context may elaborate. Do not hand off an unresolved guarantee
as if it were satisfied.

## Supporting record and completion check

The supporting record links the exact reader-facing revision and records the
Project Context source, claim states, selection statuses, alternatives,
version research and advisory evidence, pending decisions, readiness, and
source-code commit. It also holds the source-to-case coverage ledger: source
ID or precise location, rule or boundary, linked `CD-XX` IDs or a reasoned
`no material stack case` disposition, and unresolved gaps with readiness
impact. The index agrees on the format, status, and commit.

Before marking `ready`, verify consecutive case IDs, case-to-stack references,
case-specific pros and cons, researched versions for versioned selected
technologies, compatibility across the stack, observable validation for each
material case, and no unresolved question that blocks the next action. Audit
the exact Project Context revision in reverse as well: each material source
has a ledger disposition, and a second pass over workflows, exceptions, state
transitions, and external boundaries finds no omitted source.
