# Scatterplot

Status: draft. From Michael Lai, Linear SCI-98.

Use a scatterplot to show how two measures relate across many items (here: room size against how full each session was).

| Before | After |
|---|---|
| ![Before](images/scatterplot-before.png) | ![After](images/scatterplot-after.png) |

The before chart colours every band of the data. The after chart has a takeaway title, a short subtitle, grey points, and colour on only the few points that make the point.

## Principles

1. **Title and notes state what you observe.** Describe the relationship in the data. Do not claim one variable causes another without other evidence.
2. **Aim for clarity, not quantity.** Heavily overlapping points hide detail. Avoid overlap where you can. If you cannot, use an overlap strategy: https://data.europa.eu/apps/data-visualisation-guide/handling-overlap-in-scatter-plots
3. **Colour is for a small subset.** Keep the rest of the points grey so the highlighted ones carry the takeaway.
4. **Limit what the dots encode.** Pick one of colour, size (bubble chart) or direct label. Do not stack them.
5. **Label only points that matter.** Outliers, benchmarks or clusters that support the takeaway. Nothing else gets a label.

## Anatomy (from the after chart)

- Takeaway title above the chart, one line, bold.
- One or two sentence subtitle that says what the pattern is and what to do about it.
- Grey points for context, one highlight colour for the subset that matters.
- A circle or outline plus a short note around the highlighted group, instead of a legend.
- A dashed reference line where there is a benchmark (here, 100% full), kept light.
- Axis titles in plain words with units. Say when an axis is log scale.

## Open questions

- Highlight colour. Michael's after chart uses a blue that is not a ScienceUX token. Until a data colour is decided, use `action-primary` (navy) for the highlight and `neutral-400` for the rest. Do not add a new token without asking.
- Fonts and stroke weights for charts are not set yet.
- The after chart was made in a slide or spreadsheet tool. There is no code version yet, so nothing in `kit/` changed.
