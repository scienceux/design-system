# Pie and donut chart

Status: draft. From Michael Lai, Linear SCI-96.

Use a pie to compare parts of a whole, ideally across several datasets side by side. With a single dataset, a bar chart is usually better.

## In ScienceUX colours

Illustrative data, not the real figures. Navy on the light page, gold on the dark page.

| Light | Dark |
|---|---|
| ![Pie chart, light](images/pie-chart-scienceux-light.svg) | ![Pie chart, dark](images/pie-chart-scienceux-dark.svg) |

## Principles

1. Pie and donut earn their place over a stacked bar by letting you scan proportions across **multiple** datasets. One dataset: use a bar.
2. 3 to 6 slices. Fold many tiny slices into one "Other" when that does not hide something worth comparing.
3. Donut only when the hole carries a key metric or value. Avoid otherwise.
4. Cite the source data.
5. Add a highlight or annotation for the takeaway.

## Anatomy

- Largest slice first, starting at 12 o'clock, clockwise, in size order. "Other" last.
- Highlight the slice that carries the takeaway with `data-highlight`. Shade the rest in steps of one hue (context), never a rainbow.
- 2px page-colour gap between slices. Percent label beside each slice, plus a legend list with the same order and values.
- Never use red, green or the categorical colours just to tell slices apart.

## Colour and type

Colours come from `colour.md`, never raw hex. Gold (`data-accent`) on what matters, as a fill or marker, with navy (`data-highlight`) for lines and text on light, `data-context` for the rest, `data-reference` for benchmarks, `text-secondary` for notes, `border-subtle` for gridlines. Title `font-serif text-h4`. Subtitle and labels `font-sans text-body-sm`. Source line `font-mono` caption.
