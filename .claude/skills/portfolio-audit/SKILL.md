---
name: portfolio-audit
description: Full pre-deploy audit. Runs lint, schema validation, build, accessibility, performance, and content voice checks in sequence. A single failure blocks deploy.
---

# Portfolio Audit

Run all quality gates before deploying. Stop at the first failure and report it.

## Gate 1 — Lint

```bash
export PATH="/c/Users/alexl/AppData/Roaming/fnm/node-versions/v22.22.3/installation:$PATH"
npm run lint
```

If lint fails: report each error with file and line. **Stop. Do not proceed.**

## Gate 2 — Schema validation

```bash
export PATH="/c/Users/alexl/AppData/Roaming/fnm/node-versions/v22.22.3/installation:$PATH"
npm run validate
```

If validation exits with code 1: list which fields are missing. **Stop. Do not proceed.**

## Gate 3 — Production build

```bash
export PATH="/c/Users/alexl/AppData/Roaming/fnm/node-versions/v22.22.3/installation:$PATH"
npm run build
```

If build fails: report the error. **Stop. Do not proceed.**

## Gate 4 — Accessibility & performance

Spawn the `a11y-perf-auditor` subagent to run its full checklist. If it reports any blocking issues (alt text missing, ARIA labels missing, `[NEEDS: ...]` placeholders), **Stop. Do not proceed.**

## Gate 5 — Content voice check

Spawn the `content-editor` subagent with this prompt:
> Scan all files in src/content/projects/*.js. Report:
> 1. Any `[NEEDS: ...]` placeholders still present (block deploy)
> 2. Any phrases from the NEVER list in docs/voice.md
> 3. Any section openings that start with "The goal was..."
> Return: PASS if none found, or a numbered list of exact findings.

If content-editor reports blockers: **Stop. Do not proceed.**

## Gate 6 — Design review

Spawn the `design-critic` subagent for a final visual pass on all pages.
If it reports any VIOLATION: **Stop. Report the violations to fix.**

## Final report

```
## Portfolio Audit — [date]

Gate 1 — Lint:        ✓ PASS / ✗ FAIL
Gate 2 — Schema:      ✓ PASS / ✗ FAIL  
Gate 3 — Build:       ✓ PASS / ✗ FAIL
Gate 4 — A11y/Perf:   ✓ PASS / ✗ FAIL
Gate 5 — Voice:       ✓ PASS / ✗ FAIL
Gate 6 — Design:      ✓ PASS / ✗ FAIL

Verdict: READY TO DEPLOY / BLOCKED — fix [N] issue(s) first
```

Only say "ready to deploy" when all 6 gates show PASS.
