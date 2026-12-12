# Repository skill test mode

When `.atlas/tests/dataset/skill-test-mode.yaml` has `enabled: true`, treat any execution of a skill defined under this repository's `skills/` directory as a test run. The `.atlas` mount points to `atlas-skills-artifacts`. This applies whether the user names the skill or the agent selects it to carry out the user's request. Reading a skill to inspect or edit its definition is not an execution.

For each test run:

1. Resolve the dataset format with `node .atlas/tests/_shared/resolve-format.mjs dataset` and read its format and recording guide.
2. Read the ignored `.atlas/atlas-test.local.yaml` and require its `atlas_skills_path` to point to this Git checkout. This config is optional for all non-testing commands, but required before a skill test run. Create a unique run directory under `.atlas/tests/dataset/runs/`. Record the exact submitted user message and observed assistant response in `conversation.jsonl`, following `dataset@v1`. Append each message when it is submitted or observed; keep one `run_id` and consecutive `seq` values across follow-up turns in the same run. Do not invent messages, timestamps, or responses.
3. Keep raw trace and grading separate from `conversation.jsonl`. If a raw trace is available, save it as `turn-N.jsonl` and use `trace_path` on the assistant record. Do not claim a trace exists when it does not.
4. Record a failed invocation's submitted user message even if there is no assistant response; put failure details in `result.json` when available.
5. Before finishing, check that the recorded JSONL parses and follows the selected dataset format. Report the run path to the user.

This test recording is separate from the artifact a skill creates. Continue the skill's normal workflow, including its artifact-store rules. Never substitute a dataset record for a required project artifact or commit unrelated repository changes. Do not write test runs or generated test artifacts into atlas-skills.
