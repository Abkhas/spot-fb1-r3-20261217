// Composes the shared chart background from its layers: sea, rhumb lines, waves,
// soundings, land, islets, sea life, gap stamps and the compass rose on the left panel.
import { seaBase } from './sea.js';
import { rhumbLines } from './rhumb.js';
import { waveArcs } from './waves.js';
import { soundings } from './soundings.js';
import { landBlobs } from './land.js';
import { islets } from './islets.js';
import { lifeGlyphs } from './life.js';
import { gapStamps } from './stamps.js';
import { compassRose } from '../compass.js';

export function mapBase(rng, plate, opts = {}) {
  const w = 458;
  const h = 457;
  const out = [
    ...seaBase(rng, w, h),
    ...rhumbLines(),
    ...waveArcs(rng, w, h),
    ...soundings(rng, w, h),
    ...landBlobs(rng),
    ...islets(rng, w, h),
    ...lifeGlyphs(rng, w, h),
    ...gapStamps(rng, plate.index),
  ];
  if (opts.rose !== false) out.push(...compassRose(229, 47, 24));
  return out;
}
