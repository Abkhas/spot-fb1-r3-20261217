// Vessel and regalia pictograms, each drawn around (x, y) in a 24 px box from the shared command
// builders. A kind's draw file picks one pictogram, a colour pair and a slot layout.
import { rect, rrect, circle, ellipse, line, poly, arc, text } from '../commands.js';

const INK = '#0b2530';
const W = '#fff3d1';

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
