// One difference chip: an opaque paper card carrying the kind's base art on the left
// panel or its changed art on the right panel.
import { rrect, circle, shift } from '../kinds/shapes/commands.js';
import { KIND_BY_ID } from '../kinds/index.js';

export function chipCmds(d, side) {
  const kind = KIND_BY_ID[d.id];
  return [
    rrect(d.x - 28, d.y - 24, 56, 48, 10, '#f7e7b8', '#0b2530', 2.4),
    rrect(d.x - 24.5, d.y - 20.5, 49, 41, 7, null, '#c9973a', 1.2),
    circle(d.x - 19, d.y - 15, 2.4, '#ff6b4a'),
    ...shift(side === 'right' ? kind.changed : kind.base, d.x, d.y),
  ];
}
