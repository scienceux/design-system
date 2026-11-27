# Line chart

Status: draft. From Michael Lai, Linear SCI-101.

Use a line to show change over an ordered scale, usually time.

## In ScienceUX colours

Illustrative data, not the real figures. Navy on the light page, gold on the dark page.

| Light | Dark |
|---|---|
| ![Line chart, light](images/line-chart-scienceux-light.svg) | ![Line chart, dark](images/line-chart-scienceux-dark.svg) |

## Principles

1. Clear title that gives the context of what is shown.
2. Too many series? Split into groups or use small multiples (`small-multiples.md`).
3. Cite the source data.
4. Size the dots against the line stroke: big dots stress individual values, small or none stress the trend.
5. Lighten or remove gridlines and borders.
6. Label directly (series names at the line end, the peak value) rather than a legend and ticks.
7. Remove redundant information.
8. Add a highlight or annotation for the takeaway.

## Anatomy

- The series that matters is `data-highlight`, 2.5px, with dots. Comparison series are `data-context`, 2px, no dots.
- Series name at the right end of each line. Peak or key value labelled.
- Few gridlines, light. Axis starts at zero unless a good reason is stated.

## Colour and type

Colours come from `colour.md`, never raw hex. Gold (`data-accent`) on what matters, as a fill or marker, with navy (`data-highlight`) for lines and text on light, `data-context` for the rest, `data-reference` for benchmarks, `text-secondary` for notes, `border-subtle` for gridlines. Title `font-serif text-h4`. Subtitle and labels `font-sans text-body-sm`. Source line `font-mono` caption.
