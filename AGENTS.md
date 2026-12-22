# Repository skill test mode

When `.atlas/tests/dataset/skill-test-mode.yaml` has `enabled: true`, treat any execution of a skill defined under this repository's `skills/` directory as a test run. The `.atlas` mount points to `atlas-skills-artifacts`. This applies whether the user names the skill or the agent selects it to carry out the user's request. Reading a skill to inspect or edit its definition is not an execution.

For each test run:

1. Resolve the dataset format with `node .atlas/tests/_shared/resolve-format.mjs dataset` and read its format and recording guide.
2. Read the ignored `.atlas/atlas-test.local.yaml` and require its `atlas_skills_path` to point to this Git checkout. This config is optional for all non-testing commands, but required before a skill test run. Resolve the selected project bundle ID before executing the skill. Create a unique run directory under `.atlas/tests/dataset/<id>/runs/`, where `<id>` exactly matches `.atlas/contexts/<id>/`. Record the exact submitted user message and observed assistant response in `conversation.jsonl`, following the selected dataset format. Append each message when it is submitted or observed; keep one `run_id` and consecutive `seq` values across follow-up turns in the same run. Do not invent messages, timestamps, or responses.
3. Keep raw trace and grading separate from `conversation.jsonl`. If a raw trace is available, save it as `turn-N.jsonl` and use `trace_path` on the assistant record. Do not claim a trace exists when it does not.
4. Record a failed invocation's submitted user message even if there is no assistant response; put failure details in `result.json` when available.
5. Before finishing, check that the recorded JSONL parses and follows the selected dataset format. Report the run path to the user.

This test recording is separate from the artifact a skill creates. Continue the skill's normal workflow, including its artifact-store rules. Never substitute a dataset record for a required project artifact or commit unrelated repository changes. Do not write test runs or generated test artifacts into atlas-skills.

# Project bundle identity in repository tests

This section overrides only the shared contract's artifact layout and the
exported skills' default paths while executing skills in this `atlas-skills`
checkout with test mode enabled. It does not apply to repositories using
`export`. A new `create-project-context` test creates an immutable ID of the
form `pc-<lowercase UUID v4>` before its first dataset record. Generate it
securely and verify that neither the ID nor its directory exists. Later skill
tests for the same project reuse that ID. The dataset record and artifact
bundle must identify the same project. A test without a resolvable project ID
cannot run.

Write the Project Context pair under `.atlas/contexts/<id>/project/` and
record its current revision in `.atlas/contexts/<id>/index.md`. Use
`.atlas/contexts/<id>/project/index.md` and `stack/index.md` for local
navigation; the bundle index remains the sole authority for current pairs.
Use `.atlas/contexts/index.md` as the project-discovery entry point. An
explicit ID resolves directly to `.atlas/contexts/<id>/index.md`; for a name,
search only `.atlas/contexts/catalog/` cards and choose an unambiguous match.
When a Project Context creates or renames a project, create or update the
deterministic `.atlas/contexts/catalog/<id>.md` card with its ID, current name,
observed former names, and bundle link. Keep the root discovery file stable;
the cards never select a context revision. Translate all
default artifact paths in the shared contract and skills to this test bundle:
Stack Context goes under `stack/`, Implementation Context under
`implementation/`, tickets under `tickets/`, checkpoints under
`checkpoints/go/` or `checkpoints/cfc/`, CK/HMN feedback under `feedback/ck/`
or `feedback/hmn/`, and evidence under `evidence/`. All are children of
`.atlas/contexts/<id>/`. The bundle's `index.md` replaces the default
current-context role of `.atlas/contexts/index.md`; in test mode that root file
is the project catalog. Keep each project's records and
references inside its own bundle. Treat prior flat and
`contexts/projects/<id>/` records as legacy; do not attach a later project's
test run to them.

For new tickets in a selected test bundle, translate the shared ticket locator
to `.atlas/contexts/<id>/tickets/by-id/<TICKET-ID>.md`. GO, CFC, CK, and HMN
update only that ticket's locator with their latest record link while their
actual records remain under the bundle's checkpoint or feedback directories.
