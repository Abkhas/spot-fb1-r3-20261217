// Coast and sea-life pictograms, each drawn around (x, y) in a 24 px box from the shared command
// builders. A kind's draw file picks one pictogram, a colour pair and a slot layout.
import { rect, rrect, circle, ellipse, line, poly, arc, text } from '../commands.js';

const INK = '#0b2530';
const W = '#fff3d1';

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
