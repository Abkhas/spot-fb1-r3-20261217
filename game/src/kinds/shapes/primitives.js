// Small chart pictograms, each drawn around (x, y) in a 24 px box from the shared command
// builders. A kind's draw file picks one pictogram, a colour pair and a slot layout.
import { rect, rrect, circle, ellipse, line, poly, arc, text } from './commands.js';

const INK = '#0b2530';
const W = '#fff3d1';

export const buoy = (x, y, c) => [
  circle(x, y + 5, 6, c, INK, 1.4),
  line(x, y - 8, x, y - 1, INK, 2),
  circle(x, y - 9, 2, W, INK, 1),
];

export const bollard = (x, y, c) => [
  rrect(x - 4, y - 8, 8, 16, 3, c, INK, 1.3),
  circle(x, y - 9, 4, c, INK, 1.3),
];

export const crate = (x, y, c) => [
  rect(x - 8, y - 8, 16, 16, c, INK, 1.4),
  line(x - 8, y - 8, x + 8, y + 8, INK, 1.2),
  line(x + 8, y - 8, x - 8, y + 8, INK, 1.2),
];

export const barrel = (x, y, c) => [
  rrect(x - 6, y - 9, 12, 18, 4, c, INK, 1.4),
  line(x - 6, y - 3, x + 6, y - 3, INK, 1.2),
  line(x - 6, y + 3, x + 6, y + 3, INK, 1.2),
];

export const crane = (x, y, c) => [
  line(x - 5, y + 11, x - 5, y - 11, INK, 3),
  line(x - 5, y - 11, x + 10, y - 5, c, 3),
  line(x + 10, y - 5, x + 10, y + 3, INK, 1.5),
  circle(x + 10, y + 5, 3, c, INK, 1.2),
  rect(x - 10, y + 10, 10, 4, c, INK, 1.2),
];

export const lamp = (x, y, c) => [
  line(x, y + 12, x, y - 2, INK, 2.2),
  circle(x, y - 6, 5, c, INK, 1.4),
  circle(x, y - 6, 2, W),
  rect(x - 5, y + 11, 10, 3, INK),
];

export const ladder = (x, y, c) => [
  line(x - 5, y - 11, x - 5, y + 11, c, 2.4),
  line(x + 5, y - 11, x + 5, y + 11, c, 2.4),
  line(x - 5, y - 6, x + 5, y - 6, INK, 1.6),
  line(x - 5, y, x + 5, y, INK, 1.6),
  line(x - 5, y + 6, x + 5, y + 6, INK, 1.6),
];

export const net = (x, y, c) => [
  poly([x, y - 11, x + 11, y, x, y + 11, x - 11, y], null, c, 2),
  line(x - 7, y - 6, x + 7, y + 6, INK, 1.2),
  line(x + 7, y - 6, x - 7, y + 6, INK, 1.2),
  line(x, y - 11, x, y + 11, INK, 1),
  line(x - 11, y, x + 11, y, INK, 1),
];

export const anchor = (x, y, c) => [
  circle(x, y - 9, 3.5, null, c, 2.2),
  line(x, y - 5, x, y + 9, c, 2.6),
  line(x - 7, y - 2, x + 7, y - 2, c, 2.4),
  arc(x, y + 2, 9, 0.15, Math.PI - 0.15, c, 2.6),
];

export const rope = (x, y, c) => [
  circle(x, y, 9, null, c, 3),
  circle(x, y, 3.5, null, INK, 1.6),
];

export const plank = (x, y, c) => [
  rect(x - 11, y - 4, 22, 8, c, INK, 1.3),
  circle(x - 7, y, 1.2, INK),
  circle(x + 7, y, 1.2, INK),
];

export const flag = (x, y, c) => [
  line(x - 7, y - 11, x - 7, y + 11, INK, 2.2),
  poly([x - 7, y - 11, x + 9, y - 6, x - 7, y - 1], c, INK, 1.2),
];

export const boat = (x, y, c) => [
  poly([x - 11, y + 2, x + 11, y + 2, x + 7, y + 9, x - 7, y + 9], c, INK, 1.4),
  line(x, y + 2, x, y - 11, INK, 2),
  poly([x + 1, y - 10, x + 9, y, x + 1, y], W, INK, 1.2),
];

export const tower = (x, y, c) => [
  poly([x - 6, y + 11, x - 4, y - 6, x + 4, y - 6, x + 6, y + 11], c, INK, 1.4),
  poly([x - 6, y - 6, x, y - 13, x + 6, y - 6], '#ff6b4a', INK, 1.2),
  circle(x, y + 1, 2.2, INK),
  line(x, y - 13, x, y - 17, INK, 1.4),
];

export const palm = (x, y, c) => [
  line(x, y + 11, x + 1, y - 3, '#8a641c', 2.6),
  arc(x - 5, y - 6, 7, Math.PI * 1.05, Math.PI * 1.75, c, 2.6),
  arc(x + 5, y - 6, 7, Math.PI * 1.25, Math.PI * 1.95, c, 2.6),
  line(x + 1, y - 4, x - 8, y - 10, c, 2.2),
  line(x + 1, y - 4, x + 9, y - 10, c, 2.2),
  circle(x + 1, y - 4, 2.5, '#b98f3e', INK, 1),
];

export const rock = (x, y, c) => [
  poly([x - 11, y + 8, x - 8, y - 3, x - 2, y - 9, x + 6, y - 6, x + 11, y + 2, x + 8, y + 8], c, INK, 1.4),
  line(x - 4, y - 2, x + 2, y + 2, INK, 1.2),
];

export const shell = (x, y, c) => [
  arc(x, y + 5, 10, Math.PI * 1.05, Math.PI * 1.95, c, 2.6),
  arc(x, y + 5, 6, Math.PI * 1.1, Math.PI * 1.9, c, 2),
  line(x, y + 5, x, y - 5, c, 2),
  line(x, y + 5, x - 7, y - 1, c, 1.6),
  line(x, y + 5, x + 7, y - 1, c, 1.6),
];

export const bird = (x, y, c) => [
  arc(x - 5, y, 6, Math.PI * 1.15, Math.PI * 1.85, c, 2.4),
  arc(x + 5, y, 6, Math.PI * 1.15, Math.PI * 1.85, c, 2.4),
];

export const fish = (x, y, c) => [
  ellipse(x - 1, y, 9, 5.5, c, INK, 1.3),
  poly([x + 7, y, x + 13, y - 5, x + 13, y + 5], c, INK, 1.2),
  circle(x - 5, y - 1, 1.4, INK),
];

export const star = (x, y, c) => {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? 11 : 4.8;
    pts.push(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  return [poly(pts, c, INK, 1.3)];
};

export const seal = (x, y, c) => [
  circle(x, y - 2, 7, c, INK, 1.4),
  circle(x, y - 2, 3, null, INK, 1.2),
  poly([x - 5, y + 4, x - 8, y + 12, x - 2, y + 8], '#ff6b4a', INK, 1),
  poly([x + 5, y + 4, x + 8, y + 12, x + 2, y + 8], '#ff6b4a', INK, 1),
];

export const crown = (x, y, c) => [
  poly([x - 10, y + 7, x - 11, y - 5, x - 5, y + 1, x, y - 9, x + 5, y + 1, x + 11, y - 5, x + 10, y + 7], c, INK, 1.4),
  circle(x, y + 2, 1.6, '#ff6b4a'),
];

export const key = (x, y, c) => [
  circle(x - 6, y - 5, 4.5, null, c, 2.6),
  line(x - 3, y - 1, x + 9, y + 10, c, 2.6),
  line(x + 4, y + 6, x + 7, y + 3, c, 2),
  line(x + 7, y + 9, x + 10, y + 6, c, 2),
];

export const leaf = (x, y, c) => [
  poly([x, y - 11, x + 8, y, x, y + 11, x - 8, y], c, INK, 1.3),
  line(x, y - 8, x, y + 8, INK, 1.2),
];

export const coin = (x, y, c) => [
  circle(x, y, 8, c, INK, 1.4),
  circle(x, y, 4.5, null, INK, 1.2),
  circle(x, y, 1.4, INK),
];

export const scroll = (x, y, c) => [
  rect(x - 9, y - 6, 18, 12, c, INK, 1.3),
  circle(x - 9, y - 6, 2.6, '#e8c06a', INK, 1),
  circle(x + 9, y + 6, 2.6, '#e8c06a', INK, 1),
  line(x - 5, y - 1, x + 5, y - 1, INK, 1),
  line(x - 5, y + 3, x + 3, y + 3, INK, 1),
];

export const bell = (x, y, c) => [
  poly([x - 9, y + 7, x - 6, y - 3, x - 3, y - 8, x + 3, y - 8, x + 6, y - 3, x + 9, y + 7], c, INK, 1.4),
  circle(x, y + 9, 2.4, INK),
  circle(x, y - 10, 2, c, INK, 1.2),
];

export const quill = (x, y, c) => [
  line(x - 9, y + 10, x + 8, y - 9, INK, 1.8),
  poly([x + 2, y - 9, x + 11, y - 11, x + 8, y - 2], c, INK, 1.2),
  line(x - 4, y + 5, x, y + 8, INK, 1.2),
];

export const inkwell = (x, y, c) => [
  rrect(x - 7, y - 1, 14, 11, 3, c, INK, 1.4),
  rect(x - 4, y - 6, 8, 5, W, INK, 1.2),
  circle(x, y - 9, 2.4, INK),
];

export const shield = (x, y, c) => [
  poly([x - 9, y - 9, x + 9, y - 9, x + 9, y + 2, x, y + 11, x - 9, y + 2], c, INK, 1.4),
  line(x, y - 7, x, y + 7, INK, 1.4),
  line(x - 6, y - 2, x + 6, y - 2, INK, 1.4),
];

export const crest = (x, y, c) => [
  poly([x - 9, y - 9, x + 9, y - 9, x + 9, y + 2, x, y + 11, x - 9, y + 2], c, INK, 1.4),
  circle(x, y - 1, 3, '#ff6b4a', INK, 1),
];

export const feather = (x, y, c) => [
  line(x - 9, y + 10, x + 8, y - 10, INK, 1.8),
  poly([x - 2, y - 1, x + 2, y - 11, x + 10, y - 11, x + 6, y - 1], c, INK, 1.2),
  line(x + 1, y - 6, x + 7, y - 7, INK, 1),
];

export const tassel = (x, y, c) => [
  circle(x, y - 7, 4, c, INK, 1.3),
  line(x, y - 3, x - 6, y + 10, c, 2.2),
  line(x, y - 3, x, y + 11, c, 2.2),
  line(x, y - 3, x + 6, y + 10, c, 2.2),
];

export const medal = (x, y, c) => [
  poly([x - 6, y - 11, x, y - 3, x + 6, y - 11, x + 3, y - 11, x, y - 7, x - 3, y - 11], '#ff6b4a', INK, 1),
  circle(x, y + 2, 8, c, INK, 1.4),
  circle(x, y + 2, 4, null, INK, 1.2),
];

export const ribbon = (x, y, c) => [
  rect(x - 10, y - 5, 20, 10, c, INK, 1.3),
  poly([x - 10, y + 5, x - 6, y + 5, x - 8, y + 11], c, INK, 1.1),
  poly([x + 10, y + 5, x + 6, y + 5, x + 8, y + 11], c, INK, 1.1),
  line(x - 5, y, x + 5, y, INK, 1.2),
];

export const tent = (x, y, c) => [
  poly([x - 11, y + 9, x, y - 10, x + 11, y + 9], c, INK, 1.4),
  poly([x - 3, y + 9, x, y, x + 3, y + 9], INK),
  line(x, y - 10, x, y - 14, INK, 1.4),
];

export const wheel = (x, y, c) => [
  circle(x, y, 10, null, c, 2.6),
  circle(x, y, 2.5, c, INK, 1),
  line(x - 9, y, x + 9, y, c, 1.6),
  line(x, y - 9, x, y + 9, c, 1.6),
  line(x - 6, y - 6, x + 6, y + 6, c, 1.6),
  line(x + 6, y - 6, x - 6, y + 6, c, 1.6),
];

export const cairn = (x, y, c) => [
  ellipse(x, y + 7, 10, 4, c, INK, 1.3),
  ellipse(x - 1, y + 1, 7.5, 3.6, c, INK, 1.3),
  ellipse(x + 1, y - 4, 5, 3, c, INK, 1.3),
  ellipse(x, y - 8, 3, 2.2, c, INK, 1.2),
];

export const kelp = (x, y, c) => [
  arc(x - 3, y, 8, Math.PI * 0.5, Math.PI * 1.5, c, 2.4),
  arc(x + 3, y, 8, Math.PI * 1.5, Math.PI * 2.5, c, 2.4),
  circle(x - 5, y - 7, 2.4, c),
  circle(x + 5, y + 7, 2.4, c),
];

export const coral = (x, y, c) => [
  line(x, y + 10, x, y - 3, c, 2.8),
  line(x, y - 3, x - 8, y - 9, c, 2.4),
  line(x, y - 3, x + 8, y - 9, c, 2.4),
  line(x, y + 2, x + 7, y - 2, c, 2.2),
  circle(x - 8, y - 10, 2, c),
  circle(x + 8, y - 10, 2, c),
];

export const jelly = (x, y, c) => [
  arc(x, y, 9, Math.PI, Math.PI * 2, c, 3),
  line(x - 6, y, x - 7, y + 10, c, 1.8),
  line(x, y, x, y + 11, c, 1.8),
  line(x + 6, y, x + 7, y + 10, c, 1.8),
];

export const turtle = (x, y, c) => [
  ellipse(x, y, 10, 7, c, INK, 1.4),
  circle(x + 11, y, 3, c, INK, 1.2),
  circle(x - 8, y - 7, 2.6, c, INK, 1),
  circle(x + 5, y - 8, 2.6, c, INK, 1),
  circle(x - 8, y + 7, 2.6, c, INK, 1),
  circle(x + 5, y + 8, 2.6, c, INK, 1),
];

export const whale = (x, y, c) => [
  ellipse(x - 2, y + 1, 11, 7, c, INK, 1.4),
  poly([x + 8, y + 1, x + 14, y - 5, x + 14, y + 7], c, INK, 1.2),
  circle(x - 8, y - 1, 1.4, INK),
  line(x - 3, y - 7, x - 5, y - 12, W, 2),
  line(x + 1, y - 7, x + 2, y - 12, W, 2),
];

export const dolphin = (x, y, c) => [
  arc(x, y + 4, 10, Math.PI * 1.05, Math.PI * 1.85, c, 5),
  poly([x, y - 6, x + 3, y - 12, x + 4, y - 5], c, INK, 1),
  circle(x - 8, y - 3, 1.4, INK),
];

export const crab = (x, y, c) => [
  ellipse(x, y + 1, 9, 6, c, INK, 1.4),
  circle(x - 9, y - 6, 4, null, c, 2.2),
  circle(x + 9, y - 6, 4, null, c, 2.2),
  line(x - 6, y + 6, x - 10, y + 10, INK, 1.6),
  line(x + 6, y + 6, x + 10, y + 10, INK, 1.6),
  circle(x - 3, y - 1, 1.4, INK),
  circle(x + 3, y - 1, 1.4, INK),
];

export const urchin = (x, y, c) => {
  const out = [circle(x, y, 6, c, INK, 1.3)];
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4;
    out.push(line(x + Math.cos(a) * 6, y + Math.sin(a) * 6, x + Math.cos(a) * 12, y + Math.sin(a) * 12, c, 2));
  }
  return out;
};

export const arrow = (x, y, c) => [
  line(x - 10, y + 8, x + 7, y - 7, c, 2.8),
  poly([x + 11, y - 11, x + 2, y - 9, x + 9, y - 2], c, INK, 1.2),
];

export const gem = (x, y, c) => [
  poly([x, y - 11, x + 9, y - 3, x, y + 11, x - 9, y - 3], c, INK, 1.4),
  line(x - 9, y - 3, x + 9, y - 3, INK, 1.2),
  line(x, y - 11, x, y + 11, INK, 1),
];

export const sun = (x, y, c) => {
  const out = [circle(x, y, 6, c, INK, 1.3)];
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4;
    out.push(line(x + Math.cos(a) * 8, y + Math.sin(a) * 8, x + Math.cos(a) * 12, y + Math.sin(a) * 12, c, 2));
  }
  return out;
};

export const moon = (x, y, c) => [
  arc(x, y, 10, 0.5, Math.PI * 2 - 0.5, c, 6),
];

export const petal = (x, y, c) => [
  ellipse(x, y - 6, 4, 5.5, c, INK, 1),
  ellipse(x, y + 6, 4, 5.5, c, INK, 1),
  ellipse(x - 6, y, 5.5, 4, c, INK, 1),
  ellipse(x + 6, y, 5.5, 4, c, INK, 1),
  circle(x, y, 3, '#ffe9a8', INK, 1),
];

export const spoke = (x, y, c) => [
  line(x, y, x + 4, y - 12, c, 2.6),
  circle(x, y, 3.5, c, INK, 1.2),
];

export const sounding = (x, y, c) => [
  text(x, y - 2, '12', 10, c, 'center', 800),
  line(x - 9, y + 7, x + 9, y + 7, c, 1.6),
];

export const cross = (x, y, c) => [
  line(x - 8, y, x + 8, y, c, 3.4),
  line(x, y - 8, x, y + 8, c, 3.4),
];

export const diamond = (x, y, c) => [
  poly([x, y - 11, x + 9, y, x, y + 11, x - 9, y], c, INK, 1.4),
];

export const dot = (x, y, c) => [
  circle(x, y, 4.5, c, INK, 1.2),
  circle(x, y, 8, null, c, 1.6),
];

export const chevron = (x, y, c) => [
  line(x - 9, y + 6, x, y - 6, c, 3),
  line(x, y - 6, x + 9, y + 6, c, 3),
];

export const wave = (x, y, c) => [
  arc(x - 5, y, 6, Math.PI * 1.05, Math.PI * 1.95, c, 2.8),
  arc(x + 5, y, 6, Math.PI * 1.05, Math.PI * 1.95, c, 2.8),
];

export const arch = (x, y, c) => [
  arc(x, y + 2, 9, Math.PI, Math.PI * 2, c, 4),
  line(x - 9, y + 2, x - 9, y + 9, c, 4),
  line(x + 9, y + 2, x + 9, y + 9, c, 4),
];

export const sail = (x, y, c) => [
  line(x - 2, y + 11, x - 2, y - 12, INK, 2.2),
  poly([x - 1, y - 11, x + 11, y + 6, x - 1, y + 6], c, INK, 1.3),
  poly([x - 4, y - 5, x - 11, y + 6, x - 4, y + 6], W, INK, 1.2),
];

export const mast = (x, y, c) => [
  line(x, y + 12, x, y - 12, c, 3),
  line(x - 7, y - 5, x + 7, y - 5, c, 2.2),
  poly([x, y - 12, x + 9, y - 9, x, y - 6], '#ff6b4a', INK, 1),
];

export const scope = (x, y, c) => [
  line(x - 8, y + 9, x + 2, y - 2, INK, 3),
  circle(x + 5, y - 5, 6, c, INK, 1.5),
  circle(x + 5, y - 5, 2.4, W, INK, 1),
  line(x - 5, y + 5, x - 10, y + 10, INK, 2.4),
];

export const letter = (x, y, c) => [
  text(x, y, 'N', 14, c, 'center', 900),
];

export const numeral = (x, y, c) => [
  text(x, y, '12', 11, c, 'center', 800),
];

export const book = (x, y, c) => [
  rect(x - 9, y - 8, 18, 16, c, INK, 1.4),
  line(x - 4, y - 8, x - 4, y + 8, INK, 1.6),
  line(x, y - 3, x + 6, y - 3, INK, 1.2),
  line(x, y + 1, x + 6, y + 1, INK, 1.2),
];

export const seahorse = (x, y, c) => [
  arc(x, y - 2, 7, Math.PI * 0.2, Math.PI * 1.5, c, 3),
  line(x + 4, y + 4, x + 5, y + 10, c, 2.4),
  line(x + 5, y + 10, x, y + 11, c, 2),
  circle(x - 5, y - 6, 1.6, INK),
  poly([x + 1, y - 9, x + 5, y - 13, x + 6, y - 8], c, INK, 1),
];

export const compass = (x, y, c) => [
  circle(x, y, 10, null, c, 2),
  poly([x, y - 10, x + 3, y, x, y + 10, x - 3, y], c, INK, 1.2),
  circle(x, y, 2, W, INK, 1),
];

export const plus = cross;
