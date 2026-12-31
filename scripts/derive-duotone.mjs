#!/usr/bin/env node
// derives the first pass of duotone icons from the line icons.
// usage: node scripts/derive-duotone.mjs [--force] <name> [<name>...]
//        node scripts/derive-duotone.mjs --all [--force]
//        node scripts/derive-duotone.mjs --category <id> [--force]
// the output is a starting point: review it visually and hand-fix the result.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const meta = JSON.parse(fs.readFileSync(path.join(root, 'sources', 'icons.json'), 'utf8'));
const overridesPath = path.join(root, 'sources', 'duotone-overrides.json');
const overrides = fs.existsSync(overridesPath) ? JSON.parse(fs.readFileSync(overridesPath, 'utf8')) : {};
const openFill = new Set(overrides.openFill || []);
const args = process.argv.slice(2);
const force = args.includes('--force');
const all = args.includes('--all');
const categoryIndex = args.indexOf('--category');
const category = categoryIndex !== -1 ? args[categoryIndex + 1] : null;

let names = args.filter((a, i) => !a.startsWith('--') && (categoryIndex === -1 || i !== categoryIndex + 1));
if (all) names = Object.keys(meta.icons);
else if (category) names = Object.keys(meta.icons).filter(name => meta.icons[name].category === category);
if (!names.length) {
  console.error('usage: node scripts/derive-duotone.mjs [--all | --category <id> | <name> ...] [--force]');
  process.exit(1);
}

const shapeRe = /<(path|circle|rect|ellipse|line|polyline|polygon)\b[^>]*\/?>/g;
const closedBasic = new Set(['circle', 'rect', 'ellipse', 'polygon']);
const duotoneDir = path.join(root, 'icons', 'duotone');
fs.mkdirSync(duotoneDir, { recursive: true });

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
  const destPath = path.join(duotoneDir, `${name}.svg`);
  if (fs.existsSync(destPath) && !force) {
    skipped++;
    continue;
  }
  const src = fs.readFileSync(srcPath, 'utf8').trim();
  const open = src.match(/<svg\b[^>]*>/);
  if (!open) {
    console.error(`no root svg: ${name}`);
    missing++;
    continue;
  }

  const lines = [];
  for (const m of src.matchAll(shapeRe)) {
    let tag = m[0];
    const tagName = m[1];
    const isSolid = /\bfill="currentColor"/.test(tag) && /\bstroke="none"/.test(tag);
    const hasFill = /\bfill="/.test(tag);
    let closed = closedBasic.has(tagName);
    if (tagName === 'path') {
      const d = (tag.match(/\bd="([^"]*)"/) || [])[1] || '';
      closed = /[zZ]/.test(d);
    }
    if (openFill.has(name) && tagName !== 'line') closed = true;
    if (!isSolid && closed && !hasFill) {
      tag = tag.replace(/\s*\/?>$/, ' fill="currentColor" fill-opacity="0.18" data-duo=""/>');
    }
    lines.push('  ' + tag.trim());
  }

  const out = `${open[0]}\n${lines.join('\n')}\n</svg>\n`;
  fs.writeFileSync(destPath, out);
  written++;
}

console.log(`derived ${written} duotone icons (${skipped} skipped, ${missing} missing) -> icons/duotone/`);
process.exit(missing ? 1 : 0);
