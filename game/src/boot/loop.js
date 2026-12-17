// Main loop: ticks the live hunt clock, tide and rival countdown, fires sound cues,
// hands finished hunts to the result screen, and redraws every frame. Staged shots are
// frozen so the screenshot scene never drifts.
import { tick } from '../hunt/session/index.js';
import { handleEvent } from '../hunt/engine.js';
import { drawScreen } from '../screens/draw.js';
import { tickAudio } from './tickAudio.js';
import { stepTransitions } from './transitions.js';

export function startLoop(ctx, app) {
  let prev = 0;
  const frame = (ts) => {
    const now = ts / 1000;
    const dt = prev ? Math.min(0.05, now - prev) : 0;
    prev = now;
    if (!app.shot) app.now = now;
    const s = app.session;
    if (app.screen === 'hunt' && s && !app.shot && !s.ended) {
      const before = s.lastEvent;
      tick(s, dt);
      if (s.lastEvent !== before) handleEvent(app, s.lastEvent);
      tickAudio(app, s);
    }
    if (!app.shot) stepTransitions(app);
    drawScreen(ctx, app, app.now);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
