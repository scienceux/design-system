# Likert question (for methods sections)

Status: draft. For Linear SCI-220.

Use to show a Likert item or block exactly as participants saw it, in a methods section or appendix. It documents the instrument. For the answers, see `likert-results.md`.

## In ScienceUX colours

Illustrative wording. Replace with the exact items used in the study.

**One item**

| Light | Dark |
|---|---|
| ![Single item, light](images/likert-question-single-scienceux-light.svg) | ![Single item, dark](images/likert-question-single-scienceux-dark.svg) |

**A block of items sharing one scale**

| Light | Dark |
|---|---|
| ![Block, light](images/likert-question-matrix-scienceux-light.svg) | ![Block, dark](images/likert-question-matrix-scienceux-dark.svg) |

## Principles

1. **Show it as participants saw it.** Exact wording, exact labels, same order and point count. Do not tidy the text. If the survey tool randomised item order, say so in the caption.
2. **Nothing pre-selected.** The methods figure shows an unanswered item. The selected state is for reference only (see below).
3. **Label the points.** Number every point and put the label under it. End points always labelled. Label the middle too if participants saw it labelled. Do not label only the ends if the study labelled all five.
4. **One scale, one set of labels.** A block repeats the same labelled points for every statement, with the labels once in the header.
5. **Use the same direction as the survey.** Disagree on the left. If reverse-scored items were used, keep them as shown and note it in the caption.
6. **Caption says what the figure is.** "Likert items as presented to participants (Qualtrics, desktop). Items shown in presented order." Give the number of items, the scale and who saw it.
7. **Number items when there are several** ("Item 3 of 12") so the text and the figure can point at each other.
8. **Do not decorate.** No emoji, stars or colour per point. The answer scale is not a chart; colour is reserved for results.

## Anatomy

- **Single item:** raised card, small mono item counter, the statement in serif, then a row of five radio points joined by a faint line. Number above the label under each point.
- **Block:** header row with the point numbers and labels, a rule, then one row per statement with radio points in aligned columns. Hairline between rows, no zebra stripes and no boxes. Statement text left, points right.
- **Selected state:** a gold fill (`data-accent`) inside a ring in the text colour. The only use of colour in the question.

## Colour and type

| Part | Token |
|---|---|
| Empty radio outline | `data-reference` |
| Selected radio fill | `data-accent` with a `text-primary` ring |
| Statement and numbers | `text-primary` |
| Point labels and counter | `text-secondary` |
| Card | `surface-raised` tone |
| Connector line and row rules | `border-subtle` |

Statement in a single item: `font-serif text-h5`. Block statements: `font-sans text-body`. Labels `font-sans text-body-xs`. Counter `font-mono` caption.

## Open questions

- Does the methods figure need the 7-point version? The layout holds seven points in the single item; the block needs narrower columns.
- Need to confirm the study's exact scale labels and item wording before the protocols paper uses these.
- Multiple-choice question (methods version) not drawn yet.
- No code component yet.
