// Eight charts of 324 plates each; the atlas grid colours every cell by its chart.
export const REGIONS = [
  { id: 'I', name: 'Amber Reach', color: '#f6c453' },
  { id: 'II', name: 'Coral Shelf', color: '#ff8a5c' },
  { id: 'III', name: 'Glass Strait', color: '#5ec8ff' },
  { id: 'IV', name: 'Jade Narrows', color: '#7ed957' },
  { id: 'V', name: 'Lantern Sound', color: '#ff6fa5' },
  { id: 'VI', name: 'Obsidian Deep', color: '#b48cff' },
  { id: 'VII', name: 'Salt Meridian', color: '#4fe3c1' },
  { id: 'VIII', name: 'Velvet Coast', color: '#ffd166' },
];

export const REGION_SIZE = 324;

export function regionOf(index) {
  return REGIONS[Math.floor(index / REGION_SIZE) % REGIONS.length];
}
