# Atlas Project Context Format v1

Use these literal headings, in order, for `.atlas/contexts/project.md`:

```md
# Project Context — <project name>

> Format: create-project-context@v1

## Project overview and rationale
### End-product vision
## Objectives and expected benefits
## Scope and deliverables
## Stakeholders and decision authority
## High-level product requirements
## Project success criteria
## Assumptions and constraints
## Risks, dependencies, and open decisions
## Evidence and status
```

The version marker records the selected format version. `### End-product vision`
is required within the opening heading. It summarizes the complete intended
experience across main actors, from entry to meaningful result, including
consequential handoffs, boundaries, and exceptions. Link relevant `OUT` and
`DEL` records without making a second requirements inventory.

Keep all nine headings as stable navigation and assessment points. Add other
`###` subsections only when they help explain a material domain, current state,
or transition. A simple project may use a few supported sentences per heading;
a complex one may need tables and linked evidence. A section does not require
a positive assumption, constraint, risk, dependency, or open decision when a
supported check finds none. State that finding briefly. Mark an unexamined
material gap `unknown` or `to-confirm` and reflect it in readiness. Do not
manufacture content to fill the outline.

Read [heading-guide.md](heading-guide.md) for each heading's purpose and
generation check. The `OUT`, `DEL`, `REQ`, and `SC` IDs are Atlas trace
conventions, not fields required by an external standard. Project Context
records project meaning and boundaries; it does not authorize an architecture,
implementation plan, or ticket backlog.
