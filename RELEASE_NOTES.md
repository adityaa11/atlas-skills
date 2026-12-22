# Release notes (draft)

## Unreleased — changes after the current `0.2.0` version

These notes cover the recent changes in `atlas-skills` (`27f5964` through
`fc96e95`) and the related test records and evaluator launchers in
`atlas-skills-artifacts` (`5c08d66` through `ae11b57`). No release tag or
version update is included.

### For repositories using `export`

- Project and Stack Contexts now use matching versioned document and supporting
  record pairs. `contexts/index.md` selects the current pair, while
  `project/index.md` and `stack/index.md` provide section navigation. A newer
  filename alone does not make a revision current.
- New tickets receive stable `tickets/by-id/<TICKET-ID>.md` lookup files. The
  lookup points to the effective ticket, its set, and the latest applicable
  GO, CFC, CK, and HMN records. The linked records remain the authority for
  workflow decisions.
- `create-stack-context` now discovers consequential cases from the Project
  Context, records source-to-case coverage, states required guarantees, maps
  selected technologies to cases, and separates experimental options behind
  explicit validation gates. New Stack Contexts use format `v5`; the format
  version is separate from the document revision.
- The README documents the artifact layout and current-source lookup rules.

The exported artifact layout remains the project-wide `contexts/`, `tickets/`,
`checkpoints/`, `feedback/`, and `evidence/` layout. Multiple active Project
Context bundles in one exported artifact store are not supported by this
change.

### Repository skill testing

- Tests run in this `atlas-skills` checkout use immutable `pc-<UUID v4>` project
  bundles under `contexts/<id>/`. Each bundle has its own current-context
  index, ticket and workflow records, and dataset runs. The root
  `contexts/index.md` is a project-discovery entry point in test mode.
- Test conversations and results for the videobelajar Project Context and
  library Stack Context were recorded in `atlas-skills-artifacts` under their
  matching project IDs.
- The artifacts repository now includes local SkillEvaluator launchers and a
  configuration example. Credential values are supplied through a local
  ignored `.env` file.

The project-bundle layout is a repository test override. It does not apply to
repositories linked through `export`.

### Validation and current limits

- The Project and Stack format resolvers select `v3` and `v5`, respectively.
  The newly committed dataset JSONL files parsed with consecutive sequence
  values.
- The archived `create-project-context` SkillEvaluator benchmark is marked
  **incomplete**: required Tier 2 evidence is missing and Tier 3 was not run.
  The report is an evaluation record, not a release pass.
- Existing artifact checkouts may need their context indexes and local
  navigation maps aligned with the new lookup contract when those contexts
  are next refreshed. Historical revisions should remain at their recorded
  paths.
