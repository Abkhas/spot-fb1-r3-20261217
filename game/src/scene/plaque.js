// Paper plaque centred on each panel's bottom border, naming the two pictures: the left
// panel is THE MASTER CHART, the right panel is THE TIDE'S COPY.
import { rrect, text } from '../kinds/shapes/commands.js';
import { PANEL, PLAQUE } from '../config/panels.js';
import { THEME } from '../config/names.js';

export function plaqueCmds(side) {
  const w = PLAQUE.w;
  const h = PLAQUE.h;
  const x = (PANEL.w - w) / 2;
  const y = PLAQUE.y;
  const label = side === 'left' ? THEME.master : THEME.copy;
  return [
    rrect(x, y, w, h, 4, '#f7e7b8', '#0b2530', 2),
    rrect(x + 3, y + 3, w - 6, h - 6, 2, null, '#c9973a', 1),
    text(x + w / 2, y + h / 2 + 0.5, label, 8.5, '#0b2530', 'center', 800),
  ];
}
