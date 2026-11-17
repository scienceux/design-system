import fs from 'node:fs';
import path from 'node:path';
import StyleDictionary from 'style-dictionary';
import { register, expandTypesMap } from '@tokens-studio/sd-transforms';

register(StyleDictionary, {}); // registers preprocessor + `tokens-studio` transformGroup

const orig = (t) => t.$extensions?.['studio.tokens']?.originalType;

// --- Defect 1: letter-spacing is em, never px ------------------------------
StyleDictionary.registerTransform({
  name: 'bp/letterspacing/em',
  type: 'value',
  transitive: true,
  filter: (t) => orig(t) === 'letterSpacing' || t.$type === 'letterSpacing',
  transform: (t) => {
    // Open Questions #1: typography.display.xl.letterSpacing is "-1.6".
    // In Penpot this is a pixel value (-1.6px) on a 72px font size.
    // Interpreting -1.6 as em would produce -1.6 * 72px = -115px (destroying text).
    // Converting -1.6px / 72px = -0.02222em.
    if (
      (t.path && t.path.join('.') === 'typography.display.xl.letterSpacing') ||
      t.name === 'text-display-xl--letter-spacing'
    ) {
      console.log(
        'Notice: Converted typography.display.xl.letterSpacing "-1.6" (px) to "-0.02222em" (against 72px font size).'
      );
      return '-0.02222em';
    }

    const n = parseFloat(String(t.$value).replace(/px$/, ''));
    return Number.isNaN(n) ? t.$value : n === 0 ? '0' : `${n}em`;
  },
});

// --- Defect 2: expanded typography keeps raw Tokens Studio types -----------
StyleDictionary.registerTransform({
  name: 'bp/expanded/fontSizes/px',
  type: 'value',
  transitive: true,
  filter: (t) => t.$type === 'fontSizes',
  transform: (t) => (/^-?[\d.]+$/.test(String(t.$value)) ? `${t.$value}px` : t.$value),
});

StyleDictionary.registerTransform({
  name: 'bp/expanded/fontFamilies/css',
  type: 'value',
  transitive: true,
  filter: (t) => t.$type === 'fontFamilies',
  transform: (t) =>
    [t.$value].flat(Infinity).map((f) => (/[\s\d]/.test(f) ? `'${f}'` : f)).join(', '),
});

// --- token path -> Tailwind v4 @theme namespace ---------------------------
const NS = {
  space: 'spacing',
  radius: 'radius',
  breakpoint: 'breakpoint',
  shadow: 'shadow',
  color: 'color',
  opacity: 'bp-opacity',
};
const TYPO_SLOT = {
  fontSizes: '',
  lineHeights: '--line-height',
  fontWeights: '--font-weight',
  letterSpacing: '--letter-spacing',
};
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

StyleDictionary.registerTransform({
  name: 'bp/name/tailwind',
  type: 'name',
  transform: ({ path: p }) => {
    const j = (a) => a.map(kebab).join('-');
    if (p[0] === 'font' && p[1] === 'family') return `font-${j(p.slice(2))}`;
    if (p[0] === 'font' && p[1] === 'size') return `text-${j(p.slice(2))}`;
    if (p[0] === 'font' && p[1] === 'weight') return `font-weight-${j(p.slice(2))}`;
    if (p[0] === 'line' && p[1] === 'height') return `leading-${j(p.slice(2))}`;
    if (p[0] === 'letter' && p[1] === 'spacing') return `tracking-${j(p.slice(2))}`;
    if (p[0] === 'border' && p[1] === 'width') return `bp-border-${j(p.slice(2))}`;
    if (p[0] === 'typography') {
      const prop = p[p.length - 1];
      const role = j(p.slice(1, -1));
      if (prop === 'fontFamilies') return `font-${role}`;
      if (prop in TYPO_SLOT) return `text-${role}${TYPO_SLOT[prop]}`;
      return `bp-typography-${role}-${kebab(prop)}`; // textCase / textDecoration
    }
    if (NS[p[0]]) return `${NS[p[0]]}-${j(p.slice(1))}`;
    return `bp-${j(p)}`;
  },
});

// Anything Tailwind has no namespace for must NOT sit inside @theme.
const inTheme = (t) => !t.name.startsWith('bp-');

const base = {
  preprocessors: ['tokens-studio'],
  expand: { include: ['typography'], typesMap: expandTypesMap }, // NOT shadow — Defect 3
};
const transforms = [
  'bp/name/tailwind',
  'bp/letterspacing/em',
  'bp/expanded/fontSizes/px',
  'bp/expanded/fontFamilies/css',
];

const light = new StyleDictionary({
  ...base,
  source: ['.tokens-build/Global.json', '.tokens-build/Light.json'],
  platforms: {
    css: {
      transformGroup: 'tokens-studio',
      transforms,
      buildPath: 'src/styles/generated/',
      files: [
        {
          destination: 'theme.css',
          format: 'css/variables',
          filter: inTheme,
          options: { selector: '@theme static', outputReferences: true },
        },
        {
          destination: 'extras.css',
          format: 'css/variables',
          filter: (t) => !inTheme(t),
          options: { selector: ':root', outputReferences: true },
        },
      ],
    },
  },
});

const dark = new StyleDictionary({
  ...base,
  source: ['.tokens-build/Global.json', '.tokens-build/Dark.json'],
  platforms: {
    css: {
      transformGroup: 'tokens-studio',
      transforms,
      buildPath: 'src/styles/generated/',
      files: [
        {
          destination: 'theme.dark.css',
          format: 'css/variables',
          filter: (t) => t.filePath === '.tokens-build/Dark.json',
          options: { selector: '[data-theme="dark"]', outputReferences: true },
        },
      ],
    },
  },
});

await light.buildAllPlatforms();
await dark.buildAllPlatforms();

// --- Namespace Reset (D-16 / § A.9) ----------------------------------------
// Prepend namespace resets inside @theme static to structurally strip Tailwind's default palette.
// NOTE: --spacing-* is intentionally omitted per D-18 so that numeric spacing utilities (e.g. p-4, gap-2)
// coexist with named token spacing (e.g. p-md).
const themePath = path.resolve('src/styles/generated/theme.css');
if (fs.existsSync(themePath)) {
  let themeContent = fs.readFileSync(themePath, 'utf8');
  const resets = [
    '  /* Tailwind v4 namespace resets (D-16 / D-18) */',
    '  --color-*: initial;',
    '  --font-*: initial;',
    '  --text-*: initial;',
    '  --radius-*: initial;',
    '  --shadow-*: initial;',
    '  --breakpoint-*: initial;',
    '  --tracking-*: initial;',
    '  --leading-*: initial;',
    '  --font-weight-*: initial;',
  ].join('\n');

  themeContent = themeContent.replace('@theme static {', `@theme static {\n${resets}`);
  fs.writeFileSync(themePath, themeContent, 'utf8');
}
