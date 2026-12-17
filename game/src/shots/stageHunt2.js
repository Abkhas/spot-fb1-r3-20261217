// Stages the second hunt shot on plate 1,528 in Obsidian Deep (Tier III).
import { startHunt } from '../state/store.js';
import { hunt2Script } from './hunt2Script.js';

export const HUNT2_PLATE = 1527;

export function stageHunt2(app) {
  startHunt(HUNT2_PLATE);
  hunt2Script(app);
}
