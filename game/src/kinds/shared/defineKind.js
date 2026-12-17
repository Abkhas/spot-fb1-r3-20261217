// Builds the base and changed command lists for one kind: places its pictogram on the
// chosen layout, then applies the family transform that makes the two pictures differ.
import { LAYOUTS } from './layouts.js';
import { mirrorX, flipY, turn180, scaleCmds, shadowOf, recolourCmds, recolourTo } from './transforms.js';
import { circle, line, text } from '../shapes/commands.js';

const GLYPHS = [['N', 'S'], ['E', 'W'], ['3', '8'], ['7', '1']];

function place(item, colors, layout, count) {
  const fn = LAYOUTS[layout] || LAYOUTS.row;
  const groups = [];
  for (let i = 0; i < count; i += 1) {
    const [x, y] = fn(i, count);
    groups.push(item(x, y, colors[i % colors.length], i));
  }
  return groups;
}

const flat = (groups) => groups.flat();

function trailDots(x, y) {
  return [0, 1, 2].map((i) => circle(x + 9 + i * 4, y + 9 + i * 4, 2.2 - i * 0.3, '#ffe9a8', '#0b2530', 0.8));
}

function signMark(on) {
  if (!on) {
    return [circle(16, -15, 3.4, '#7ed957', '#0b2530', 1.2), line(13, -15, 19, -15, '#0b2530', 1.4)];
  }
  return [line(13, -18, 19, -12, '#ff6b4a', 2.6), line(19, -18, 13, -12, '#ff6b4a', 2.6)];
}

export function defineKind(def, item, colors, layout = 'row') {
  const fam = def.family || 'count';
  let base = flat(place(item, colors, layout, def.from));
  let changed;
  if (fam === 'colour') {
    changed = recolourCmds(flat(place(item, colors, layout, def.to)));
  } else if (fam === 'swap') {
    changed = flat(place(item, colors.slice().reverse(), layout, def.to));
  } else if (fam === 'pattern') {
    const groups = place(item, colors, layout, def.to);
    groups[groups.length - 1] = recolourTo(groups[groups.length - 1], '#ff6b4a');
    changed = flat(groups);
  } else if (fam === 'turn') {
    changed = turn180(base);
  } else if (fam === 'mirror') {
    changed = mirrorX(base);
  } else if (fam === 'flip') {
    changed = flipY(base);
  } else if (fam === 'resize') {
    changed = scaleCmds(base, 0.68);
  } else if (fam === 'shadow') {
    const plain = flat(place(item, colors, layout, def.to));
    base = [...shadowOf(base), ...base];
    changed = plain;
  } else if (fam === 'trail') {
    const last = (LAYOUTS[layout] || LAYOUTS.row)(def.to - 1, def.to);
    changed = [...flat(place(item, colors, layout, def.to)), ...trailDots(last[0], last[1])];
  } else if (fam === 'sign') {
    base = [...base, ...signMark(false)];
    changed = [...flat(place(item, colors, layout, def.to)), ...signMark(true)];
  } else if (fam === 'glyph') {
    const pair = GLYPHS[def.from % GLYPHS.length];
    base = [...base, text(15, 15, pair[0], 11, '#0b2530', 'center', 800)];
    changed = [...flat(place(item, colors, layout, def.to)), text(15, 15, pair[1], 11, '#0b2530', 'center', 800)];
  } else {
    changed = flat(place(item, colors, layout, def.to));
  }
  return { base, changed };
}
