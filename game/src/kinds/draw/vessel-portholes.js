import { circle } from '../shapes/commands.js';
const porthole = (x, y, c) => [
  circle(x, y, 8, c, '#0b2530', 2),
  circle(x, y, 4.5, '#fff3d1', '#0b2530', 1.2),
];
export default [porthole, ['#5ec8ff', '#ff6b4a'], 'row'];
