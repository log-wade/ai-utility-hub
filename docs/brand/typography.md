# Typography — The Sigil Identity (R5)

## Font Family

**Primary:** Inter

Fallback stack: `Inter, var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif`

Inter is the typeface. One family. Weight and size create all hierarchy. Geometric clarity, excellent at small sizes, designed for screens, open source.

## Type Scale

| Element | Spec | Usage |
|---------|------|-------|
| Display | 48–64pt / 800 weight | Hero statements, cover pages |
| H1 | 36pt / 700 weight | Page titles, section openers |
| H2 | 24pt / 600 weight | Subsection heads |
| H3 | 18pt / 600 weight | Card titles, panel headers |
| Body | 15–16pt / 400 weight | Running text |
| Caption | 12pt / 400 weight | Metadata, timestamps |
| Overline | 10–11pt / 600 weight / 2–4px tracking | Section labels, categories |

## Weights

| Weight | Use |
|--------|-----|
| 400 (Regular) | Body text |
| 600 (Semibold) | Section headers, card titles |
| 700 (Bold) | Page titles, key headings |
| 800 (Extra Bold) | Display/hero statements |

## Type Rules

- All uppercase with wide tracking for labels and categories only
- Body copy is always sentence case
- No italic in headers. Italic reserved for publication titles and emphasis in body.
- Letter-spacing on uppercase: minimum 2px, maximum 6px
- Line height: 1.5 for body, 1.1–1.2 for display

## Tailwind Token Mapping

| Token | Size | Line Height | Weight |
|-------|------|-------------|--------|
| `display` | 3.5rem | 1.1 | 800 |
| `h1` | 2.25rem | 1.2 | 700 |
| `h2` | 1.5rem | 1.3 | 600 |
| `h3` | 1.125rem | 1.4 | 600 |
| `body` | 1rem | 1.5 | 400 |
| `caption` | 0.75rem | 1.5 | 400 |
| `overline` | 0.6875rem | 1.5 | 600 |
