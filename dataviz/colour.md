# Chart colour

Status: draft. Every colour here comes from the brand navy (#26263A) and gold (#FEB800). Tokens are in `kit/design/tokens.json` and listed in `TOKENS.md`.

## The four jobs

| Job | What it shows | Tokens |
|---|---|---|
| Emphasis | The one thing the chart is about | `data-accent` (gold, as fills and markers) with `data-highlight` (navy on light, gold on dark) for lines and text |
| Context | Everything else | `data-context`, `data-reference` for benchmark lines |
| Identity (categorical) | Which group, when groups really must be told apart | `data-cat-1` to `data-cat-4`, used in order, never skipped |
| Magnitude (sequential) | How much | The `navy` ramp, 100 (low) to 700 (high), one hue only |
| Polarity (diverging) | Above or below a midpoint, such as agree and disagree | `data-div-1` to `data-div-5`: gold arm, grey middle, navy arm |

Start with emphasis and context. Reach for categorical only when two or more groups truly need separate colours.

## Where the colours come from

- **Navy ramp** (`navy-50` to `navy-950`): steps of the brand navy at the same hue. `navy-900` is the brand navy and `navy-800` is the lifted dark-theme navy.
- **Gold ramp** (`gold-50` to `gold-950`): steps of the brand gold. `gold-500` is the brand gold. Gold is a fill and highlight colour, never text on a light background.
- **Categorical** (`chart-blue`, `chart-amber`, `chart-teal`, `chart-rust`): blue and amber carry the navy and gold hues at chart strength. Teal and rust are added for separation, one pair each for light and dark.

## Checks run

Run with the dataviz validator (OKLab colour difference, colour-blind simulation, contrast).

| Check | Light (#fafafa) | Dark (#0a0a0a) |
|---|---|---|
| Lightness band, chroma floor | pass | pass |
| Colour-blind separation, neighbouring slots | pass (worst 13.3) | pass (worst 12.7) |
| Normal-vision separation, neighbours | pass (worst 22.9) | pass (worst 21.7) |
| Any two of slots 1 to 3 (scatter) | pass | pass |
| Contrast 3:1 or better | `cat-2` amber is 2.6:1, label it directly or give a table | pass |

## Rules

- **Every chart carries some gold (`data-accent`).** Light charts are otherwise all navy and violet-grey. Put gold on the thing the chart is about, as a fill or marker: bars, slices, dots, a card stripe, a row marker. On light, keep navy for text and lines, and give gold marks a navy outline or sit them beside navy text, because gold is only 1.6:1 on the page. Never gold text or thin gold lines on light. On dark, `data-highlight` is already gold.
- **Scatter, bubble, map and small multiples use slots 1 to 3 only.** Four colours do not stay distinguishable when any two can sit side by side.
- **Navy and gold are not categorical colours.** Navy is too dark and too grey, and gold is too light, to work as plain series colours in both themes. Navy and gold do their best work as highlight and context.
- **Amber on a light background needs a direct label.** It is under 3:1.
- **Text stays in text tokens.** Never colour labels or values with a series colour.

## Not done yet

- **Diverging scale** is in as `data-div-1` to `data-div-5` (gold arm, grey middle, navy arm). Used by `likert-results.md`. Not yet run through the colour-blind validator.
- **Status colours** (good, warning, error) already exist as `feedback-*`. Chart states should reuse them with an icon and label, not new colours.
- **Neutrals** are now tinted toward the brand navy (same lightness as before, so contrast is unchanged). Sites pick this up when they next take the design system.
- **Feedback colours and lime** are unchanged.
