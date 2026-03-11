# Color System — The Sigil Identity (R5)

## Monochrome Authority

The palette is almost entirely achromatic. Color is noise. Precision is signal.

## Primary

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Foundation | Obsidian | `#09090B` | Primary backgrounds, headers, institutional surfaces |
| Primary Text | White | `#FAFAFA` | Text on dark, primary mark color |
| Structure | Zinc 800 | `#27272A` | Secondary surfaces, cards, panels |

## System

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Secondary Surface | Zinc 900 | `#18181B` | Elevated dark surfaces |
| Border | Zinc 700 | `#3F3F46` | Rules, borders, dividers |
| Body Text | Zinc 500 | `#71717A` | Body copy, descriptions |
| Caption | Zinc 400 | `#A1A1AA` | Captions, metadata |
| Light Text | Zinc 300 | `#D4D4D8` | Headings on dark backgrounds |
| Light Surface | Zinc 50 | `#FAFAFA` | Light mode backgrounds |

## Strategic Accent

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Signal | Slate 400 | `#94A3B8` | Sparingly — section labels, active states, the Sigil's circle |

## Color Rules

- The brand is monochrome-first. Color is earned, never decorative.
- Slate 400 appears only in the mark, section labels, and interactive states. Never as background fill.
- No gradients. No shadows. No glows. Depth comes from layering zinc values.
- In print: the mark is black on white or white on black. Period.
- Maximum two values per surface (e.g., Obsidian background + White text).

## Semantic Colors

| Name | Hex | Usage |
|------|-----|-------|
| Success | `#10B981` | Success messages, completed states |
| Warning | `#F59E0B` | Warnings, caution |
| Error | `#EF4444` | Errors, destructive actions |

---

## Tailwind Token Mapping

| Token | Hex | Zinc/Slate |
|-------|-----|------------|
| `brand.primary` | `#94A3B8` | Slate 400 |
| `background.primary` | `#09090B` | Obsidian |
| `background.elevated` | `#18181B` | Zinc 900 |
| `background.surface` | `#27272A` | Zinc 800 |
| `background.hover` | `#3F3F46` | Zinc 700 |
| `foreground.primary` | `#FAFAFA` | White |
| `foreground.secondary` | `#D4D4D8` | Zinc 300 |
| `foreground.muted` | `#A1A1AA` | Zinc 400 |
| `foreground.caption` | `#71717A` | Zinc 500 |
| `border.DEFAULT` | `#3F3F46` | Zinc 700 |
| `border.hover` | `#94A3B8` | Slate 400 |

## Accessibility (WCAG)

- **White on Obsidian:** `#FAFAFA` on `#09090B` — AAA (21:1)
- **Zinc 300 on Obsidian:** `#D4D4D8` on `#09090B` — AAA (14.5:1)
- **Slate 400 on Obsidian:** `#94A3B8` on `#09090B` — AA (7.1:1)
- **Zinc 500 on Obsidian:** `#71717A` on `#09090B` — AA (4.6:1)

Always verify contrast for any new color pair.
