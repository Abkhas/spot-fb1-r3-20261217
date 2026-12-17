// The four depth tiers. Each tier raises the differences per plate, shortens the Tide
// Clerk's countdown, and speeds the tide; the deepest tier is locked until enough charts
// in Tier III are cleared.
export const TIERS = [
  {
    id: 'I', name: 'THE SHALLOWS', index: 0, diffs: 14, rivalInterval: 16,
    tidePeriod: 20, tideMax: 0.42, chipScale: 1.0, sets: [0, 1, 2],
    blurb: '14 differences · Clerk 16s · slow tide',
  },
  {
    id: 'II', name: 'THE REEFS', index: 1, diffs: 16, rivalInterval: 14,
    tidePeriod: 17, tideMax: 0.46, chipScale: 0.95, sets: [3, 4, 5],
    blurb: '16 differences · Clerk 14s · tide quickens',
  },
  {
    id: 'III', name: 'THE STRAITS', index: 2, diffs: 18, rivalInterval: 12,
    tidePeriod: 14, tideMax: 0.50, chipScale: 0.9, sets: [6, 7, 8],
    blurb: '18 differences · Clerk 12s · narrow water',
  },
  {
    id: 'IV', name: 'THE ABYSS', index: 3, diffs: 20, rivalInterval: 10,
    tidePeriod: 11, tideMax: 0.54, chipScale: 0.85, sets: [9, 10, 11],
    blurb: '20 differences · Clerk 10s · the deep tide',
  },
];

export const TIER_BY_INDEX = Object.fromEntries(TIERS.map((t) => [t.index, t]));

export function tierOfPlate(index) {
  const perTier = 3 * 216;
  return TIER_BY_INDEX[Math.min(3, Math.floor(index / perTier))];
}
