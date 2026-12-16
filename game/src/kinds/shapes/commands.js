// Pure command builders. Every picture in the game is a plain list of these commands, so the
// Node audit can hash base and changed panels without a canvas.
export const rect = (x, y, w, h, fill, stroke = null, lw = 0) => ({ op: 'rect', x, y, w, h, fill, stroke, lw });
export const rrect = (x, y, w, h, r, fill, stroke = null, lw = 0) => ({ op: 'rrect', x, y, w, h, r, fill, stroke, lw });
export const circle = (x, y, r, fill, stroke = null, lw = 0) => ({ op: 'circle', x, y, r, fill, stroke, lw });
export const ellipse = (x, y, rx, ry, fill, stroke = null, lw = 0) => ({ op: 'ellipse', x, y, rx, ry, fill, stroke, lw });
export const line = (x1, y1, x2, y2, stroke, lw = 1, dash = null) => ({ op: 'line', x1, y1, x2, y2, stroke, lw, dash });
export const poly = (pts, fill, stroke = null, lw = 0) => ({ op: 'poly', pts, fill, stroke, lw });
export const arc = (x, y, r, a0, a1, stroke, lw = 1, dash = null) => ({ op: 'arc', x, y, r, a0, a1, stroke, lw, dash });
export const text = (x, y, str, size, fill, align = 'left', weight = 600) => ({ op: 'text', x, y, str, size, fill, align, weight });

export function shift(cmds, dx, dy) {
  return cmds.map((c) => {
    const o = { ...c };
    if (o.x !== undefined) o.x += dx;
    if (o.y !== undefined) o.y += dy;
    if (o.x1 !== undefined) {
      o.x1 += dx;
      o.x2 += dx;
      o.y1 += dy;
      o.y2 += dy;
    }
    if (o.pts) o.pts = o.pts.map((v, i) => v + (i % 2 === 0 ? dx : dy));
    return o;
  });
}
