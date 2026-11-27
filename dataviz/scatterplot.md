# Scatterplot

Status: draft. From Michael Lai, Linear SCI-98.

Use a scatterplot to show how two measures relate across many items (here: room size against how full each session was).

| Before | After |
|---|---|
| ![Before](images/scatterplot-before.png) | ![After](images/scatterplot-after.png) |

The before chart colours every band of the data. The after chart has a takeaway title, a short subtitle, grey points, and colour on only the few points that make the point.

## In ScienceUX colours

The same chart redrawn with the design system tokens (illustrative data, not the real figures). Navy on the light page, gold on the dark page.

| Light | Dark |
|---|---|
| ![Scatterplot, light](images/scatterplot-scienceux-light.svg) | ![Scatterplot, dark](images/scatterplot-scienceux-dark.svg) |

## Principles

1. **Title and notes state what you observe.** Describe the relationship in the data. Do not claim one variable causes another without other evidence.
2. **Aim for clarity, not quantity.** Heavily overlapping points hide detail. Avoid overlap where you can. If you cannot, use an overlap strategy: https://data.europa.eu/apps/data-visualisation-guide/handling-overlap-in-scatter-plots
3. **Colour is for a small subset.** Keep the rest of the points grey so the highlighted ones carry the takeaway. One highlight colour only, taken from the ScienceUX tokens (see Colour).
4. **Limit what the dots encode.** Pick one of colour, size (bubble chart) or direct label. Do not stack them.
5. **Label only points that matter.** Outliers, benchmarks or clusters that support the takeaway. Nothing else gets a label.

## Anatomy (from the after chart)

- Takeaway title above the chart, one line, bold.
- One or two sentence subtitle that says what the pattern is and what to do about it.
- Grey points for context, one highlight colour for the subset that matters (see Colour).
- A circle or outline plus a short note around the highlighted group, instead of a legend.
- A dashed reference line where there is a benchmark (here, 100% full), kept light.
- Axis titles in plain words with units. Say when an axis is log scale.

## Colour

Michael drew the after chart before the ScienceUX colours existed, so its blue and greys are placeholders. Use the tokens in `colour.md` instead. Never raw hex.

| Job | Token | Light | Dark |
|---|---|---|---|
| Highlighted points, outline and its note | `data-highlight` | navy | gold |
| Context points | `data-context` | navy-400 | navy-600 |
| Benchmark line (dashed) | `data-reference` | navy-500 | navy-400 |
| Annotation and axis text | `text-secondary` | neutral-600 | neutral-300 |
| Gridlines | `border-subtle` | neutral-200 | neutral-800 |
| Chart background | `surface-page` | neutral-50 | neutral-950 |

- **One highlight, one colour.** The highlight flips from navy to gold with the theme, so it stays strong on both. Do not use gold on a light background: it is too faint there.
- **Do not use red, green or blue to code groups.** Michael's before chart did, and it is what the principles move away from. `feedback-*` colours only if the chart is literally about errors or success.
- **Two groups to compare?** Highlight one, grey the other. For three groups use `data-cat-1` to `data-cat-3` and label the points directly.

## Type

Title: `font-serif text-h4`. Subtitle and annotations: `font-sans text-body-sm`. Axis titles and tick labels: `font-sans text-body-xs`. Source line under the chart: `font-mono` caption, like other meta text in the system.

## Open questions

- Check navy-on-grey contrast with Michael on a real chart before this moves from draft to stable.
- The after chart was made in a slide or spreadsheet tool. There is no code version yet, so nothing in `kit/` changed.
