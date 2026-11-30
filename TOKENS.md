# ScienceUX tokens

Generated from `kit/design/tokens.json` by `node scripts/check.mjs`. Do not edit by hand.

## Semantic colours (use these first)

The class is the prefix plus the name, for example `bg-surface-page`, `text-text-primary`, `border-border-subtle`. They switch with the theme on their own.

| Name | Use with | Light | Dark |
|---|---|---|---|
| `text-primary` | text- | {color.neutral.900} #16171c | {color.neutral.50} #fafafd |
| `text-body` | text- | {color.neutral.700} #3f3f45 | {color.neutral.200} #e4e4ec |
| `text-secondary` | text- | {color.neutral.600} #515158 | {color.neutral.300} #d3d3db |
| `text-muted` | text- | {color.neutral.500} #727279 | {color.neutral.400} #a2a2a9 |
| `text-link` | text- | {color.neutral.900} #16171c | {color.neutral.50} #fafafd |
| `text-on-primary` | text- | {color.white} #ffffff | {color.neutral.100} #f4f4fc |
| `surface-page` | bg- | {color.neutral.50} #fafafd | {color.neutral.950} #0a0a0c |
| `surface-muted` | bg- | {color.neutral.200} #e4e4ec | {color.neutral.800} #25262b |
| `surface-subtle` | bg- | {color.neutral.50} #fafafd | {color.neutral.900} #16171c |
| `surface-inverse` | bg- | {color.neutral.950} #0a0a0c | {color.neutral.900} #16171c |
| `surface-elevated` | bg- | {color.white} #ffffff | {color.neutral.800} #25262b |
| `border-default` | border- | {color.neutral.900} #16171c | {color.neutral.700} #3f3f45 |
| `border-subtle` | border- | {color.neutral.200} #e4e4ec | {color.neutral.800} #25262b |
| `border-muted` | border- | {color.neutral.400} #a2a2a9 | {color.neutral.600} #515158 |
| `action-primary` | bg- / text- / border- | {color.navy.DEFAULT} #26263A | {color.gold.DEFAULT} #FEB800 |
| `action-primary-content` | bg- / text- / border- | {color.white} #ffffff | {color.navy.DEFAULT} #26263A |
| `action-secondary` | bg- / text- / border- | {color.neutral.100} #f4f4fc | {color.neutral.800} #25262b |
| `action-secondary-content` | bg- / text- / border- | {color.neutral.900} #16171c | {color.neutral.200} #e4e4ec |
| `action-outline-content` | bg- / text- / border- | {color.neutral.900} #16171c | {color.neutral.50} #fafafd |
| `action-outline-border` | bg- / text- / border- | {color.neutral.900} #16171c | {color.neutral.700} #3f3f45 |
| `feedback-success` | text- / bg- / border- | {color.green.700} #15803d | {color.green.400} #4ade80 |
| `feedback-success-surface` | text- / bg- / border- | {color.green.50} #f0fdf4 | {color.green.950} #052e16 |
| `feedback-success-border` | text- / bg- / border- | {color.green.200} #bbf7d0 | {color.green.800} #166534 |
| `feedback-error` | text- / bg- / border- | {color.red.700} #b91c1c | {color.red.400} #f87171 |
| `feedback-error-surface` | text- / bg- / border- | {color.red.50} #fef2f2 | {color.red.950} #450a0a |
| `feedback-error-border` | text- / bg- / border- | {color.red.200} #fecaca | {color.red.800} #991b1b |
| `feedback-warning` | text- / bg- / border- | {color.yellow.800} #854d0e | {color.yellow.400} #facc15 |
| `feedback-warning-surface` | text- / bg- / border- | {color.yellow.50} #fefce8 | {color.yellow.950} #422006 |
| `feedback-warning-border` | text- / bg- / border- | {color.yellow.200} #fef08a | {color.yellow.800} #854d0e |
| `feedback-info` | text- / bg- / border- | {color.blue.700} #1d4ed8 | {color.blue.400} #60a5fa |
| `feedback-info-surface` | text- / bg- / border- | {color.blue.50} #eff6ff | {color.blue.950} #172554 |
| `feedback-info-border` | text- / bg- / border- | {color.blue.200} #bfdbfe | {color.blue.800} #1e40af |
| `data-highlight` |  | {color.navy.DEFAULT} #26263A | {color.gold.DEFAULT} #FEB800 |
| `data-context` |  | {color.navy.400} #9898cf | {color.navy.600} #5d5a9a |
| `data-reference` |  | {color.navy.500} #7978b7 | {color.navy.400} #9898cf |
| `data-cat-1` |  | {color.chart.blue.light} #5460b3 | {color.chart.blue.dark} #7684da |
| `data-cat-2` |  | {color.chart.amber.light} #ce9200 | {color.chart.amber.dark} #cd9200 |
| `data-cat-3` |  | {color.chart.teal.light} #009a9b | {color.chart.teal.dark} #21adad |
| `data-cat-4` |  | {color.chart.rust.light} #c9593d | {color.chart.rust.dark} #da6f54 |
| `data-accent` |  | {color.gold.DEFAULT} #FEB800 | {color.gold.DEFAULT} #FEB800 |
| `data-div-1` |  | {color.gold.700} #af7100 | {color.gold.500} #FEB800 |
| `data-div-2` |  | {color.gold.300} #ffcf60 | {color.gold.700} #af7100 |
| `data-div-3` |  | {color.neutral.300} #d3d3db | {color.neutral.700} #3f3f45 |
| `data-div-4` |  | {color.navy.400} #9898cf | {color.navy.500} #7978b7 |
| `data-div-5` |  | {color.navy.900} #26263A | {color.navy.300} #b8b9e3 |

## Palette (only when no semantic colour fits, for example hover steps)

| Family | Steps |
|---|---|
| `neutral` | 50 #fafafd, 100 #f4f4fc, 200 #e4e4ec, 300 #d3d3db, 400 #a2a2a9, 500 #727279, 600 #515158, 700 #3f3f45, 800 #25262b, 900 #16171c, 950 #0a0a0c |
| `red` | 50 #fef2f2, 100 #fee2e2, 200 #fecaca, 300 #fca5a5, 400 #f87171, 500 #ef4444, 600 #dc2626, 700 #b91c1c, 800 #991b1b, 900 #7f1d1d, 950 #450a0a |
| `blue` | 50 #eff6ff, 100 #dbeafe, 200 #bfdbfe, 300 #93c5fd, 400 #60a5fa, 500 #3b82f6, 600 #2563eb, 700 #1d4ed8, 800 #1e40af, 900 #1e3a8a, 950 #172554 |
| `green` | 50 #f0fdf4, 100 #dcfce7, 200 #bbf7d0, 300 #86efac, 400 #4ade80, 500 #22c55e, 600 #16a34a, 700 #15803d, 800 #166534, 900 #14532d, 950 #052e16 |
| `lime` | 300 #c3df78, 400 #a4cd39, 500 #86ab26 |
| `yellow` | 50 #fefce8, 100 #fef9c3, 200 #fef08a, 300 #fde047, 400 #facc15, 500 #eab308, 600 #ca8a04, 700 #a16207, 800 #854d0e, 900 #713f12, 950 #422006 |
| `white` | #ffffff |
| `black` | #000000 |
| `navy` | 50 #f6f6fc, 100 #e9eaf7, 200 #d4d5ef, 300 #b8b9e3, 400 #9898cf, 500 #7978b7, 600 #5d5a9a, 700 #484677, 800 {color.navy.dark}, 900 {color.navy.DEFAULT}, 950 #171626, DEFAULT #26263A, dark #34344F |
| `gold` | 50 #fff8e6, 100 #ffeec3, 200 #ffe092, 300 #ffcf60, 400 #ffc237, 500 {color.gold.DEFAULT}, 600 #d99507, 700 #af7100, 800 #82510d, 900 #5d390f, 950 #3a230c, DEFAULT #FEB800 |
| `chart` | blue #5460b3, blue #7684da, amber #ce9200, amber #cd9200, teal #009a9b, teal #21adad, rust #c9593d, rust #da6f54 |

## Type roles

Pair the size utility with a family: `font-serif text-h2`, `font-sans text-body-md`, `font-mono text-button-md`.

| Utility | Family | Size | Line height | Weight | Letter spacing |
|---|---|---|---|---|---|
| `text-heading-sm` | Source Serif 4,ui-serif,Georgia,serif | 19 | 1.26 | 500 | 0 |
| `text-heading-md` | Source Serif 4,ui-serif,Georgia,serif | 24 | 1.33 | 400 | 0 |
| `text-heading-lg` | Source Serif 4,ui-serif,Georgia,serif | 40 | 1.2 | 400 | 0 |
| `text-overline` | JetBrains Mono,ui-monospace,SFMono-Regular,monospace | 12 | 1.5 | 500 | 0.05 |
| `text-body-xs` | Work Sans,ui-sans-serif,system-ui,sans-serif | 12 | 1.5 | 400 | 0 |
| `text-body-sm` | Work Sans,ui-sans-serif,system-ui,sans-serif | 14 | 1.5 | 400 | 0 |
| `text-body-md` | Work Sans,ui-sans-serif,system-ui,sans-serif | 16 | 1.5 | 400 | 0 |
| `text-body-lg` | Work Sans,ui-sans-serif,system-ui,sans-serif | 18 | 1.5 | 400 | 0 |
| `text-h3` | Source Serif 4,ui-serif,Georgia,serif | 30 | 1.3 | 600 | 0 |
| `text-label-lg` | Work Sans,ui-sans-serif,system-ui,sans-serif | 16 | 1.5 | 500 | 0 |
| `text-label-md` | Work Sans,ui-sans-serif,system-ui,sans-serif | 14 | 1.5 | 500 | 0 |
| `text-label-sm` | Work Sans,ui-sans-serif,system-ui,sans-serif | 12 | 1.5 | 500 | 0 |
| `text-h2` | Source Serif 4,ui-serif,Georgia,serif | 36 | 1.25 | 500 | 0 |
| `text-h4` | Source Serif 4,ui-serif,Georgia,serif | 24 | 1.35 | 600 | 0 |
| `text-h5` | Work Sans,ui-sans-serif,system-ui,sans-serif | 20 | 1.4 | 600 | 0 |
| `text-display-lg` | Source Serif 4,ui-serif,Georgia,serif | 60 | 1.2 | 500 | 0 |
| `text-display-xl` | Source Serif 4,ui-serif,Georgia,serif | 72 | 1.0 | 400 | -1.6 |
| `text-h1` | Source Serif 4,ui-serif,Georgia,serif | 48 | 1.2 | 500 | 0 |
| `text-caption` | JetBrains Mono,ui-monospace,SFMono-Regular,monospace | 12 | 1.5 | 400 | 0 |
| `text-code` | JetBrains Mono,ui-monospace,SFMono-Regular,monospace | 14 | 1.6 | 400 | 0 |
| `text-button-lg` | JetBrains Mono,ui-monospace,SFMono-Regular,monospace | 18 | 1.5 | 500 | 0 |
| `text-button-md` | JetBrains Mono,ui-monospace,SFMono-Regular,monospace | 16 | 1.5 | 500 | 0 |
| `text-button-sm` | JetBrains Mono,ui-monospace,SFMono-Regular,monospace | 14 | 1.5 | 500 | 0 |
| `text-h6` | Work Sans,ui-sans-serif,system-ui,sans-serif | 18 | 1.4 | 600 | 0 |

Families: `font-sans` Work Sans, `font-serif` Source Serif 4, `font-mono` JetBrains Mono.

## Spacing (also works as gap-, m-, w-, h-; the numeric Tailwind scale is available too)

`p-none` 0px, `p-2xs` 2px, `p-xs` 4px, `p-sm` 8px, `p-md` 12px, `p-lg` 16px, `p-xl` 20px, `p-2xl` 24px, `p-3xl` 32px, `p-4xl` 40px, `p-5xl` 48px, `p-6xl` 56px, `p-7xl` 64px, `p-8xl` 80px, `p-9xl` 96px

## Radius

`rounded-none` 0px, `rounded-sm` 2px, `rounded-md` 4px, `rounded-lg` 6px, `rounded-xl` 8px, `rounded-2xl` 12px, `rounded-3xl` 16px, `rounded-4xl` 24px, `rounded-full` 9999px

## Breakpoints

`xs` 375px, `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px

## Shadows

`shadow-sm` see tokens.json, `shadow-md` see tokens.json, `shadow-lg` see tokens.json, `shadow-xl` see tokens.json, `shadow-2xl` see tokens.json, `shadow-inner` see tokens.json

Token counts: 195 global, 45 light, 45 dark.
