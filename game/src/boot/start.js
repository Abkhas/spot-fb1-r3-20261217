// Boot: sizes the canvas backing store for the display, letterboxes the fixed 1024 x 640
// logical view, starts the first hunt, stages a screenshot scene when ?shot= is present,
// binds input and starts the loop.
import { VIEW } from '../config/layout.js';
import { app, startHunt } from '../state/store.js';
import { parseQuery } from '../util/query.js';
import { bindInput } from '../input/keys.js';
import { stageShot } from '../shots/stage.js';
import { startLoop } from './loop.js';

export function boot() {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(VIEW.width * dpr);
  canvas.height = Math.round(VIEW.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const fit = () => {
    const s = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
    canvas.style.width = `${Math.round(VIEW.width * s)}px`;
    canvas.style.height = `${Math.round(VIEW.height * s)}px`;
    canvas.style.left = `${Math.round((window.innerWidth - VIEW.width * s) / 2)}px`;
    canvas.style.top = `${Math.round((window.innerHeight - VIEW.height * s) / 2)}px`;
    canvas.style.right = 'auto';
    canvas.style.bottom = 'auto';
  };
  window.addEventListener('resize', fit);
  fit();

  const shot = parseQuery(window.location.search).get('shot');
  startHunt(0);
  if (shot) stageShot(app, shot);
  bindInput(canvas, app);
  window.__atlas = app;
  startLoop(ctx, app);
}
