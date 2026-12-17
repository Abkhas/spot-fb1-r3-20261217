// Codex grid geometry: 16 columns x 10 rows of cards between the header and detail strip.
export const CODEX = {
  x: 8,
  y: 92,
  cols: 16,
  rows: 10,
  gap: 4,
  cw: 59.25,
  ch: 46.8,
};

export function cardRect(i) {
  const col = i % CODEX.cols;
  const row = Math.floor(i / CODEX.cols);
  return {
    x: CODEX.x + col * (CODEX.cw + CODEX.gap),
    y: CODEX.y + row * (CODEX.ch + CODEX.gap),
    w: CODEX.cw,
    h: CODEX.ch,
  };
}
