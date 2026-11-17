// Regenerates TOKENS.md from kit/design/tokens.json, then checks the design
// system is consistent. No dependencies: run with `node scripts/check.mjs`
// from anywhere. Exits 1 if any check fails.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => path.join(ROOT, ...p);
const read = (...p) => fs.readFileSync(at(...p), 'utf8');
const errors = [];
const fail = (msg) => errors.push(msg);

// ---------------------------------------------------------------- tokens
const tokens = JSON.parse(read('kit', 'design', 'tokens.json').replace(/^﻿/, ''));
const isToken = (v) => v && typeof v === 'object' && '$value' in v;
const flatten = (obj, prefix = '', out = {}) => {
  for (const [k, v] of Object.entries(obj ?? {})) {
    if (k.startsWith('$')) continue;
    if (isToken(v)) out[prefix + k] = v.$value;
    else if (v && typeof v === 'object') flatten(v, `${prefix}${k}.`, out);
  }
  return out;
};

for (const set of ['Global', 'Light', 'Dark']) {
  if (!tokens[set]) fail(`tokens.json has no "${set}" set`);
}
const G = flatten(tokens.Global);
const L = flatten(tokens.Light);
const D = flatten(tokens.Dark);

for (const k of Object.keys(L)) if (!(k in D)) fail(`Light token "${k}" has no Dark value`);
for (const k of Object.keys(D)) if (!(k in L)) fail(`Dark token "${k}" has no Light value`);

const ALIAS = /\{([^}]+)\}/g;
const resolve = (value, theme, seen = []) => {
  if (typeof value !== 'string') return value;
  return value.replace(ALIAS, (_, ref) => {
    if (seen.includes(ref)) return `{${ref}}`;
    const next = theme[ref] ?? G[ref];
    return next === undefined ? `{${ref}}` : resolve(next, theme, [...seen, ref]);
  });
};
const checkAliases = (flat, theme, label) => {
  for (const [k, v] of Object.entries(flat)) {
    for (const s of typeof v === 'string' ? [v] : Object.values(v ?? {})) {
      if (typeof s !== 'string') continue;
      for (const m of s.matchAll(ALIAS)) {
        if (!(m[1] in theme) && !(m[1] in G)) fail(`${label} "${k}" points at missing token {${m[1]}}`);
      }
    }
  }
};
checkAliases(G, G, 'Global');
checkAliases(L, L, 'Light');
checkAliases(D, D, 'Dark');

// ------------------------------------------------------------- TOKENS.md
const group = (flat, prefix) =>
  Object.entries(flat).filter(([k]) => k.startsWith(prefix)).map(([k, v]) => [k.slice(prefix.length), v]);
const table = (head, rows) =>
  [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');
const px = (v) => parseFloat(v);
const dash = (k) => k.replaceAll('.', '-');

// Semantic colour group -> the Tailwind utility prefixes that normally use it.
const USE = { text: 'text-', surface: 'bg-', border: 'border-', action: 'bg- / text- / border-', feedback: 'text- / bg- / border-' };

const md = [];
md.push('# ScienceUX tokens');
md.push('');
md.push('Generated from `kit/design/tokens.json` by `node scripts/check.mjs`. Do not edit by hand.');
md.push('');
md.push('## Semantic colours (use these first)');
md.push('');
md.push('The class is the prefix plus the name, for example `bg-surface-page`, `text-text-primary`, `border-border-subtle`. They switch with the theme on their own.');
md.push('');
md.push(table(['Name', 'Use with', 'Light', 'Dark'],
  Object.keys(L).filter((k) => k.startsWith('color.')).map((k) => {
    const name = k.slice('color.'.length);
    return [`\`${dash(name)}\``, USE[name.split('.')[0]] ?? '', `${L[k]} ${resolve(L[k], L)}`, `${D[k]} ${resolve(D[k], D)}`];
  })));
md.push('');
md.push('## Palette (only when no semantic colour fits, for example hover steps)');
md.push('');
const families = {};
for (const [k, v] of group(G, 'color.')) {
  const [fam, step] = k.split('.');
  (families[fam] ??= []).push(step ? `${step} ${v}` : `${v}`);
}
md.push(table(['Family', 'Steps'], Object.entries(families).map(([f, s]) => [`\`${f}\``, s.join(', ')])));
md.push('');
md.push('## Type roles');
md.push('');
md.push('Pair the size utility with a family: `font-serif text-h2`, `font-sans text-body-md`, `font-mono text-button-md`.');
md.push('');
const typo = flatten(tokens.Global.typography ?? {});
md.push(table(['Utility', 'Family', 'Size', 'Line height', 'Weight', 'Letter spacing'],
  Object.entries(typo).map(([k, v]) => {
    const r = (x) => (x === undefined ? '' : String(resolve(String(x), G)));
    return [`\`text-${dash(k)}\``, r([v.fontFamilies ?? v.fontFamily].flat()[0]), r(v.fontSizes ?? v.fontSize), r(v.lineHeights ?? v.lineHeight), r(v.fontWeights ?? v.fontWeight), r(v.letterSpacing)];
  })));
md.push('');
md.push('Families: ' + group(G, 'font.family.').map(([k, v]) => `\`font-${k}\` ${[v].flat()[0]}`).join(', ') + '.');
md.push('');
const simple = (title, prefix, cls) => {
  const rows = group(G, prefix).sort((a, b) => px(a[1]) - px(b[1]));
  if (!rows.length) return;
  md.push(`## ${title}`);
  md.push('');
  md.push(rows.map(([k, v]) => `\`${cls}${dash(k)}\` ${typeof v === 'string' ? v : 'see tokens.json'}`).join(', '));
  md.push('');
};
simple('Spacing (also works as gap-, m-, w-, h-; the numeric Tailwind scale is available too)', 'space.', 'p-');
simple('Radius', 'radius.', 'rounded-');
simple('Breakpoints', 'breakpoint.', '');
simple('Shadows', 'shadow.', 'shadow-');
md.push(`Token counts: ${Object.keys(G).length} global, ${Object.keys(L).length} light, ${Object.keys(D).length} dark.`);
md.push('');
fs.writeFileSync(at('TOKENS.md'), md.join('\n'));

// ------------------------------------------------- files, catalog, colours
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const rel = (f) => path.relative(ROOT, f).replaceAll('\\', '/');

const catalog = read('CATALOG.md');
const code = [...walk(at('kit', 'src')), ...walk(at('patterns'))].filter((f) => /\.(tsx?|css)$/.test(f));
for (const f of code) {
  if (/\.tsx?$/.test(f) && !catalog.includes(path.basename(f))) fail(`${rel(f)} is not listed in CATALOG.md`);
}
for (const m of catalog.matchAll(/`([\w./-]+\.tsx?)`/g)) {
  if (!code.some((f) => rel(f).endsWith(m[1]))) fail(`CATALOG.md lists ${m[1]} but no such file exists`);
}

const RAW = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color-mix)\(/;
for (const f of code) {
  fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    const t = line.trim();
    if (t.startsWith('*') || t.startsWith('//') || t.startsWith('/*')) return; // comments
    if (/href=|url\(|&#/.test(line)) return; // anchors, asset urls, html entities
    if (RAW.test(line)) fail(`raw colour in ${rel(f)}:${i + 1}: ${t.slice(0, 80)}`);
  });
}

for (const m of read('kit', 'src', 'styles', 'fonts.css').matchAll(/url\("\/fonts\/([^"]+)"\)/g)) {
  if (!fs.existsSync(at('kit', 'public', 'fonts', m[1]))) fail(`fonts.css needs kit/public/fonts/${m[1]}, which is missing`);
}

if (!/^## \d{4}-\d{2}-\d{2}/m.test(read('CHANGELOG.md'))) fail('CHANGELOG.md has no dated entry');

// ------------------------------------------------------------------ result
if (errors.length) {
  console.error(`FAILED: ${errors.length} problem(s)`);
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}
console.log(`OK: ${Object.keys(G).length + Object.keys(L).length + Object.keys(D).length} tokens, ${code.length} source files checked, TOKENS.md regenerated.`);
