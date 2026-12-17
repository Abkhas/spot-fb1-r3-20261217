// Screen dispatcher: picks the painter for the current app screen and passes the
// animation clock.
import { drawHunt } from './hunt.js';
import { drawCodex } from './codex/index.js';
import { drawAtlas } from './atlas/index.js';
import { drawResult } from './result/index.js';

export function drawScreen(ctx, app, t) {
  if (app.screen === 'codex') drawCodex(ctx, app);
  else if (app.screen === 'atlas') drawAtlas(ctx, app);
  else if (app.screen === 'result') drawResult(ctx, app);
  else drawHunt(ctx, app, t);
}
