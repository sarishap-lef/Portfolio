# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Sari Shapira's product design portfolio — a React SPA deployed to GitHub Pages.
**Primary goal**: land product/UX design roles. Everything serves that goal.

## Commands

```bash
# Always prepend Node 22 first (system default is too old for Vite 8):
export PATH="/c/Users/alexl/AppData/Roaming/fnm/node-versions/v22.22.3/installation:$PATH"

npm run dev        # dev server at http://localhost:5173
npm run build      # production build (base: /Portfolio/ for GitHub Pages)
npm run preview    # preview production build locally
npm run lint       # ESLint — run after every change
npm run lint:fix   # ESLint with auto-fix
npm run format     # Prettier (src/)
npm run validate   # schema-validate all case study content files
npm run deploy     # build + push to gh-pages — ONLY after all gates pass
```

`npm install` requires `--legacy-peer-deps` (eslint-plugin-react peer dep range).
After switching Node versions: delete `node_modules` + `package-lock.json` and reinstall.

## MUST / NEVER rules

**Content:**
- MUST: all copy lives in `src/content/` — never hardcode text in JSX
- MUST: content files conform to `@docs/case-study-schema.md`
- MUST: copy follows `@docs/voice.md` — read it before writing anything
- NEVER: invent biography, metrics, job titles, or dates not provided by Sari
- NEVER: use "user-centric", "seamless", "intuitive journey", or "the goal was to improve the UX"

**Design:**
- MUST: use only CSS custom properties from `@src/design/tokens.css` for colors, spacing, radius, motion
- MUST: verify every visual change in **both** light and dark modes
- NEVER: add raw hex/rgb/hsl color values — only tokens
- NEVER: add border-radius values outside `--radius-sm/md/lg/xl`

**Code:**
- MUST: `npm run lint` passes before stopping — fix all errors
- MUST: `npm run validate` passes before deploy
- NEVER: deploy without all 6 audit gates passing (run `/portfolio-audit`)

## Architecture

React 19 SPA — Vite 8, React Router DOM 7, Framer Motion 12. No Tailwind — pure CSS.

**Routing** (`App.jsx`):
- `/` → `Home` (Hero + ProjectsSection + AboutSection + Footer)
- `/project/:slug` → `CaseStudy` (single data-driven renderer for all studies)

**Content is data** — all copy lives in `src/content/`, never in JSX:
- `src/content/site.js` — hero role/headline, about title and paragraphs
- `src/content/projects/<slug>.js` — one file per case study, schema-conformant
- `src/content/projects.index.js` — ordered `projects` array + `projectsBySlug` map

**CaseStudy renderer** (`src/pages/CaseStudy.jsx`) renders a project's `sections` array.
Each section: optional `title`, `subtitle`, `centered` flag (default `true`), `blocks[]`.
Block types: `paragraphs`, `callout`, `student-types`, `personas`, `concept`, `bordered-card`.
See `@docs/case-study-schema.md` for the full schema and field rules.

**Adding a new case study**: use `/new-case-study <slug>` skill, or manually:
create `src/content/projects/<slug>.js` → add to `projects.index.js` → no JSX needed.

**Theme system**: `ThemeContext.jsx` stores `light`/`dark` in `localStorage`, sets `data-theme`
on `<html>`. All colors are tokens in `src/design/tokens.css`. Navbar toggles it.

**Design tokens**: `src/design/tokens.css` is the single source for all CSS custom properties.
Never add values inline. See `@docs/design-principles.md` for the rules.

**Assets**: project images in `src/assets/`, self-hosted fonts + CV PDF in `public/`.
Fonts: Open Runde (headings) + Inter via Google Fonts CDN (body).

**GitHub Pages**: `vite.config.js` sets `base: '/Portfolio/'` for build, `'/'` for dev.

## Docs (read before acting)

- `@docs/brief.md` — who Sari is, target roles, projects, what MUST NOT be invented
- `@docs/voice.md` — tone, section heading style, do/don'ts, length targets
- `@docs/design-principles.md` — typography, color tokens, spacing, motion, component rules
- `@docs/case-study-schema.md` — content schema, block types, validation rules

## Skills (slash commands)

- `/new-case-study <slug>` — scaffold a new case study file and register it in the index
- `/design-review` — run the design-critic against current changes, get structured findings
- `/portfolio-audit` — full 6-gate pre-deploy audit (lint → schema → build → a11y → voice → design)

## Subagents (available in `.claude/agents/`)

Spawn these for bounded tasks to keep the main context clean:
- `design-critic` — reads-only, reviews against `docs/design-principles.md`
- `content-editor` — edits `src/content/` only; never touches JSX/CSS
- `frontend-dev` — implements JSX + CSS changes
- `visual-qa` — starts dev server, verifies pages in light/dark/mobile
- `a11y-perf-auditor` — checks alt text, ARIA, contrast, bundle size, dead links

## Compound engineering

When a recurring mistake happens, add it to `tasks/lessons.md` and promote the rule into
this file. The rule list above grew from that log.
