# Bullet chart

Status: draft. From Michael Lai, Linear SCI-99.

A bar chart variant by Stephen Few. One measure, compared with a target and shown against qualitative ranges. Replaces gauges and meters, which use more space for less information. Reference: https://en.wikipedia.org/wiki/Bullet_graph

## In ScienceUX colours

Illustrative data, not the real figures. Navy on the light page, gold on the dark page.

| Light | Dark |
|---|---|
| ![Bullet chart, light](images/bullet-chart-scienceux-light.svg) | ![Bullet chart, dark](images/bullet-chart-scienceux-dark.svg) |

## Principles

1. Title states the key takeaway.
2. A key or description explains the elements, unless labelled on the chart.
3. Cite the source data.
4. Same colour and style for all elements. Group datasets that share a quantitative measure.

## Anatomy

- Thin bar (12px) is the measure. Wide grey band is the range (`border-subtle`-tone). Short vertical tick is the target (`text-primary`).
- One row highlights the case the title is about (`data-highlight`), the others `data-context`.
- Value labelled at the bar end. Category names on the left. Keep all rows on one axis.

## Colour and type

Colours come from `colour.md`, never raw hex. Gold (`data-accent`) on what matters, as a fill or marker, with navy (`data-highlight`) for lines and text on light, `data-context` for the rest, `data-reference` for benchmarks, `text-secondary` for notes, `border-subtle` for gridlines. Title `font-serif text-h4`. Subtitle and labels `font-sans text-body-sm`. Source line `font-mono` caption.
