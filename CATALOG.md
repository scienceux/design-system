# ScienceUX catalog

What exists, where it is, and how settled it is. `stable` means use as is. `draft` means the design may still change. Tokens are listed in `TOKENS.md`.

## Foundations (`kit/`)

| File | What it does | Status |
|---|---|---|
| `design/tokens.json` | The tokens: Global, Light, Dark sets (Tokens Studio format). | stable |
| `scripts/tokens/split.mjs`, `scripts/tokens/build.mjs` | Turn the tokens into Tailwind v4 theme CSS in `src/styles/generated/`. | stable |
| src/styles/app.css | Entry stylesheet. Imports everything, defines the `dark:` variant, stops sideways page scroll. | stable |
| `src/styles/fonts.css` + `public/fonts/` | Self-hosted Work Sans, Source Serif 4, JetBrains Mono. | stable |
| src/styles/max-width-fix.css | Restores Tailwind's `max-w-*` scale, which the named spacing tokens would otherwise shrink. | stable |
| src/styles/motion.css | `animate-*` utilities and `data-reveal` scroll reveals. | stable, see note |
| `eslint.config.mjs`, `stylelint.config.mjs` | Lint gates: no raw colours, no inline `style`. | stable |
| `postcss.config.mjs` | Tailwind v4 PostCSS plugin. | stable |
| `public/images/` | ScienceUX logos: with text (light and dark), flask only, and the flask-only monochrome mark. | stable |
| `dependencies.json` | Packages, versions and npm scripts a project needs. | stable |

Motion note: `motion.css` came from the Services site and still holds a few animations only that site uses (`venn-settle`, `venn-fade`, `ux-float`, `ux-shadow`, `poster-swap`, `scroll-cue`). The general ones are `overlay-in`, `dialog-in`, `popover-in`, `panel-in`, `accordion-down`, `accordion-up`, `spin`, `rise-in`, `page-in`.

## Helpers (`kit/src/`)

| File | Exports | Notes | Status |
|---|---|---|---|
| `utils.ts` | `cn(...)` | Joins class names. Every component uses it. | stable |
| `screenshots.ts` | `resolveScreenshot`, `resolveThemedScreenshot` | Finds an image in `public/` by path without extension and reads its size at build time. | stable |
| `theme-provider.tsx` | `ThemeProvider` | Light and dark via `next-themes`, sets `data-theme`. | stable |
| `theme-toggle.tsx` | `ThemeToggle` | The light and dark switch. | stable |
| `icon.tsx` | `Icon`, `IconKey` | Maps a string name to a Lucide icon so content files stay free of JSX. Add names here as needed. | stable |
| `reveal-observer.tsx` | `RevealObserver` | Mount once in the root layout. Elements with `data-reveal` or `data-reveal-stagger` fade in on scroll. | stable |

## UI components (`kit/src/components/ui/`)

| File | Exports | Variants and props | Status |
|---|---|---|---|
| `button.tsx` | `Button`, `buttonVariants` | `variant`: primary, secondary, outline. `size`: sm (32px), md (48px), lg (56px). `asChild` to style a link as a button. Mono text. | stable |
| `badge.tsx` | `Badge` | `variant`: default, secondary, outline, mod, accent. Rounded mono pill, for status. | stable |
| `tag.tsx` | `Tag`, `TagList` | Square-cornered sans chip, for categories. Not the same as Badge. | stable |
| `card.tsx` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | Elevated surface with subtle border and 12px radius. | stable |
| `section.tsx` | `Section`, `Container`, `SECTION_Y`, `HERO_Y` | `Section` props: `overline`, `heading`, `description`, `centered`, `headingId`. `Container` is the page gutter. | stable |
| `accordion.tsx` | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` | Radix accordion with open and close motion. | stable |
| `breadcrumbs.tsx` | `Breadcrumbs`, `BreadcrumbItem` | `items`: `{ label, href? }[]`. Mono, last item is the current page. | stable |
| `input.tsx` | `Input` | Native input props. | stable |
| `textarea.tsx` | `Textarea` | Native textarea props. | stable |
| `select.tsx` | `Select` | Native select styled to match Input. | stable |
| `avatar.tsx` | `Avatar` | `src` (public path, no extension), `size` in px. Grey disc until the photo exists. | stable |
| `image-placeholder.tsx` | `ImagePlaceholder` | `label`, `rounded`. Grey box that holds the layout until an image is supplied. | stable |

## Patterns (`patterns/`)

These carry site content, so adapt them. Each lists what to swap.

### Contact (`patterns/contact/`) - stable

The standard contact page, taken from the Services site.

| File | Goes to | What it is |
|---|---|---|
| `page.tsx` | src/app/contact/page.tsx | The page: intro, enquiry form, email and Discord cards. Reads `?topic=` so links can preselect a subject. |
| `contact-form.tsx` | src/components/contact-form.tsx | The enquiry form, built from Input, Select, Textarea, Button. |
| `contact-dialog.tsx` | src/components/contact-dialog.tsx | A button that opens the same form in a dialog, for "Talk to us" calls to action. |
| `contact.ts` | src/lib/content/contact.ts | Subjects and topic text. |

To swap: the subject list in `contact.ts` (it imports the Services site's tiers), `CONTACT_EMAIL` and `DISCORD_URL` from `@/lib/site`, and the `trackEvent` and `TrackedLink` analytics calls (remove them if the site has no analytics).

BetterPoster still uses an older, simpler contact page (page plus form, no dialog). It has not been moved to this pattern.

### Site chrome (`patterns/site-chrome/`) - draft

| File | Goes to | What it is |
|---|---|---|
| `layout.tsx` | src/app/layout.tsx | Root layout: skip link, theme provider, header, main, reveal observer, footer. |
| `site-header.tsx` | src/components/site-header.tsx | Sticky header with logo, nav, theme toggle and call to action. |
| `nav-dropdown.tsx` | src/components/nav-dropdown.tsx | The header's submenu. |
| `site-footer.tsx` | src/components/site-footer.tsx | Footer with link columns and social links. |

To swap: navigation, footer and social links come from `@/lib/site`; the analytics components in `layout.tsx`. Draft because BetterPoster's header and footer differ and the two have not been reconciled.

## Data visualisation (`dataviz/`)

Design guidance for charts. Docs and images only, no code in `kit/` yet. The chart colour tokens are in `kit/design/tokens.json`.

| File | What it covers | Status |
|---|---|---|
| `dataviz/colour.md` | Chart colour: emphasis, context, categorical and sequential, with the checks that were run. Tokens `data-*`, `chart-*` and the navy and gold ramps. | draft |
| `dataviz/scatterplot.md` | When to use a scatterplot, five principles, anatomy, before and after example. From Michael Lai (SCI-98). | draft |
| `dataviz/bar-chart.md` | Bar and stacked bar (stacked for totals, dot plot for gaps). SCI-95. Principles, anatomy, example in ScienceUX colours. From Michael Lai. | draft |
| `dataviz/line-chart.md` | Line chart. SCI-101. Principles, anatomy, example in ScienceUX colours. From Michael Lai. | draft |
| `dataviz/pie-chart.md` | Pie and donut. SCI-96. Principles, anatomy, example in ScienceUX colours. From Michael Lai. | draft |
| `dataviz/small-multiples.md` | Small multiples. SCI-97. Principles, anatomy, example in ScienceUX colours. From Michael Lai. | draft |
| `dataviz/bullet-chart.md` | Bullet chart. SCI-99. Principles, anatomy, example in ScienceUX colours. From Michael Lai. | draft |
| `dataviz/data-table.md` | Data table. SCI-93. Principles, anatomy, example in ScienceUX colours. From Michael Lai. | draft |
| `dataviz/key-metrics.md` | Key metric cards. SCI-94. Principles, anatomy, example in ScienceUX colours. From Michael Lai. | draft |
| `dataviz/likert-question.md` | Likert items for methods sections, two versions: full (scale line, score bars, average marked) and minimal (statements beside a vertical scale). SCI-220. | draft |
| `dataviz/multiple-choice-question.md` | Multiple-choice items as participants saw them, minimal and full (option bars, correct answer in gold), for methods sections. SCI-220. | draft |
| `dataviz/likert-results.md` | Likert results: diverging bars, average and middle half marked, poll-style. SCI-220. | draft |
| `dataviz/multiple-choice-results.md` | Multiple-choice results: sorted bars, winner highlighted, poll-style. SCI-220. | draft |

## Not in the system yet

- BetterPoster's file upload dropzone and its `/dev/tokens` preview page.
- The Services site's marketing components (tier card, project card, quote block, FAQ section and others in `src/components/marketing/`). They are site-specific until a second site needs them.
- Anything that is not a website or a chart: slides, documents, posters, other graphics.
- Other chart types from Michael's list (bar and stacked bar, line, pie and donut, small multiples, bullet chart, data table, key metric, Likert).
