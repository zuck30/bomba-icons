#!/usr/bin/env node
// derives the bold style from the line icons by thickening the root stroke.
// usage: node scripts/derive-bold.mjs [--force] <name> [<name>...]
//        node scripts/derive-bold.mjs --all [--force]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const meta = JSON.parse(fs.readFileSync(path.join(root, 'sources', 'icons.json'), 'utf8'));
const args = process.argv.slice(2);
const force = args.includes('--force');
const all = args.includes('--all');
let names = args.filter(a => !a.startsWith('--'));
if (all) names = Object.keys(meta.icons);
if (!names.length) {
  console.error('usage: node scripts/derive-bold.mjs [--all | <name> ...] [--force]');
  process.exit(1);
}

const boldDir = path.join(root, 'icons', 'bold');
fs.mkdirSync(boldDir, { recursive: true });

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
  const destPath = path.join(boldDir, `${name}.svg`);
  if (fs.existsSync(destPath) && !force) {
    skipped++;
    continue;
  }
  const src = fs.readFileSync(srcPath, 'utf8');
  const out = src.replace('stroke-width="1.75"', 'stroke-width="2.25"');
  if (out === src) {
    console.error(`stroke not replaced: ${name}`);
    missing++;
    continue;
  }
  fs.writeFileSync(destPath, out);
  written++;
}

console.log(`derived ${written} bold icons (${skipped} skipped, ${missing} missing) -> icons/bold/`);
process.exit(missing ? 1 : 0);
