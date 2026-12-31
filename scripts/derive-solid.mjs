#!/usr/bin/env node
// derives the solid starter icons from the line icons: closed body shapes become solid fills.
// usage: node scripts/derive-solid.mjs [--starter] [--force]
//        node scripts/derive-solid.mjs [--force] <name> [<name>...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const meta = JSON.parse(fs.readFileSync(path.join(root, 'sources', 'icons.json'), 'utf8'));
const args = process.argv.slice(2);
const force = args.includes('--force');
let names = args.filter(a => !a.startsWith('--'));
if (args.includes('--starter') || !names.length) {
  const starterPath = path.join(root, 'sources', 'solid-icons.json');
  names = JSON.parse(fs.readFileSync(starterPath, 'utf8'));
}
if (!names.length) {
  console.error('usage: node scripts/derive-solid.mjs [--starter | <name> ...] [--force]');
  process.exit(1);
}

const solidDir = path.join(root, 'icons', 'solid');
fs.mkdirSync(solidDir, { recursive: true });
const shapeRe = /<(path|circle|rect|ellipse|line|polyline|polygon)\b[^>]*\/?>/g;
const closedBasic = new Set(['circle', 'rect', 'ellipse', 'polygon']);

let written = 0;
let skipped = 0;
let missing = 0;
for (const name of names) {
  const srcPath = path.join(root, 'icons', `${name}.svg`);
  if (!meta.icons[name] || !fs.existsSync(srcPath)) {
    console.error(`missing line icon: ${name}`);
    missing++;
    continue;
  }
  const destPath = path.join(solidDir, `${name}.svg`);
  if (fs.existsSync(destPath) && !force) {
    skipped++;
    continue;
  }
  const src = fs.readFileSync(srcPath, 'utf8').trim();
  const open = (src.match(/<svg\b[^>]*>/) || [])[0];
  if (!open) {
    console.error(`no root svg: ${name}`);
    missing++;
    continue;
  }
  const rootTag = open.replace('stroke-width="1.75"', 'stroke-width="2.25"');
  const lines = [];
  let fills = 0;
  for (const m of src.matchAll(shapeRe)) {
    let tag = m[0].trim();
    const tagName = m[1];
    const isSolid = /\bfill="currentColor"/.test(tag) && /\bstroke="none"/.test(tag);
    const hasFill = /\bfill="/.test(tag);
    let closed = closedBasic.has(tagName);
    if (tagName === 'path') {
      const d = (tag.match(/\bd="([^"]*)"/) || [])[1] || '';
      closed = /[zZ]/.test(d);
    }
    if (!isSolid && closed && !hasFill) {
      tag = tag.replace(/\s*\/?>$/, ' fill="currentColor"/>');
      fills++;
    }
    lines.push('  ' + tag);
  }
  if (!fills) {
    console.error(`no closed body shape to fill: ${name}`);
    missing++;
    continue;
  }
  fs.writeFileSync(destPath, `${rootTag}\n${lines.join('\n')}\n</svg>\n`);
  written++;
}

console.log(`derived ${written} solid icons (${skipped} skipped, ${missing} missing) -> icons/solid/`);
process.exit(missing ? 1 : 0);
