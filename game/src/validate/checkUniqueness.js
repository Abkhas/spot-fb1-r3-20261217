// Uniqueness check: every plate name, kind-set signature and (optionally) a forged
// duplicate plate to prove the detector rejects duplicates.
import { KIND_IDS } from '../kinds/catalog.js';

export function auditUniqueness(plates, fail, stats, partial = false) {
  const names = new Set();
  const sigs = new Set();
  const used = new Set();
  for (const plate of plates) {
    if (names.has(plate.name)) fail(`duplicate plate name "${plate.name}"`);
    names.add(plate.name);
    const kinds = new Set();
    const sig = [];
    for (const d of plate.diffs) {
      if (kinds.has(d.id)) fail(`plate ${plate.index} repeats kind ${d.id}`);
      kinds.add(d.id);
      used.add(d.id);
      sig.push(d.id);
    }
    sig.sort();
    const key = sig.join('|');
    if (sigs.has(key)) fail(`plate ${plate.index} duplicates another plate's kind set`);
    sigs.add(key);
  }
  if (!partial) {
    for (const id of KIND_IDS) {
      if (!used.has(id)) fail(`kind ${id} is never used on any plate`);
    }
  }
  stats.uniqueNames = names.size;
  stats.uniqueSignatures = sigs.size;
  stats.kindsUsed = used.size;
}

export function selfTestUniqueness(plateAt, fail) {
  const a = plateAt(0);
  const b = plateAt(1);
  const forged = { ...b, diffs: b.diffs.map((d, i) => ({ ...a.diffs[i], x: d.x, y: d.y, seed: d.seed })) };
  const dupErrors = [];
  auditUniqueness([a, forged], (m) => dupErrors.push(m), {}, true);
  if (!dupErrors.some((m) => m.includes('duplicates another plate'))) {
    fail('self-test: duplicate plate was not rejected');
    return null;
  }
  const realErrors = [];
  auditUniqueness([a, b], (m) => realErrors.push(m), {}, true);
  if (realErrors.length) fail(`self-test: distinct plates rejected: ${realErrors[0]}`);
  return dupErrors[0];
}
