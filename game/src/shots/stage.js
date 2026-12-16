// Stages the four screenshot scenes by replaying real rule transitions so every number
// on screen comes from the same session code the live game runs.
import { PANEL } from '../config/layout.js';
import { startHunt } from '../state/store.js';
import { findSlip, bank, rivalTake } from '../hunt/session.js';

function aimLoupe(app, idx) {
  const d = app.session.diffs[idx];
  app.loupeOn = true;
  app.loupePos = { x: PANEL.leftX + d.x, y: PANEL.y + d.y };
}

export function stageShot(app, name) {
  app.toast = null;
  if (name === 'codex') {
    app.shot = name;
    app.screen = 'codex';
    app.codexSel = 23;
    return;
  }
  if (name === 'atlas') {
    app.shot = name;
    app.screen = 'atlas';
    app.atlasSel = 742;
    return;
  }
  if (name === 'hunt2') {
    startHunt(742);
    app.shot = name;
    const s = app.session;
    findSlip(s, 0);
    findSlip(s, 1);
    findSlip(s, 2);
    s.time = 4;
    s.uvUntil = 12;
    s.rivalNext = 7;
    aimLoupe(app, 8);
    app.toast = null;
    return;
  }
  startHunt(0);
  app.shot = name;
  const s = app.session;
  findSlip(s, 0);
  findSlip(s, 1);
  bank(s);
  findSlip(s, 2);
  findSlip(s, 3);
  bank(s);
  findSlip(s, 4);
  rivalTake(s);
  s.rivalNext = 12;
  s.time = 5;
  s.uvUntil = 13;
  aimLoupe(app, 9);
  app.toast = null;
}
