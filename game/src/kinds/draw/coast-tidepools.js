import { circle } from '../shapes/commands.js';
const pool = (x, y, c) => [
  circle(x, y, 9, '#39d0d8', '#0b2530', 1.6),
  circle(x, y, 5, '#8fe9f0', '#0b2530', 1),
  circle(x - 2, y - 2, 1.6, '#ffffff'),
];
export default [pool, ['#4aa8ff', '#ffd166'], 'ring'];
