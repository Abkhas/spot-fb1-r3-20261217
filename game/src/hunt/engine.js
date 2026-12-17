// Glue between session rules and the running app: panel taps, tool actions, and turning
// rule events into toasts, sounds, progress saves and the end-of-hunt handoff.
import { PANEL, RIVAL_PILL } from '../config/panels.js';
import { C } from '../config/palette.js';
import { sfx } from '../audio/sfx.js';
import { panelAt, probe } from './targeting.js';
import { findSlip, wrongTap, bank, carry, useHint, ebb, flood } from './session/index.js';
import { slipText } from './slipText.js';
import { recordPlate } from '../state/progress.js';

export function inRivalPill(x, y) {
  return x >= RIVAL_PILL.x && x <= RIVAL_PILL.x + RIVAL_PILL.w
    && y >= RIVAL_PILL.y && y <= RIVAL_PILL.y + RIVAL_PILL.h;
}

function toast(app, text, color, dur = 1.8) {
  app.toast = { text, color, until: app.now + dur };
}

export function handleEvent(app, ev) {
  if (!ev) return;
  const s = app.session;
  if (ev.type === 'find') {
    const d = s.diffs[ev.idx];
    toast(app, `Found ${slipText(d)} · +${ev.reward}`, C.green);
    app.lastFind = { idx: ev.idx, at: app.now };
    sfx('find', { streak: s.streak });
  } else if (ev.type === 'rival') {
    const d = s.diffs[ev.idx];
    toast(app, `The Tide Clerk erased ${slipText(d)}`, C.coral);
    sfx('rival');
  } else if (ev.type === 'wrong') {
    toast(app, 'Wrong tap -5s · streak reset · carry lost', C.red);
    sfx('wrong');
  } else if (ev.type === 'bank') {
    toast(app, `Banked +${ev.amount} · one hint restocked`, C.gold, 2.2);
    app.bankPulse = app.now;
    sfx('bank');
  } else if (ev.type === 'carry') {
    toast(app, `Carry doubled to ${ev.amount} · caught drops ${ev.amount}`, C.goldHi, 2.2);
    sfx('carry');
  } else if (ev.type === 'hint') {
    toast(app, 'Lantern hint -10s · rings one exposed slip', C.teal);
    sfx('hint');
  } else if (ev.type === 'clear') {
    toast(app, 'Plate cleared · carry auto-banked', C.goldHi, 3);
    sfx('clear');
  } else if (ev.type === 'timeout') {
    toast(app, 'The Survey Light went out · carry lost', C.red, 3);
    sfx('timeout');
  }
  if (s.ended && app.screen === 'hunt') {
    app.endAt = app.now + 1.0;
    recordPlate(app);
  }
}

export function tapPanel(app, x, y) {
  const s = app.session;
  if (!s || s.ended || app.screen !== 'hunt') return;
  const side = panelAt(x, y);
  if (!side || inRivalPill(x, y)) return;
  const px = side === 'left' ? PANEL.leftX : PANEL.rightX;
  const res = probe(s, x, y, px);
  if (res.idx >= 0 && res.drowned) {
    toast(app, 'Under water — ebb the tide (Q)', C.teal);
    sfx('click');
    return;
  }
  if (res.idx >= 0) handleEvent(app, findSlip(s, res.idx));
  else handleEvent(app, wrongTap(s, x, y));
}

export function doBank(app) {
  if (app.screen !== 'hunt' || !app.session) return;
  handleEvent(app, bank(app.session));
}

export function doCarry(app) {
  if (app.screen !== 'hunt' || !app.session) return;
  handleEvent(app, carry(app.session));
}

export function doHint(app) {
  if (app.screen !== 'hunt' || !app.session) return;
  const ev = useHint(app.session);
  if (!ev && app.session.hints <= 0) toast(app, 'No hints left · BANK restocks one', C.muted);
  else handleEvent(app, ev);
}

export function doEbb(app) {
  if (app.screen !== 'hunt' || !app.session) return;
  handleEvent(app, ebb(app.session));
}

export function doFlood(app) {
  if (app.screen !== 'hunt' || !app.session) return;
  handleEvent(app, flood(app.session));
}

export function toggleLoupe(app) {
  if (app.screen !== 'hunt') return;
  app.loupeOn = !app.loupeOn;
  sfx('click');
}
