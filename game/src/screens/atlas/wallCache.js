// Offscreen cache for the 72 x 36 chart wall. Cells are repainted only when the cleared
// set or star totals change; selection and the Tier IV veil are drawn live on top.
import { VIEW } from '../../config/view.js';
import { C } from '../../config/palette.js';
import { SCALE } from '../../config/scale.js';
import { ATLAS, cellRect } from './layout.js';

let cache = { sig: '', canvas: null };

const STAR_COLORS = ['#12333f', '#1d6b73', '#2aa7a0', '#f6c453'];

function signature(progress) {
  const plates = (progress && progress.plates) || {};
  let n = 0;
  let stars = 0;
  for (const key of Object.keys(plates)) {
    const rec = plates[key];
    if (rec && rec.stars > 0) {
      n += 1;
      stars += rec.stars;
    }
  }
  return `${n}:${stars}`;
}

function build(progress) {
  const canvas = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(VIEW.width * dpr);
  canvas.height = Math.round(VIEW.height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.fillStyle = '#081a22';
  ctx.fillRect(ATLAS.wallX, ATLAS.wallY, ATLAS.wallW, ATLAS.wallH);
  const plates = (progress && progress.plates) || {};
  for (let i = 0; i < SCALE.plates; i += 1) {
    const r = cellRect(i);
    const rec = plates[i];
    const stars = rec ? Math.max(0, Math.min(3, rec.stars)) : 0;
    ctx.fillStyle = STAR_COLORS[stars];
    ctx.fillRect(r.x + 0.7, r.y + 0.8, r.w - 1.4, r.h - 1.6);
    if (stars === 3) {
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(r.x + 2, r.y + 2, r.w - 4, 1.2);
    }
  }
  ctx.strokeStyle = C.goldDark;
  ctx.lineWidth = 1;
  ctx.strokeRect(ATLAS.wallX + 0.5, ATLAS.wallY + 0.5, ATLAS.wallW - 1, ATLAS.wallH - 1);
  return canvas;
}

export function getWallCanvas(progress) {
  const sig = signature(progress);
  if (cache.canvas && cache.sig === sig) return cache.canvas;
  cache = { sig, canvas: build(progress) };
  return cache.canvas;
}

export function clearWallCache() {
  cache = { sig: '', canvas: null };
}
