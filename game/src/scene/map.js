// Background chart layer: teal sea, rhumb lines, graticule, wave arcs, soundings, land
// blobs with foam rings, islets, gap stamps, sea-life glyphs and the compass rose.
import { rect, rrect, circle, ellipse, line, poly, arc, text } from '../kinds/shapes/commands.js';
import { withAlpha } from '../util/color.js';
import { randInt, pick } from '../util/rng.js';
import { compassRose } from './compass.js';
import {
  shell, star, anchor, bird, fish, wheel, buoy, lamp, tent, cross, diamond, rope, sail, turtle, crab, compass,
} from '../kinds/shapes/primitives.js';

const GAPS = [
  [131, 158], [229, 158], [327, 158],
  [131, 250], [229, 250], [327, 250],
  [131, 342], [229, 342], [327, 342],
];

const STAMPS = [shell, star, anchor, bird, fish, wheel, buoy, lamp, tent, cross, diamond, rope, sail, compass];
const STAMP_COLORS = ['#ffe9a8', '#ffd166', '#ff8a5c', '#c3f26b', '#ff6fa5', '#4fe3c1', '#5ec8ff'];
const LIFE = [fish, bird, turtle, star, shell, crab];

function landBlob(cx, cy, rx, ry, rng, tint) {
  const out = [
    ellipse(cx, cy, rx + 5, ry + 5, null, withAlpha('#fff3d1', 0.7), 2.4),
    ellipse(cx, cy, rx, ry, tint, '#0b2530', 2),
    ellipse(cx - rx * 0.08, cy - ry * 0.1, rx * 0.7, ry * 0.66, null, withAlpha('#b98f3e', 0.75), 1.4),
    ellipse(cx - rx * 0.14, cy - ry * 0.16, rx * 0.4, ry * 0.36, withAlpha('#8fbf6a', 0.75)),
  ];
  const n = randInt(rng, 5, 8);
  for (let i = 0; i < n; i += 1) {
    const a = rng() * Math.PI * 2;
    const d = 0.2 + rng() * 0.55;
    const x = cx + Math.cos(a) * rx * d;
    const y = cy + Math.sin(a) * ry * d;
    out.push(circle(x, y, 2.6, '#2f6b3f', '#0b2530', 0.8));
    out.push(circle(x - 0.8, y - 0.8, 1, '#8fbf6a'));
  }
  return out;
}

export function mapBase(rng, plate, opts = {}) {
  const w = 458;
  const h = 457;
  const out = [rect(0, 0, w, h, '#1296aa')];

  for (let i = 0; i < 7; i += 1) {
    const x = rng() * w;
    const y = rng() * h;
    const rx = 50 + rng() * 90;
    const ry = 30 + rng() * 60;
    out.push(ellipse(x, y, rx, ry, withAlpha(i % 2 ? '#43c6d4' : '#0d7f92', 0.32)));
  }
  for (let i = 0; i < 57; i += 1) {
    out.push(line(57 * i, 0, 57 * i, h, withAlpha('#dff7f7', 0.13), 1));
  }
  for (let i = 0; i < 8; i += 1) {
    out.push(line(0, 57 * i, w, 57 * i, withAlpha('#dff7f7', 0.13), 1));
  }

  const hubs = [[150, 190], [310, 300]];
  for (const [hx, hy] of hubs) {
    for (let i = 0; i < 16; i += 1) {
      const a = (i * Math.PI) / 8 + 0.1;
      out.push(line(hx, hy, hx + Math.cos(a) * 620, hy + Math.sin(a) * 620, withAlpha('#fff3d1', 0.2), 1));
    }
    out.push(circle(hx, hy, 4, '#ffe9a8', '#0b2530', 1.2));
  }

  for (let i = 0; i < 34; i += 1) {
    const x = rng() * w;
    const y = rng() * h;
    const r = 4 + rng() * 3;
    out.push(arc(x, y, r, Math.PI * 1.05, Math.PI * 1.95, withAlpha('#e8fbff', 0.6), 1.6));
  }

  const depths = ['5', '7', '9', '12', '14', '18', '21', '24', '31'];
  for (let i = 0; i < 18; i += 1) {
    const x = 20 + rng() * (w - 40);
    const y = 24 + rng() * (h - 48);
    out.push(text(x, y, pick(rng, depths), 9, withAlpha('#fff3d1', 0.82), 'center', 800));
  }

  out.push(...landBlob(62, 262, 64, 48, rng, '#e8c06a'));
  out.push(...landBlob(398, 322, 56, 44, rng, '#d9b45e'));
  out.push(...landBlob(352, 62, 46, 26, rng, '#e8c06a'));
  out.push(...landBlob(120, 430, 40, 22, rng, '#8fbf6a'));

  for (let i = 0; i < 6; i += 1) {
    const x = 30 + rng() * (w - 60);
    const y = 30 + rng() * (h - 60);
    const rx = 9 + rng() * 6;
    const ry = 6 + rng() * 4;
    out.push(ellipse(x, y, rx + 3, ry + 3, null, withAlpha('#fff3d1', 0.65), 1.8));
    out.push(ellipse(x, y, rx, ry, '#e8c06a', '#0b2530', 1.4));
  }

  for (let i = 0; i < 5; i += 1) {
    const x = 20 + rng() * (w - 40);
    const y = 24 + rng() * (h - 48);
    const fn = pick(rng, LIFE);
    out.push(...fn(x, y, pick(rng, ['#ffe9a8', '#ffd166', '#ff8a5c', '#fff3d1']), 0.72));
  }

  const gaps = GAPS.slice();
  for (let i = gaps.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const t = gaps[i];
    gaps[i] = gaps[j];
    gaps[j] = t;
  }
  for (let i = 0; i < 7; i += 1) {
    const [gx, gy] = gaps[i];
    out.push(...STAMPS[i % STAMPS.length](gx, gy, STAMP_COLORS[(i + plate.index) % STAMP_COLORS.length], 0.78));
  }

  if (opts.rose !== false) out.push(...compassRose(229, 47, 24));
  return out;
}
