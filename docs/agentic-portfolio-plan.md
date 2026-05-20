# Agentic Development Scaffold — UX/Product Designer Portfolio

A plan for restructuring this portfolio so that AI agents (Claude Code) can reliably
design, plan, write, and ship it — and keep it a living product over time.

> Status: proposal. Nothing here is built yet. See the phased roadmap at the end.

---

## 1. Why scaffold at all

A portfolio is a UX artifact about UX work — it must itself demonstrate good design.
That creates a specific tension for agentic development:

- **Content changes constantly** (new case studies, refined copy, metrics) — agents
  must edit it without risking layout regressions.
- **Design quality is subjective and visual** — agents can't "see" the result the way
  a code test passes. We need explicit critique loops and visual checks.
- **The repo is small but personal** — Sari's voice, her process, her decisions. Agents
  need a brief and a style guide, or they will produce generic filler.

The scaffold answers three questions for any future agent: *what good looks like*
(briefs, principles), *where content lives* (content-as-data), and *how to verify*
(design critique + visual/perf gates).

### What experts say a great portfolio needs

Synthesized from current (2026) UX-portfolio guidance — see Sources:

- **3–5 deep case studies**, not a gallery. Each one shows *thinking*, not just screens.
- **Story structure**, not a feature list: problem → process → decisions → impact.
- **Concrete openings** — name the business risk or user pain, never "improve the UX."
- **Scannable & fast** — recruiters decide in minutes; mobile-first; quick load.
- **The portfolio itself is the proof** — 94% of first impressions are design-related.
- **A living product** — document while designing; iterate continuously.

### What experts say agentic development needs

Synthesized from current Claude Code architecture guidance — see Sources:

- **Four config layers**: `CLAUDE.md`, Skills, Hooks, Subagents.
- **CLAUDE.md = WHAT / WHY / HOW**, under ~200 lines, specific rules, `@file` references.
- **Subagents** own bounded tasks with their own context (review, QA, research).
- **Skills** are on-demand instruction packages loaded only when matched.
- **Hooks** enforce gates automatically (format on edit, verify before "done").
- **Compound engineering**: every recurring mistake becomes a new written rule.

---

## 2. Principles for this repo

1. **Content is data, code is presentation.** Case study text/metrics/images live in
   structured files; React components are dumb renderers. An agent editing copy should
   never touch JSX.
2. **One source of truth per concern.** Design tokens in one place, project data in one
   place, copy voice in one guide.
3. **Every case study follows the same schema** so a generic renderer works and quality
   is consistent. Bespoke layouts are the exception, justified per project.
4. **Verification is explicit.** Design changes get a critique pass; visual + perf +
   a11y gates run before anything is called done.
5. **Briefs over guesses.** Agents read `docs/brief.md` and `docs/voice.md` before
   writing content — no inventing Sari's career.

---

## 3. Target repository structure

```
Portfolio/
├── CLAUDE.md                      # already exists — extend (see §6)
├── docs/
│   ├── agentic-portfolio-plan.md  # this file
│   ├── brief.md                   # who Sari is, target roles, audience, goals
│   ├── voice.md                   # tone, copy do/don'ts, first-person rules
│   ├── design-principles.md       # layout, type, motion, spacing rules
│   └── case-study-schema.md       # the content contract (see §4)
├── src/
│   ├── content/
│   │   ├── projects/
│   │   │   ├── taro.js            # one file per case study, schema-conformant
│   │   │   ├── pawsteps.js
│   │   │   └── genielabs.js
│   │   ├── projects.index.js      # ordered list + card metadata
│   │   └── site.js                # name, tagline, about, contact, CV link
│   ├── design/
│   │   └── tokens.css             # all CSS custom properties (extracted)
│   ├── components/                # dumb renderers, driven by content
│   ├── pages/
│   │   └── CaseStudy.jsx          # ONE data-driven renderer for all studies
│   └── ...
├── .claude/
│   ├── agents/                    # subagents (see §6)
│   ├── skills/                    # skills (see §6)
│   └── settings.json              # hooks + permissions
└── tasks/
    └── lessons.md                 # compound-engineering log
```

The biggest structural change: **collapse `TaroCaseStudy.jsx` (bespoke) and
`CaseStudy.jsx` (generic) into one data-driven `CaseStudy.jsx`**, and move the hardcoded
project array out of `ProjectsSection.jsx` into `src/content/`.

---

## 4. Content architecture — the case study schema

Each `src/content/projects/<slug>.js` exports an object matching the expert-recommended
7-part case study structure. This is the *contract* between content-editing agents and
the renderer.

```js
export default {
  meta: {
    slug: 'taro',
    title: '',            // Impact + scope + product
    subtitle: '',
    company: '',
    role: '',
    team: '',
    timeline: '',
    tools: [],
    cover: '',            // image path
    chips: [],            // shown on the project card
  },
  overview: {             // problem framing — concrete pain/risk, not generic
    problem: '',
    summary: '',
    highlights: [],       // 4–5 key facts
  },
  discovery: {            // research: why / what found / so what
    methods: [ { name: '', why: '', finding: '', influence: '', media: [] } ],
  },
  process: {              // abstract → concrete; include what failed
    steps: [ { stage: '', decision: '', rationale: '', media: [] } ],
  },
  finalDesign: {          // why this solution; alternatives; before/after
    rationale: '',
    alternatives: [],
    gallery: [],
  },
  impact: {               // metrics first; testimonials if no data
    metrics: [ { label: '', value: '' } ],
    testimonials: [],
  },
  learnings: {            // honest reflection, 3–4 points
    points: [],
  },
}
```

`docs/case-study-schema.md` documents every field with rules ("openings must name a
concrete pain", "each method must answer why/what/so-what", "target 600–1,500 words").
Agents validate against it; ideally a lightweight schema check runs in CI.

---

## 5. Design system layer

- Extract every CSS custom property from `index.css` into `src/design/tokens.css` —
  color, type scale, spacing, radius, motion durations/easings, breakpoints.
- `docs/design-principles.md` states the rules an agent must respect: type pairing,
  spacing rhythm, max content width, motion budget, light/dark parity.
- Result: a visual change becomes "edit a token" or "follow a documented rule," which
  an agent can do safely and a critique agent can check against.

---

## 6. Agent infrastructure

### CLAUDE.md (extend the existing file)

Keep it under ~200 lines. Add, beyond the current Commands/Architecture sections:

- **WHAT**: this is Sari Shapira's product-design portfolio; primary goal = land
  product/UX design roles.
- **WHY / rules (MUST / NEVER)**:
  - Case study content MUST live in `src/content/`; NEVER hardcode copy in JSX.
  - Content MUST conform to `@docs/case-study-schema.md`.
  - Copy MUST follow `@docs/voice.md`; NEVER invent biography or metrics.
  - Styling MUST use tokens from `@src/design/tokens.css`.
  - Light/dark parity is required for every change.
- **HOW**: build/preview commands, the design-review and visual-QA gates, deploy flow.

### Subagents — `.claude/agents/`

| Agent | Role | Tools |
|---|---|---|
| `design-critic` | Reviews layout/type/spacing/hierarchy against `design-principles.md`; returns concrete fixes. | read-only |
| `content-editor` | Writes/edits case study copy to schema + voice; flags missing info instead of inventing. | read + edit content only |
| `frontend-dev` | Implements components/renderers; touches JSX/CSS. | full edit |
| `visual-qa` | Runs the app, screenshots key pages in light + dark + mobile, reports regressions. | bash + browser |
| `a11y-perf-auditor` | Contrast, keyboard nav, alt text, Lighthouse/bundle checks. | bash + read |

The main agent plans and integrates; specialists keep their own context clean.

### Skills — `.claude/skills/`

- **`new-case-study`** — scaffolds `src/content/projects/<slug>.js` from the schema,
  adds it to `projects.index.js`, prompts for the source material to fill it.
- **`design-review`** — runs `design-critic` against current changes and summarizes.
- **`portfolio-audit`** — full pass: schema validation + a11y + perf + dead links.

### Hooks — `.claude/settings.json`

- **PostToolUse (edit)** → run formatter (Prettier, once added).
- **Stop hook** → `npm run build` must pass; warn if a touched page has no screenshot.
- **PreToolUse** → guard `npm run deploy` behind explicit confirmation.

### Tooling gaps to close

The repo currently has **no lint, no formatter, no tests**. Add:

- ESLint + Prettier (consistent, agent-friendly diffs).
- A screenshot/visual-QA path — Playwright, or the existing `verify` skill / browser
  tools — so `visual-qa` can actually look at the result.
- A schema-validation script for `src/content/projects/*`.
- Optional: Lighthouse CI for the performance/a11y budget.

---

## 7. Agent workflows

**Design loop** — `frontend-dev` implements → `visual-qa` screenshots light/dark/mobile
→ `design-critic` critiques against principles → iterate → `a11y-perf-auditor` gate.

**Content loop** — `content-editor` reads `brief.md` + `voice.md` + schema → drafts into
`src/content/` → flags any missing facts for Sari → schema check → renders & screenshots.

**New case study** — `/new-case-study <slug>` → fill schema from Sari's source material
→ add to index → renders through the generic `CaseStudy.jsx`, no new JSX.

Every loop ends with **Plan → Execute → Verify**; recurring mistakes get written into
`tasks/lessons.md` and promoted to `CLAUDE.md` rules.

---

## 8. Phased roadmap

**Phase 0 — Foundations (no visual change)**
- Add ESLint + Prettier.
- Write `docs/brief.md`, `docs/voice.md`, `docs/design-principles.md`,
  `docs/case-study-schema.md`.
- Extract `src/design/tokens.css` from `index.css`.

**Phase 1 — Content-as-data refactor**
- Create `src/content/` (site + projects + index).
- Migrate the hardcoded array out of `ProjectsSection.jsx`.
- Migrate Taro and the generic studies into schema files.
- Collapse `TaroCaseStudy.jsx` + `CaseStudy.jsx` into one data-driven renderer.

**Phase 2 — Agent infrastructure**
- Add `.claude/agents/`, `.claude/skills/`, hooks in `settings.json`.
- Extend `CLAUDE.md` with WHAT/WHY/HOW rules and `@file` references.
- Add the schema-validation script and a visual-QA path.

**Phase 3 — Quality & polish loop**
- Run the full design + a11y + perf loop on every page.
- Tighten copy against `voice.md`; ensure each study hits the 7-part structure.
- Establish `tasks/lessons.md` as the running improvement log.

---

## 9. Definition of done (quality gates)

A change ships only when:

- [ ] `npm run build` passes; lint clean.
- [ ] Case study content validates against the schema.
- [ ] Each study tells a story: concrete problem → process → decisions → measured impact.
- [ ] Verified visually in light **and** dark, desktop **and** mobile.
- [ ] Keyboard-navigable; images have alt text; contrast passes.
- [ ] Fast load; no layout shift; no console errors.
- [ ] Copy matches Sari's voice; no invented facts or metrics.

---

## Sources

UX portfolio best practices:
- [The Ultimate UX Case Study Template & Structure (2026)](https://blog.uxfol.io/ux-case-study-template/)
- [27 Best UX Portfolio Examples + Guide](https://blog.uxfol.io/ux-portfolio-examples/)
- [Product Design Portfolio: Best Practices](https://blog.uxfol.io/product-design-portfolio/)
- [6 UX Portfolio Rules That Get You Hired in 2026](https://uxplaybook.org/articles/6-ux-portfolio-rules-get-hired-2026)
- [12 Best Product Design Portfolios Analyzed](https://uxpilot.ai/blogs/product-design-portfolio-case-studies)

Agentic development with Claude Code:
- [Best practices for Claude Code (Anthropic)](https://www.anthropic.com/engineering/claude-code-best-practices)
- [Designing CLAUDE.md correctly — 2026 architecture](https://www.obviousworks.ch/en/designing-claude-md-right-the-2026-architecture-that-finally-makes-claude-code-work/)
- [Claude Code Agent Teams, Subagents, and MCP: 2026 Playbook](https://www.developersdigest.tech/blog/claude-code-agent-teams-subagents-2026)
- [5 Claude Code Workflow Patterns](https://www.mindstudio.ai/blog/claude-code-agentic-workflow-patterns)
- [wshobson/agents — multi-agent orchestration for Claude Code](https://github.com/wshobson/agents)
