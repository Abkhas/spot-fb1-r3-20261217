// Progress model: per-plate stars and best streak, per-kind found counts and first-found
// plate, global best streak and banked total. Saved to localStorage after every hunt.
import { readRaw, writeRaw, clearRaw } from './storage.js';
import { starsFor } from '../hunt/stars.js';

export function defaultProgress() {
  return { plates: {}, kinds: {}, bestStreak: 1, bankedTotal: 0 };
}

export function loadProgress() {
  const raw = readRaw();
  if (!raw) return defaultProgress();
  try {
    const p = JSON.parse(raw);
    return {
      plates: p.plates || {},
      kinds: p.kinds || {},
      bestStreak: p.bestStreak || 1,
      bankedTotal: p.bankedTotal || 0,
    };
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress) {
  writeRaw(JSON.stringify(progress));
}

export function resetProgress() {
  clearRaw();
  return defaultProgress();
}

export function recordPlate(app) {
  if (app.shot || !app.session) return;
  const s = app.session;
  const p = app.progress || (app.progress = loadProgress());
  const stars = starsFor(s);
  const prev = p.plates[s.plateIndex] || { stars: 0, bestStreak: 1 };
  p.plates[s.plateIndex] = {
    stars: Math.max(prev.stars, stars),
    bestStreak: Math.max(prev.bestStreak, s.bestStreak),
  };
  for (const d of s.diffs) {
    if (d.state !== 'found') continue;
    const k = p.kinds[d.id] || { found: 0, firstPlate: s.plateIndex };
    k.found += 1;
    if (k.firstPlate == null) k.firstPlate = s.plateIndex;
    p.kinds[d.id] = k;
  }
  p.bestStreak = Math.max(p.bestStreak, s.bestStreak);
  p.bankedTotal += s.banked;
  saveProgress(p);
}
