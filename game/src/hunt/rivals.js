// Eight rival cartographers, one per plate in rotation. Each removes one unfound slip
// every RIVAL_INTERVAL seconds.
const NAMES = [
  'MIRA VANE', 'OTTO BRASK', 'SABLE QUINN', 'JUNO HALE',
  'CRESS TARROW', 'ILSA MERRICK', 'DOV LARKIN', 'NELL AUBRY',
];

export function rivalFor(plateIndex) {
  return NAMES[((plateIndex % NAMES.length) + NAMES.length) % NAMES.length];
}
