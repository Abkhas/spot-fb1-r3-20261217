// Keyboard maps for the codex, atlas and result screens. Returns true when consumed.
import { KINDS } from '../kinds/index.js';
import { PLATE_COUNT } from '../plates/index.js';
import { startHunt } from '../state/store.js';
import { openAtlas, openCodex, sailPlate, wipeProgress } from './actions.js';

function codexKey(app, low) {
  const last = KINDS.length - 1;
  if (low === 'escape' || low === 'k' || low === 'enter') app.screen = 'hunt';
  else if (low === 'arrowleft') app.codexSel = Math.max(0, app.codexSel - 1);
  else if (low === 'arrowright') app.codexSel = Math.min(last, app.codexSel + 1);
  else if (low === 'arrowup') app.codexSel = Math.max(0, app.codexSel - 16);
  else if (low === 'arrowdown') app.codexSel = Math.min(last, app.codexSel + 16);
  else if (low === 'a') openAtlas(app);
  else return false;
  return true;
}

function atlasKey(app, low) {
  if (low === 'escape' || low === 'a') app.screen = 'hunt';
  else if (low === 'enter') sailPlate(app, app.atlasSel);
  else if (low === 'arrowleft') app.atlasSel = Math.max(0, app.atlasSel - 1);
  else if (low === 'arrowright') app.atlasSel = Math.min(PLATE_COUNT - 1, app.atlasSel + 1);
  else if (low === 'arrowup') app.atlasSel = Math.max(0, app.atlasSel - 72);
  else if (low === 'arrowdown') app.atlasSel = Math.min(PLATE_COUNT - 1, app.atlasSel + 72);
  else if (low === 'k') openCodex(app);
  else if (low === 'backspace') wipeProgress(app);
  else return false;
  return true;
}

function resultKey(app, low) {
  if (low === 'enter') startHunt(app.plateIndex + 1);
  else if (low === 'r') startHunt(app.plateIndex);
  else if (low === 'k') openCodex(app);
  else if (low === 'a') openAtlas(app);
  else if (low === 'escape') app.screen = 'atlas';
  else return false;
  return true;
}

export function screenKey(app, low) {
  if (app.screen === 'codex') return codexKey(app, low);
  if (app.screen === 'atlas') return atlasKey(app, low);
  if (app.screen === 'result') return resultKey(app, low);
  return false;
}
