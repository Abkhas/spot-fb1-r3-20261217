// Small text formatters shared by the header, footer and result card.
export function comma(n) {
  return Math.round(n).toLocaleString('en-US');
}

export function pad(n, width) {
  return String(n).padStart(width, '0');
}

export function clock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${pad(Math.floor(s / 60), 2)}:${pad(s % 60, 2)}`;
}

export function pct(part, whole) {
  if (!whole) return '0%';
  return `${Math.round((part / whole) * 100)}%`;
}
