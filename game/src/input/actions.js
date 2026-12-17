// Shared screen-level actions the mouse and keyboard routers both call: open the codex
// or atlas, sail a chart, and wipe saved progress.
import { sfx } from '../audio/sfx.js';
import { startHunt } from '../state/store.js';
import { resetProgress } from '../state/progress.js';
import { isTierLocked } from '../state/selectors.js';
import { clearCodexCache } from '../screens/codex/cache.js';
import { clearWallCache } from '../screens/atlas/wallCache.js';
import { getPlate } from '../plates/cache.js';
import { C } from '../config/palette.js';

export function openCodex(app) {
  app.screen = 'codex';
  sfx('click');
}

export function openAtlas(app) {
  app.atlasSel = app.plateIndex;
  app.screen = 'atlas';
  sfx('click');
}

export function sailPlate(app, index) {
  const plate = getPlate(index);
  if (isTierLocked(app.progress, plate.tier)) {
    app.toast = { text: 'Tier IV is locked — clear 24 charts in Tier III', color: C.coral, until: app.now + 2.2 };
    sfx('click');
    return false;
  }
  startHunt(index);
  sfx('click');
  return true;
}

export function wipeProgress(app) {
  app.progress = resetProgress();
  clearCodexCache();
  clearWallCache();
  app.toast = { text: 'Saved progress reset', color: C.coral, until: app.now + 1.8 };
  sfx('click');
}
