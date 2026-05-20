---
name: design-review
description: Run a design critique of the current portfolio state against the documented design principles. Returns a structured report of violations and passes.
---

# Design Review

Delegates a full design critique to the `design-critic` subagent and summarises results.

## Steps

**1. Identify what changed**
Check git status or the current conversation context to know which files were modified.

**2. Spawn the design-critic agent**

Prompt:
> Review the Sari Shapira portfolio. Read docs/design-principles.md and src/design/tokens.css first. Then inspect [list the changed files, or all of src/components/ and src/pages/ for a full audit]. Run through every item in your checklist and return numbered PASS/VIOLATION findings. Be specific about the exact element and the exact fix.

**3. Present results grouped by severity**

- **Errors (must fix)**: principle violations that will ship broken design
- **Warnings (fix if time allows)**: borderline cases, minor deviations
- **Passing**: explicitly list what's correct — this confirms the checklist ran

**4. Recommend next action**

Either:
- "Ready for visual-qa pass" — no errors found
- "Fix [N] errors before continuing" — list exact files and lines

## Shortcut: review just changed files

If you know which files changed, pass them explicitly to the subagent to keep its context lean:
> Review only: [file1.jsx, file2.css] against docs/design-principles.md
