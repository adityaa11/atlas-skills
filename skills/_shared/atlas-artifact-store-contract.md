# Atlas Artifact Store Contract

## Purpose

This contract gives Atlas skills one portable, Git-host-agnostic location for
durable project artifacts. It applies to Project Context, Stack Context,
Implementation Context, tickets, checkpoints, CK feedback, HMN
authorizations, and their indexes. It does not store reusable skill definitions
or source code.

Use the [Atlas Terminology](atlas-terminology.md) for all repository and
commit references in this contract and its consuming skills.

## Required resolution

Before reading or writing a durable artifact, a consuming skill MUST:

1. resolve the code repository root;
2. read its tracked `atlas-workflow.yaml`;
3. optionally read its ignored `atlas-workflow.local.yaml` for a local checkout
   path;
4. resolve the configured artifact checkout, normally mounted at `.atlas`;
5. verify it is a Git worktree whose `origin` matches `expected_remote`; and
6. verify `.atlas/atlas-artifacts.yaml` declares the supported
   `atlas-workflow` layout.

If any condition is missing, ambiguous, or invalid, stop before creating or
updating a durable artifact. Instruct the user to run
`atlas-skills validate-artifacts <code-repo>` and, if needed,
`atlas-skills mount-artifacts <code-repo>`. Never fall back to `.agents`, the
skills repository, a temporary directory, or an invented project path.

The contract uses local Git only and works with GitHub, GitLab, Bitbucket,
Gitea, Azure DevOps, and private Git servers. A Windows junction, Unix
symlink, or no mount at all is an access mechanism, not artifact authority.

## Canonical layout

```text
.atlas/
  atlas-artifacts.yaml
  contexts/
    index.md
    project/
      index.md
      project-v1.md
      supporting-project-v1.md
    stack/
      index.md
      stack-v1.md
      supporting-stack-v1.md
    implementation/
      index.md
  tickets/
    by-id/
      <TICKET-ID>.md
  checkpoints/
  feedback/
  evidence/
```

Use relative links within the artifact repository. The Project Context and its
supporting document share a revision number, as do the versioned Stack Context
and its supporting document. The canonical `contexts/index.md` identifies the
current pairs and Implementation Context entry point, with format, status, and
source code commit. Consumers follow that index instead of assuming a fixed
revision filename. Project Context creates the context index; Stack and
Implementation Context update only their own entries. Ticket-set creation
writes under `tickets/`; GO and CFC write under `checkpoints/`; CK and HMN
write under `feedback/`. Evidence belongs under `evidence/`.

`contexts/index.md` is the authoritative, small registry of current sources.
Give each created context type one current entry: the active document revision,
links to its reader-facing document and matching supporting record, a link to
its local navigation index, format version, readiness status, and exact
source-code commit SHA. Link the Implementation Context entry point when it
exists. The root index does not list individual topics, cases, tickets,
milestones, or historical revisions. A newly written higher `vN` does not
become current until the matching pair and root entry are updated and committed
together. Readiness (`draft`, `needs-review`, `ready`, or `stale`) is separate;
an active revision is not automatically ready. A missing context entry means
that context has not been created; do not invent a path.

`project/index.md` and `stack/index.md` are local navigation maps. Each links
to major sections of the pair selected by the root index and to its separate
revision-history list when one exists. Use relative heading links where they
render reliably. Group related topics; keep detailed workflows, domain
objects, requirement IDs, case IDs, decisions, and evidence in the linked
documents. The local index helps pinpoint a section but cannot select a
different current revision or override root metadata. The Implementation
Context entry point owns its deeper milestone and work-package navigation.

Consumers read the root index first, follow the relevant local index, then
open only the linked sections and directly needed supporting material. Expand
to the full active pair when the task explicitly requires complete coverage,
such as Stack Context discovery from the Project Context. Do not scan all
revisions or the artifact tree to find the current source.

When creating or refreshing a context, update its pair, root entry, and local
navigation index in the same artifact commit; update a separate history list
when a prior pair becomes historical. Preserve other context entries. Verify
that root links resolve inside the validated artifact repository, local links
target the root-selected pair, and the supporting record agrees with the root
entry on revision, format, status, and source-code commit. If any pointer is
missing, broken, or inconsistent, stop and repair it explicitly; do not infer
a current source from filenames or modification times.

## Ticket and workflow lookup

For a new ticket, use an ID unique within the project and stable across its
lifecycle. Keep it filesystem-safe, containing only letters,
digits, hyphens, or underscores and beginning with a letter or digit. Create
`tickets/by-id/<TICKET-ID>.md` in the validated artifact repository when the
ticket set is created. This small locator links the effective ticket record
and its ticket-set index. As GO, CFC, CK, and HMN records are created, update
only that ticket's locator with the latest record path for each applicable
kind in the same artifact commit as the new record. Keep the locator constant
in size: do not copy ticket criteria, findings, evidence, or the event history
into it. The ticket-set index owns the ticket registry and dependencies; the
ticket, checkpoint, review, and authorization records own their content.
Use one link field each for the ticket-set index and effective ticket, followed
by optional latest GO checkpoint, CFC checkpoint, CK record, and HMN record
links. Omit kinds with no record. Keep earlier workflow records linked from
their owning artifacts or a ticket-local history file, outside this locator.
A locator uses this compact shape, with paths relative to itself:

```md
# <TICKET-ID> lookup

Ticket set: [set index](<relative-path>)
Effective ticket: [ticket](<relative-path>)

| Latest record kind | Artifact |
| --- | --- |
| GO checkpoint | [record](<relative-path>) |
| CK review | [record](<relative-path>) |
```

Include only record kinds that exist for that ticket. Update their links
without changing ticket authority or rewriting historical artifacts.

For an exact ticket ID, open its `by-id` locator directly, then follow only
the links needed for the requested workflow step. For scope without a ticket
ID, use the Implementation Context entry point and selected ticket-set index
to identify the ticket first. A locator is a discovery pointer, not approval
or remediation authority: verify the linked ticket ID, source commit, record
sequence, status, and supersession rules in the actual artifacts before acting.
If a locator is missing or stale for a new ticket, repair it explicitly rather
than scanning the artifact tree and silently treating the newest filename as
current. Existing tickets without locators remain discoverable through their
set index or an explicit path until they are migrated.

A code repository may impose a documented, repository-specific artifact layout
for its own tests. That override applies only while executing skills in that
repository, not when the skills are exported to another code repository.

## Immutable evidence references

A new checkpoint or review MAY reference an existing committed evidence object
in the same validated artifact repository instead of copying it to a new path.
A reference identifies the artifact-repository commit, path
at that commit, and Git blob SHA; a path or blob SHA alone is insufficient.
Record the code commit originally observed, the scenario/route or other subject,
viewport/environment when relevant, and what was observed. The new checkpoint
or review still identifies its own exact current code commit under the source
binding rule below. The consuming Review Contract decides whether that prior
observation is applicable to a current obligation.

Before relying on a reference, verify that the path resolves to the stated blob
at the stated artifact commit in the validated repository and that a reviewer
can retrieve it. A missing, ambiguous, changed, or inaccessible object is not
evidence: make a new observation or report the row unproven. Referencing an
object never changes its historical source binding, creates a new observation,
or excuses required validation. Do not overwrite, move, delete, or rewrite
historical evidence to consolidate references. A separate manifest or new
directory is not required; the existing checkpoint/review evidence ledger may
hold these locators.

## Source binding and commits

Every durable artifact MUST identify the code repository and exact code commit
SHA it used. Artifact creation updates only the artifact
repository: stage only the authored artifact and directly related index or
manifest update, then commit there. Do not stage, commit, or modify code
repository files as part of artifact creation.

Before writing, capture the artifact repository's Git status and keep an
explicit list of paths the current operation creates or changes. The index
MUST be clean before staging: a pre-existing staged entry is ambiguous and
requires stopping. Preserve pre-existing changes; never reset, stash, stage,
or commit them.

Pre-existing tracked modifications, deletions, or renames outside the current
operation's explicitly owned paths do not block an artifact write when the
index is clean and those changes can be left untouched. Record the pre-write
status, write only the operation's owned paths, and stage and commit an explicit
allowlist of those paths. Stop if an owned path already has a pre-existing
change, a conflict exists, or ownership of a path is ambiguous. Never include,
overwrite, repair, reset, or stash unrelated changes.

Pre-existing untracked artifacts do not by themselves make a ticket-set
creation ambiguous. In that case the ticket-set operation MAY continue only when it:

1. records the pre-write untracked-path inventory;
2. writes only its newly allocated ticket-set paths and directly related clean
   index or manifest updates;
3. stops before writing if a target path already exists in the pre-write
   inventory; and
4. stages and commits an explicit allowlist consisting solely of its authored
   paths and those directly related index or manifest updates.

In particular, an operation MUST NOT stage an existing untracked path merely
because it is under `tickets/`, `checkpoints/`, `feedback/`, or `evidence/`.
This exception does not authorize a mixed commit, nor does it apply when the
operation cannot determine ownership of every path it would stage. Push
behavior depends on the user's Git credentials and repository policy; do not
store credentials in configuration or artifacts.
