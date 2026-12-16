// Turns a counted pictogram into the base and changed command lists for one kind. Slot
// positions depend only on the slot index, so a 3 -> 2 change removes the third item and
// leaves the first two exactly where they were.
const LAYOUTS = {
  row: (i) => [(i - 1.5) * 10.5, 0],
  col: (i) => [0, (i - 1.5) * 11],
  grid: (i) => [i % 2 ? 9 : -9, (Math.floor(i / 2) - 0.5) * 14],
  diag: (i) => [(i - 1.5) * 10, (i - 1.5) * 5.5],
  arc: (i) => {
    const a = -Math.PI / 2 + (i - 1.5) * 0.5;
    return [Math.cos(a) * 14, Math.sin(a) * 14];
  },
  ring: (i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 4;
    return [Math.cos(a) * 13, Math.sin(a) * 13];
  },
};

export function pair(def, item, colors, layout = 'row') {
  const place = LAYOUTS[layout] || LAYOUTS.row;
  const build = (count) => {
    const out = [];
    for (let i = 0; i < count; i += 1) {
      const [x, y] = place(i, count);
      out.push(...item(x, y, colors[i % colors.length], i));
    }
    return out;
  };
  return { base: build(def.from), changed: build(def.to) };
}
