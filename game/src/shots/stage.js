// Stages one of the four screenshot scenes by replaying real rule transitions, so every
// number on screen comes from the same session code the live game runs.
import { stageCover } from './stageCover.js';
import { stageHunt2 } from './stageHunt2.js';
import { stageCodex } from './stageCodex.js';
import { stageAtlas } from './stageAtlas.js';

export function stageShot(app, name) {
  if (name === 'codex') stageCodex(app);
  else if (name === 'atlas') stageAtlas(app);
  else if (name === 'hunt2') stageHunt2(app);
  else stageCover(app);
  app.now = 1; // frozen frame time so the shot loop redraws without ticking
}
