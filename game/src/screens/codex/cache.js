// Offscreen cache for the 160-card codex grid. The grid is repainted only when the found
// counts change, so moving the selection never rebuilds 160 cards.
import { KINDS } from '../../kinds/index.js';
import { VIEW } from '../../config/view.js';
import { cardRect } from './layout.js';
import { drawCard } from './card.js';
import { drawLockedCard } from './lockedCard.js';

let cache = { sig: '', canvas: null };

function signature(progress) {
  const kinds = (progress && progress.kinds) || {};
  let total = 0;
  let unlocked = 0;
  for (const k of KINDS) {
    const rec = kinds[k.id];
    if (rec && rec.found > 0) {
      unlocked += 1;
      total += rec.found;
    }
  }
  return `${unlocked}:${total}`;
}

function build(progress) {
  const canvas = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(VIEW.width * dpr);
  canvas.height = Math.round(VIEW.height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const kinds = (progress && progress.kinds) || {};
  KINDS.forEach((kind, i) => {
    const r = cardRect(i);
    const rec = kinds[kind.id];
    if (rec && rec.found > 0) drawCard(ctx, kind, r.x, r.y, r.w, r.h, rec.found);
    else drawLockedCard(ctx, kind, r.x, r.y, r.w, r.h);
  });
  return canvas;
}

export function getCodexCanvas(progress) {
  const sig = signature(progress);
  if (cache.canvas && cache.sig === sig) return cache.canvas;
  cache = { sig, canvas: build(progress) };
  return cache.canvas;
}

export function clearCodexCache() {
  cache = { sig: '', canvas: null };
}
