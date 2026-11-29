# Design system: The Folio Club site

**Direction: the card catalogue.** A reading room for portfolios: warm paper,
dense ink, a serif that sounds like a printed index, and one vermilion accent
borrowed from a library date stamp. The interface stays quiet so the
portfolios, which are loud and varied, lead. Mode: *Experience* for the
gallery and detail pages, *Operate* for submit and filters.

## Type

| Role | Face | Use |
|---|---|---|
| Display | **Newsreader** (variable, optical size; italic for emphasis) | h1, h2, wordmark, big numbers |
| Text / UI | **Schibsted Grotesk** | body, controls, labels |
| Data | **IBM Plex Mono** | accession numbers, file paths, sizes, commands. Only data, never decoration. |

Scale (`tailwind.config.ts → fontSize`): `display` clamp 44→88px / 0.95,
`h1` clamp 36→56px / 1.02, `h2` 28px / 1.1, `title` 17px / 1.35,
`body` 16px / 1.6, `small` 14px / 1.5, `micro` 12px / 1.4.
Tracking: display −0.025em, never below −0.04em. Body measure ≤ 68ch.
No eyebrow labels above headings; the heading carries itself.

## Colour (CSS variables, `app/globals.css`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `paper` | #F3EFE6 | #15130F | page |
| `card` | #FAF8F2 | #1E1B17 | raised surfaces |
| `sunk` | #EBE6DB | #26231E | wells, chips, inputs |
| `ink` | #1B1915 | #EFE9DE | text, primary button |
| `ink-soft` | #615B51 | #ACA496 | secondary text (≥ 4.5:1 on paper) |
| `ink-faint` | #8A8377 | #6E685E | rules, icons at rest. **Not for text.** |
| `line` | #DBD3C4 | #38342D | borders |
| `accent` | #B83A1B | #EE6F4B | links on hover, focus, the one highlight per view |
| `accent-soft` | #F6DED2 | #46241A | selection, tint behind the highlight |

No blue, no violet, no gradients. One accent use per view, at most two.

## Shape & space

- 4px grid; component padding in 8px steps (`p-2 p-4 p-6 p-8`), section rhythm 96–128px desktop / 64px phone.
- Radii: `sm` 4px (chips), `md` 8px (buttons, inputs), `lg` 12px (cards, frames). Nothing fully round except avatars.
- Depth: one shadow, `0 12px 32px -16px rgb(ink / .28)`, on hover only. Borders do the rest.

## Motion

| Token | Value | For |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` (expo out) | entering, lifting |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | state swaps |
| `--dur-press` | 120ms | button press |
| `--dur-hover` | 200ms | hover lift, colour |
| `--dur-state` | 220ms | toggles, filters |
| `--dur-reveal` | 320ms | image zoom, results swap |

- **The one authored moment:** the home hero deals five portfolio cards out
  of a stack (≈700ms, expo out, 60ms stagger). It starts from a visible
  stack, so nothing is ever hidden.
- Hover layer: linked cards lift 2px and gain the shadow; screenshots zoom
  to 1.025 inside their frame; buttons press to 0.97.
- No scroll-triggered fades, parallax or loops. `prefers-reduced-motion`
  removes all transforms and the deal.

## Icons

`components/Icon.tsx`: authored 24px SVGs, 1.75 stroke, round caps. Never
emoji or Unicode arrows as icons.

## Browser surfaces

Selection = `accent-soft`, caret and focus ring = `accent`, themed
scrollbars, `text-underline-offset: 0.2em`, tabular numerals for data.
