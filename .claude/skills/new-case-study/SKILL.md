---
name: new-case-study
description: Scaffold a new case study content file and register it in the project index. Invoke as /new-case-study <slug>.
---

# New Case Study

Creates `src/content/projects/<slug>.js` and registers it in the index. The slug becomes the URL: `/project/<slug>`.

## Steps

**1. Confirm inputs**
Ask for (or extract from the invocation):
- `slug` — kebab-case URL identifier (e.g. `my-project`)
- `title` — display name
- `company` — client or studio
- `timeline` — e.g. "6 Weeks"
- `role` — e.g. "End-to-End Product Designer"
- `chips` — context tags, e.g. `["B2C", "Mobile"]`
- Cover image — ask where the image file is, or note that it needs to be added to `src/assets/`

**2. Create the image asset** (if provided)
Place the image at `src/assets/<slug>.png` (or .jpg).

**3. Create the content file**

Create `src/content/projects/<slug>.js`:

```js
import image from '../../assets/<slug>.png'

export default {
  meta: {
    slug: '<slug>',
    title: '<title>',
    subtitle: '',              // one sentence: what the product does / problem framed
    description: '',           // short card description (1 sentence)
    company: '<company>',
    role: '<role>',
    skills: '',                // comma-separated: Research, Product Design, etc.
    productType: '',           // e.g. "B2C · Mobile · AI"
    chips: [],                 // card tags
    timeline: '<timeline>',
    image,
  },

  // Fill sections using the block schema — see docs/case-study-schema.md
  // Leave empty until content is ready; renderer shows "Case study coming soon."
  sections: [],
}
```

**4. Register in the index**

Edit `src/content/projects.index.js`:
- Add: `import <camelSlug> from './projects/<slug>'`
- Add `<camelSlug>` to the `projects` array in the correct display order

**5. Confirm to the user**
- File created: `src/content/projects/<slug>.js`
- URL: `http://localhost:5173/project/<slug>`
- Next step: fill in `sections` using block types from `docs/case-study-schema.md`
- Run `npm run validate` to check the scaffold is valid

Read `docs/case-study-schema.md` for block type reference and content rules.
Read `docs/voice.md` before writing any copy into the sections.
