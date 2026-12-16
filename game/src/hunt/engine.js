// Glue between session rules and the running app: panel taps, tool actions, and turning
// rule events into toasts, sounds and the end-of-hunt handoff to the result screen.
import { PANEL, RIVAL_PILL } from '../config/layout.js';
import { C } from '../config/palette.js';
import { sfx } from '../audio/sfx.js';
import { hitTest, panelAt } from './targeting.js';
import { findSlip, wrongTap, bank, carry, useUv, slipText } from './session.js';

export function inRivalPill(x, y) {
  return x >= RIVAL_PILL.x && x <= RIVAL_PILL.x + RIVAL_PILL.w
    && y >= RIVAL_PILL.y && y <= RIVAL_PILL.y + RIVAL_PILL.h;
}

export function handleEvent(app, ev) {
  if (!ev) return;
  const s = app.session;
  const until = app.now + 1.8;
  if (ev.type === 'find') {
    app.toast = { text: `Found ${slipText(s.diffs[ev.idx])} · +${ev.reward}`, color: C.green, until };
    sfx('find');
  } else if (ev.type === 'rival') {
    const last = s.remaining === 0;
    app.toast = { text: last ? 'Rival took the last slip' : `Rival took ${slipText(s.diffs[ev.idx])}`, color: C.coral, until };
    sfx('rival');
  } else if (ev.type === 'wrong') {
    app.toast = { text: 'Wrong tap -5s · streak reset · carry lost', color: C.red, until };
    sfx('wrong');
  } else if (ev.type === 'bank') {
    app.toast = { text: `Banked +${ev.amount}`, color: C.gold, until };
    sfx('bank');
  } else if (ev.type === 'carry') {
    app.toast = { text: 'Carry armed · next find pays x2', color: C.goldHi, until };
    sfx('carry');
  } else if (ev.type === 'uv') {
    app.toast = { text: 'UV lamp -10s · reveals 8s', color: C.teal, until };
    sfx('uv');
  } else if (ev.type === 'clear') {
    app.toast = { text: 'Plate cleared · carry auto-banked', color: C.goldHi, until: app.now + 3 };
    sfx('clear');
  } else if (ev.type === 'timeout') {
    app.toast = { text: 'Tide ran out · carry lost', color: C.red, until: app.now + 3 };
    sfx('timeout');
  }
  if (s.ended && app.screen === 'hunt') app.endAt = app.now + 0.9;
}

export function tapPanel(app, x, y) {
  const s = app.session;
  if (!s || s.ended || app.screen !== 'hunt') return;
  const side = panelAt(x, y);
  if (!side || inRivalPill(x, y)) return;
  const px = side === 'left' ? PANEL.leftX : PANEL.rightX;
  const idx = hitTest(app.plate, s, x, y, px);
  handleEvent(app, idx >= 0 ? findSlip(s, idx) : wrongTap(s));
}

export function doBank(app) {
  if (app.screen !== 'hunt' || !app.session) return;
  handleEvent(app, bank(app.session));
}

export function doCarry(app) {
  if (app.screen !== 'hunt' || !app.session) return;
  handleEvent(app, carry(app.session));
}

export function doUv(app) {
  if (app.screen !== 'hunt' || !app.session) return;
  handleEvent(app, useUv(app.session));
}

export function toggleLoupe(app) {
  if (app.screen !== 'hunt') return;
  app.loupeOn = !app.loupeOn;
  sfx('click');
}
