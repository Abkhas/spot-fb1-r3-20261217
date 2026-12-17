// Pointer and keyboard bindings. Coordinates map from the letterboxed canvas into the
// fixed 1024 x 640 logical space; the first interaction resumes Web Audio.
import { toLogical } from './coords.js';
import { clickAt, moveAt } from './mouse.js';
import { huntKey } from './huntKeys.js';
import { screenKey } from './screenKeys.js';
import { resumeAudio } from '../audio/index.js';

function onKey(app, e) {
  const low = e.key.toLowerCase();
  const used = app.screen === 'hunt' ? huntKey(app, low) : screenKey(app, low);
  if (used) e.preventDefault();
}

export function bindInput(canvas, app) {
  canvas.addEventListener('mousemove', (e) => {
    const p = toLogical(canvas, e);
    moveAt(app, p.x, p.y);
  });
  canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    resumeAudio();
    const p = toLogical(canvas, e);
    moveAt(app, p.x, p.y);
    clickAt(app, p.x, p.y);
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('keydown', (e) => onKey(app, e));
}
