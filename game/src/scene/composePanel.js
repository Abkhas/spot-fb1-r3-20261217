// Composes one 458 x 457 chart panel as a flat command list: shared map base, the
// plate's difference chips (base on the left, changed on the right), plaque and frame.
import { makeRng } from '../util/rng.js';
import { PANEL } from '../config/panels.js';
import { mapBase } from './map/index.js';
import { chipCmds } from './chip.js';
import { plaqueCmds } from './plaque.js';
import { frameCmds } from './frame.js';

export function composePanel(plate, side) {
  const out = mapBase(makeRng(plate.seed), plate, { rose: side === 'left' });
  for (const d of plate.diffs) out.push(...chipCmds(d, side));
  out.push(...plaqueCmds(side));
  out.push(...frameCmds(PANEL.w, PANEL.h));
  return out;
}
