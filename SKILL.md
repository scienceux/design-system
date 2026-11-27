---
name: scienceux-design-system
description: The ScienceUX design system - tokens, fonts, styles, lint gates, UI components and page patterns shared by ScienceUX websites (BetterPoster, the Services site). Use whenever building, restyling or reviewing any ScienceUX site, page or component, starting a new ScienceUX web project, or when someone shares a new token, component, pattern or screenshot to add to the ScienceUX design system, asks what the system contains, or asks whether a site matches it. Use it even if the request only says "our design system", "our style" or "make it look like the other ScienceUX sites".
---

# ScienceUX design system

This folder is the single master copy of the design system. Sites copy from it; they are never the source. Everything is relative to the folder this file is in.

| Path | What it is |
|---|---|
| `TOKENS.md` | Every token and the class that uses it. Generated, read it before choosing a colour, size or space. |
| `CATALOG.md` | Every component and pattern, its props and its status. Read it before writing any UI. |
| `kit/` | Files laid out exactly as they sit in a project. Copy paths across unchanged. |
| `patterns/` | Reference implementations that carry site content (contact, header, footer, root layout). Adapt, do not copy blindly. |
| `dataviz/` | Chart guidance, one file per chart type, with before and after images. Draft. Read it before making or reviewing a chart. |
| `scripts/check.mjs` | Regenerates `TOKENS.md` and checks the system. Run after every change to this folder. |
| `CHANGELOG.md` | What changed and when. |

The system covers websites, plus draft chart guidance in `dataviz/`. If asked for slides, documents, posters or other graphics in the ScienceUX style, say that the system does not cover that yet and ask how to proceed. Do not invent a look for them.

## Rules that always apply

These are enforced by the lint gates in `kit/`, so breaking them fails the build.

1. **Colour comes only from tokens.** Use semantic classes (`bg-surface-page`, `text-text-primary`, `border-border-subtle`). Palette steps (`neutral-800`) only for hover and pressed steps when no semantic token fits. No hex, `rgb()`, `hsl()`, bracket colours like `bg-[#fff]`, or inline `style`. Tailwind's default palette does not exist here.
2. **Never invent a token, colour, size or spacing value.** If the design needs something the system lacks, stop and ask whether to add it (see "Adding to the system").
3. **Type is a role plus a family.** `font-serif text-h2` for headings, `font-sans text-body-md` for body, `font-mono` for interactive and meta text: buttons, breadcrumbs, captions, overlines. The mono rule is a deliberate signature of the brand.
4. **Reuse before writing.** Check `CATALOG.md`. If a component exists, use it. If it nearly fits, extend it with a prop rather than making a second one.
5. **Both themes, always.** Semantic tokens switch on their own. Any palette class needs a `dark:` partner. Check the page in light and dark.
6. **Layout rhythm comes from `Section` and `Container`** (`ui/section.tsx`). Do not hand-roll page gutters or section padding.
7. **Motion is short and settles.** Use the `animate-*` utilities and `data-reveal` from `motion.css`. Nothing bounces or pulses. Reduced motion is already handled there.
8. **Accessible by default.** Keep the focus ring classes the components ship with, give images alt text or mark them decorative, keep headings in order.
9. **Copy is short, plain and specific.** No em dashes. It should not read as machine-written.

## Building with it

### New project

1. Create a Next.js App Router project with TypeScript and the `@/` alias pointing at `src/`.
2. Copy everything under `kit/` into the project root, keeping paths (`kit/src/styles/app.css` becomes `src/styles/app.css`). Leave out `kit/dependencies.json`.
3. Merge `kit/dependencies.json` into `package.json`: the dependencies, devDependencies and scripts at the versions given, and add its `gitignore` lines to `.gitignore`. Ask before adding anything not in that list.
4. Start from `patterns/site-chrome/layout.tsx` for the root layout: it imports `@/styles/app.css`, wraps the page in `ThemeProvider`, and sets the body classes. Drop the analytics lines unless the project uses Firebase.
5. Run `npm run tokens:build`, then `npm run lint` and `npm run lint:css`. All three must pass before building pages.

### Existing ScienceUX project

Do not overwrite its files wholesale. Compare first: `diff` the project's `design/tokens.json`, `src/styles/` and `src/components/ui/` against `kit/`. Report what the project is missing and what it has that the system lacks, then ask which way each difference should go. Things the site has that the system lacks are candidates for "Adding to the system".

### New page or component

1. Read `CATALOG.md` and `TOKENS.md`.
2. Compose from existing components. For a page type that has a pattern (contact, header, footer), follow the pattern.
3. Keep page copy in a content module (`src/lib/content/*.ts`), not inside the component, as the existing sites do.
4. Run the project's lint, CSS lint, type check and tests, then open the page and look at it in both themes and at phone width.
5. If you had to build something new that another site could use, say so and offer to add it to the system.

## Adding to the system

Use this when someone shares something new: a token export, a component, a screenshot, a page from one of the sites, or a rule. The system is young and meant to grow, so this is normal work, but the master copy only changes on purpose.

1. **Say what it is**: token, component, pattern, style or rule. For a screenshot or description, restate what you understood and confirm before writing anything.
2. **Check for a clash.** Look in `TOKENS.md` and `CATALOG.md`. If it duplicates or contradicts something, show both and ask which wins. Never overwrite silently.
3. **Put it in the right place.**
   - Token: edit `kit/design/tokens.json`. A semantic colour needs a value in both `Light` and `Dark`. Keep the existing naming (`surface.*`, `text.*`, `border.*`, `action.*`, `feedback.*`).
   - Component: `kit/src/components/ui/`. It must use token classes only, import through `@/`, take its content through props, and carry no site-specific text, links or analytics.
   - Pattern (a composed page or section that needs site content): `patterns/<name>/`, with a short note in `CATALOG.md` on what to swap.
   - Style or motion: `kit/src/styles/`.
   - Rule: the "Rules that always apply" list above.
4. **Record it.** Add or update the entry in `CATALOG.md` with a status (`stable`, or `draft` if the design may still change). Add a dated line to `CHANGELOG.md` saying what changed and which site it came from.
5. **Check it.** Run `node scripts/check.mjs` from this folder. It must print `OK`. Fix what it reports; do not edit the script to get a pass.
6. **Say which sites are now behind.** Changing the master does not change the sites. List what each site would need to pick up, and update them only if asked.

If the system folder is a git repo, leave committing and pushing to the person unless they ask.

## Reviewing a site against the system

Run the site's `npm run lint` and `npm run lint:css` (they catch raw colours and inline styles), diff its `design/tokens.json` and `src/components/ui/` against `kit/`, and look for hand-rolled versions of things in `CATALOG.md`. Report the differences as a short list: file, what differs, suggested direction.
