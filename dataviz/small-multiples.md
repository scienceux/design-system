# Small multiples

Status: draft. From Michael Lai, Linear SCI-97.

A series of similar charts on the same scale and axes, so panels compare at a glance. Better than one crowded chart when there are many categories or sub-categories.

## In ScienceUX colours

Illustrative data, not the real figures. Navy on the light page, gold on the dark page.

| Light | Dark |
|---|---|
| ![Small multiples, light](images/small-multiples-scienceux-light.svg) | ![Small multiples, dark](images/small-multiples-scienceux-dark.svg) |

## Principles

1. Clear title giving the context.
2. A short description of how the panels are grouped.
3. Keep the chart type simple. Grouping already adds effort.
4. Cite the source data.
5. Group categories logically. Three or fewer categories: combine them in one chart instead.
6. **Same scale and axes in every panel.**

## Anatomy

- Panel titles above each chart, left aligned. Shared y-axis labels on the first panel only.
- Panels are grey-violet (`data-context`). Highlight at most one panel (`data-highlight`), the one the title is about.
- Peak or key value labelled in each panel. State the shared scale in the source line.

## Colour and type

Colours come from `colour.md`, never raw hex. Gold (`data-accent`) on what matters, as a fill or marker, with navy (`data-highlight`) for lines and text on light, `data-context` for the rest, `data-reference` for benchmarks, `text-secondary` for notes, `border-subtle` for gridlines. Title `font-serif text-h4`. Subtitle and labels `font-sans text-body-sm`. Source line `font-mono` caption.
