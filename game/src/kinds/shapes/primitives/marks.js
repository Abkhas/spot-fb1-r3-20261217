// Chart marks and glyphs pictograms, each drawn around (x, y) in a 24 px box from the shared command
// builders. A kind's draw file picks one pictogram, a colour pair and a slot layout.
import { rect, rrect, circle, ellipse, line, poly, arc, text } from '../commands.js';

const INK = '#0b2530';
const W = '#fff3d1';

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

export { cross as plus } from './survey.js';
