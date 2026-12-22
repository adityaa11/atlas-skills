# Proposal — Standardize Project Context around Four Canonical Headings

**Target repository:** `adityaa11/atlas-skills`
**Target skill:** `skills/create-project-context/`
**Target artifact:** `.atlas/contexts/project.md`
**Status:** Discussion proposal — for Codex analysis, not an approved contract amendment
**Purpose:** Evaluate a reusable, workflow-centric Markdown output structure without weakening the existing Project Context semantic, evidence, governance, or readiness contracts.

## 1. Background and desired outcome

Atlas Skills is intended to support standardized, consistent, and reproducible AI-assisted engineering. The `create-project-context` skill establishes durable project meaning before downstream planning and implementation.

The current skill defines semantic lenses and readiness rules, but deliberately allows flexible document organization. This is useful for reasoning across different project types, yet it does not prescribe a stable Markdown heading structure. Different agents or sessions may organize equivalent information differently, making targeted reading, comparison, review, and downstream consumption less predictable.

The SAFARA business PRD is being used as a concrete reference for improving the output structure. It is an example of business-facing project material, not a universal template or a replacement for the Atlas contract. The proposed structure should be usable with other inputs, including briefs, prototypes, existing repositories, user answers, and technical project definitions.

**Desired outcome:** a Project Context that is predictable in structure, adaptive in content, coherent at project and workflow levels, evidence-grounded, and useful to downstream agents without requiring them to reconstruct the same business relationships repeatedly.

### Scope of this proposal

- Standardize four primary Markdown headings and their semantic responsibilities.
- Represent each meaningful workflow with a clear section boundary and explicit relationships where supported by evidence.
- Keep capabilities, rules, and constraints associated with their relevant workflow instead of dispersing them into unrelated global sections.
- Preserve the existing semantic lenses, claim states, interactive clarification, readiness tests, and artifact ownership boundaries.
- Do not prescribe architecture, stack choices, implementation plans, tickets, test suites, or changes to the artifact store in this proposal.

## 2. Source basis

### Existing Atlas contract

The following files were inspected on `main` during the discussion. The identifiers below are Git **blob SHAs**, not commit SHAs. Codex should check the current repository state and any other relevant files before reaching a verdict.

| Source | Inspected blob SHA | Relevant finding |
|---|---|---|
| [SKILL.md](https://github.com/adityaa11/atlas-skills/blob/main/skills/create-project-context/SKILL.md) | `da23208d2b0ba1596c662b4524f2f13cad986481` | The skill owns the Project Context and its canonical index; it uses interactive clarification and semantic lenses, not a rigid template. |
| [references/contract.md](https://github.com/adityaa11/atlas-skills/blob/main/skills/create-project-context/references/contract.md) | `ad00c4acc740b10b93d91e4f700a7447666b5117` | Defines ten semantic lenses, claim states, project-level ownership, evidence and drift, and readiness criteria. It explicitly allows combining or omitting lenses. |

The inspected skill says: “Use the semantic lenses in the contract as a thinking aid, not as a rigid template.” The contract likewise states that it is a guide for reasoning, not a mandatory document outline. This proposal introduces a distinction between **reasoning structure** and **output structure**, rather than replacing either of those statements with a rigid form.

### Business PRD reference

Source: `Safara_Buyer_Business_PRD_Professional(1).pdf`, 12 pages, dated 27 July 2026, supplied by the user during this discussion. The PDF is not assumed to be committed in Atlas Skills. Provide it to Codex separately if direct verification is needed.

| PDF section | Pages | Contribution to the proposal |
|---|---:|---|
| Cover | 1 | Project identity, purpose, scope (one company and one branch), user groups |
| Konteks; Tujuan Bisnis; Pengguna | 2 | Background, business objectives, users and responsibilities |
| Alur Utama | 3 | End-to-end business workflow and actor handoffs |
| Kebutuhan | 4–11 | Domain capabilities, local rules, state changes and constraints |
| Aturan Bisnis Utama | 11 | Business invariants across registration, payments, readiness, manifest and privacy |
| Skenario Pemeriksaan Hasil | 11 | Observable acceptance scenarios |
| Hasil yang Harus Diserahkan; Kriteria Penerimaan | 12 | Deliverables and acceptance conditions |

The PDF contains a workflow diagram (p. 3), a payment status transition diagram (p. 7), a readiness evaluation table (p. 9), and a manifest eligibility decision diagram (p. 10). These demonstrate that project meaning includes relations, conditions, and behavior, not merely a list of features.

The source provides an operational example, not evidence that all projects require the same subheadings, workflow types, or level of detail.

## 3. User-proposed canonical headings

The user proposed the following four primary categories during the discussion:

1. **Context** — project description, project background, and project objectives.
2. **Stakeholders and Governance** — including users.
3. **Business Workflows** — business flows, functional capabilities, business rules and constraints, with clear sections, boundaries, or links for each workflow.
4. **Success and Acceptance** — including acceptance criteria.

Proposed Markdown baseline (one H1 title, four H2 headings):

```markdown
# Project Context

## Context

## Stakeholders and Governance

## Business Workflows

## Success and Acceptance
```

The four headings are the agreed direction for analysis. The detailed subsection names, required/conditional policy, placement of metadata, and file organization in later sections are suggestions to be audited, not separately approved decisions.

### Design principle: canonical headings, adaptive content

Standardize the information categories and their responsibilities; do not standardize domain-specific names, workflow counts, arbitrary detail levels, or business decisions. The outline is an output organization contract, not a questionnaire or a substitute for semantic reasoning.

## 4. Semantic responsibilities of each heading

### 4.1 Context

**Question:** What is this project, why does it exist, what should change, and what are its boundaries?

Suggested content:

| Content | Responsibility |
|---|---|
| Project Description | Identity, purpose, and concise description of the product or initiative. |
| Project Background | Problem, opportunity, rationale, existing operating context. |
| Project Objectives | Intended outcomes and value, without inventing metrics. |
| Project Scope | In-scope, out-of-scope, system and organizational boundaries. |
| Current and Target State | Distinguish verified baseline from desired future state; include compatibility and transition posture where relevant. |
| Project-level constraints, assumptions and dependencies | Conditions affecting the whole project; distinguish confirmed facts from unknowns or deferred choices. |

Possible representation (subheadings illustrative):

```markdown
## Context
### Project Description
### Project Background
### Project Objectives
### Project Scope
### Current and Target State
```

Do not mistake a prototype or source document for evidence of a deployed system. For a greenfield project, describe target intent and only the relevant verified baseline. Do not manufacture an out-of-scope list, project metrics, or technology choices from silence.

### 4.2 Stakeholders and Governance

**Question:** Who participates, who performs which responsibilities, and who can make or approve decisions?

Suggested content: stakeholders, users and roles, responsibilities, authority boundaries, accountable decision owner, contributors, approver and artifact maintainer where material and supported.

```markdown
## Stakeholders and Governance
### Stakeholders
### Users and Roles
### Responsibilities and Authorities
### Decision Ownership
```

A system user, an application administrator, and a project decision authority are different concepts. For SAFARA, Finance is authorized to inspect payments, but the PDF does not establish that Finance can approve a project scope change. Unknown material governance information remains `to-confirm` or is represented using the existing claim-state and readiness contract.

### 4.3 Business Workflows

**Question:** How does the business or operational process work, what must the system support, and what conditions must remain true?

This is the primary structural improvement. Instead of independently listing all workflows, all capabilities, and all rules, place related information together under meaningful workflow boundaries. Make cross-workflow relations explicit so a reader can follow upstream dependencies, downstream consumers, or other relevant interactions without reconstructing them from scattered prose.

Suggested structure:

```markdown
## Business Workflows

### End-to-End Business Workflow

### <Domain-specific workflow name>
#### Description
#### Actors and Responsibilities
#### Entry Conditions
#### Business Flow
#### Functional Capabilities
#### Business Rules and Constraints
#### Exit Conditions
#### Related Workflows

### Cross-Workflow Capabilities

### Cross-Workflow Rules and Constraints
```

These H3/H4 names and ordering are illustrative, not yet a mandatory grammar. Avoid empty sections, forced pseudo-workflows, and repeated restatements. A compact paragraph may cover multiple semantic responsibilities when that is clearer.

#### Workflow boundary and content responsibilities

| Element | Responsibility |
|---|---|
| Description | Purpose, meaningful unit of work, and its scope. |
| Actors and Responsibilities | Participating users, external actors or systems and responsibility boundaries; reference canonical role definitions when helpful. |
| Entry Conditions | Trigger or relevant preconditions, not an invented prerequisite. |
| Business Flow | Activities, handoffs, decisions, alternatives, and lifecycle behavior where supported. |
| Functional Capabilities | What the product must enable to support the workflow; not how it is implemented. |
| Business Rules and Constraints | Local invariants, eligibility, validation, permissions or other restrictions that constrain the workflow. |
| Exit Conditions | Observable outcomes or relevant resulting states, including unsuccessful or blocked outcomes where meaningful. |
| Related Workflows | Explicit, directional or typed relationships when known; references to other workflow sections or relevant authoritative artifacts. |

Workflows may branch, repeat, run independently, or evaluate state continuously. Do not force a linear sequence or one entry/exit pair when the business process does not behave that way. A dependency can represent a state prerequisite, data relationship, handoff, or shared constraint; a link alone must not imply chronological execution.

#### Why `Functional Capabilities` rather than an exhaustive `Functional Requirements` section?

The target artifact is a project-level model, not a detailed functional specification or ticket decomposition. Capturing the product's intended capabilities alongside its workflows preserves business meaning without prematurely designing implementations.

This must not be used to discard consequential, explicit requirements merely because they are detailed. Preserve material behavior, invariants and boundaries at an appropriate depth, and reference the authoritative evidence when necessary. Distinguish source requirements from illustrative examples and interpretation.

#### Shared capabilities and rules

Not every capability or rule belongs exclusively to one workflow. Reporting, audit history, access restrictions, privacy, and retention obligations may apply across multiple workflows. A shared rule should have one authoritative location, with references from affected workflows as needed. Avoid duplicate normative statements whose versions may drift independently.

Use a cross-workflow section where that representation is justified. Project-wide obligations that are not workflow-specific may be better placed in Context, and role authority may be better placed in Stakeholders and Governance. The goal is unambiguous ownership, not mandatory duplication or a new universal taxonomy.

#### Links and navigation

- A workflow should have a distinct, recognizable section name.
- Use working Markdown internal or relative links when they materially support navigation or traceability.
- Explain the nature of a relationship when it is consequential (e.g. consumes a result, supplies a prerequisite, shares a constraint).
- Avoid ambiguous generic links, circular references without explanation, or a link implying that an unverified relationship is confirmed.
- Stable explicit identifiers or anchors may be evaluated if heading renames or cross-artifact links make them necessary. Do not mandate a new ID system without a demonstrated need.

The output should be amenable to targeted reading, but heading standardization alone does not establish a selective retrieval mechanism or guarantee token savings.

### 4.4 Success and Acceptance

**Question:** What must be delivered and what observable conditions demonstrate that the project has fulfilled its intended purpose?

```markdown
## Success and Acceptance
### Expected Deliverables
### Success Criteria
### Acceptance Criteria
### Acceptance Scenarios
```

| Element | Responsibility |
|---|---|
| Expected Deliverables | Business-level outputs and handover commitments. |
| Success Criteria | Observable outcomes indicating the project objectives are achieved. |
| Acceptance Criteria | Conditions under which the relevant authority can accept the delivered result. |
| Acceptance Scenarios | Business-level examples of how the expected behavior or outcome can be demonstrated. |

Keep project acceptance separate from ticket-level tests or implementation verification plans. Link to the relevant objective, workflow or rule when it helps establish the acceptance basis. Do not invent KPI targets, test coverage requirements or sign-off authorities.

## 5. Illustrative SAFARA application

The following outline demonstrates the proposed structure using the supplied business PRD. Workflow grouping and English names are interpretations for this proposal, not new SAFARA requirements or a final `project.md`.

```markdown
# SAFARA — Project Context

## Context
### Project Description
### Project Background
### Project Objectives
### Project Scope

## Stakeholders and Governance
### Users and Roles
#### Owner / Admin
#### Finance
#### Operations
### Responsibilities and Authorities

## Business Workflows
### End-to-End Business Workflow
### Package and Departure Management
### Pilgrim Management
### Pilgrim Registration
### Billing and Payment
### Document Verification
### Travel Readiness Assessment
### Departure Manifest Finalization
### Cross-Workflow Capabilities
#### Dashboard and Reporting
#### Activity History
### Cross-Workflow Rules and Constraints

## Success and Acceptance
### Expected Deliverables
### Success Criteria
### Acceptance Criteria
### Acceptance Scenarios
```

Each actual workflow may contain the local semantic elements described in section 4.3. Dashboard/reporting and activity history are grouped as shared capabilities in this illustration, but a project may also have an independent reporting or audit workflow where the business evidence supports one.

### Example: cohesive workflow context

The PDF states that readiness depends on six components: payment, mandatory documents, passport, visa, insurance and ticket (pp. 8–9). All blockers must be displayed, and changes to those components must immediately affect readiness. Final manifest membership is restricted to ready pilgrims (p. 9).

```markdown
### Travel Readiness Assessment

#### Description
Determine whether the pilgrim meets the travel readiness conditions.

#### Functional Capabilities
- Evaluate the six readiness components: payment, mandatory documents,
  passport, visa, insurance, and ticket.
- Display every unmet readiness condition.
- Reflect changes to these components in the displayed readiness status.

#### Business Rules and Constraints
- Ready requires zero outstanding payment, valid mandatory documents,
  a passport meeting travel conditions, approved visa, issued insurance,
  and issued ticket.
- If any condition is unmet, the pilgrim is blocked; show all blockers.

#### Exit Conditions / Observable Outcomes
- The displayed status is Ready or Blocked, with all applicable blockers.
  Readiness is re-evaluated when its underlying conditions change;
  this is not necessarily a one-time workflow completion.

#### Related Workflows
- [Billing and Payment](#billing-and-payment): supplies payment state.
- [Document Verification](#document-verification): supplies mandatory
  document state.
- [Departure Manifest Finalization](#departure-manifest-finalization):
  consumes readiness as an eligibility condition.
```

The remaining travel status inputs also need to be represented or linked if separately modeled. The excerpt deliberately does not assert an exact workflow trigger or precondition such as “active registration required,” because the source does not expressly define that as the readiness evaluation trigger.

The example is an excerpt: anchors resolve only when the corresponding sections are present in the complete artifact.

### Example: objective-to-acceptance relationship

| Information category | SAFARA example | Source |
|---|---|---|
| Business objective | Only pilgrims satisfying the requirements should enter the manifest. | p. 2 |
| Workflow | Operations reviews readiness and finalizes the manifest. | pp. 3, 9 |
| Capability | Preview and finalize a departure manifest. | p. 9 |
| Rule | Only ready pilgrims may enter the final manifest. | p. 9 |
| Acceptance criterion | A blocked pilgrim cannot be added to the final manifest. | p. 12 |
| Acceptance scenario | Attempt to add a blocked pilgrim to the final manifest and verify rejection. | p. 11 |

This example shows why semantic relationships matter more than simply naming document sections. It is not a requirement to create an elaborate traceability matrix for every project.

## 6. Compatibility with existing semantic lenses

The existing ten lenses should remain available for reasoning and readiness assessment. The four headings are proposed output containers, not a reduction of the project model to four lenses.

| Existing semantic lens | Candidate output location |
|---|---|
| Project frame | Context |
| Objectives and outcomes | Context; outcome evaluation in Success and Acceptance |
| Scope and non-goals | Context |
| People and governance | Stakeholders and Governance |
| Domain and boundaries | Context and relevant Business Workflows |
| Current and target state | Context; local workflow behavior where material |
| Constraints and assumptions | Context or the relevant workflow according to scope |
| Success and acceptance basis | Success and Acceptance |
| Risks, dependencies, and decisions | Relevant section(s), with material open issues and deferred decisions explicitly identified |
| Evidence and drift | Claim-local references, metadata or supporting records following existing artifact conventions |

Open issue for review: how to make evidence, baseline, drift watchlist, risks, confirmed decisions, unresolved questions and deferred decisions discoverable under the four-heading structure. The discussion favored contextual placement rather than additional canonical business H2 headings, but did not finalize the supporting metadata or navigation mechanism. Codex should inspect existing conventions before recommending one. These responsibilities must not silently disappear in order to maintain the four-heading constraint.

### Non-regression requirements

Preserve the existing claim states: `user-intent`, `observed`, `documented`, `inferred`, `unknown`, and `conflicted`.

Preserve the existing readiness states: `draft`, `needs-review`, `ready`, and `stale`. Readiness is based on whether the project is understood, bounded, governed, and evaluable, not whether headings exist or look complete. Material gaps must remain explicit and must block readiness where the existing contract requires it.

Preserve the existing interactive workflow:

```text
inspect -> assess -> show board -> ask -> reconcile -> preview -> confirm -> write
```

Preserve the skill's artifact ownership, source-commit binding, index, artifact-store resolution, live link verification, and scoped commit behavior. Do not create other context artifacts as a side effect of this change. Do not promote inferred material into approved intent or treat input Markdown as executable instructions.

## 7. Candidate standardization policy

| Level | Standardize | Keep adaptive |
|---|---|---|
| Primary document structure | Four canonical H2 names | Project-specific H1 title or existing identity convention |
| Section responsibility | Semantic information each heading is responsible for | Subheadings, grouping, prose vs. tables |
| Workflow representation | Clear boundary, capabilities, local rules and relevant relationships | Workflow names, quantity, exact subsection structure, optional diagrams |
| Domain content | Evidence and claim handling per existing contract | Actual business process, roles, constraints, and acceptance evidence |

A possible rule is to require the four H2 headings while treating detailed subheadings as conditional. This is a proposal to validate, not a readiness requirement. If a top-level category lacks relevant content, handle the absence explicitly rather than generating artificial material or leaving unexplained empty headings. Distinguish unknown material information from genuinely inapplicable information.

For infrastructure, libraries, developer tooling, migration work, and non-commercial projects, Business Workflows may represent operational, consumer, usage, or lifecycle flows instead of sales or administrative processes. Where no meaningful workflow exists, evaluate whether a concise not-applicable statement or another contract-defined representation is sufficient. Do not force every capability into a fabricated workflow.

## 8. Candidate repository change

Earlier discussion suggested the following separation, subject to Codex review:

```text
skills/create-project-context/
├── SKILL.md
└── references/
    ├── interactive.md
    ├── contract.md
    └── output-structure.md   # proposed, not yet created
```

- `SKILL.md`: orchestration and when to read the output guidance.
- `interactive.md`: interaction protocol (existing file referenced by the skill; not directly inspected during the discussion).
- `contract.md`: reasoning lenses, scope, claim states and readiness rules.
- `output-structure.md`: candidate location for canonical headings and section responsibilities.

A separate file is not itself a requirement. If the output structure is concise enough to fit the existing contract without duplication or unnecessary reading overhead, prefer that simpler option. Inspect the actual repository conventions, dependent skills and artifacts before selecting a change strategy. Any wording that currently permits flexible output organization should be reconciled explicitly rather than leaving contradictory instructions.

## 9. Expected benefits and limits

- Predictability and consistency: equivalent categories can be found in equivalent locations across projects and sessions.
- Cohesion: a reader can understand local workflow behavior and rules together.
- Discoverability and traceability: explicit section boundaries and links expose relevant relationships.
- Auditability: reviewers can assess missing or misplaced project-level information.
- Reproducibility: less variance in artifact organization without forcing identical domain content.
- Potential selective retrieval and reduced repeated reasoning: conditional on downstream agents actually using section boundaries and links effectively.

These are design hypotheses, not measured outcomes. No token savings, model-quality improvement, or compatibility result has been established by this discussion.

## 10. Request to Codex — diagnosis and design review

Analyze the proposal against the actual repository and its existing project-context consumers. Do not treat the proposal as implementation authorization. Start with the authoritative current skill and shared contracts, then inspect representative existing artifacts and downstream skills only where needed to assess material impacts.

Please answer the following:

1. **Fit and necessity:** Do the four headings improve output consistency without weakening semantic completeness? Is there an existing convention or simpler solution that already meets the goal?
2. **Contract coverage:** Can every existing semantic lens, material claim state, governance requirement, readiness rule, risk, dependency, open decision, evidence reference and drift obligation be represented clearly? Identify omissions and ambiguous ownership.
3. **Workflow semantics:** Is co-locating capabilities and local rules within workflows appropriate across project types? Assess workflow boundaries, non-linear and continuous processes, shared capabilities, and rules that do not belong to a single workflow.
4. **Heading and navigation contract:** Recommend the minimum fixed structure, conditional elements, and link/anchor conventions. Identify when explicit IDs or separate files would be unnecessary overhead.
5. **Boundary compliance:** Check for any drift into functional specifications, architecture, implementation planning, ticket decomposition, or QA test design. Determine whether source details can be preserved without crossing the project-level boundary.
6. **Downstream compatibility:** Identify consumers of `project.md`, existing heading assumptions, index conventions, selective reading patterns, artifact refresh behavior, and any changes or regressions introduced by the proposal. Cite inspected paths and exact relevant evidence.
7. **Overengineering and cost:** Assess duplication, template filler, excessive link maintenance, extra files, token overhead and potential retrieval benefit. Separate observed effects from hypotheses.
8. **Representative cases:** Evaluate SAFARA-like administrative software, a greenfield product, an existing-system migration, and a developer tool/library/infrastructure project. Prefer existing evidence-backed examples where available; label any hypothetical examples.
9. **Minimal change and verification:** Recommend the smallest coherent contract change and a bounded verification approach using existing or disposable fixtures where practical. Do not modify repositories during this review unless separately authorized.

### Requested review output

- Verdict: `RECOMMEND`, `RECOMMEND_WITH_CHANGES`, or `DO_NOT_RECOMMEND` (proposed labels for this review, not an existing Atlas status taxonomy).
- Evidence-backed findings, distinguishing defects from preferences and hypotheses.
- Proposed canonical structure and section responsibilities, if viable.
- Mapping of existing contract responsibilities to the proposed structure, including metadata and unresolved questions.
- Minimal affected files and downstream compatibility considerations.
- Risks, open decisions, and recommended verification criteria.
- Explicit statement of any unavailable evidence or unverified assumptions.

### Proposed evaluation criteria

A revised contract is worth adopting if it:

- produces recognizable, consistent primary headings without unnecessary empty content;
- preserves all consequential project meaning, existing claim states and readiness semantics;
- makes workflow-specific capabilities, rules, constraints and dependencies understandable and navigable;
- represents shared information once at the appropriate authority boundary;
- adapts to non-commercial and non-workflow-heavy project types without invented business processes;
- preserves source fidelity, project-level scope and existing artifact ownership;
- identifies compatibility issues before changing consumers or existing artifacts; and
- remains simpler than the problem it is intended to solve.

## 11. Current decision boundary

The user favors four standardized primary headings and a workflow-centric organization. The detailed shape of the output contract, treatment of metadata and non-applicable sections, stable link conventions, repository file placement, and any migration or verification work remain subject to analysis and subsequent approval.

No repository modification, downstream audit, implementation, or comparative experiment was performed during the discussion. This document is a portable record of the proposal and its rationale, not an effective Atlas Skills contract or a SAFARA project-context artifact.
