# Likert question (for methods sections)

Status: draft. For Linear SCI-220.

Use to show a Likert item or block in a methods section or appendix: the exact item, drawn as a scale line, with a bar rising at each score showing how participants answered. The average is marked. For a results section with percentages, see `likert-results.md`.

## In ScienceUX colours

Illustrative wording and data. Replace with the exact items and real scores.

**One item**

| Light | Dark |
|---|---|
| ![Single item, light](images/likert-question-single-scienceux-light.svg) | ![Single item, dark](images/likert-question-single-scienceux-dark.svg) |

**A block of items sharing one scale**

| Light | Dark |
|---|---|
| ![Block, light](images/likert-question-matrix-scienceux-light.svg) | ![Block, dark](images/likert-question-matrix-scienceux-dark.svg) |

## Principles

1. **Show the item as participants saw it.** Exact wording, exact labels, same order and point count. Do not tidy the text. If the survey tool randomised item order, say so in the caption.
2. **The scale is a line, not circles.** A horizontal line with a number at each point and the label under it. Disagree on the left. Label every point the study labelled.
3. **Show how people scored.** A thin bar rises from each tick, height proportional to the number of participants. No percentages or counts on the bars. Bars sit close to the background: navy-300 on light, navy-700 on dark (below `data-context`, so a one-off step, not yet a token). The axis, numbers and average diamond carry the information, so the bars can stay quiet. Same height scale across rows. State n in the subtitle. **Cap the tallest bar well below the row above it:** in a block, the tallest bar's height must leave at least 25px of clear space under the line above (for the common 68px row spacing, that means a max bar height of about 35–40px, never close to 68px); in a single item, leave at least 40px of clear space between the tallest bar's top and the statement text above the scale. Pick the height scale from the tallest bar you actually have to draw, not a round number — a bar that touches or crosses the line or text above it is a bug, not a style choice.
4. **Mark the average.** A diamond on the line at the mean, gold fill (`data-accent`) with a ring in the text colour. In a block, print the number at the row end under an "Average" header.
5. **Same scale for every row.** A block shares one header of numbers and labels, and every row line has the same length and ticks.
6. **Reverse-scored items stay as asked.** Note it in the caption.
7. **Caption says what the figure is.** "Likert items as presented to participants, with scores (n = 60). Bar height is the number of participants at each score. Diamonds mark the average. Items in presented order." Give number of items, points and who answered.
8. **Number items when there are several** ("Item 3 of 12") so the text and figure can point at each other.
9. **One highlight only.** The diamond is the only gold. No colour per point.
10. **Wrap long statements, don't let them run into the scale.** In a block, the statement has a fixed-width box (statement start to just before the scale line, minus a margin of about 10px). Measure it: if a statement is wider than the box, break it at a word boundary onto a second line, and push that row's own line, bars, diamond and average down by one line's height — other rows are unaffected. Never let statement text and the scale line (or its bars) overlap. The same applies to the point labels under each tick: give each one a fixed-width box (roughly the tick spacing, minus a margin) and wrap it onto a second line rather than abbreviating the label or letting neighbouring labels collide — exact wording (principle 1) still applies, so shortening a label to make it fit is not an option. An end label (the first or last point) has no neighbour on its outward side and so needs its box constrained only on the inward side.
11. **Don't duplicate the figure's own caption inside the image.** When the figure sits in a document that already numbers and captions it (a paper, slide, or report), the in-image title, subtitle and source/footer line are redundant — drop them and draw only the card/statement/scale. Keep them only when the image will be shared on its own with no surrounding caption (e.g. a social post).

## Anatomy

- **Single item:** small mono item counter (only when the item is one of several being referenced, e.g. "Item 3 of 12"), the statement in serif, then the scale line with bars above it and the average diamond on it. Number above the label under each tick.
- **Block:** header row of numbers and labels, one row per statement. Statement text left, scale line right, bar above each tick, average at the row end. No boxes, no zebra stripes.
- Keep the tallest bar inside the row, with clear space above it (see the cap in principle 3). Use the same height scale for every row so rows compare.
- Embedded in a captioned figure (principle 11): just the statement and scale on the plain page background — no title, subtitle or footer text in the image itself, and no raised card either. A card only earns its place when the item needs visually separating from other content sharing the same page background (e.g. a standalone image, or a single item sitting among other unrelated elements) — stacking a near-white card on the near-white page for no reason just reads as a second, pointless background colour.

## Colour and type

| Part | Token |
|---|---|
| Scale line and ticks | neutral-400 (light), neutral-500 (dark), one grey for both |
| Score bars | navy-300 (light), navy-700 (dark) |
| Average diamond | `data-accent` with a `text-primary` ring |
| Statement and numbers | `text-primary` |
| Point labels and counter | `text-secondary` |
| Card (only when used — see anatomy) | `surface-raised` tone |
| Connector line and row rules | `border-subtle` |
| Footer / legend line (what a bar and the diamond mean, a source note) | `text-muted`, `font-mono text-caption` (12px) — not `text-secondary` or a smaller size; it's a full note someone will read, not a tiny label |

Statement in a single item: `font-serif text-h5`. Block statements: `font-sans text-body`. Labels `font-sans text-body-xs`. Counter `font-mono` caption.

## Open questions

- A 7-point version needs narrower columns in the block.
- Alternative: show the question alone with radio points (the pre-answer view) if a journal wants it. Not drawn.
- Need to confirm the study's exact scale labels and item wording before the protocols paper uses these.
- Multiple-choice question (methods version) not drawn yet.
- No code component yet.

## Two versions

- **Full** (`likert-question-single`, `likert-question-matrix`): the item as participants saw it, with how they scored (bars, ruler, average diamond). Use when scores belong in the methods figure.
- **Minimal** (`likert-question-minimal`): the statements, unnumbered, with one vertical scale beside them (strongly agree at top, strongly disagree at bottom). No scores. Use when scores are reported elsewhere. Exact item wording and scale labels.
