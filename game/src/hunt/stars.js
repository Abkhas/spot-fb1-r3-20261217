// Star rating for a cleared plate: three stars for clearing with most of the clock left
// and at most one erasure, two for a solid clear, one for any clear.
export function starsFor(s) {
  if (!s.cleared) return 0;
  const left = Math.max(0, s.startTime - s.time);
  if (left >= 60 && s.taken <= 1) return 3;
  if (left >= 25 && s.taken <= 3) return 2;
  return 1;
}
