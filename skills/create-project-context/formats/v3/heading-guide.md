# Project Context Format v3 heading guide

Use this guide with [Format v3](format.md) and the shared
[Project Context contract](../../references/contract.md). Assess each of the six primary
headings as instruments for producing an
operational-needs project request, not as a form to fill. First determine what
the project is asking to change in real work; use the headings to organize and
check that account. Do not count paragraphs or filled subheadings. SAFARA
examples below come from the
12-page *Safara — Sistem Administrasi Travel Umrah, Business PRD / Project
Request*, dated 27 July 2026. Page references identify evidence in that PDF.
The examples illustrate how a request moves from operational problem to
working result and acceptance; they are not a universal template or approved
decisions for another project. Sample data,
mockups, and diagrams in the PDF are examples, not proof of deployed behavior.

## Writing rules

Use plain-language content design: frontload the point of each section, make
headings describe what the reader can find, and divide long documents into
navigable sections. These practices follow the [ONS content-structure
guide](https://service-manual.ons.gov.uk/content/writing-for-users/structuring-content)
and [Microsoft's scannable-content
guide](https://learn.microsoft.com/en-us/style-guide/scannable-content/).
Apply them to the presentation of project meaning, not as a reason to omit
supported detail.

- Preserve the full supported project meaning when improving readability. Break
  dense sections into short, descriptive `###` or `####` subsections, lists, or
  tables by reader question. Do not shorten away supported rules,
  exceptions, boundaries, or trace links to make the page look
  concise. A reader should be able to find one topic without rereading an
  unrelated paragraph.
- Keep each paragraph or list item focused on one idea. Put the decision or
  result first, then its supporting detail. Use descriptive headings that name the content,
  not generic labels such as “More details.”
- Do not treat a long sentence as a substitute for structure. If one paragraph
  answers several reader questions or contains multiple branches, split it at
  those questions or branches. Use bullets for parallel facts or conditions,
  and numbering for steps whose order matters. Preserve the qualifications and
  consequences when splitting; word count alone is not the goal.
- Give long workflow chapters a short orientation and local sections for the
  distinct actors, handoffs, rules, and exceptions actually supported. For an
  evidenced multi-actor or branching journey, include a compact diagram near
  its explanation. Use the diagram to make responsibility, order, handoffs, or
  decision paths visible; use prose for purpose and rules. Keep meaningful
  diagrams even when prose also mentions the flow. Avoid invented steps and
  duplicate diagrams that add no new reading value.
- Lead with project meaning. Write established project direction as ordinary
  prose. Never promote an external example into a project decision. Use an
  institutional voice: do not narrate how the assistant reached a claim or how
  the user responded. Put review history and uncertainty in the companion
  supporting document.
- Define an abbreviation or domain term in plain language on first use. For
  example, discrete production assembles countable units; batch production
  makes a defined quantity using a formula or recipe. Use those definitions
  only when they fit the project's stated production modes.
- Put a substantive claim in one owning location. Use a short reference from
  another heading when a relationship matters; avoid repeating normative text.
- Write accepted outcomes, capabilities, deliverables, and acceptance in plain
  language in the project request. Keep stable `OUT`, `DEL`, `REQ`, and `SC`
  IDs and their trace links in the matching supporting document. A reader of
  the request should not need to decode a label such as `REQ-04 (DEL-01)`.
- Use capabilities, rules, and outcomes at the detail needed to state the
  operational request. Retain explicit source requirements when a field,
  status, calculation, access restriction, or exception changes the business
  decision or promised result. Do not create such details from a generic
  catalog or inferred data model. Leave API details, test scripts, and
  implementation decomposition to later work.
- Apply an inclusion check to each substantive detail: is it requested or
  evidenced for this project, and does it explain the problem, actor, workflow,
  operational decision, scope, deliverable, or acceptance? If neither answer
  is yes, leave it out of the versioned project request. Keep useful research
  and unapproved candidates in the review conversation or supporting document,
  as appropriate.
- A user may adopt a researched list as package scope. Preserve that decision
  accurately, but do not convert every typical module feature into accepted
  behavior or a sidebar item. Describe only the workflow depth the evidence
  supports.
- Use one `###` heading per principal logical data object under
  `## Definisi Domain`. Use paragraphs or lists for meaning, supported
  attributes, ownership, lifecycle states, and relationships. Name states
  without narrating the workflow that changes them. Put the trigger, actor,
  transition, exception, and consequence in the owning workflow.
  Do not force a linear sequence or a single entry/exit pair on branching,
  repeating, or continuous processes.
- Give cross-workflow relationships a direction and meaning when known, such as
  “supplies payment state” or “consumes readiness as an eligibility condition.”
  A link alone must not imply chronological execution. Use ordinary Markdown
  anchors or relative links; create new explicit IDs only if stable references
  cannot otherwise be maintained.
- Assign each consequential claim one owning location before writing. A
  domain entry owns object facts; a workflow owns actions and rules that govern
  decisions or change an object. Context and Product Vision summarize the
  requested change and resulting experience. When another section needs the
  claim, use a short reference instead of restating its full conditions.
- Keep the interactive coverage board and supporting record out of the reader-facing
  artifact. Put inspected sources, consequential claim states and authorities,
  the exact source code repository and commit, readiness, open decisions and
  their impact, and drift triggers in `supporting-project-vN.md`. Put proposed
  wording, questions, and options in the review conversation. An addendum may
  record decision history only if the user asks for one.

## Heading purposes and generation checks

### `## Context`

**Reader question:** What is this project, why does it exist, what change is
intended, and where are its boundaries?

Describe the product or initiative, verified current operating state, problem
or opportunity, the requested operational change, intended outcomes (`OUT`),
scope and non-goals, target state, and project-wide constraints, assumptions,
dependencies, or transition posture where material. Project Description,
Project Background, and Project Objectives
are useful conditional subheadings, not additional primary headings. Separate
the observed baseline from future intent. A brief or prototype is evidence of
an idea, not proof that a system is live. If the problem or boundary is unknown,
record the precise gap in the supporting document and review; do not add a placeholder to
the request. Do not manufacture metrics, exclusions, a technology
choice, or a current system from silence.

**SAFARA illustration:** The document describes records dispersed across
spreadsheets, chat, payment proofs, and document folders. Its desired change is
a shared internal web application for administration from registration through
departure (p. 2). The cover bounds the request to one company and one branch
(p. 1). The business goals include reducing recording errors, making quota and
payment monitoring easier, speeding document checks, and admitting only
eligible pilgrims to a final manifest (p. 2). These are stated aims; the PDF
does not supply numeric improvement targets or prove a deployed baseline.

**Generation check:** Can a reader explain why this operational request exists
and what change the requested product should make? Can the reader distinguish
present problem, target product, accepted outcomes, and scope? Does each
accepted outcome have a plausible deliverable, with any coverage gap tracked in
the supporting document?

### `## Stakeholders and Governance`

**Reader question:** Who participates in the requested work and what do they do? Where relevant, who
settles project decisions?

Include users, other stakeholders, external actors, responsibilities, and role
permissions when supported. Include project decision or approval authority
only when the source establishes it or a specific unresolved decision makes it
material. Do not infer a sponsor, product owner, or approver from document
authorship or an application role. Do not add a generic authority-gap paragraph
solely to complete the heading. Refer from workflow sections to canonical role
definitions instead of restating the full permission model.
`### Users and Roles` is an optional subsection, not another primary heading.

**SAFARA illustration:** The PDF names Owner/Admin, Finance, and Operations.
Finance records and checks payments; Operations checks documents, travel
status, readiness, and manifests; Owner/Admin can manage the broader data set
(pp. 2–3). It also limits users to their own work and blocks deactivated users
(p. 2). These are application responsibilities and permissions. The PDF does
not establish who could approve a project scope change or sign off the
Project Context. That absence alone does not require a separate section or
block readiness.

**Generation check:** Are the main actors and their responsibilities clear? If
project decision authority materially affects the described work, is an
established authority stated accurately, with any unresolved issue kept in
the supporting document rather than projected into a request role?

### `## Visi Produk`

**Reader question:** What finished product is requested, for whom, and what
meaningful result and boundary define it?

State the coherent end-product vision across principal actors, from entry to
meaningful result, including consequential external boundaries and exceptions.
Keep it concise; the numbered journey and process details belong in Business
Workflows. A vision that only lists modules is insufficient. Record uncertain
interpretations in the supporting document and review, and confirm the
candidate vision with the user before marking the context ready.

**Generation check:** Can the reader explain the product, actors, result, and
boundary without consulting the creating conversation? Has the user confirmed
the vision before readiness is marked `ready`?

### `## Definisi Domain`

**Reader question:** What principal data objects does the product use or
create, what does each represent, and how are they related?

Here, "domain" means the principal logical data objects and business records
the product uses or creates, not a department, feature area, or the complete
business process. Give each principal object a named `###` subsection. Answer
only these object questions where project evidence supports an answer:

- What does one instance represent, and how is it distinguished from another?
- Which business attributes or identifiers matter to the request?
- Which other objects does it contain, reference, or belong to, and what does
  that relationship mean?
- Who owns or maintains its data, when established?
- Which state names or stable validity constraints define the object, if they
  are needed to understand it?

Use a short opening definition, then separate paragraphs or bullets for
distinct attribute, relationship, or state groups. These are conceptual facts,
not a physical table, complete column list, or database design. Name only
details supported by the user's decisions or inspected project evidence;
record gaps and candidates in the supporting document and review. A catalog
may be a view of Buku; sign in may be a process involving Akun. Do not create
separate data objects merely because the product has those views, processes,
modules, or menus. Use stable object names so workflows can refer back to them.

Keep process narration out of the object definition: who clicks or scans,
which check happens first, what event changes a status, what happens when a
payment fails, how a penalty is calculated, and how stock is released belong
in the relevant Business Workflow. A domain entry may list a status or a
stored calculation factor because it describes the object; the conditions
for entering that status or applying that factor belong in the workflow. If a
sentence can be read as "when X happens, actor Y does Z, therefore Q," place
the complete rule with that decision in Business Workflows. Keep only a brief
reference in Domain when readers need the relationship.

For placement only, a library example separates the two accounts:

- **Definisi Domain — Peminjaman:** "Satu Peminjaman adalah paket peminjaman
  dengan ID Peminjaman. Paket terhubung ke Akun Pengguna dan memuat Rincian
  Peminjaman. Statusnya meliputi menunggu pengambilan, menunggu pelunasan,
  aktif, gagal, dan selesai."
- **Business Workflows — Pengambilan:** State who checks the ID and physical
  copies, what starts the payment window, and what happens when payment
  succeeds or expires.

This illustrates section ownership; it does not add library behavior to
other projects.

**Generation check:** Can a reader tell what each principal object represents,
which supported attributes and relationships matter to the request, and who
maintains it where established? Do workflows use these object names
consistently? Are missing definitions or relationships visible in review? Does
each domain entry stop at object facts, with triggers, decisions, transitions,
exceptions, and consequences explained in the owning workflow instead?

### `## Business Workflows`

**Reader question:** What work must the requested product enable, how do
meaningful processes work, what must the product support, and what conditions
must remain true?

Start with `### Alur Utama`, a numbered start-to-result sequence that identifies
actors, actions, handoffs, decisions, and results. Use substeps or explicit
alternatives for branches. Keep setup within the journey or its relevant
process; a setup sequence alone is not the main journey. Then give each
meaningful process its own `###` section. State its entry trigger or state,
actors, actions and decisions, exit result, and handoff so its boundary is
clear. Refer to the defined data objects by name or heading link. State which
objects a process reads, creates, changes, or passes onward when supported,
and how related objects participate. Refer back to their definitions rather
than repeating them in each workflow. Include a compact diagram for each process, with the entry and exit
visible and branching or handoffs shown. Explain consequential rules in prose
beside the diagram. The diagram must not replace the process account. Within
each process, keep the business flow,
functional capabilities (`REQ`), and business rules and constraints together.
Include purpose, actors, entry conditions or state prerequisites when supported,
actions and decisions, outcomes, and related workflows as needed. Place a
source-stated rule with the decision it governs, as SAFARA does for payment
verification, readiness, and manifest eligibility. Do not invent
a trigger or force all processes into a single chronology.

For a user-facing application, examine the start of the journey before the
first business transaction. Determine whether the product has a landing page
or other content that anonymous visitors can view without signing in, and
what that content helps them do. Separately determine whether accounts are
self-registered, invited, or created by an administrator; how authorized users
sign in and sign out; and how administrator and role-based users reach their
work. A public page does not imply self-sign-up, and self-sign-up does not
imply a public content experience. These are focused prompts for applicable
decisions, not a required feature list. Do not infer either feature, or a
separate menu item for sign-in or sign-out, from the existence of roles.
Keep the canonical roles and permissions in Stakeholders and Governance, and
describe only consequential access behavior in Business Workflows.

After the actor paths, identify principal data objects from the user's context
and intended result. Start with the object needed for the first meaningful
task, then identify objects created or used by later work. For each object,
probe its supported attributes, relationships, responsible actors, and
applicable create, view, change, and remove or deactivate behavior. Then
identify the activities and decisions using those objects, what each process
passes onward, and the module and menu destination that lets each actor reach
the work. Present candidate operations and placements for confirmation;
do not assume unrestricted deletion, a separate menu for every data type, or
that all setup tasks have a fixed sequence. The request should make the path
from initial data through the first transaction and later work clear without
becoming only a master-data catalog.

For an application with a sidebar, add compact navigation direction under
`### Arah Modul dan Menu` after the process sections when evidence supports it. Use columns for
module group, menu destination, work and related data objects, primary actor,
and scope phase. A workflow can use multiple objects. A module is a navigation grouping, and a menu
destination is an entry point to work. Group the module families that
organize the work and identify the user-facing menu destinations within each
group. State what users accomplish at each destination, which actor uses it
when established, and which workflow it opens or supports. Mark initial and
later scope distinctly. A table or short nested list is enough; keep detailed
business behavior in the owning workflow sections. A module can contain several
menu destinations, and a workflow can span several modules. A heading in this
document is not automatically a menu item. Shared work should have one clear
navigation home with cross-workflow access described where material. Do not
turn states, actions, or data fields into separate menus solely because they
appear in a capability list. Do not specify routes, layouts, icons, or a full
screen inventory at this level.

Do not wait for a mockup. When the source establishes module names or workflow
capabilities but no navigation, derive a candidate module and menu grouping
from actors, recurring work, shared data, and scope phase. Record the proposal
and its evidence in the supporting document, show it in the interactive review,
and ask the user to confirm the structure or a consequential placement. Put
only supported or accepted navigation direction in the request. A supplied
mockup can add evidence for labels and grouping, but an illustrative screen
does not by itself settle the complete menu hierarchy, role visibility, or
whether every label is committed scope. If sidebar navigation is not part of
the product, do not manufacture one.

**SAFARA illustration:** The overview moves from package and departure setup
to registration, billing, Finance payment verification, document checks,
Operations travel status, readiness, and final manifest (p. 3). A distinct
*Billing and Payment* section should keep the rule that only accepted payments
reduce the outstanding balance beside the payment states Menunggu Pemeriksaan,
Diterima, and Ditolak (pp. 6–7). A *Travel Readiness Assessment* section can
show that payment, mandatory documents, passport, visa, insurance, and ticket
state determine Siap or Terhambat, with all blockers displayed and changes
reflected when underlying state changes (pp. 8–9). A *Departure Manifest*
section then consumes readiness: only Siap pilgrims may enter the final
manifest (pp. 9–10). These are state and eligibility relationships; they do
not prove a single one-time trigger for readiness evaluation.

The SAFARA PDF also separates workflow from navigation. Its *Alur Utama*
diagram has nine actor and system steps (p. 3). The illustrative document
inspection screen shows sidebar labels Dashboard, Keberangkatan, Registrasi,
Pembayaran, Dokumen, Manifest, and Laporan (p. 8). Kesiapan is a consequential
evaluation in the workflow (pp. 8–10) but is not a sidebar label in that
mockup; Dashboard and Laporan are visible navigation labels but are not steps
in the nine-step diagram. This is an illustration of the distinction between
workflow and navigation, not a requirement to obtain a mockup or proof that
every workflow needs its own menu.

For example, these data-object definitions give the workflow references a
stable meaning. The process sections then name the information handed onward:

````md
## Definisi Domain

### Pembayaran
Catatan pembayaran yang diperiksa Finance. Keputusan Diterima atau Ditolak
menentukan apakah pembayaran mengurangi saldo tagihan.

### Status kesiapan perjalanan
Hasil penilaian kondisi pembayaran, dokumen, dan perjalanan jemaah. Nilainya
Siap atau Terhambat, disertai penghalang bila Terhambat.

### Manifest keberangkatan
Daftar akhir jemaah yang memenuhi syarat keberangkatan. Hanya jemaah berstatus
Siap yang dapat dimasukkan.

## Business Workflows

### Payment verification
Uses the [Pembayaran](#pembayaran) object. Finance verifies recorded payments.
Only Diterima payments reduce the
outstanding balance; Menunggu Pemeriksaan and Ditolak do not (pp. 6–7).

```mermaid
flowchart LR
  A[Recorded payment] --> B[Finance verification]
  B --> C{Decision}
  C -->|Diterima| D[Reduce outstanding balance]
  C -->|Ditolak| E[Balance unchanged]
```

### Travel readiness assessment
Uses [Status kesiapan perjalanan](#status-kesiapan-perjalanan). It consumes accepted payment
state supplied by [Pembayaran](#pembayaran) through
[Payment verification](#payment-verification)
and document and travel-condition states. Show every unmet condition when the
pilgrim is Terhambat (pp. 8–9).

```mermaid
flowchart LR
  A[Payment, document, and travel states] --> B[Assess readiness]
  B --> C{All conditions met?}
  C -->|Yes| D[Siap]
  C -->|No| E[Terhambat with blockers]
```

### Departure manifest finalization
Uses [Manifest keberangkatan](#manifest-keberangkatan). It consumes Siap
eligibility supplied by [Status kesiapan perjalanan](#status-kesiapan-perjalanan) through
[Travel readiness assessment](#travel-readiness-assessment). Only Siap pilgrims
may enter the final manifest (pp. 9–10).

```mermaid
flowchart LR
  A[Readiness state] --> B{Siap?}
  B -->|Yes| C[Eligible for final manifest]
  B -->|No| D[Excluded from final manifest]
```
````

These anchors work only when the corresponding sections appear in the
artifact. The relationship words, not the links alone, carry the meaning.

Shared dashboard/reporting and activity history can have one cross-workflow
location when material (pp. 10–11). Project-wide privacy belongs with scope or
constraints in Context; role access belongs in Governance; affected workflows
may refer to either. For a library, infrastructure change, or migration, a
consumer, operational, or transition flow may be more suitable than a
commercial business process. If none is meaningful, explain why and place
supported capabilities without fabricating a workflow.

**Generation check:** Can a reader follow the main actors from entry
to meaningful result, identify handoffs and important exceptions, find each
accepted capability or rule, with its authority and deliverable link in the
supporting document, and understand local and
shared rules without hunting through unrelated sections? Does each meaningful
workflow have a clear boundary or link and an explained relationship to other
workflows when that relationship is consequential? For a supported multi-actor
or branching journey, does a diagram show the meaningful handoffs or choices?
Are domain terms understandable without the creating conversation?
Does Business Workflows present the numbered main journey, bounded process
sections with diagrams, and applicable module/menu direction in that order?
Can a reader identify each process's entry, outcome, and handoff, and trace
its use of defined data objects? Does the
journey reach the business result rather than stop at access or setup?
For a user-facing application, is any anonymous landing or content experience
clear and distinct from account creation and authenticated entry? Can a reader
identify the first principal data object, its supported attributes, owner,
dependencies, and the first transaction it
enable? Are unsupported sign-up or CRUD assumptions kept in the review?
For a sidebar application, can a downstream reader identify the intended
module groups and menu destinations, the work each opens, and which belong to
initial versus later scope, without mistaking workflow steps for navigation?

### `## Success and Acceptance`

**Reader question:** What result is being requested for delivery, what
observable evidence would show that the project fulfilled its intended
outcomes, and when is its delivery review finished?

Include acceptance criteria that are supplied or accepted for this project.
Where none are supplied, propose a small business-level check in the review
conversation, without converting it into an accepted condition or placing a
"criteria not selected" sentence in the request.
Distinguish deliverables (`DEL`) from product
capabilities, observable project success (`SC`) from illustrative review
scenarios, and accepted criteria from suggestions. State inclusions,
exclusions, later work, and transition or handover commitments only when
supported. Link each `DEL` to an `OUT` and each accepted `SC` to an `OUT` and
relevant `REQ`. Keep scenarios at business level; do not write ticket-level
test steps or invent KPI thresholds or sign-off authority. Record an
acceptance-authority gap only if it blocks a specific acceptance decision.
`### Acceptance Criteria` is a useful conditional subsection, not an H2.

Define a project-level review closure test using the accepted deliverables,
scope, and business-level success conditions. An actionable deficiency names
the agreed condition it fails and the evidence of that failure. Review closes
when the agreed conditions are met and any remaining in-scope exceptions are
explicitly accepted or deferred by the established decision authority. Treat
new capabilities, preferences, and later-phase work as separate scope decisions
instead of keeping the same delivery review open. If the source does not
establish who can accept an exception or settle a disputed finding, ask when
that decision affects closure. Do not infer sign-off, a review deadline, a pass
limit, or automatic acceptance from silence. Put the agreed closure rule in the
request; keep proposed wording and unresolved choices in the supporting record
and interactive review.

**SAFARA illustration:** The requested handover includes an operational web
application, initial accounts for the three roles, role-specific guidance,
training or handover, and downloadable reports and manifests (p. 12). The PDF
also lists a 14-day correction guarantee after acceptance (p. 12); retain it
only when that source is the project's actual agreed scope. Its acceptance
basis includes correct quota and payment calculations, clear blockers for
Terhambat pilgrims, exclusion of Terhambat pilgrims from the final manifest,
restricted document access, and viewable activity history (p. 12). The
scenario list checks examples such as rejecting a registration at full quota,
showing an unpaid pilgrim as Terhambat, and finalizing a manifest (p. 11).
Illustrative scenarios do not automatically become accepted `SC` records.

**Generation check:** Are committed outputs and acceptance conditions
understandable? Can a reader tell when delivery review ends and whether a
finding is an in-scope deficiency or a new request? Can a reader see which outcomes each deliverable and success
condition supports? Track trace IDs, unapproved examples, and drift evidence in the supporting document
and review, rather than in the request body.

## Downstream lookup check

| Consumer needs to find | V3 location |
| --- | --- |
| Project identity, observed baseline, problem, target, outcomes, scope, and project-wide constraints | `## Context` |
| Users and role responsibilities; decision authority only when material | `## Stakeholders and Governance` |
| Finished product, actors, intended result, and consequential boundary | `## Visi Produk` |
| Principal data objects, supported attributes, relationships, and ownership | `## Definisi Domain` |
| Numbered main journey, bounded process flows and diagrams, workflow-local rules, handoffs, and supported module/sidebar direction | `## Business Workflows` |
| Deliverables, success conditions, acceptance basis, and illustrative scenarios | `## Success and Acceptance` |
| Sources, claim states, exact source code baseline, readiness, and drift triggers | Matching `supporting-project-vN.md` |
| User decisions, probing results, and open confirmations | Matching `supporting-project-vN.md` and review conversation |

Review and the supporting document must distinguish `not decided`, `not applicable`, and
`out of scope`. The request states only actual scope boundaries. A proposed
example cannot become an accepted `REQ` or `SC` just by appearing in review.
The index locates the artifact and summarizes version/status;
it does not replace the project account.

## Whole-document checks

1. A human reader can explain the operational problem, requested product,
   actors, resulting work, consequential rules, scope, and acceptance without
   decoding Atlas tags.
2. `OUT` to `DEL`, `DEL` to `OUT`, `REQ` to source/authority and applicable
   `DEL`, and `SC` to `OUT` links remain coherent in the supporting document.
   The project request itself has no Atlas trace labels.
3. Current facts and accepted targets remain distinct in the request;
   proposals, conflicts, and decision history remain in the supporting document. A polished
   six-heading outline with a blocking decision stays
   `needs-review`.
4. Shared rules have one authoritative home, workflow relationships explain
   their direction, and no material source requirement disappears merely
   because it is detailed.
5. Remove repeated claims, decorative diagrams, template filler, generic
   industry detail, and inventories of unknowns that do not change the request.
   Keep explicit source detail that defines an operational decision or
   acceptance; leave implementation detail to later artifacts.
6. Read every Domain Definitions entry and Business Workflow side by side.
   Move process narration from Domain to the workflow that owns the decision;
   replace repeated object definitions in workflows with short references.
   Check Context and Product Vision for repeated step-by-step rules. Split
   paragraphs containing multiple reader questions or branches into focused
   paragraphs, bullets, or numbered steps without losing supported meaning.
