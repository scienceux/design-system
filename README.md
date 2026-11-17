# ScienceUX design system

The master copy of the ScienceUX design system for websites, packaged as a Claude skill. Claude reads it when you build or review a ScienceUX site, and adds to it when you share something new.

## What is in here

- `TOKENS.md` - colours, type, spacing, radius, shadows
- `CATALOG.md` - components and page patterns
- `kit/` - the files a project needs, in the paths a project uses
- `patterns/` - contact page, header, footer, root layout
- `SKILL.md` - the instructions Claude follows
- `CHANGELOG.md` - what changed and when

## Install

Claude Code looks for skills in a `skills` folder inside `.claude` in your home folder. Put this folder there under the name `scienceux-design-system`.

Each member clones the repo there (you need access to the scienceux organisation on GitHub):

```bash
git clone https://github.com/scienceux/design-system.git ~/.claude/skills/scienceux-design-system
```

and runs `git pull` in it to get updates.

In the Claude apps (claude.ai, desktop chat), zip this folder and upload it under Settings, Capabilities, Skills.

## Use

Just ask in plain words. Examples:

- "Start a new ScienceUX site for the workshop."
- "Build a pricing page in our design system."
- "Here is a new tooltip component, add it to the design system."
- "Does BetterPoster still match the design system?"

## Changing it

Change the system through Claude ("add this to the design system") or by hand, then run:

```bash
node scripts/check.mjs
```

It rebuilds `TOKENS.md` and reports anything inconsistent. Sites do not update on their own; ask Claude to bring a site up to date.
