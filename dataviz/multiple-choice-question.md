# Multiple-choice question

Use to show multiple-choice items in a methods section or appendix, as participants saw them. For a results poll, see `multiple-choice-results.md`.

## Versions

- **Minimal** (`multiple-choice-question-minimal`): bold question stem, then the options in order under it, each with an empty circle (one answer allowed). The correct answer gets a gold filled circle with a navy check and semibold text. No scores.
- **Full** (`multiple-choice-question-full`): the same, plus a thin bar beside each option for how many participants chose it. The correct answer keeps the gold check and also gets a gold bar (`data-accent`); all others are quiet navy-300 (light) / navy-700 (dark), as in the Likert figure. Omit gold if the item has no correct answer.

## Principles

1. **Exact wording and order.** Stems and options as participants saw them, in presented order (note if randomised).
2. **Hollow circles, not heavy black dots.** One-answer questions use empty circles in the secondary text colour. Use squares if several answers are allowed.
3. **Space groups clearly.** More space between questions than between options.
4. **No percentages or counts on bars.** Same length scale across all questions. State n in the subtitle.
5. **Caption says what it is.** Number of items, answer format, who answered.
6. **Wrap long stems, don't let them run into the bars.** The question stem has a fixed-width box (stem start to just before where the option bars begin, minus a margin of about 10px). Measure it: if the stem is wider than the box, break it onto a second line at a word boundary and push everything below it (options, bars, the next question) down by one line's height. Never let text and a bar share the same horizontal space.
7. **Don't duplicate the figure's own caption inside the image.** When the image sits in a document that already numbers and captions it, drop the in-image title, subtitle and source/footer line — draw only the questions and options. Keep them only for a standalone image shared with no surrounding caption.
8. **A kept footer/legend line is `text-muted`, `font-mono text-caption` (12px).** Not `text-secondary`, not a smaller size — if it stays, it's a full note someone will read (what a bar means, a source), the same convention as the Likert pattern.
