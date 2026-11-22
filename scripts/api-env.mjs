// Writes docs/deployment/api.md from sermas-api's defaults
// (libs/sermas/sermas.defaults.ts), where each key is preceded by a
// `// KEY description` comment. A key that is only commented out (`// KEY: value`)
// has no default and is listed as optional.
//
//   node scripts/api-env.mjs [path to the sermas-api checkout]
//
// The checkout defaults to ../sermas-api.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const apiDir = path.resolve(process.argv[2] || '../sermas-api');
const source = path.join(apiDir, 'libs/sermas/sermas.defaults.ts');
const lines = readFileSync(source, 'utf8').split('\n');

const entries = [];
let pending = null; // { key, description }
for (const raw of lines) {
  const line = raw.trim();
  const value = line.match(/^(\/\/\s*)?([A-Z][A-Z0-9_]+):\s*(.+?),?(\s*\/\/.*)?$/);
  if (value) {
    const [, commented, key, expr] = value;
    const description =
      pending && pending.key === key ? pending.description : '';
    entries.push({
      key,
      description,
      value: commented ? null : expr.replace(/,$/, '').replace(/^(['`])(.*)\1$/, '$2'),
    });
    pending = null;
    continue;
  }
  const doc = line.match(/^\/\/\s*([A-Z][A-Z0-9_]+),?\s+(.*)$/);
  if (doc) {
    pending = { key: doc[1], description: doc[2] };
    continue;
  }
  const more = line.match(/^\/\/\s*(.*)$/);
  if (more && pending) pending.description += ` ${more[1]}`;
}

const out = [
  '---',
  'sidebar_position: 0.010',
  '---',
  '',
  '# API variables',
  '',
  'The API reads its configuration from environment variables. This page is generated',
  'from [sermas.defaults.ts](https://github.com/sermas-eu/sermas-api/blob/main/libs/sermas/sermas.defaults.ts)',
  'in sermas-api by `scripts/api-env.mjs`;',
  'do not edit it by hand.',
  '',
];
for (const e of entries) {
  out.push(`#### ${e.key}`, '');
  const def = e.value === null ? 'optional, no default' : `default: \`${e.value}\``;
  out.push(`${e.description ? e.description.replace(/\s+/g, ' ') + ' ' : ''}(${def})`, '');
}
writeFileSync('docs/deployment/api.md', out.join('\n'));
console.log(`docs/deployment/api.md: ${entries.length} variables from ${source}`);
