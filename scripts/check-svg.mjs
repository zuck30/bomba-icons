#!/usr/bin/env node
// structural and slop checks for the inline svg artworks.
// adapted from the inline-svg-artworks skill checker.
// usage: node scripts/check-svg.mjs [dir-or-file ...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);

function collect(input) {
  const p = path.resolve(root, input);
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) {
    return fs.readdirSync(p).filter(f => f.endsWith('.svg')).sort().map(f => path.join(p, f));
  }
  return [p];
}

const files = (args.length ? args : ['artworks']).flatMap(collect);
if (!files.length) { console.error('usage: node scripts/check-svg.mjs [dir-or-file ...]'); process.exit(2); }

let failed = 0;
const seenIds = new Map();

for (const file of files) {
  const s = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  const errors = [];
  const warnings = [];

  const open = s.match(/<svg\b[^>]*>/i);
  if (!open) errors.push('no <svg> root element');
  else {
    if (!/viewbox="0 0 400 400"/i.test(open[0])) errors.push('root viewBox should be "0 0 400 400"');
    if (!/preserveAspectRatio="xMidYMid slice"/.test(open[0])) errors.push('root needs preserveAspectRatio="xMidYMid slice"');
    if (!/aria-hidden="true"|role="img"/.test(open[0])) errors.push('root needs aria-hidden="true" or role="img"');
  }

  // transparent canvas: no full-viewbox background rect or bg gradient
  const bg = /<rect[^>]*width="400"[^>]*height="400"[^>]*fill=/i;
  if (bg.test(s)) errors.push('full-viewbox background rect: canvas must be transparent');
  if (/<linearGradient[^>]*id="[^"]*-bg"/i.test(s)) errors.push('background gradient def: canvas must be transparent');

  // external references and effects that hide weak drawing
  if (/<image\b|<use\b[^>]*href="https?:|url\(\s*['"]?https?:/i.test(s)) errors.push('external reference or remote asset');
  if (s.includes('<filter')) errors.push('contains <filter>');
  if (s.includes('<clipPath')) warnings.push('contains <clipPath>: check it is really needed');
  if (s.includes('<style')) warnings.push('contains <style>: keep styles in host css');
  if (/<radialGradient\b/i.test(s)) errors.push('radial gradient: use a crafted scene instead of a glow');
  if (/<text\b/i.test(s)) warnings.push('contains <text>: artworks should not depend on fonts');

  const shapes = (s.match(/<(rect|circle|ellipse|path|polygon|polyline|line)\b/gi) || []).length;
  const gradients = (s.match(/<(linearGradient|radialGradient)\b/gi) || []).length;
  const lowOpacityCircles = (s.match(/<circle\b[^>]*opacity="(?:0?\.\d+)"/gi) || []).length;
  const strokedPaths = (s.match(/<path\b[^>]*stroke=/gi) || []).length;

  if (shapes < 20) errors.push(`only ${shapes} shapes: too thin for this kind of artwork`);
  if (gradients > 4) warnings.push(`${gradients} gradients: keep only metal and screen ramps`);
  if (lowOpacityCircles > shapes * 0.35) warnings.push('many low-opacity circles: possible gradient-blob slop');
  if (strokedPaths < 1) errors.push('no stroked path: cables and chart lines are missing');

  // unique ids across the whole set, and resolved url(#id) references
  for (const m of s.matchAll(/\bid="([^"]+)"/g)) {
    const id = m[1];
    if (seenIds.has(id)) errors.push(`duplicate id "${id}" also in ${seenIds.get(id)}`);
    else seenIds.set(id, rel);
  }
  for (const m of s.matchAll(/url\(#([^)]+)\)/g)) {
    if (!s.includes(`id="${m[1]}"`)) errors.push(`unresolved url(#${m[1]})`);
  }

  if (errors.length) { failed++; console.log('FAIL ' + rel); errors.forEach(e => console.log('  - ' + e)); }
  else console.log(`ok   ${rel} (${shapes} shapes, ${gradients} gradients)`);
  warnings.forEach(w => console.log('  ! ' + w));
}

console.log(`\n${files.length - failed}/${files.length} artworks passed`);
process.exit(failed ? 1 : 0);
