// Codex screen: every one of the 160 named difference kinds in one grid, with its
// category colour, exact from -> to counts, selection detail and base/changed previews.
import { VIEW } from '../config/layout.js';
import { C, CAT_COLORS } from '../config/palette.js';
import { CATALOG, KIND_IDS, KIND_COUNT, CATEGORIES } from '../kinds/catalog.js';
import { KIND_BY_ID } from '../kinds/index.js';
import { execute } from '../scene/execute.js';
import { pad } from '../util/format.js';
import { rr, tx } from '../ui/draw.js';
import { CODEX_GRID, codexCellRect, codexIndexAt } from './codex-grid.js';

export function drawCodex(ctx, app) {
  ctx.fillStyle = '#081a22';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = '#0b2530';
  ctx.fillRect(0, 0, VIEW.width, 58);
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, 56, VIEW.width, 2);
  tx(ctx, `CODEX · ${KIND_COUNT} NAMED DIFFERENCE KINDS`, 14, 20, 18, C.goldHi, 'left', 800);
  tx(ctx, `${CATEGORIES.length} categories × ${KIND_COUNT / CATEGORIES.length} kinds · each slip log line prints its kind and exact from -> to count`, 14, 41, 11, C.muted, 'left', 600);
  tx(ctx, 'C / Esc · BACK TO HUNT', 1010, 20, 11, C.gold, 'right', 800);
  tx(ctx, 'arrows · move selection', 1010, 41, 10, C.muted, 'right', 600);

  const sel = app.codexSel;
  const hovIdx = codexIndexAt(app.mouse.x, app.mouse.y);
  for (let i = 0; i < KIND_IDS.length; i += 1) {
    const k = CATALOG[KIND_IDS[i]];
    const r = codexCellRect(i);
    const isSel = i === sel;
    const hov = i === hovIdx;
    rr(ctx, r.x + 1, r.y + 1, r.w - 2, r.h - 2, 3, isSel ? '#3a4a2a' : hov ? '#163844' : i % 2 ? '#0e2732' : '#102c37', isSel ? C.gold : null, isSel ? 2 : 0);
    ctx.fillStyle = CAT_COLORS[k.category];
    ctx.fillRect(r.x + 3, r.y + 3.5, 3, r.h - 7);
    tx(ctx, k.label, r.x + 11, r.y + r.h / 2 + 0.5, 11.5, isSel ? C.goldHi : C.cream, 'left', 700);
    tx(ctx, `${k.from} -> ${k.to}`, r.x + r.w - 6, r.y + r.h / 2 + 0.5, 10, CAT_COLORS[k.category], 'right', 700, '"Consolas", monospace');
  }

  const k = CATALOG[KIND_IDS[sel]];
  rr(ctx, 14, 604, 996, 30, 6, '#0e2732', C.gold, 1.5);
  tx(ctx, `#${pad(sel + 1, 3)} · ${k.label} · ${k.category} · base ${k.from} -> changed ${k.to}`, 24, 619.5, 11, C.goldHi, 'left', 800);
  const kind = KIND_BY_ID[k.id];
  for (const [cx, cmds] of [[906, kind.base], [958, kind.changed]]) {
    rr(ctx, cx - 22, 605, 44, 28, 5, '#f7e7b8', '#0b2530', 1.8);
    ctx.save();
    ctx.translate(cx, 619);
    ctx.scale(0.55, 0.55);
    execute(ctx, cmds);
    ctx.restore();
  }
  tx(ctx, '>', 932, 619.5, 11, C.gold, 'center', 800);
}
