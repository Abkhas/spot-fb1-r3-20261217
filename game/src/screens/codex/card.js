// One unlocked codex card: family colour strip, paired base | changed thumbnails, the
// kind's full name wrapped to at most two lines, and how many times it has been found.
import { C } from '../../config/palette.js';
import { FAMILY_BY_ID } from '../../config/families.js';
import { rr, tx } from '../../ui/draw.js';
import { drawThumb } from './thumb.js';

function fitLabel(ctx, text, maxW) {
  if (ctx.measureText(text).width <= maxW) return text;
  let s = text;
  while (s.length > 3 && ctx.measureText(`${s}…`).width > maxW) s = s.slice(0, -1);
  return `${s}…`;
}

function wrapLabel(ctx, text, maxW) {
  const words = text.split(' ');
  if (words.length === 1) return [fitLabel(ctx, text, maxW)];
  const lines = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width <= maxW || !line) line = next;
    else { lines.push(line); line = w; }
  }
  if (line) lines.push(line);
  if (lines.length <= 2) return lines;
  return [lines[0], fitLabel(ctx, lines.slice(1).join(' '), maxW)];
}

export function drawCard(ctx, kind, x, y, w, h, found) {
  const fam = FAMILY_BY_ID[kind.family];
  rr(ctx, x, y, w, h, 5, '#0f2a35', 'rgba(246,196,83,0.38)', 1);
  ctx.fillStyle = fam ? fam.color : C.gold;
  ctx.fillRect(x + 1, y + 4, 2.6, h - 8);
  drawThumb(ctx, kind.base, x + w * 0.3, y + 10, 0.3);
  drawThumb(ctx, kind.changed, x + w * 0.72, y + 10, 0.3);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(x + w * 0.51, y + 3, 1, 14);
  ctx.font = '700 7px "Trebuchet MS", sans-serif';
  const lines = wrapLabel(ctx, kind.label, w - 6);
  if (lines.length === 1) {
    tx(ctx, lines[0], x + w / 2 + 1, y + 29, 7, C.cream, 'center', 700);
  } else {
    tx(ctx, lines[0], x + w / 2 + 1, y + 25, 7, C.cream, 'center', 700);
    tx(ctx, lines[1], x + w / 2 + 1, y + 33, 7, C.cream, 'center', 700);
  }
  tx(ctx, `×${found}`, x + w - 5, y + 43, 7, C.goldHi, 'right', 800);
  tx(ctx, fam ? fam.verb.split(' ')[0].toUpperCase() : '', x + 6, y + 43, 6.5, fam ? fam.color : C.muted, 'left', 800);
}
