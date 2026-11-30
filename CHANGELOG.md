# Changelog

Newest first. One line per change: what changed, and which site or person it came from.

## 2026-11-30

- Added `dataviz/multiple-choice-question.md`: multiple-choice items as participants saw them, minimal and full versions.
- Added `dataviz/likert-question.md`: the Likert item and block as participants saw them, for methods sections. The earlier Likert and multiple-choice chart guidance is renamed `likert-results.md` and `multiple-choice-results.md`.
- Added the diverging colour scale (`data-div-1` to `data-div-5`, gold arm to navy arm, grey middle) and draft guidance for Likert and multiple-choice results (`dataviz/likert-results.md`, `dataviz/multiple-choice-results.md`), from SCI-220. Results show the average and middle half, like an online poll. No changes to existing tokens.

## 2026-11-27

- New rule: every chart carries some gold. Added token `data-accent` (gold) and the rule in `dataviz/colour.md`; examples redrawn.
- Added draft chart guidance from Michael Lai's tickets: bar and stacked bar (SCI-95), line (SCI-101), pie and donut (SCI-96), small multiples (SCI-97), bullet (SCI-99), data table (SCI-93), key metrics (SCI-94). Each has light and dark examples in ScienceUX colours (illustrative data). No token changes.
- Added full `navy` and `gold` ramps (50 to 950) derived from the brand colours, and chart tokens: `data-highlight`, `data-context`, `data-reference`, `data-cat-1` to `data-cat-4` (with `chart-*` hues). Categorical set checked for colour-blind separation in light and dark. Also tinted all `neutral` steps toward brand navy at the same lightness (greys now carry a faint navy cast; contrast ratios within 0.1 of before). Feedback and the lime accent unchanged. Sites are behind until they take the new tokens. See `dataviz/colour.md`. Scatterplot guidance now shows the chart redrawn in these colours (light and dark SVGs, illustrative data).
- Added `dataviz/` with the scatterplot guidance (draft), from Michael Lai's SCI-98. First chart pattern in the system. Colour and type mapped to existing tokens: `action-primary` as the one highlight, greys for context.

## 2026-11-19

- Added the `navy` (#26263A, with a lifted `dark` #34344F for the dark theme) and `gold` (#FEB800) brand colours, from the ScienceUX logo/claude.ai design system. `action-primary`/`action-primary-content` now use navy-on-white in light mode and gold-on-navy in dark mode, replacing the former neutral black/white.
- Added the monochrome flask mark (`kit/public/images/_ScienceUX_logo_2026-flask-only-mono.svg`), from the claude.ai design system's asset store.

## 2026-11-17

- First version. Tokens, styles, fonts, token build scripts, lint gates, 12 UI components and helpers taken from the Services site, which was the newer of the two copies.
- Compared with BetterPoster's copy this adds the lime colours (300, 400, 500) and the Avatar, ImagePlaceholder, Section, Select and Tag components.
- Contact pattern set to the Services site version (page, form, dialog).
- Site chrome (header, footer, root layout) added as a draft pattern.
