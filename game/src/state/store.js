// The one mutable app object every screen, input handler and screenshot stage shares.
import { PLATE_COUNT } from '../plates/atlas.js';
import { getPlate } from '../plates/cache.js';
import { createSession } from '../hunt/session.js';
import { PANEL } from '../config/layout.js';

export const app = {
  screen: 'hunt',
  plateIndex: 0,
  plate: null,
  session: null,
  loupeOn: false,
  loupePos: { x: PANEL.leftX + 229, y: PANEL.y + 250 },
  mouse: { x: -1, y: -1 },
  codexSel: 0,
  atlasSel: 0,
  shot: null,
  toast: null,
  now: 0,
  endAt: 0,
  lastClick: { t: 0, idx: -1 },
};

export function startHunt(index) {
  const i = ((index % PLATE_COUNT) + PLATE_COUNT) % PLATE_COUNT;
  app.plateIndex = i;
  app.plate = getPlate(i);
  app.session = createSession(app.plate);
  app.screen = 'hunt';
  app.loupeOn = false;
  app.toast = null;
  app.endAt = 0;
  app.loupePos = { x: PANEL.leftX + 229, y: PANEL.y + 250 };
}
