// Read-only queries over the progress object used by the atlas and codex screens: stars
// per plate, cleared counts per set and tier, and the Tier IV unlock rule.
import { SCALE } from '../config/scale.js';
import { SETS } from '../sets/setIndex.js';

const PLATES_PER_TIER = 3 * SCALE.platesPerSet;

export function starsForPlate(progress, index) {
  const rec = progress && progress.plates[index];
  return rec ? rec.stars : 0;
}

export function clearedInTier(progress, tierIndex) {
  const lo = tierIndex * PLATES_PER_TIER;
  const hi = lo + PLATES_PER_TIER;
  let n = 0;
  for (const key of Object.keys(progress.plates || {})) {
    const i = Number(key);
    if (i >= lo && i < hi && progress.plates[key].stars > 0) n += 1;
  }
  return n;
}

export function clearedInSet(progress, setIndex) {
  const lo = setIndex * SCALE.platesPerSet;
  const hi = lo + SCALE.platesPerSet;
  let n = 0;
  for (const key of Object.keys(progress.plates || {})) {
    const i = Number(key);
    if (i >= lo && i < hi && progress.plates[key].stars > 0) n += 1;
  }
  return n;
}

export function isTierLocked(progress, tierIndex) {
  if (tierIndex < 3) return false;
  return clearedInTier(progress, 2) < SCALE.tierIIIUnlock;
}

export function tierLockText(progress) {
  const n = clearedInTier(progress, 2);
  return `Clear ${SCALE.tierIIIUnlock} charts in Tier III (${n} / ${SCALE.tierIIIUnlock})`;
}

export function unlockedKindCount(progress) {
  return Object.keys((progress && progress.kinds) || {}).length;
}

export function setLabel(setIndex) {
  return SETS[setIndex].name;
}
