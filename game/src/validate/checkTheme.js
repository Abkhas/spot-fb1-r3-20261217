// Theme name check: the rival, timer, log, codex, atlas and twist names printed on the
// cover and in the HUD.
import { THEME } from '../config/names.js';

export function checkTheme(fail) {
  const need = ['title', 'rival', 'rivalAction', 'timer', 'log', 'codex', 'codexHead', 'atlas', 'twist'];
  for (const key of need) {
    if (!THEME[key] || typeof THEME[key] !== 'string') fail(`THEME.${key} missing`);
  }
  if (THEME.rival !== 'THE TIDE CLERK') fail(`rival name "${THEME.rival}"`);
  if (THEME.timer !== 'THE SURVEY LIGHT') fail(`timer name "${THEME.timer}"`);
  if (THEME.log !== 'THE SOUNDING LOG') fail(`log name "${THEME.log}"`);
  if (THEME.codex !== "THE CHARTMAKER'S CODEX") fail(`codex name "${THEME.codex}"`);
  if (THEME.atlas !== 'THE ATLAS OF 2,592 CHARTS') fail(`atlas name "${THEME.atlas}"`);
}
