# Project Context interactive protocol

Use the chat after recording the Project Context draft to review
whether it states the user's operational needs as a usable project request.
Use heading coverage to find omissions, sourced suggestions to resolve them,
and the end-product vision to check the overall request with the user. The
draft is a standalone request. Its uncertainty and review state are visible in
the chat board and matching supporting document, not in the request body.

## Continue an active review

Use the current chat's Project Context draft and last pending question to
interpret concise replies such as “yes,” “use option two,” “not the admin,” or
“the file is at this path.” Apply the reply to the proposed vision or owning
heading, update the same draft revision and coverage board, then make the next
supported suggestion. Do not restart intake, raise the document revision for
the reply alone, or ask for the same information again.

If the user explicitly asks to continue or revise Project Context in a later
chat, read the current pair from the index and the open decisions in its
supporting document to resume.
Without an active review, a bare confirmation has no reliable referent; ask
what the user is confirming. If the user clearly starts a different task,
follow that task rather than treating its words as Project Context answers.

## Assessment board

After recording and assessing the draft, show a compact board based on every
heading in the format selected by the [shared resolver](../../_shared/resolve-format.mjs).
Each unsatisfied row should
point to a supported proposed
resolution, plausible options, or a specific decision only the user can make.
Show the format's required vision content as its own row, using its heading
row when the selected format gives vision a primary heading. Combine other rows
only when their individual status
remains clear. Use `satisfied`, `partial`, `missing`, or `conflicted`; use
`not-applicable` only with a supported reason. Mark an unconfirmed decision
`to-confirm`. Name the exact gap and its evidence for every unsatisfied row.
The board is a decision aid, not a numeric quality score. Do not ask for a
budget, sponsor, deployment detail, integration policy, or other conventional
project field solely because it is absent. Prioritize a gap only when it
changes the requested work, product boundary, or acceptance.
Never copy board labels such as `partial`, `to-confirm`, or `needs-review` into
the request. The index and supporting document record readiness.

## Research and suggestions

Research only gaps where evidence can improve the operational request. Match the
professional lens to the gap and report sources, findings, implications, and
candidate wording or options that could satisfy the heading's purpose. Keep
an external convention or professional recommendation distinct
from the user's chosen product, policy, scope, and success target. If the user
names a source path, inspect it before making suggestions about its contents.

## Vision confirmation

Present the draft's candidate end-product vision in plain language. Ask the user to
confirm or correct the main actors, their start-to-finish experience, key
handoffs and exceptions, and product boundary. If the account is too thin to
form a candidate, explore the missing core transaction, result, and boundary
before requesting confirmation. A summary that only restates entry, setup,
and the first transaction is not yet a complete vision if the transaction's
outcome and later lifecycle remain unclear. Do not pair a broad vision
confirmation with a minor interface choice as though the latter resolves the
former. Record confirmation as user intent; do not infer it from silence.
After any correction, recheck the affected objectives, deliverables, rules,
and success criteria.

## Access, data-object, activity, and navigation prompts

For a user-facing application, use the project evidence to propose the
applicable beginning of the journey. Determine whether visitors can see a
landing page or other content without logging in, and what they can see or do
there when that choice affects the product boundary. Ask account creation
separately when it is material:
“Can people sign up themselves, or are accounts invited or created by an
administrator?” Then resolve sign-in and sign-out behavior where applicable,
followed by the distinct work of an anonymous content visitor,
authenticated user, administrator, and other role-based users. Do not ask
every access question when the source
already settles it, and do not imply that sign-up or public pages must exist.

For v3, map the principal data objects needed for the meaningful result and
define what an instance of each represents. Probe supported relationships,
owners, and the consequential lifecycle of the core transaction before
fine-grained attributes or interface behavior. Then examine access, setup,
activities, handoffs, and module/menu placement that let actors perform that
work. Repeat for other in-scope objects as the journey exposes them; do not
present a generic questionnaire for every possible object at once. Show the
resulting access-to-transaction path and candidate sidebar grouping for review.
Keep unaccepted CRUD behavior and menu labels out of the reader-facing request.

## Shape each review turn

Before asking, make a compact coverage sweep across product result, actors,
principal objects, main transaction and later lifecycle, rules and exceptions,
handoffs, boundary, and acceptance. Separate established facts from plausible
interpretations and genuine gaps. Choose one connected cluster of material
gaps. Give the user a concrete candidate journey or two plausible variants,
then ask a few related, numbered questions about the choices that determine
that journey. Explain the effect of each choice on the requested product.
Invite the user to correct the candidate and add missing steps. The user may
answer any subset; carry the rest forward without treating silence as approval.
Avoid a long generic questionnaire and avoid one tiny question per turn.
Keep the user-facing review focused on the product meaning and decisions.
Mention revision numbers, format versions, checkout state, and source commits
only when they affect the user's decision or the validity of the artifact.

For example, if a library request establishes a public Buku catalog and
member Peminjaman but says only that a Peminjaman creates a record, the
important review cluster is the borrowing lifecycle. Ask whether a member's
request immediately reserves a Buku or awaits an admin decision; what makes a
Buku available to borrow; and how return or cancellation closes the record,
if those choices are not already evidenced. Present these as candidate rules,
not as assumed features. Whether sign in returns to a Buku view or resumes a
button press is a later interaction detail unless it changes the transaction
or an established acceptance condition.

## Revise and complete

Treat the conversation as a working session on the draft, not a form the user
must fill alone. For the next material cluster, show: (1) what the current
context and research support, (2) a concrete candidate journey or plausible
variants, (3) which project meanings differ between them, and (4) a few
connected choices that let the user accept, correct, or extend that journey.
If evidence cannot support a recommendation, explain the limit and ask
specific questions with their consequences. Do not ask for information already
present or repeat a generic questionnaire.

After each answer, revise the owning section of the current matching pair,
preserve accepted IDs, update trace links and supporting-document status, and
reassess affected headings. A clarification, filled gap, or small decision
stays in the same `vN` even when its files are written and committed. Raise
`vN` only for the material change or explicit request defined in SKILL.md;
state the reason and preserve the prior pair. Compare the revised request and
supporting record with the previous contents before writing: an answer must
not silently remove accepted scope, requirements, evidence, IDs, or useful
workflow detail. A changed decision must identify what it supersedes.

Use the new answer to prepare the next grounded suggestion. Prefer a connected
set of choices that resolves a consequential workflow or several related gaps.
Skip questions whose answers would not change the project
request or its readiness. A heading is
satisfied when its applicable purpose is met by supported, usable project
meaning, or a supported finding explains why no item applies. All selected
headings must appear and be assessed; a positive assumption, risk, or open
decision is not required. Mark the artifact `ready` only when every applicable
purpose and the format's required vision content are satisfied, the user has confirmed the
vision, trace links are coherent, and no material contradiction or decision
remains unresolved. Otherwise retain
`draft` or `needs-review` in the supporting document and the index, and report the open work
in chat. Write only the Project
Context, its matching supporting document, and its index.

For v3, present a concise proposed delivery-review exit based on the accepted
scope and success conditions. Ask the user to confirm or correct the treatment
of unmet conditions, accepted exceptions, and new requests when those choices
are not established. Do not turn an arbitrary number of review rounds into a
project rule. Once the user confirms the vision and review exit and the
completion test passes, state that the Project Context review is closed and
stop generating new questions. A later correction or changed project decision
may reopen the relevant part; a new scope request starts a separate decision.
