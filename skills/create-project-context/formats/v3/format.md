# Atlas Project Context Format v3

The resulting document is a reader-facing operational-needs project request.
It should be possible to read it from the present problem through the requested
working result and its acceptance, as in the SAFARA business PRD. Use SAFARA
for the information relationship, not as a required domain-specific outline.

Use these six `##` headings, in order, for a new
`.atlas/contexts/project/project-vN.md`:

```md
# Project Context — <project name>

## Context

## Stakeholders and Governance

## Visi Produk

## Definisi Domain

### <Nama objek domain>

## Business Workflows

### Alur Utama

### <Nama workflow per proses>

### Arah Modul dan Menu

## Success and Acceptance
```

The six `##` headings set the reading order. Translate labels to the
document's language where appropriate, while preserving their meaning and
order. The `###` entries show their order; object names and process names are
placeholders, and navigation is conditional. Under `## Definisi Domain`,
"domain" means the principal logical data objects or business records that
the product uses or creates, such as Buku, Pengguna/Akun, or Peminjaman. It
does not mean a functional area. Define only what each object *is*: what one
instance represents, its supported business attributes or identifiers, who
owns or maintains the data where established, relevant state names, and its
relationships to other objects. A stable constraint that defines a valid
object may appear here, such as one physical copy having its own identity.
Include only details established by project evidence. Keep missing or
candidate attributes, operations, and relationships in the supporting
document and review. This is a conceptual data definition, not a physical
database schema or table specification. Do not narrate how an object is
created, checked, changed, or closed. The event that changes its state, the
responsible actor's steps, conditions, exceptions, and business consequences
belong in the owning workflow.
Use separate short paragraphs or a list when an object's meaning, attributes,
states, and relationships would otherwise form one dense block.

`## Business Workflows` begins with `### Alur Utama`: a numbered path from
entry to the requested business result, identifying actors, decisions,
handoffs, and exceptions. Follow it with one `###` section for each meaningful
workflow process. Each process section names its boundary: trigger or entry
state, responsible actors, in-scope actions and decisions, outcome or exit
state, and handoff to another process. Refer to the data objects defined
above by their established names; link to their headings when that helps
navigation. State which object each process reads, creates, changes, or
passes onward when supported, and how related objects participate. Do not
redefine an object in a workflow or treat a menu or module as a data object.
State a consequential process rule once in its owning workflow and refer to
it briefly from another section when necessary. Divide a process account by
its entry, decisions or exceptions, and result when a single paragraph would
hide those boundaries.
Include a
compact diagram for each
process showing that boundary and the consequential flow; explain the diagram
in prose so the rules remain understandable. The main journey may also have a
diagram when it clarifies cross-process handoffs. Do not use setup steps, a
module catalog, or a diagram alone as the main journey. Omit the optional
`### Arah Modul dan Menu` only when the product has no navigable modules.
Never invent behavior merely to fill a section or diagram.

Here, a domain means a principal logical data object or record concept used
by the application. A workflow is work performed with those objects. A module
groups capabilities for navigation; a menu destination is a place users open
to do work. These need not map one-to-one. A catalog can be a view of Buku,
and sign in can be a process involving Akun; neither automatically needs a
separate data-object definition. In the optional module/menu slot, use a
compact table with module group, menu destination, work and related objects,
primary actor, and scope phase.

`## Context` owns project identity, the evidenced current problem and baseline,
requested change, objectives, scope, non-goals, target state, and
project-wide constraints or assumptions when consequential.
`## Stakeholders and Governance` owns users and responsibilities, plus decision
authority and approval boundaries when material. `## Visi Produk` owns the
future product, principal actors, meaningful result, and consequential
boundary. `## Definisi Domain` owns the meaning, supported attributes,
lifecycle, and relationships of each principal data object.
`## Business Workflows` owns the main journey and bounded business,
operational, consumer, or lifecycle processes, including their high-level
capabilities and consequential local rules.
For a user-facing application, show the applicable entry and access path,
initial actor paths, and data objects needed before its first meaningful
transaction. Follow later in-scope objects through their maintenance,
activities, decisions, and handoffs. Keep role responsibilities in
Stakeholders and Governance; describe access and setup steps in Business
Workflows when they affect the journey.
For a navigable application, Business Workflows also gives supported direction
for how users find that work: the module groups and menu destinations expected
in the sidebar, their workflow purpose, and their initial or later scope.
Do not treat workflow headings or every capability as automatic menu items.
`## Success and Acceptance` owns committed deliverables, observable
success conditions, acceptance basis, and representative review
scenarios when supported. It also defines when delivery review closes: the
agreed evidence to check, how in-scope deficiencies are resolved or explicitly
deferred, and when later ideas require a new scope decision. State only
project-approved details in the request; keep an unconfirmed closure proposal
in the supporting record and interactive review. Do not invent a fixed number
of review rounds, deadline, or approver. Place shared rules once at their appropriate authority
boundary and
refer to them from affected workflows where useful.

The matching `supporting-project-vN.md` is a separate review record. It
starts with a relative link to `project-vN.md`, identifies the same document
revision, and holds user decisions, probing findings, source and claim-state
mapping, proposed wording, and a focused list of confirmations still needed.
Each pending confirmation names why it matters and the next question. The
root context index links both files and the local Project index and identifies
the current pair. The local index routes readers to sections of that pair. The document
revision `vN` is separate from the format version `create-project-context@v3`.
Interactive clarifications and incremental decisions update the current pair
without changing `vN`. A new matching pair is required only for a material
redefinition or explicit revision or migration request under SKILL.md; retain
the older pair and point the index to the new pair.

The standard slots organize output; they do not require a module section for
products without modules, a risk inventory, or a decision-authority paragraph.
Include a compact diagram
for a supported multi-actor or branching workflow when it helps show handoffs
or decisions. Keep explicit
operational conditions beside the workflow they govern. A general industry
catalog is research or scope evidence only to the extent the user adopted it;
its typical details are not automatically requirements. The headings do not
replace the trace, claim-state,
readiness, or artifact-store contracts. The request body contains supported
project statements, not review state. Omit unapproved candidates, unknowns,
conflicts, and prompts for decisions from `project-vN.md`; keep them in the
interactive review and `supporting-project-vN.md`. Explain domain terms on first
use so the request stands on its own. Keep `project-vN.md` free of chat-turn
references, requester attribution, confirmation language, approval-history
notes, drafting commentary, and research-method notes. Record inspected sources, claim-state and authority mapping for
consequential `OUT`, `DEL`, `REQ`, and `SC` records, source code repository and
exact commit, readiness, review focus, and drift triggers in the companion
`supporting-project-vN.md`. Record format version and readiness in the supporting document
and root context index, rather than in the request body. The root index locates
the project document, its supporting record, and its local navigation index.
Do not cite an uninspected source.

Keep stable `OUT`, `DEL`, `REQ`, and `SC` IDs and links in the supporting
document according to [contract.md](../../references/contract.md). The reader-facing request
uses plain-language statements without Atlas trace labels. On refresh, follow the artifact's recorded format
unless the user requests migration. Preserve accepted IDs and decisions.

## Downstream meaning

Stack Context, Implementation Context, and ticket planning must be able to
recover these distinctions from the current project document together with its supporting record and
index, without the creating chat:

- observed current state and problem versus desired product and target state;
- accepted outcomes (`OUT`) versus suggested benefits;
- system users and role permissions versus project decision authority, when
  the latter affects a specific project decision;
- the end-product vision, numbered main journey, actors, handoffs, exceptions,
  and external boundary;
- defined data objects and their supported attributes, relationships, and
  use as inputs or outputs in the workflows;
- for a user-facing application, the supported entry and role paths, principal
  data-object maintenance, and first setup needed to begin the core work;
- accepted capabilities and consequential rules (`REQ`) versus examples and
  proposed requirements;
- for a navigable application, supported module groups and sidebar menu
  destinations versus workflow steps and unapproved navigation suggestions;
- committed deliverables (`DEL`), scope exclusions, later work, and transition
  or migration boundary;
- accepted observable success conditions (`SC`) versus review scenarios and
  suggested acceptance conditions, including the agreed delivery-review exit;
  and
- fixed constraints versus material assumptions, risks, dependencies, and open
  decisions, when any apply.

Distinguish `not decided`, `not applicable`, and `out of scope` during review
and in the supporting document. State an exclusion in the request only when it is an actual
project boundary. A complete outline is not a readiness finding. The selected heading guide supplies each
heading's purpose, generation checks, SAFARA illustrations, and placement rules:
[heading-guide.md](heading-guide.md).
