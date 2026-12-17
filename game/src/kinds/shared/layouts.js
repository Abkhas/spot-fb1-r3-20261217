// Slot layouts for counted pictograms. Positions depend only on the slot index, so a
// 3 -> 2 change removes the third item and leaves the first two exactly where they were.
export const LAYOUTS = {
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
