// Clickable rectangles shared by drawing and hit testing: the two BANK/CARRY buttons
// and the four tool pills in the footer.
export const BTN = {
  bank: { x: 348, y: 545, w: 160, h: 30, id: 'bank' },
  carry: { x: 516, y: 545, w: 160, h: 30, id: 'carry' },
};

export const TOOLS = [
  { id: 'uv', x: 700, y: 596, w: 76, h: 30, label: 'H UV -10s' },
  { id: 'loupe', x: 780, y: 596, w: 76, h: 30, label: 'Z LOUPE 2.2x' },
  { id: 'codex', x: 860, y: 596, w: 72, h: 30, label: 'C CODEX' },
  { id: 'atlas', x: 936, y: 596, w: 66, h: 30, label: 'A ATLAS' },
];

export function inRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function hover(app, r) {
  return inRect(app.mouse.x, app.mouse.y, r);
}
