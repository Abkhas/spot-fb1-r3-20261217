// Hit rectangles for the footer tool pills, the BANK / CARRY decision cards and the
// codex / atlas nav links, shared by the footer painter and the mouse router.
export const PILLS = {
  hint: { x: 14, y: 600, w: 150, h: 38 },
  loupe: { x: 170, y: 600, w: 110, h: 38 },
  miss: { x: 286, y: 600, w: 204, h: 38 },
  bank: { x: 496, y: 600, w: 220, h: 38 },
  carry: { x: 722, y: 600, w: 288, h: 38 },
  navCodex: { x: 880, y: 525, w: 66, h: 24 },
  navAtlas: { x: 950, y: 525, w: 66, h: 24 },
};

export function inRect(r, x, y) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function pillAt(x, y) {
  for (const name of ['hint', 'loupe', 'miss', 'bank', 'carry', 'navCodex', 'navAtlas']) {
    if (inRect(PILLS[name], x, y)) return name;
  }
  return null;
}
