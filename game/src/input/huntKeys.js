// Hunt keyboard map: H hint, Z loupe, Q ebb, E flood, Space/Enter/B bank, C/V carry,
// K codex, A atlas. Returns true when the key was consumed.
import { doBank, doCarry, doEbb, doFlood, doHint, toggleLoupe } from '../hunt/engine.js';
import { openAtlas, openCodex } from './actions.js';

export function huntKey(app, low) {
  if (low === 'h') doHint(app);
  else if (low === 'z') toggleLoupe(app);
  else if (low === 'q' || low === 'arrowleft') doEbb(app);
  else if (low === 'e' || low === 'arrowright') doFlood(app);
  else if (low === ' ' || low === 'spacebar' || low === 'enter' || low === 'b') doBank(app);
  else if (low === 'c' || low === 'v') doCarry(app);
  else if (low === 'k') openCodex(app);
  else if (low === 'a') openAtlas(app);
  else return false;
  return true;
}
