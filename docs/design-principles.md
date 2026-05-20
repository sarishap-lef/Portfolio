# Design Principles

Rules that govern visual decisions in this portfolio. Agents making layout or styling
changes MUST respect these. The existing CSS is the reference implementation.

## Typography

- **Headings**: Open Runde (self-hosted in `/public/fonts/`), weight 300–500, -0.02em letter-spacing, line-height 1.2.
- **Body**: Inter (Google Fonts), weight 300, line-height 1.7.
- `h1` is weight 500 (slightly heavier than other headings).
- `h2–h4` are weight 300 — they recede, they don't shout.
- Body paragraphs are capped at `70ch` to preserve readability.
- Never use font-size below 14px for visible copy.

## Color & Theme

All colors are CSS custom properties. Light mode is default; dark mode via `[data-theme="dark"]` on `<html>`.

| Token | Light | Dark |
|---|---|---|
| `--color-bg` | `#fefefd` (warm off-white) | `#111111` |
| `--color-bg-elevated` | `#ebebea` | `#1a1a1a` |
| `--color-surface` | `#ffffff` | `#222222` |
| `--color-text-primary` | `#3c4043` | `#ffffff` |
| `--color-text-secondary` | `#70757a` | `#a3a3a3` |
| `--color-text-tertiary` | `#9aa0a6` | `#737373` |
| `--color-border` | `#e0e0de` | `#2a2a2a` |
| `--color-chip-bg` | `#e8e8e6` | `#2a2a2a` |

Every UI change MUST be verified in both light and dark modes.

## Spacing & Layout

- Max content width: `1400px` (`.container`)
- Responsive horizontal padding: `5vw` desktop → `24px` mobile.
- Section vertical padding: `clamp(100px, 15vh, 200px)` — generous, breathing room.
- Nav height: `72px`.

## Border Radius

Four values only — do not introduce others:
- `--radius-sm: 6px` — chips, small tags
- `--radius-md: 12px` — cards, surfaces
- `--radius-lg: 2px` — subtle, nearly sharp (intentional)
- `--radius-xl: 28px` — pill/large button shapes

## Motion

- `--transition-fast: 0.2s ease` — micro-interactions (hover, toggle)
- `--transition-medium: 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)` — theme switches, reveals
- `--transition-slow: 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)` — page-level fades

Framer Motion scroll-triggered animations: `opacity 0→1`, `y: 30→0` or `x: ±40→0`.
All scroll animations use `viewport: { once: true }` — they do not replay on scroll-up.
Stagger child elements with `delay` increments of 0.1–0.15s.

## Component conventions

- **Chips / tags**: `--color-chip-bg` background, `--color-chip-text`, `--radius-sm`, small text.
- **Callout / blockquote**: visually distinct (border-left or background), used for key insights only — maximum one per section.
- **Close button on case studies**: sticky, top-right, accessible `aria-label`.
- **Case study nav** (bottom of page): "← Back to home" left, "Next: X →" right.

## Images

- All `<img>` elements need meaningful `alt` text.
- Project cover images: lazy-loaded, `object-fit: cover`.
- No decorative images without `alt=""`.

## Accessibility baseline

- Keyboard navigable (focus styles visible).
- Sufficient contrast (WCAG AA minimum).
- Scroll animations do not autoplay endlessly.
- `.sr-only` utility class available for visually-hidden labels.
