// Harbour pictograms, each drawn around (x, y) in a 24 px box from the shared command
// builders. A kind's draw file picks one pictogram, a colour pair and a slot layout.
import { rect, rrect, circle, ellipse, line, poly, arc, text } from '../commands.js';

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
