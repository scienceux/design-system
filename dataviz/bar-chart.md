# Bar chart and stacked bar chart

Status: draft. From Michael Lai, Linear SCI-95.

Use bars to compare amounts across categories. Pick the form by the message: stacked bars when the **total** matters and the breakdown is secondary (Version A), dots with a connecting line when the **gap between two groups** is the message (Version B).

## In ScienceUX colours

Illustrative data, not the real figures. Navy on the light page, gold on the dark page.

| Light | Dark |
|---|---|
| ![Stacked bars, light](images/bar-chart-stacked-scienceux-light.svg) | ![Stacked bars, dark](images/bar-chart-stacked-scienceux-dark.svg) |
| ![Dot plot, light](images/bar-chart-dot-scienceux-light.svg) | ![Dot plot, dark](images/bar-chart-dot-scienceux-dark.svg) |

## Principles

1. Clear title that gives the context of what is shown.
2. Choose the form that best carries the message, trend or insight.
3. Cite the source data.
4. Minimise colours. One highlight colour, the rest grey-violet context (`data-context`).
5. Lighten or remove gridlines and borders.
6. Label the data directly instead of relying on axis ticks.
7. Remove redundant or repeated information.
8. Add a highlight or annotation that points at the takeaway.

Further reading: https://darkhorsevisualization.com/blog/data-looks-better-naked, /too-many-bars, /diverging-stacked-bars

## Anatomy

- Takeaway title, one line. Short subtitle with the unit.
- Version A: the highlighted segment sits at the baseline so its values compare easily. Segment labels inside, totals above. A 2px page-colour gap between segments. Rounded 4px data end on the top segment only.
- Version B: one row per category, two dots and a line between. Value labels on the dots. No bars, so the axis need not start at zero.
- Legend only when there are two groups, placed top right, in the same order as the stack or dots.

## Colour and type

Colours come from `colour.md`, never raw hex. Gold (`data-accent`) on what matters, as a fill or marker, with navy (`data-highlight`) for lines and text on light, `data-context` for the rest, `data-reference` for benchmarks, `text-secondary` for notes, `border-subtle` for gridlines. Title `font-serif text-h4`. Subtitle and labels `font-sans text-body-sm`. Source line `font-mono` caption.
