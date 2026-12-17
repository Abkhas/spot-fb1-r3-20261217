// Offscreen cache for rendered chart panels: each 458 x 457 panel is drawn once per plate
// and side, then blitted every frame and sampled by the loupe.
import { composePanel } from './composePanel.js';
import { execute } from './execute.js';
import { PANEL } from '../config/panels.js';

const cache = new Map();
const LIMIT = 12;

export function getPanelCanvas(plate, side) {
  const key = `${plate.index}:${side}`;
  const hit = cache.get(key);
  if (hit) {
    cache.delete(key);
    cache.set(key, hit);
    return hit;
  }
  const canvas = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(PANEL.w * dpr);
  canvas.height = Math.round(PANEL.h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  execute(ctx, composePanel(plate, side));
  cache.set(key, canvas);
  if (cache.size > LIMIT) cache.delete(cache.keys().next().value);
  return canvas;
}

export function clearPanelCache() {
  cache.clear();
}
