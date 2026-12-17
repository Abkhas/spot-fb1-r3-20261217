// Survey and sky pictograms, each drawn around (x, y) in a 24 px box from the shared command
// builders. A kind's draw file picks one pictogram, a colour pair and a slot layout.
import { rect, rrect, circle, ellipse, line, poly, arc, text } from '../commands.js';

const INK = '#0b2530';
const W = '#fff3d1';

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
