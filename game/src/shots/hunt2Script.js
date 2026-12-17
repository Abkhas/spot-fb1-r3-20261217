// Second hunt scene: plate 1,528 in Obsidian Deep (Tier III, gilded-mirror, 18 slips),
// three found, one banked, carry doubled at risk, tide high enough to drown slips.
import { findSlip, bank } from '../hunt/session/index.js';

export function hunt2Script(app) {
  app.shot = 'hunt2';
  app.toast = null;
  const s = app.session;
  findSlip(s, 0);
  findSlip(s, 1);
  bank(s);
  findSlip(s, 2);
  s.time = 173;
  s.rivalNext = 5.4;
  s.tide.level = 0.44;
  s.tide.phase = 0.6;
  app.toast = null;
  app.loupeOn = false;
  app.lastFind = null;
}
