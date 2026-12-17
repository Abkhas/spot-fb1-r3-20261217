// Result title: names the outcome in theme words.
export function resultTitle(s) {
  if (s.cleared) return 'PLATE CLEARED';
  if (s.endReason === 'timeout') return 'THE SURVEY LIGHT WENT OUT';
  return 'THE TIDE CLERK TOOK THE LAST SOUNDING';
}
