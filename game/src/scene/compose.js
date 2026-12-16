// Composes one 458 x 457 chart panel as a flat command list: shared map base, the 14
// difference chips (base counts on the left, changed counts on the right), cartouche, frame.
import { makeRng } from '../util/rng.js';
import { rrect, circle, shift } from '../kinds/shapes/commands.js';
import { KIND_BY_ID } from '../kinds/index.js';
import { mapBase } from './map.js';
import { cartouche } from './cartouche.js';
import { frameCmds } from './frame.js';

export const PANEL_W = 458;
export const PANEL_H = 457;

export function chipCmds(d, side) {
  const kind = KIND_BY_ID[d.id];
  return [
    rrect(d.x - 28, d.y - 24, 56, 48, 10, '#f7e7b8', '#0b2530', 2.4),
    rrect(d.x - 24.5, d.y - 20.5, 49, 41, 7, null, '#c9973a', 1.2),
    circle(d.x - 19, d.y - 15, 2.4, '#ff6b4a'),
    ...shift(side === 'right' ? kind.changed : kind.base, d.x, d.y),
  ];
}

export function composePanel(plate, side) {
  const out = mapBase(makeRng(plate.seed), plate, { rose: side === 'left' });
  for (const d of plate.diffs) out.push(...chipCmds(d, side));
  out.push(...cartouche(plate));
  out.push(...frameCmds(PANEL_W, PANEL_H));
  return out;
}

export function composePlate(plate) {
  return { base: composePanel(plate, 'left'), changed: composePanel(plate, 'right') };
}
