#!/usr/bin/env node
// consistency checks for the 24px icon family.
// usage: node scripts/check-icons.mjs [dir]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.resolve(root, process.argv[2] || 'icons');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.svg')).sort();
const allowedTags = new Set(['svg', 'path', 'circle', 'rect', 'ellipse', 'line', 'polyline', 'polygon']);

let failed = 0;
for (const file of files) {
  const s = fs.readFileSync(path.join(dir, file), 'utf8').trim();
  const errors = [];
  const name = file.replace(/\.svg$/, '');

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) errors.push('file name must be kebab-case');

  const open = s.match(/<svg\b[^>]*>/);
  if (!open) errors.push('missing <svg> root');
  else {
    const rootTag = open[0];
    const need = [
      [/viewBox="0 0 24 24"/, 'viewBox="0 0 24 24"'],
      [/width="24"/, 'width="24"'],
      [/height="24"/, 'height="24"'],
      [/fill="none"/, 'fill="none"'],
      [/stroke="currentColor"/, 'stroke="currentColor"'],
      [/stroke-width="1\.75"/, 'stroke-width="1.75"'],
      [/stroke-linecap="round"/, 'stroke-linecap="round"'],
      [/stroke-linejoin="round"/, 'stroke-linejoin="round"'],
      [/aria-hidden="true"/, 'aria-hidden="true"'],
    ];
    for (const [re, label] of need) if (!re.test(rootTag)) errors.push(`root missing ${label}`);
  }

  if (/<(image|style|filter|linearGradient|radialGradient|clipPath|mask|text|use)\b/i.test(s)) errors.push('contains a disallowed element');
  for (const m of s.matchAll(/<([a-zA-Z]+)\b/g)) {
    if (!allowedTags.has(m[1])) errors.push(`unexpected tag <${m[1]}>`);
  }
  if (/\bid="/.test(s)) errors.push('icon files should not contain ids');
  if (/\bclass="/.test(s)) errors.push('icon files should not contain classes');
  if (/#[0-9a-fA-F]{3,8}\b/.test(s)) errors.push('hard-coded color: use currentColor');
  if (/(?:href|src)=["']https?:|url\(\s*["']?https?:/i.test(s)) errors.push('external reference');

  const shapes = (s.match(/<(path|circle|rect|ellipse|line|polyline|polygon)\b/g) || []).length;
  if (shapes < 1) errors.push('no shapes');
  if (shapes > 16) errors.push(`${shapes} shapes: too busy for 24px`);

  if (errors.length) { failed++; console.log('FAIL icons/' + file); errors.forEach(e => console.log('  - ' + e)); }
}

const meta = JSON.parse(fs.readFileSync(path.join(root, 'sources', 'icons.json'), 'utf8'));
const names = files.map(f => f.replace(/\.svg$/, ''));
for (const n of names) if (!meta.icons[n]) { failed++; console.log(`FAIL icons/${n}.svg has no entry in sources/icons.json`); }
for (const n of Object.keys(meta.icons)) if (!names.includes(n)) { failed++; console.log(`FAIL sources/icons.json lists "${n}" but icons/${n}.svg is missing`); }

if (!failed) console.log(`ok   ${files.length} icons passed`);
else console.log(`\n${failed} icon check(s) failed`);
process.exit(failed ? 1 : 0);
