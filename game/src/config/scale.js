// The advertised atlas scale. tools/validate-atlas.mjs proves the generated atlas matches
// every number here, so the cover counter can never drift from the real data.
export const SCALE = {
  plates: 2592,
  differences: 36288,
  kinds: 160,
  diffsPerPlate: 14,
  adjectives: 48,
  nouns: 54,
  regions: 8,
  plateCols: 72,
  plateRows: 36,
};
