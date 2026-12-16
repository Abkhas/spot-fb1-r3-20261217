// Paper name strip pinned to the bottom of each panel: plate number, name, chart.
import { rrect, poly, text } from '../kinds/shapes/commands.js';

export function cartouche(plate) {
  const w = 458;
  const y = 421;
  const h = 20;
  const label = `PLATE ${plate.number} · ${plate.name.toUpperCase()} · CHART ${plate.region.id} · ${plate.region.name.toUpperCase()}`;
  return [
    poly([24, y + 3, 40, y + 3, 34, y + h / 2, 40, y + h - 3, 24, y + h - 3, 30, y + h / 2], '#ff6b4a', '#0b2530', 1.4),
    poly([w - 24, y + 3, w - 40, y + 3, w - 34, y + h / 2, w - 40, y + h - 3, w - 24, y + h - 3, w - 30, y + h / 2], '#ff6b4a', '#0b2530', 1.4),
    rrect(40, y, w - 80, h, 5, '#f7e7b8', '#0b2530', 2),
    rrect(44, y + 3.5, w - 88, h - 7, 3, null, '#c9973a', 1),
    text(w / 2, y + h / 2 + 0.5, label, 10.5, '#0b2530', 'center', 800),
  ];
}
