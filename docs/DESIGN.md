# Design system: The Folio Club site

**Direction: the card catalogue, in white card stock and biro.** Every
portfolio is filed like an index card: a number, a rule, a name written on the
line. The interface stays quiet so the portfolios, which are loud and varied,
lead. Mode: *Experience* for the gallery and detail pages, *Operate* for submit
and filters.

The palette, type pairing and radius were **dealt** by the tasteskill
(`design-taste-frontend`) for a developer tool, not picked by taste; the deal is
recorded in `.taste-skill/history.json`. The home page follows its plan: kind
`software`, one section per screen, one dealt moment.

## Type

| Role | Face | Use |
|---|---|---|
| Display and text | **Familjen Grotesk** (variable weight) | headings at 400, body 400, buttons and labels 500 |
| Data | **IBM Plex Mono** | accession numbers, file paths, slugs, sizes, commands. Only data, never decoration. |

Scale (`site/tailwind.config.ts → fontSize`): `display` clamp 44→88px / 0.96,
`h1` clamp 36→56px / 1.02, `h2` 28px / 1.12, `title` 17px / 1.35,
`body` 16px / 1.6, `small` 14px / 1.5, `micro` 12px / 1.4.
Tracking: display −0.04em, h1 −0.03em, h2 −0.02em. Body measure ≤ 56ch (about 78 characters in Familjen, whose `ch` is wide).
No italics for emphasis, and no eyebrow labels above headings. A heading's
quiet second sentence is set in `ink-soft`.

## Colour (CSS variables, `site/app/globals.css`)

Dealt palette **white-link-blue** ("Sheet and biro").

| Token | Light | Dark | Use |
|---|---|---|---|
| `paper` | #FFFFFF | #111111 | page |
| `card` | #FFFFFF | #1E1E1E | raised surfaces (with a border) |
| `sunk` | #F4F4F4 | #262626 | wells, chips, inputs, the folder section's ground |
| `ink` | #111111 | #FFFFFF | text, primary button |
| `ink-soft` | #525252 | #B0B0B0 | secondary text, ≥ 7:1 on paper and card |
| `ink-faint` | #A3A3A3 | #606060 | rules, icons at rest. **Not for text.** |
| `line` | #E2E2E2 | #333333 | borders |
| `accent` | #1A4BE0 | #8AA4FF | biro blue: links on hover, focus, the index card's rule |
| `accent-soft` | #E6ECFC | #1E2852 | selection |

No gradients, no violet. One accent use per view, at most two.

## Shape and space

- Content sits on one `.wrap`: `min(100% − 4rem, 1200px)` (2rem on phones), with
  no padding, so its edges are the content edges. Splits use a 12-column grid, 6/6.
- 4px grid; component padding in 8px steps. Grids use a 24px gutter.
- **Home page section box** (tasteskill layout-v4): the header is fixed over the
  page; `main > section.sec` and `footer.closing` are exactly `--h` screens with
  120px above and 72px below the content (96/48 on phones, `--hm` screens). A
  `.g2m` section is two phone screens as two rows. Under 375px and on tablets
  the box grows with its content rather than overlap. Sections are separated by
  a ground change or space, never a rule. The hero is the kit's split hero
  (`.hero-text` → `.hero__text` cols 1–5, `.hero__media` cols 7–12).
- Radii, dealt `sharp`: `sm` 4px (chips), `md` 4px (buttons, inputs), `lg` 8px (cards, frames).
- Depth: `shadow-lift` on hover, `shadow-frame` on framed visuals. Borders do the rest.

## Motion

| Token | Value | For |
|---|---|---|
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` (expo out) | everything entering or lifting |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | state swaps |
| `press` | 120ms | button press (scale 0.97) |
| `hover` | 200ms | hover lift (2px), colour |
| `state` | 220ms | toggles, segmented controls |
| `reveal` | 320ms | screenshot zoom (1.025) |

- **Hero entrance:** the kit's own (`site/public/assets/motion`, MIT): a head
  line sets `html.m-enter`, then the h1 rises line by line, the lead and buttons
  fade up and the folio spread settles, about 1.1s, once. There is no second entrance.
- **The dealt moment:** `iris-opens` on the home page's folder section
  (tasteskill kit, `site/public/assets/moments`, MIT). It is scroll-scrubbed and
  opens a disc onto the section's new ground.
- **State changes:** gallery results settle in (180ms, 4px) when the filters
  change; copy and theme icons scale in (200ms).
- **Reduced motion:** hover and press transforms use `motion-safe:`, the hero
  entrance and the iris are skipped, and state changes become a plain fade. Colour
  feedback stays.
- Only `transform` and `opacity` animate. There are no scroll fades and no loops.

## Icons

`site/components/Icon.tsx`: authored 24px SVGs, 1.75 stroke, round caps. Never
emoji or Unicode arrows as icons.

## Browser surfaces

Selection = `accent-soft`, caret and focus ring = `accent`, themed
scrollbars, `text-underline-offset: 0.2em`, tabular numerals for data.
