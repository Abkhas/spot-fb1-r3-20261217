// Pure command-list transforms for the non-count families: mirror, flip, rotate, resize,
// recolour, shadow, pattern break and trail marks. They never touch a canvas.
import { shift } from '../shapes/commands.js';

export function mirrorX(cmds) {
  return cmds.map((c) => {
    const o = { ...c };
    if (o.op === 'rect' || o.op === 'rrect') o.x = -(c.x + c.w);
    else if (o.op === 'circle' || o.op === 'ellipse') o.x = -c.x;
    else if (o.op === 'line') { o.x1 = -c.x1; o.x2 = -c.x2; }
    else if (o.op === 'poly') o.pts = c.pts.map((v, i) => (i % 2 === 0 ? -v : v));
    else if (o.op === 'arc') { o.x = -c.x; o.a0 = Math.PI - c.a1; o.a1 = Math.PI - c.a0; }
    else if (o.op === 'text') {
      o.x = -c.x;
      o.align = c.align === 'left' ? 'right' : c.align === 'right' ? 'left' : 'center';
    }
    return o;
  });
}

export function flipY(cmds) {
  return cmds.map((c) => {
    const o = { ...c };
    if (o.op === 'rect' || o.op === 'rrect') o.y = -(c.y + c.h);
    else if (o.op === 'circle' || o.op === 'ellipse') o.y = -c.y;
    else if (o.op === 'line') { o.y1 = -c.y1; o.y2 = -c.y2; }
    else if (o.op === 'poly') o.pts = c.pts.map((v, i) => (i % 2 === 1 ? -v : v));
    else if (o.op === 'arc') { o.y = -c.y; o.a0 = -c.a1; o.a1 = -c.a0; }
    else if (o.op === 'text') o.y = -c.y;
    return o;
  });
}

export function turn180(cmds) {
  return flipY(mirrorX(cmds));
}

export function scaleCmds(cmds, s) {
  return cmds.map((c) => {
    const o = { ...c };
    if (o.lw) o.lw *= s;
    if (o.op === 'rect' || o.op === 'rrect') {
      o.x = c.x * s; o.y = c.y * s; o.w = c.w * s; o.h = c.h * s;
      if (o.op === 'rrect') o.r = c.r * s;
    } else if (o.op === 'circle') { o.x = c.x * s; o.y = c.y * s; o.r = c.r * s; }
    else if (o.op === 'ellipse') { o.x = c.x * s; o.y = c.y * s; o.rx = c.rx * s; o.ry = c.ry * s; }
    else if (o.op === 'line') { o.x1 = c.x1 * s; o.y1 = c.y1 * s; o.x2 = c.x2 * s; o.y2 = c.y2 * s; }
    else if (o.op === 'poly') o.pts = c.pts.map((v) => v * s);
    else if (o.op === 'arc') { o.x = c.x * s; o.y = c.y * s; o.r = c.r * s; }
    else if (o.op === 'text') { o.x = c.x * s; o.y = c.y * s; o.size = c.size * s; }
    return o;
  });
}

const CYCLE = [
  '#ff8a5c', '#5ec8ff', '#c3f26b', '#ff6fa5', '#d7a6ff', '#4fe3c1',
  '#ffd166', '#f6c453', '#ff6b4a', '#7ed957', '#b48cff', '#39d0d8',
];
const NEXT = Object.fromEntries(CYCLE.map((c, i) => [c, CYCLE[(i + 1) % CYCLE.length]]));

function shiftColour(c) {
  if (!c) return c;
  return NEXT[c.toLowerCase()] || c;
}

export function recolourCmds(cmds) {
  return cmds.map((c) => ({
    ...c,
    fill: c.fill ? shiftColour(c.fill) : c.fill,
    stroke: c.stroke ? shiftColour(c.stroke) : c.stroke,
  }));
}

export function recolourTo(cmds, colour) {
  return cmds.map((c) => ({
    ...c,
    fill: c.fill ? colour : c.fill,
    stroke: c.stroke ? colour : c.stroke,
  }));
}

export function shadowOf(cmds) {
  const ink = 'rgba(8,24,32,0.40)';
  return shift(cmds, 4, 4).map((c) => ({
    ...c,
    fill: c.fill ? ink : c.fill,
    stroke: c.stroke ? ink : c.stroke,
  }));
}
