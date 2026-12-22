# Atlas Project Context Format v2

The resulting document is a reader-facing operational-needs project request.
It should be possible to read it from the present problem through the requested
working result and its acceptance, as in the SAFARA business PRD. Use SAFARA
for the information relationship, not as a required domain-specific outline.

Use these four literal `##` headings, in order, for a new
`.atlas/contexts/project/project-vN.md`:

```md
# Project Context — <project name>

## Context

## Stakeholders and Governance

## Business Workflows

## Success and Acceptance
```

The four `##` headings are the only standardized headings. Under Business
Workflows, make the end-product vision explicitly identifiable in prose or an
optional subsection. It must explain the finished product, main actors,
meaningful result, and consequential boundary. The end-to-end experience,
handoffs, and important exceptions must also be understandable, whether in
that vision, an overview, or named workflow sections. All `###` and `####`
headings are conditional. Do not create empty sections or invent a workflow
to fill the outline.

`## Context` owns project identity, the evidenced current problem and baseline,
requested change, objectives, scope, non-goals, target state, and
project-wide constraints or assumptions when consequential.
`## Stakeholders and Governance` owns users and responsibilities, plus decision
authority and approval boundaries when material. `## Business Workflows` owns the
vision and meaningful business, operational, consumer, or lifecycle flows,
including their high-level capabilities and consequential local rules.
For a user-facing application, show the applicable entry and access path,
initial actor paths, and domain data needed before its first meaningful
transaction. Follow later in-scope domains through their data maintenance,
activities, decisions, and handoffs. Keep role responsibilities in
Stakeholders and Governance; describe access and setup steps in Business
Workflows when they affect the journey.
For a navigable application, Business Workflows also gives supported direction
for how users find that work: the module groups and menu destinations expected
in the sidebar, their workflow purpose, and their initial or later scope.
Do not treat workflow headings or every capability as automatic menu items.
`## Success and Acceptance` owns committed deliverables, observable
success conditions, acceptance basis, and representative review
scenarios when supported. Place shared rules once at their appropriate authority
boundary and
refer to them from affected workflows where useful.

The matching `supporting-project-vN.md` is a separate review record. It
starts with a relative link to `project-vN.md`, identifies the same document
revision, and holds user decisions, probing findings, source and claim-state
mapping, proposed wording, and a focused list of confirmations still needed.
Each pending confirmation names why it matters and the next question. The
context index links both files and identifies the current pair. The document
revision `vN` is separate from the format version `create-project-context@v2`.
Interactive clarifications and incremental decisions update the current pair
without changing `vN`. A new matching pair is required only for a material
redefinition or explicit revision or migration request under SKILL.md; retain
the older pair and point the index to the new pair.

The four headings organize output; they do not require a module section for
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
and context index, rather than in the request body. The context index locates
the project document and its supporting record. Do not cite an uninspected source.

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
- the end-product vision, actors, handoffs, exceptions, and external boundary;
- for a user-facing application, the supported entry and role paths, domain
  data maintenance, and first setup needed to begin the core work;
- accepted capabilities and consequential rules (`REQ`) versus examples and
  proposed requirements;
- for a navigable application, supported module groups and sidebar menu
  destinations versus workflow steps and unapproved navigation suggestions;
- committed deliverables (`DEL`), scope exclusions, later work, and transition
  or migration boundary;
- accepted observable success conditions (`SC`) versus review scenarios and
  suggested acceptance conditions; and
- fixed constraints versus material assumptions, risks, dependencies, and open
  decisions, when any apply.

Distinguish `not decided`, `not applicable`, and `out of scope` during review
and in the supporting document. State an exclusion in the request only when it is an actual
project boundary. A complete outline is not a readiness finding. The selected heading guide supplies each
heading's purpose, generation checks, SAFARA illustrations, and placement rules:
[heading-guide.md](heading-guide.md).
