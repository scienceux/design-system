# Multiple-choice results (charts)

Status: draft. For Linear SCI-220.

Use for questions where people pick from a list of options. The result should read like an online poll: bars, percentages, the winner obvious.

## In ScienceUX colours

Illustrative data.

| Light | Dark |
|---|---|
| ![Multiple choice, light](images/multiple-choice-results-scienceux-light.svg) | ![Multiple choice, dark](images/multiple-choice-results-scienceux-dark.svg) |

## Principles

1. **Sort by votes, largest first.** Unless the options have a natural order (age bands, frequency); then keep that order and mark the median (below).
2. **Highlight the winner.** Gold fill (`data-accent`) on the top option, `data-context` on the rest. A tie highlights all tied options.
3. **Show the whole track.** A faint 100% track behind each bar makes the share easy to judge. Percentage right after the bar, vote count at the track end.
4. **Title says the result.** "Chunked slides were the most popular style".
5. **State n and whether one or several answers were allowed.** Percentages add to more than 100% when several are allowed; say so.
6. **Ordered options (agreement, frequency, age bands):** mark the median with a diamond on the track, and the middle half as a span, the same way as `likert-results.md`.

## Colour and type

`data-accent` for the winner, `data-context` for the others, `surface-raised` tone for the track. Text in text tokens. Option text `font-sans text-body`, percentages semibold for the winner. Source line `font-mono` caption.

## Open questions

- Ordered multiple-choice (principle 6) has no drawn example yet.
- No code component yet.
