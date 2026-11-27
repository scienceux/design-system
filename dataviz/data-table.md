# Data table

Status: draft. From Michael Lai, Linear SCI-93.

Use a table when people need to look up exact values or compare attributes. Structure it with layout and white space, not with boxes and fills.

## In ScienceUX colours

Illustrative data, not the real figures. Navy on the light page, gold on the dark page.

| Light | Dark |
|---|---|
| ![Table, light](images/data-table-scienceux-light.svg) | ![Table, dark](images/data-table-scienceux-dark.svg) |

## Principles

1. Clear title giving the context.
2. Cite the source data.
3. Few colours. No coloured header fill. No zebra stripes unless spacing alone cannot work.
4. Few gridlines and borders. Use layout and white space.
5. Align titles and content consistently. Text left, numbers right.
6. Size columns and rows to their content.
7. Same precision in numbers, rounded to units that are easy to read.
8. Remove redundant or repeated data.
9. Add a highlight or annotation for the takeaway.

Further reading: https://darkhorsevisualization.com/blog/clear-off-the-table

## Anatomy

- Header row in `text-secondary`, small, with one rule under it. Body rows separated by hairlines (`border-subtle`), nothing else.
- First column bold. The row that matters gets a `data-highlight` marker on its left edge and highlight-coloured text for its key cell, plus a one-line takeaway below.
- The highlight is not the only cue: the key cell is also bold.

## Colour and type

Colours come from `colour.md`, never raw hex. Gold (`data-accent`) on what matters, as a fill or marker, with navy (`data-highlight`) for lines and text on light, `data-context` for the rest, `data-reference` for benchmarks, `text-secondary` for notes, `border-subtle` for gridlines. Title `font-serif text-h4`. Subtitle and labels `font-sans text-body-sm`. Source line `font-mono` caption.
