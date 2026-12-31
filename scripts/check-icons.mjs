#!/usr/bin/env node
// consistency checks for the 24px icon family and its styles.
// usage: node scripts/check-icons.mjs [dir]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const meta = JSON.parse(fs.readFileSync(path.join(root, 'sources', 'icons.json'), 'utf8'));
const styleMeta = JSON.parse(fs.readFileSync(path.join(root, 'sources', 'styles.json'), 'utf8'));
const styles = styleMeta.styles;
const allowedTags = new Set(['svg', 'path', 'circle', 'rect', 'ellipse', 'line', 'polyline', 'polygon']);
const arg = process.argv[2];
const dirs = arg
  ? [{ id: inferStyleId(arg), dir: arg, default: inferStyleId(arg) === 'line' }]
  : styles;

function inferStyleId(dir) {
  const abs = path.resolve(root, dir);
  const style = styles.find(s => path.resolve(root, s.dir) === abs);
  return style ? style.id : 'custom';
}

function listSvg(dir) {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs).filter(f => f.endsWith('.svg')).map(f => f.replace(/\.svg$/, '')).sort();
}

let totalFiles = 0;
let failed = 0;

for (const style of dirs) {
  const dir = style.dir;
  const failedBefore = failed;
  const stroke = String(style.stroke || 1.75);
  const strokeRe = new RegExp(`stroke-width="${stroke.replace('.', '\\.')}"`);
  const files = listSvg(dir);
  totalFiles += files.length;
  const names = files;

  for (const name of names) {
    const file = `${name}.svg`;
    const s = fs.readFileSync(path.join(root, dir, file), 'utf8').trim();
    const errors = [];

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
        [strokeRe, `stroke-width="${stroke}"`],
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

    for (const m of s.matchAll(/<(path|circle|rect|ellipse|line|polyline|polygon)\b[^>]*\/?>/g)) {
      const tag = m[0];
      if (!/\bdata-duo=/.test(tag)) continue;
      if (/\bstroke="none"/.test(tag)) errors.push('data-duo on a solid accent shape');
      if (!/\bfill="currentColor"/.test(tag)) errors.push('data-duo shape must fill with currentColor');
      const op = tag.match(/\bfill-opacity="([^"]+)"/);
      if (!op || !(Number(op[1]) > 0 && Number(op[1]) <= 0.35)) {
        errors.push('data-duo shape needs a light fill-opacity (for example 0.18)');
      }
    }

    const shapes = (s.match(/<(path|circle|rect|ellipse|line|polyline|polygon)\b/g) || []).length;
    if (shapes < 1) errors.push('no shapes');
    if (shapes > 16) errors.push(`${shapes} shapes: too busy for 24px`);

    if (errors.length) { failed++; console.log(`FAIL ${dir}/${file}`); errors.forEach(e => console.log('  - ' + e)); }
  }

  for (const n of names) {
    if (!meta.icons[n]) { failed++; console.log(`FAIL ${dir}/${n}.svg has no entry in sources/icons.json`); }
  }
  if (style.default) {
    for (const n of Object.keys(meta.icons)) {
      if (!names.includes(n)) { failed++; console.log(`FAIL sources/icons.json lists "${n}" but ${dir}/${n}.svg is missing`); }
    }
  }
  const coverage = style.default ? '' : ` (${names.filter(n => meta.icons[n]).length}/${Object.keys(meta.icons).length} coverage)`;
  if (failed === failedBefore) console.log(`ok   ${names.length} icons passed: ${dir}${coverage}`);
}

if (failed) console.log(`\n${failed} icon check(s) failed`);
process.exit(failed ? 1 : 0);
