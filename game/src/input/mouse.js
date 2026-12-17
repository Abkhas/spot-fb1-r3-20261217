// Mouse routing: hover tracking for the loupe, pill clicks and panel taps on the hunt,
// codex card selection, and atlas cell selection with double-click to sail.
import { panelAt } from '../hunt/targeting.js';
import { tapPanel, doBank, doCarry, doHint, toggleLoupe } from '../hunt/engine.js';
import { pillAt } from '../ui/buttons.js';
import { codexIndexAt } from '../screens/codex/hit.js';
import { atlasIndexAt } from '../screens/atlas/hit.js';
import { RESET_BUTTON } from '../screens/atlas/layout.js';
import { inRect } from '../ui/buttons.js';
import { sfx } from '../audio/sfx.js';
import { openAtlas, openCodex, sailPlate, wipeProgress } from './actions.js';

function huntClick(app, x, y) {
  const pill = pillAt(x, y);
  if (pill === 'hint') doHint(app);
  else if (pill === 'loupe') toggleLoupe(app);
  else if (pill === 'bank') doBank(app);
  else if (pill === 'carry') doCarry(app);
  else if (pill === 'navCodex') openCodex(app);
  else if (pill === 'navAtlas') openAtlas(app);
  else tapPanel(app, x, y);
}

function codexClick(app, x, y) {
  const i = codexIndexAt(x, y);
  if (i >= 0) {
    app.codexSel = i;
    sfx('click');
  }
}

function atlasClick(app, x, y) {
  if (inRect(RESET_BUTTON, x, y)) {
    wipeProgress(app);
    return;
  }
  const i = atlasIndexAt(x, y);
  if (i < 0) return;
  const now = performance.now();
  const dbl = app.lastClick.idx === i && now - app.lastClick.t < 350;
  app.atlasSel = i;
  app.lastClick = { t: now, idx: i };
  if (dbl) sailPlate(app, i);
  else sfx('click');
}

export function clickAt(app, x, y) {
  if (app.screen === 'hunt') huntClick(app, x, y);
  else if (app.screen === 'codex') codexClick(app, x, y);
  else if (app.screen === 'atlas') atlasClick(app, x, y);
}

export function moveAt(app, x, y) {
  app.mouse.x = x;
  app.mouse.y = y;
  if (app.loupeOn && app.screen === 'hunt' && panelAt(x, y)) app.loupePos = { x, y };
}
