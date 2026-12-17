// Stages the cover shot on plate 1 "Amber Anchorage".
import { startHunt } from '../state/store.js';
import { coverScript } from './coverScript.js';

export function stageCover(app) {
  startHunt(0);
  coverScript(app);
}
