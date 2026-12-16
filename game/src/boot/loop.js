// Main loop: ticks the live hunt clock and rival timer, expires toasts, hands finished
// hunts to the result screen, and redraws the active screen every frame.
import { tick } from '../hunt/session.js';
import { handleEvent } from '../hunt/engine.js';
import { draw } from '../screens/draw.js';

export function startLoop(ctx, app) {
  let prev = 0;
  const frame = (ts) => {
    const now = ts / 1000;
    const dt = prev ? Math.min(0.05, now - prev) : 0;
    prev = now;
    app.now = now;
    const s = app.session;
    if (app.screen === 'hunt' && s && !app.shot) {
      if (!s.ended) {
        const before = s.lastEvent;
        tick(s, dt);
        if (s.lastEvent !== before) handleEvent(app, s.lastEvent);
      }
      if (s.ended && app.now >= (app.endAt || 0)) {
        app.screen = 'result';
        app.endAt = 0;
      }
    }
    if (app.toast && !app.shot && app.now > app.toast.until) app.toast = null;
    draw(ctx, app);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
