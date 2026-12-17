// Name check: 2,592 unique plate names from 48 adjectives x 54 nouns, and the theme
// names the cover and HUD print.
import { ADJECTIVES, NOUNS } from '../plates/names.js';
import { PLATE_COUNT } from '../plates/grid.js';
import { checkTheme } from './checkTheme.js';

export function checkNames(fail, stats) {
  if (ADJECTIVES.length * NOUNS.length !== PLATE_COUNT) fail(`names ${ADJECTIVES.length} x ${NOUNS.length} != ${PLATE_COUNT}`);
  if (new Set(ADJECTIVES).size !== ADJECTIVES.length) fail('duplicate adjective');
  if (new Set(NOUNS).size !== NOUNS.length) fail('duplicate noun');
  checkTheme(fail);
  stats.names = PLATE_COUNT;
}
