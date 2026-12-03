# DESIGN.md — Otavio Martins

## 1. Visual theme and atmosphere

A dark, emerald-inked workspace: quiet, precise and technical without looking like a
terminal costume. The page should feel like a well-organized product surface — generous
negative space, hairline structure, one confident accent, and real work shown at scale.

The light theme is a warm sage-paper reading mode, not an inversion: softer surfaces,
deeper forest ink, the same emerald accent darkened for contrast.

Atmosphere words: calm, engineered, editorial, tactile. No glassmorphism decoration, no
rainbow gradients, no glowing neon edges, no floating emoji.

## 2. Color palette

Semantic roles. Every color in the UI must resolve to one of these tokens.

### Dark (default)

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#07110D` | page ground |
| `--bg-soft` | `#0A1611` | alternating section ground |
| `--surface` | `#0D1B15` | cards, panels |
| `--surface-2` | `#11241C` | raised / hover surface |
| `--line` | `#1D3A2D` | hairlines and borders |
| `--line-strong` | `#2A5140` | hover borders, separators |
| `--text` | `#EBF7F0` | primary text |
| `--text-2` | `#B7CCC0` | body secondary |
| `--text-3` | `#8AA495` | captions, metadata |
| `--accent` | `#4BE3A4` | actions, emphasis, focus |
| `--accent-2` | `#2BD396` | hover / gradient partner |
| `--accent-ink` | `#03130C` | text on accent |
| `--accent-soft` | `rgba(75, 227, 164, .10)` | tinted surfaces |

### Light

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#F3F4ED` | warm paper ground |
| `--bg-soft` | `#EAECE2` | alternating section ground |
| `--surface` | `#FCFDF8` | cards, panels |
| `--surface-2` | `#E9EBE0` | raised / hover surface |
| `--line` | `#D2D7CB` | hairlines and borders |
| `--line-strong` | `#B9C2B5` | hover borders |
| `--text` | `#0B1D16` | primary text |
| `--text-2` | `#40564C` | body secondary |
| `--text-3` | `#5C7166` | captions, metadata |
| `--accent` | `#067A52` | actions, emphasis, focus |
| `--accent-2` | `#05593C` | hover |
| `--accent-ink` | `#FFFFFF` | text on accent |
| `--accent-soft` | `rgba(6, 122, 82, .09)` | tinted surfaces |

Contrast floor: body ≥ 4.5:1, large text ≥ 3:1 in both themes. Accent is never used for
long body copy.

## 3. Typography

- Display: **Bricolage Grotesque** (500/600/700). Tight tracking, short lines, max 6rem.
- Body: **Inter** (400/500/600). Measure 62–72ch.
- Editorial accent: **Instrument Serif italic** for the hero surname and one pull quote only.
- Mono is not a costume. Use the body face for labels; code/data may use a mono stack.

Scale:
- `--fs-display`: `clamp(2.8rem, 7vw, 5.6rem)`, line-height `.96`, tracking `-.045em`
- `--fs-h2`: `clamp(1.9rem, 3.6vw, 3rem)`, line-height `1.05`, tracking `-.03em`
- `--fs-h3`: `clamp(1.15rem, 1.8vw, 1.4rem)`, line-height `1.25`
- `--fs-body`: `1rem`, line-height `1.7`
- `--fs-small`: `.875rem`, line-height `1.55`
- `--fs-label`: `.75rem`, uppercase, tracking `.12em`

## 4. Components

- **Buttons:** 10px radius; primary uses `--accent` + `--accent-ink`; secondary uses a full
  border with transparent ground; hover raises 1px and deepens the border. Focus ring
  `2px solid var(--accent)` with 3px offset.
- **Chips:** small, 999px radius, `--surface` ground, `--line` border, `--text-2` label.
  Accent-tinted variant for primary stack items.
- **Cards:** `--surface` ground, 1px `--line`, 16–20px radius. Hover: `--line-strong` and a
  soft shadow, no bounce. Cards never nest.
- **Nav:** sticky; transparent until scroll, then `--bg` with a bottom hairline. Links get
  an accent underline on hover/current. Mobile becomes a full-width drawer.
- **Language switch:** two segmented text buttons, PT / EN, active state uses accent tint
  and `aria-pressed`.
- **Theme switch:** icon button; sun in dark mode, moon in light mode. Label updates with
  the active language.
- **Project media:** 16:10 frame, image scales 1.03 on hover, overlay is never required to
  read the card.
- **Timeline:** a vertical hairline with a year column and type markers; generous entry
  rhythm rather than row borders. Role in `--text`, metadata in `--text-3`, and the
  education marker becomes a small accent diamond.

## 5. Layout

- Container: `min(1180px, 100% - 2 * clamp(1.25rem, 4vw, 3rem))`.
- Section rhythm: `clamp(5rem, 10vw, 9rem)` vertical padding; more space above a heading
  than below it.
- 12-column grid for project bento; 3-up for support grids; 2-up for about.
- First viewport: asymmetric text/portrait split, portrait on the right, primary action
  visible without scrolling.
- Background: one faint radial emerald wash at the top plus a 72px hairline grid, both
  masked out before the first section ends.

## 6. Depth

- Borders do the structural work. Shadows are soft and offset, never colored halos.
- `--shadow-sm`: `0 1px 2px rgba(0,0,0,.18)`
- `--shadow`: `0 24px 60px -36px rgba(0,0,0,.55)`
- Surfaces step `bg → surface → surface-2`; do not invent a fourth level.

## 7. Do / Don't

Do:
- Let real project screenshots and the portrait carry the page.
- Keep one accent and use it for action, focus and a few data points.
- Use hairlines, alignment and rhythm to create structure.
- Label conceptual previews honestly.
- Keep copy in first person, specific and free of invented metrics.

Don't:
- No gradient text, no neon glow, no glass panels as decoration.
- No identical icon+title+text cards as the page structure.
- No kicker labels above headings; the heading speaks for itself.
- No fake company names, logos, testimonials, metrics or client claims.
- No monospace everywhere to signal "developer".
- No horizontal overflow at 320px.

## 8. Responsive behavior

- ≥ 1100px: full split hero, 12-column bento, 4-row stack ledger.
- 760–1099px: hero stacks, 2-up grids, stacked stack rows.
- < 760px: single column, 44px minimum touch targets, drawer nav, project media 16:10.
- < 420px: reduce display size, allow long project names to wrap, keep gutters at 20px.

## 9. Agent prompt guide

Follow this file for every color, font size, spacing value, radius and component state.
If a value is missing, extend this file first — do not invent one inline.

Quick reference: dark ground `#07110D`, surface `#0D1B15`, text `#EBF7F0`, accent
`#4BE3A4`; light ground `#F3F4ED`, surface `#FCFDF8`, text `#0B1D16`, accent `#067A52`.
Display Bricolage Grotesque, body Inter, Instrument Serif italic for the hero surname and one pull quote.

