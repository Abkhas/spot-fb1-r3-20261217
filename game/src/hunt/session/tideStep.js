// Manual tide controls: Q ebbs the water (revealing drowned slips) and E floods it.
// Both step the tide level by a fixed amount and emit a tide event for the HUD.
import { ebbTide, floodTide } from '../tide.js';

export function ebb(s) {
  if (s.ended) return null;
  ebbTide(s.tide);
  s.lastEvent = { type: 'tide', dir: 'ebb' };
  return s.lastEvent;
}

export function flood(s) {
  if (s.ended) return null;
  floodTide(s.tide);
  s.lastEvent = { type: 'tide', dir: 'flood' };
  return s.lastEvent;
}
