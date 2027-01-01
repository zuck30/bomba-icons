#!/usr/bin/env node
// derives the solid style from the line icons.
// curated starter glyphs fill every closed body shape; other glyphs only fill a
// closed body when no interior detail would be swallowed, and otherwise keep
// the bold hand-drawn form so the solid style covers the whole catalogue.
// usage: node scripts/derive-solid.mjs [--all | --starter | <name> ...] [--force]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const meta = JSON.parse(fs.readFileSync(path.join(root, 'sources', 'icons.json'), 'utf8'));
const starter = new Set(JSON.parse(fs.readFileSync(path.join(root, 'sources', 'solid-icons.json'), 'utf8')));
const args = process.argv.slice(2);
const force = args.includes('--force');
const all = args.includes('--all');
let names = args.filter(a => !a.startsWith('--'));
if (all) names = Object.keys(meta.icons);
else if (args.includes('--starter') || !names.length) names = [...starter];
if (!names.length) {
  console.error('usage: node scripts/derive-solid.mjs [--all | --starter | <name> ...] [--force]');
  process.exit(1);
}

const solidDir = path.join(root, 'icons', 'solid');
fs.mkdirSync(solidDir, { recursive: true });
const shapeRe = /<(path|circle|rect|ellipse|line|polyline|polygon)\b([^>]*?)\/?>/g;
const closedBasic = new Set(['circle', 'rect', 'ellipse', 'polygon']);

function num(attrs, key, fallback = 0) {
  const m = attrs.match(new RegExp(`\\b${key}="(-?[\\d.]+)"`));
  return m ? Number(m[1]) : fallback;
}

function bboxOf(tag, tagName, attrs) {
  if (tagName === 'circle') {
    const cx = num(attrs, 'cx'), cy = num(attrs, 'cy'), r = num(attrs, 'r');
    return [cx - r, cy - r, cx + r, cy + r];
  }
  if (tagName === 'ellipse') {
    const cx = num(attrs, 'cx'), cy = num(attrs, 'cy'), rx = num(attrs, 'rx'), ry = num(attrs, 'ry');
    return [cx - rx, cy - ry, cx + rx, cy + ry];
  }
  if (tagName === 'rect') {
    const x = num(attrs, 'x'), y = num(attrs, 'y'), w = num(attrs, 'width'), h = num(attrs, 'height');
    return [x, y, x + w, y + h];
  }
  if (tagName === 'line') {
    const x1 = num(attrs, 'x1'), y1 = num(attrs, 'y1'), x2 = num(attrs, 'x2'), y2 = num(attrs, 'y2');
    return [Math.min(x1, x2), Math.min(y1, y2), Math.max(x1, x2), Math.max(y1, y2)];
  }
  if (tagName === 'polygon' || tagName === 'polyline') {
    const nums = ((attrs.match(/\bpoints="([^"]*)"/) || [])[1] || '').match(/-?[\d.]+/g)?.map(Number) || [];
    const xs = [], ys = [];
    for (let i = 0; i + 1 < nums.length; i += 2) { xs.push(nums[i]); ys.push(nums[i + 1]); }
    if (!xs.length) return null;
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  }
  if (tagName === 'path') {
    const d = (attrs.match(/\bd="([^"]*)"/) || [])[1] || '';
    return pathBBox(d);
  }
  return null;
}

function pathBBox(d) {
  const tokens = d.match(/[a-zA-Z]|-?[\d.]+/g) || [];
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const pt = (px, py) => {
    if (px < minX) minX = px;
    if (px > maxX) maxX = px;
    if (py < minY) minY = py;
    if (py > maxY) maxY = py;
  };
  const next = () => Number(tokens[i++]);
  while (i < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[i])) cmd = tokens[i++];
    const rel = cmd === cmd.toLowerCase();
    const u = cmd.toUpperCase();
    const ox = rel ? x : 0, oy = rel ? y : 0;
    if (u === 'Z') { x = sx; y = sy; continue; }
    if (u === 'M') {
      x = ox + next(); y = oy + next(); sx = x; sy = y; pt(x, y);
      cmd = rel ? 'l' : 'L';
      continue;
    }
    if (u === 'L') { x = ox + next(); y = oy + next(); pt(x, y); continue; }
    if (u === 'H') { x = (rel ? x : 0) + next(); pt(x, y); continue; }
    if (u === 'V') { y = (rel ? y : 0) + next(); pt(x, y); continue; }
    if (u === 'C') {
      const x1 = ox + next(), y1 = oy + next(), x2 = ox + next(), y2 = oy + next();
      x = ox + next(); y = oy + next();
      pt(x1, y1); pt(x2, y2); pt(x, y); continue;
    }
    if (u === 'S' || u === 'Q') {
      const x1 = ox + next(), y1 = oy + next();
      x = ox + next(); y = oy + next();
      pt(x1, y1); pt(x, y); continue;
    }
    if (u === 'T') { x = ox + next(); y = oy + next(); pt(x, y); continue; }
    if (u === 'A') {
      next(); next(); next(); next(); next();
      x = ox + next(); y = oy + next(); pt(x, y); continue;
    }
    i++;
  }
  if (minX === Infinity) return null;
  return [minX, minY, maxX, maxY];
}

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
  const shapes = [...src.matchAll(shapeRe)].map(m => {
    const tag = m[0].trim();
    const tagName = m[1];
    const attrs = m[2] || '';
    const isSolid = /\bfill="currentColor"/.test(tag) && /\bstroke="none"/.test(tag);
    const hasFill = /\bfill="/.test(tag);
    let closed = closedBasic.has(tagName);
    if (tagName === 'path') {
      const d = (attrs.match(/\bd="([^"]*)"/) || [])[1] || '';
      closed = /[zZ]/.test(d);
    }
    return { tag, tagName, attrs, isSolid, hasFill, closed, bbox: bboxOf(tag, tagName, attrs) };
  });

  const forced = starter.has(name);
  const lines = [];
  let fills = 0;
  for (let i = 0; i < shapes.length; i++) {
    const sh = shapes[i];
    let tag = sh.tag;
    if (!sh.isSolid && sh.closed && !sh.hasFill) {
      let ok = forced;
      if (!ok && sh.bbox) {
        const [x1, y1, x2, y2] = sh.bbox;
        ok = !shapes.some((other, j) => {
          if (i === j || !other.bbox) return false;
          const [ox1, oy1, ox2, oy2] = other.bbox;
          const cx = (ox1 + ox2) / 2, cy = (oy1 + oy2) / 2;
          return cx > x1 && cx < x2 && cy > y1 && cy < y2;
        });
      }
      if (ok) {
        tag = tag.replace(/\s*\/?>$/, ' fill="currentColor"/>');
        fills++;
      }
    }
    lines.push('  ' + tag);
  }
  fs.writeFileSync(destPath, `${rootTag}\n${lines.join('\n')}\n</svg>\n`);
  written++;
}

console.log(`derived ${written} solid icons (${skipped} skipped, ${missing} missing) -> icons/solid/`);
process.exit(missing ? 1 : 0);
