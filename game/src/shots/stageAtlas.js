// Stages the atlas shot: 42 cleared charts (11 in Tier III), Tier IV still locked, and
// plate 1,328 "Misty Jetty" selected in Drowned Stair.
import { stagedProgress } from '../state/stagedProgress.js';

export function stageAtlas(app) {
  app.shot = 'atlas';
  app.progress = stagedProgress();
  app.screen = 'atlas';
  app.atlasSel = 1327;
  app.toast = null;
}
