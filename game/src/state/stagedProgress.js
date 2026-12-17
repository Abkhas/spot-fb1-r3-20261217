// Staged progress for the atlas screenshot: 31 cleared charts, 11 of them in Tier III,
// all 160 codex kinds unlocked. Built from the same shape the live save uses.
import { KIND_IDS } from '../kinds/catalog.js';

export function stagedProgress() {
  const plates = {};
  for (let i = 0; i < 31; i += 1) {
    plates[i] = { stars: i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1, bestStreak: 3 + (i % 3) };
  }
  for (let i = 1296; i < 1307; i += 1) {
    plates[i] = { stars: i % 3 === 0 ? 3 : 2, bestStreak: 4 };
  }
  const kinds = {};
  KIND_IDS.forEach((id, i) => {
    kinds[id] = { found: 1 + (i % 7), firstPlate: i % 31 };
  });
  return { plates, kinds, bestStreak: 5, bankedTotal: 48210 };
}
