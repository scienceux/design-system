# Key metrics

Status: draft. From Michael Lai, Linear SCI-94.

Call out one to three headline numbers. A stat card is often better than a chart for a single value.

## In ScienceUX colours

Illustrative data, not the real figures. Navy on the light page, gold on the dark page.

| Light | Dark |
|---|---|
| ![Key metric cards, light](images/key-metrics-scienceux-light.svg) | ![Key metric cards, dark](images/key-metrics-scienceux-dark.svg) |

## Principles

Order of elements in a card, top to bottom:

1. Category label (if needed)
2. Heading
3. Key takeaway (the number)
4. Indicator or status (if needed: dashboards, direct comparisons, little space)
5. Description
6. Call to action (if needed)

Example reference: StackOverflow Developer Survey 2026. Cite the source for each number.

## Anatomy

- Card on `surface-raised`-tone background, 8px radius, a 4px `data-highlight` stripe on top. No border.
- Label in `font-mono` caps, small, `text-secondary`. Number in `font-serif`, about 56px. Description in `font-sans`, one or two lines. Context line smaller, `text-secondary`.
- Three cards per row at most. Same structure in each so they scan as a set.

## Colour and type

Colours come from `colour.md`, never raw hex. Gold (`data-accent`) on what matters, as a fill or marker, with navy (`data-highlight`) for lines and text on light, `data-context` for the rest, `data-reference` for benchmarks, `text-secondary` for notes, `border-subtle` for gridlines. Title `font-serif text-h4`. Subtitle and labels `font-sans text-body-sm`. Source line `font-mono` caption.
