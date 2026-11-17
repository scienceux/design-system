import fs from 'node:fs';
import path from 'node:path';

const SRC = 'design/tokens.json'; // canonical location per D-14
const OUT = '.tokens-build'; // gitignored; regenerated every build

const { $themes, $metadata, ...sets } = JSON.parse(fs.readFileSync(SRC, 'utf8'));

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const [name, value] of Object.entries(sets)) {
  fs.writeFileSync(path.join(OUT, `${name}.json`), JSON.stringify(value, null, 2));
}
