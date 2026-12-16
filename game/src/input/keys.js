// Pointer and keyboard bindings. Mouse coordinates are mapped from the letterboxed
// canvas back into the fixed 1024 x 640 logical space.
import { VIEW } from '../config/layout.js';
import { PLATE_COUNT } from '../plates/atlas.js';
import { startHunt } from '../state/store.js';
import { doBank, doCarry, doUv, toggleLoupe, tapPanel } from '../hunt/engine.js';
import { panelAt } from '../hunt/targeting.js';
import { BTN, TOOLS, inRect } from '../ui/buttons.js';
import { codexIndexAt } from '../screens/codex-grid.js';
import { atlasIndexAt } from '../screens/atlas-grid.js';
import { sfx } from '../audio/sfx.js';

function toLogical(canvas, e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) * VIEW.width) / r.width,
    y: ((e.clientY - r.top) * VIEW.height) / r.height,
  };
}

function useTool(app, id) {
  if (id === 'uv') doUv(app);
  else if (id === 'loupe') toggleLoupe(app);
  else if (id === 'codex') {
    app.screen = 'codex';
    sfx('click');
  } else if (id === 'atlas') {
    app.atlasSel = app.plateIndex;
    app.screen = 'atlas';
    sfx('click');
  }
}

function click(app, x, y) {
  if (app.screen === 'hunt') {
    for (const t of TOOLS) {
      if (inRect(x, y, t)) {
        useTool(app, t.id);
        return;
      }
    }
    if (inRect(x, y, BTN.bank)) {
      doBank(app);
      return;
    }
    if (inRect(x, y, BTN.carry)) {
      doCarry(app);
      return;
    }
    tapPanel(app, x, y);
  } else if (app.screen === 'codex') {
    const i = codexIndexAt(x, y);
    if (i >= 0) {
      app.codexSel = i;
      sfx('click');
    }
  } else if (app.screen === 'atlas') {
    const i = atlasIndexAt(x, y);
    if (i >= 0) {
      const now = performance.now();
      const dbl = app.lastClick.idx === i && now - app.lastClick.t < 350;
      app.atlasSel = i;
      app.lastClick = { t: now, idx: i };
      if (dbl) startHunt(i);
      else sfx('click');
    }
  }
}

function key(app, e) {
  const low = e.key.toLowerCase();
  if (app.screen === 'hunt') {
    if (low === 'h') doUv(app);
    else if (low === 'z') toggleLoupe(app);
    else if (low === 'b') doBank(app);
    else if (low === 'v') doCarry(app);
    else if (low === 'c') {
      app.screen = 'codex';
      sfx('click');
    } else if (low === 'a') {
      app.atlasSel = app.plateIndex;
      app.screen = 'atlas';
      sfx('click');
    } else return;
    e.preventDefault();
  } else if (app.screen === 'codex') {
    if (low === 'escape' || low === 'c' || low === 'enter') {
      app.screen = 'hunt';
      sfx('click');
    } else if (low === 'arrowleft') app.codexSel = Math.max(0, app.codexSel - 1);
    else if (low === 'arrowright') app.codexSel = Math.min(159, app.codexSel + 1);
    else if (low === 'arrowup') app.codexSel = Math.max(0, app.codexSel - 5);
    else if (low === 'arrowdown') app.codexSel = Math.min(159, app.codexSel + 5);
    else if (low === 'a') {
      app.atlasSel = app.plateIndex;
      app.screen = 'atlas';
      sfx('click');
    } else return;
    e.preventDefault();
  } else if (app.screen === 'atlas') {
    if (low === 'escape' || low === 'a') {
      app.screen = 'hunt';
      sfx('click');
    } else if (low === 'enter') startHunt(app.atlasSel);
    else if (low === 'arrowleft') app.atlasSel = Math.max(0, app.atlasSel - 1);
    else if (low === 'arrowright') app.atlasSel = Math.min(PLATE_COUNT - 1, app.atlasSel + 1);
    else if (low === 'arrowup') app.atlasSel = Math.max(0, app.atlasSel - 72);
    else if (low === 'arrowdown') app.atlasSel = Math.min(PLATE_COUNT - 1, app.atlasSel + 72);
    else if (low === 'c') {
      app.screen = 'codex';
      sfx('click');
    } else return;
    e.preventDefault();
  } else if (app.screen === 'result') {
    if (low === 'enter') startHunt(app.plateIndex + 1);
    else if (low === 'r') startHunt(app.plateIndex);
    else if (low === 'c') {
      app.screen = 'codex';
      sfx('click');
    } else if (low === 'a') {
      app.atlasSel = app.plateIndex;
      app.screen = 'atlas';
      sfx('click');
    } else return;
    e.preventDefault();
  }
}

export function bindInput(canvas, app) {
  canvas.addEventListener('mousemove', (e) => {
    const p = toLogical(canvas, e);
    app.mouse.x = p.x;
    app.mouse.y = p.y;
    if (app.loupeOn && app.screen === 'hunt' && panelAt(p.x, p.y)) app.loupePos = { x: p.x, y: p.y };
  });
  canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    const p = toLogical(canvas, e);
    app.mouse.x = p.x;
    app.mouse.y = p.y;
    click(app, p.x, p.y);
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('keydown', (e) => key(app, e));
}
