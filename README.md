# Atlas Skills

Version: `V.A.2.0.0`. See [release notes](RELEASE_NOTES.md) for all changes on
the `worker1` branch.

Reusable Atlas workflow skills and command-line setup for a separate artifact
repository. The code repository keeps source code; the artifact
repository stores durable contexts, tickets, checkpoints, reviews, and
authorizations.

## Prerequisites

- Git must be installed and available on `PATH`.
- The code repository and its artifact repository must both be cloned
  locally.
- On macOS and Linux, install PowerShell 7 (`pwsh`).

## Setup

### Windows

```powershell
.\atlas-skills.cmd export C:\Workspace\payments-service
```

### macOS

```bash
pwsh ./atlas-skills.ps1 export /workspace/payments-service
```

### Linux

```bash
pwsh ./atlas-skills.ps1 export /workspace/payments-service
```

The `export` command creates these files in the code repository:

```text
atlas-workflow.yaml         # commit this file
atlas-workflow.local.yaml   # local-only; ignored by Git
```

Update the tracked configuration with the canonical remote of the artifact
repository:

```yaml
# atlas-workflow.yaml
artifact_store:
  expected_remote: git@github.com:acme/payments-service-artifacts.git
```

Update the ignored local override with the local checkout path:

```yaml
# Windows: atlas-workflow.local.yaml
artifact_store:
  checkout_path: C:\Workspace\payments-service-artifacts
```

```yaml
# macOS/Linux: atlas-workflow.local.yaml
artifact_store:
  checkout_path: /workspace/payments-service-artifacts
```

Run the setup command after both YAML files are ready. It validates the current
configuration and Git remote, initializes the artifact store if necessary, and
mounts it at `.atlas` in the code repository.

### Windows

```powershell
.\atlas-skills.cmd init-artifacts C:\Workspace\payments-service
```

### macOS

```bash
pwsh ./atlas-skills.ps1 init-artifacts /workspace/payments-service
```

### Linux

```bash
pwsh ./atlas-skills.ps1 init-artifacts /workspace/payments-service
```

Windows uses a directory junction. macOS and Linux use a symbolic link.

## Resulting layout

```text
code-repo/
├─ .agents/skills/atlas-skills/  # local skill junction; ignored by Git
├─ .atlas/                       # mount to artifact repository; ignored by Git
├─ atlas-workflow.yaml            # tracked
└─ atlas-workflow.local.yaml      # ignored

artifact-repo/
├─ atlas-artifacts.yaml
├─ contexts/
│  ├─ index.md
│  ├─ project/
│  │  ├─ index.md
│  │  ├─ project-vN.md
│  │  └─ supporting-project-vN.md
│  ├─ stack/
│  │  ├─ index.md
│  │  ├─ stack-vN.md
│  │  └─ supporting-stack-vN.md
│  └─ implementation/
├─ tickets/
│  └─ by-id/<TICKET-ID>.md  # created with each new ticket
├─ checkpoints/
├─ feedback/
└─ evidence/
```

## Current workflow and artifact updates

- Exported skills use the artifact layout above. The immutable
  `pc-<lowercase UUID v4>` bundle under `contexts/<id>/` is a test-only override
  for skill execution in this `atlas-skills` checkout.
- Project Context uses format `v3`. Stack Context uses format `v5`, with case
  discovery, stack contributions for each case, validation candidates, and a
  supporting source-to-case record. The format version is separate from the
  `vN` document revision in filenames. The current formats are registered in
  `skills/_shared/formats/registry.json` and resolved with
  `node skills/_shared/resolve-format.mjs <skill-name>`.
- Artifact-producing skills validate the configured artifact checkout and
  remote before writing. Each artifact identifies the exact source-code commit.
  Artifact commits stage only paths owned by that operation, preserving other
  work in both repositories.

`contexts/index.md` is the small, authoritative registry of current sources.
Each entry links the active document pair and its local navigation index,
with revision, format, readiness, and source-code commit. The root index does
not list topics or old revisions. `project/index.md` and `stack/index.md`
route readers to sections of the pair selected by the root; their history
links remain separate. The Implementation Context entry point owns its own
deeper navigation. A higher `vN` file becomes current only when the pair and
root entry are updated together. Skills follow root to local index to the
needed section, reading the full active pair only when the task requires it.

For a ticket ID, `tickets/by-id/<TICKET-ID>.md` points to the effective ticket,
its set index, and the latest GO/CFC/CK/HMN records. The linked records remain
the authority for status and decisions; the locator only narrows the lookup.

The test-only layout in `atlas-skills-artifacts` is:

```text
.atlas/                                 # link to the artifact checkout
├─ atlas-artifacts.yaml
├─ contexts/
│  ├─ index.md                        # project-discovery instructions
│  ├─ catalog/pc-<uuid>.md            # searchable project card
│  └─ pc-<uuid>/
│     ├─ index.md
│     ├─ project/{index.md,project-vN.md,supporting-project-vN.md}
│     ├─ stack/{index.md,stack-vN.md,supporting-stack-vN.md}
│     ├─ implementation/
│     ├─ tickets/
│     │  └─ by-id/<TICKET-ID>.md
│     ├─ checkpoints/{go,cfc}/
│     ├─ feedback/{ck,hmn}/
│     └─ evidence/
└─ tests/dataset/pc-<uuid>/runs/<run-id>/
   ├─ conversation.jsonl
   ├─ result.json                         # when available
   └─ turn-N.jsonl                        # only when a raw trace exists
```

## Testing skills in this repository

The `atlas-skills` and `atlas-skills-artifacts` repositories are separate Git
checkouts. In this source checkout, the tracked `atlas-workflow.yaml` names the
expected artifacts remote. The ignored `atlas-workflow.local.yaml` names its
absolute local `checkout_path`. `init-artifacts` validates that checkout and
mounts it at `.atlas`; `mount-artifacts` recreates a missing mount. On Windows
the mount is a directory junction, and on macOS/Linux it is a symbolic link.
It is a local filesystem link, not a second copy of the artifacts.

For example, with both repositories cloned next to each other on Windows:

```powershell
# In C:\Workspace\atlas-skills
# Check atlas-workflow.yaml: artifact_store.expected_remote is the artifacts Git remote.
# Set the ignored atlas-workflow.local.yaml to:
# artifact_store:
#   checkout_path: C:/Workspace/atlas-skills-artifacts
.\atlas-skills.cmd init-artifacts C:\Workspace\atlas-skills
Get-Item .atlas | Select-Object FullName,LinkType,Target
```

For a missing mount with otherwise valid configuration, run
`.\atlas-skills.cmd mount-artifacts C:\Workspace\atlas-skills`. Do not add
`.atlas/` or `atlas-workflow.local.yaml` to this source repository; both are
ignored. In the artifacts checkout, copy
`atlas-test.local.example.yaml` to the ignored `atlas-test.local.yaml` and set
`atlas_skills_path` to the absolute path of this source checkout:

```yaml
atlas_skills_path: C:/Workspace/atlas-skills
```

When `.atlas/tests/dataset/skill-test-mode.yaml` has `enabled: true`, executing
any skill under this repository's `skills/` directory is a test run, whether
invoked explicitly or selected by an agent. Merely reading or editing a skill
definition is not a test run. Before execution, the run resolves the dataset
format with `node .atlas/tests/_shared/resolve-format.mjs dataset`, reads its
format and recording guide, verifies `atlas-test.local.yaml` points back to
this checkout, and resolves the project bundle ID. A new Project Context test
allocates a new project ID before its first dataset record; later skill tests
for the same project reuse that ID.

Each test writes a unique run under
`.atlas/tests/dataset/<id>/runs/<run-id>/`, with `<id>` matching
`.atlas/contexts/<id>/`. `conversation.jsonl` records the exact submitted user
messages and observed assistant responses in order. Raw traces and grading
remain separate. The test record does not replace the Project, Stack, or other
artifact that the skill normally creates, and generated test artifacts stay in
the artifacts checkout. The ignored testing configuration is required only for
skill execution in test mode; commands such as `export` and `validate` do not
need it.

## Commands

The exported skills include `modern-web-guidance`. In a target repository, use
`$modern-web-guidance` for browser API guidance or a requested legacy scan. It
bundles the `modern-web-guidance@1.0.1` CLI and guides. No npm installation or
network fetch is needed in the target repository. Running the CLI requires
Node.js 22 or newer; the guides can also be read directly from the exported
skill directory.

| Purpose | Windows | macOS / Linux |
| --- | --- | --- |
| Show help | `.\atlas-skills.cmd help` | `pwsh ./atlas-skills.ps1 help` |
| Export skills and config templates | `.\atlas-skills.cmd export <code-repo>` | `pwsh ./atlas-skills.ps1 export <code-repo>` |
| Initialize and mount artifact store | `.\atlas-skills.cmd init-artifacts <code-repo>` | `pwsh ./atlas-skills.ps1 init-artifacts <code-repo>` |
| Recreate a missing `.atlas` mount | `.\atlas-skills.cmd mount-artifacts <code-repo>` | `pwsh ./atlas-skills.ps1 mount-artifacts <code-repo>` |
| Validate skill definitions | `.\atlas-skills.cmd validate` | `pwsh ./atlas-skills.ps1 validate` |
| Show version | `.\atlas-skills.cmd version` | `pwsh ./atlas-skills.ps1 version` |

For private Git hosting, use the remote URL and credentials already configured
for the local Git checkout. Atlas Skills does not store or request credentials.
