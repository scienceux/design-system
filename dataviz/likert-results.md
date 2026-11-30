# Likert results (charts)

Status: draft. For Linear SCI-220 (and SCI-170).

This is for showing results, in a results section. For the question itself, as participants saw it (methods), see `likert-question.md`.

Use for ordered agreement questions (strongly disagree to strongly agree). The result should read like an online poll: you see the split at a glance, and the average is marked.

## In ScienceUX colours

Illustrative data. Diverging bars centred on the neutral midpoint, with the average and middle half of answers beside each item.

| Light | Dark |
|---|---|
| ![Likert, light](images/likert-results-scienceux-light.svg) | ![Likert, dark](images/likert-results-scienceux-dark.svg) |

## Principles

1. **Mark the average.** A diamond on a 1 to 5 strip beside each item, with the number. Gold fill (`data-accent`), navy outline on light.
2. **Mark the spread.** A line over the strip for the middle half of answers (first to third quartile), or the median if you prefer. Say which in the subtitle.
3. **Diverging, centred on neutral.** Disagree grows left, agree grows right, so the sides compare directly. Neutral sits on the centre line, half each side, labelled underneath.
4. **Title says the result.** "Most people found the slides easy to follow", not "Q3 results".
5. **Same order and wording as the survey.** Keep the question text as asked. Reverse-scored items stay as asked, and say so in the note.
6. **Label percentages inside segments** of 7% or more. Smaller ones go unlabelled; the table view has all of them.
7. **State n.** In the subtitle.

## Colour

Five steps from the diverging scale, never the categorical colours. The gold arm is the negative end and the navy arm is the positive end, with grey between.

| Step | Token | Light | Dark |
|---|---|---|---|
| Strongly disagree | `data-div-1` | gold-700 | gold-500 |
| Disagree | `data-div-2` | gold-300 | gold-700 |
| Neutral | `data-div-3` | neutral-300 | neutral-700 |
| Agree | `data-div-4` | navy-400 | navy-500 |
| Strongly agree | `data-div-5` | navy-900 | navy-300 |

- Light: strong ends are the darkest, the middle is light and recedes. Dark: strong ends are the brightest, the middle is dark and recedes.
- Segment text is picked per fill for contrast: dark ink on light fills, light ink on dark fills.
- 2px page-colour gap between segments. Legend runs left to right in survey order.
- Never use red and green. Gold and navy stay readable for the most common colour-blindness types because they differ in lightness as well as hue.
- The average diamond uses `data-accent`, so the chart always carries gold.

## Type

Item text `font-sans text-body-sm`. Segment labels `font-sans text-body-xs`, semibold. Source line `font-mono` caption.

## Open questions

- Colour-blind simulation for the diverging scale has not been run with the validator (it checks categorical sets). Lightness steps and adjacent colour differences were checked by hand: neighbouring steps differ by 15 or more (OKLab, x100) in light and 20 or more in dark.
- Gold-300 on the light page is faint (about 1.2:1). Segments sit next to labelled neighbours and carry a percentage, so it is not the only cue, but check on a real chart.
- No code component yet.
