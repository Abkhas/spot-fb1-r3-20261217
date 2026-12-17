// Stages the codex shot: all 160 kinds unlocked via the staged progress object.
import { stagedProgress } from '../state/stagedProgress.js';

export function stageCodex(app) {
  app.shot = 'codex';
  app.progress = stagedProgress();
  app.screen = 'codex';
  app.codexSel = 23;
  app.toast = null;
}
