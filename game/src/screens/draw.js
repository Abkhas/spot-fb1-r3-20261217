// Top-level screen dispatch: hunt, codex, atlas or result.
import { VIEW } from '../config/layout.js';
import { drawHunt } from './hunt.js';
import { drawCodex } from './codex.js';
import { drawAtlas } from './atlas.js';
import { drawResult } from './result.js';

export function draw(ctx, app) {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  if (app.screen === 'codex') drawCodex(ctx, app);
  else if (app.screen === 'atlas') drawAtlas(ctx, app);
  else if (app.screen === 'result') drawResult(ctx, app);
  else drawHunt(ctx, app);
}
