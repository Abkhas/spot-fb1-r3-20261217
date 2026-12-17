// Boot: prepares the canvas, loads saved progress, starts the first hunt, stages a
// screenshot scene when ?shot= is present, binds input and starts the loop.
import { app, startHunt } from '../state/store.js';
import { loadProgress } from '../state/progress.js';
import { parseQuery } from '../util/query.js';
import { bindInput } from '../input/keys.js';
import { stageShot } from '../shots/stage.js';
import { setupCanvas } from './canvas.js';
import { startLoop } from './loop.js';
import { runRuntimeAudit } from '../validate/runtimeAudit.js';

export function boot() {
  const canvas = document.getElementById('game');
  const ctx = setupCanvas(canvas);
  app.progress = loadProgress();
  const shot = parseQuery(window.location.search).get('shot');
  startHunt(0);
  if (shot) {
    app.now = 0;
    stageShot(app, shot);
  }
  bindInput(canvas, app);
  window.__atlas = app;
  runRuntimeAudit();
  startLoop(ctx, app);
}
