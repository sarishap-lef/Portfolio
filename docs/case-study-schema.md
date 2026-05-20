# Case Study Schema

Every case study lives in `src/content/projects/<slug>.js` as a single default export.
This schema is the contract between content files and the `CaseStudy` renderer.

Agents editing content MUST populate fields from real source material and flag missing
information rather than inventing it. See `docs/voice.md` for tone rules.

---

## Schema reference

```js
export default {
  // ── Meta ─────────────────────────────────────────────────────────────────
  meta: {
    slug: '',           // kebab-case, matches URL /project/<slug>
    title: '',          // short product name (e.g. "Taro")
    subtitle: '',       // one sentence: what the product does / problem framed
    company: '',        // client or studio name
    role: '',           // e.g. "End-to-End Product Designer"
    team: '',           // e.g. "Solo" or "2 designers + 1 PM"
    timeline: '',       // e.g. "6 Weeks"
    tools: [],          // string array e.g. ["Figma", "FigJam", "Maze"]
    chips: [],          // card-level tags: context tags e.g. ["B2C", "EdTech", "AI"]
    cover: '',          // asset path e.g. '../assets/taro.png'
  },

  // ── Overview ─────────────────────────────────────────────────────────────
  // The brief / problem framing. MUST name a concrete pain or risk.
  // Bad: "improve the user experience". Good: "students can't see their own process."
  overview: {
    brief: '',          // 1–3 sentences: the starting situation / brief given
    problem: '',        // the specific, concrete pain or business risk identified
    highlights: [],     // 4–5 key metadata facts shown in the meta bar
                        // each: { label: '', value: '' }
  },

  // ── Discovery ────────────────────────────────────────────────────────────
  // Research methods. Each must answer WHY / WHAT / SO WHAT.
  discovery: {
    methods: [
      {
        name: '',       // e.g. "User Interviews", "Survey (54 respondents)"
        why: '',        // why this method was chosen
        finding: '',    // key insight from this method
        influence: '',  // how it shaped the next step
        media: [],      // optional: image paths or captions
      },
    ],
    insight: '',        // the distilled core finding — used as a blockquote callout
  },

  // ── Process ──────────────────────────────────────────────────────────────
  // Abstract → concrete. Include what failed and how it was resolved.
  process: {
    principle: '',      // the guiding product idea / north star framing
    steps: [
      {
        stage: '',      // e.g. "Wireframes", "Prototype", "Usability Test"
        decision: '',   // what was decided or built
        rationale: '',  // why — the reasoning, not just the output
        iteration: '',  // optional: what changed after testing/feedback
        media: [],      // optional: image paths or captions
      },
    ],
  },

  // ── Final Design ─────────────────────────────────────────────────────────
  // Justify the chosen solution. Show alternatives considered.
  finalDesign: {
    rationale: '',      // why this solution over alternatives
    alternatives: [],   // string array: what else was explored
    gallery: [],        // image paths with captions: [{ src: '', caption: '' }]
  },

  // ── Impact ───────────────────────────────────────────────────────────────
  // Metrics first; testimonials only if no hard data.
  // NEVER invent numbers. Leave metrics empty and note "TBD" if unavailable.
  impact: {
    metrics: [],        // [{ label: '', value: '' }]
    testimonials: [],   // [{ quote: '', attribution: '' }]
    summary: '',        // 1–2 sentences contextualising the outcome
  },

  // ── Learnings ────────────────────────────────────────────────────────────
  // Honest reflection. 3–4 points minimum.
  learnings: {
    points: [],         // string array — one clear takeaway per item
    growth: '',         // optional: new skill, method, or collaboration insight
  },
}
```

---

## Validation rules

1. `meta.slug` must match the filename and the route.
2. `overview.problem` must name a concrete pain — no generic "improve UX" language.
3. Each `discovery.methods` entry must have non-empty `why`, `finding`, and `influence`.
4. `impact.metrics` values must come from real data; use `null` + a note if unavailable.
5. `learnings.points` must have at least 3 items.
6. Total prose across all sections: 600–1,500 words (aim for 4–6 min read).

---

## Adding a new case study

1. Copy the schema above into `src/content/projects/<slug>.js`.
2. Add the entry to `src/content/projects.index.js` (ordered list for homepage).
3. Add the cover image to `src/assets/`.
4. The generic `CaseStudy.jsx` renderer handles the page automatically.
5. Run `npm run build` to confirm no errors.
