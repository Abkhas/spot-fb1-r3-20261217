// Rival pulse: under five seconds the Tide Clerk's banner throbs once a second so the
// countdown is felt before it fires.
export function pulseWave(rivalNext, t) {
  if (rivalNext >= 5) return 0;
  return 0.5 + 0.5 * Math.sin(t * Math.PI * 2);
}

export function pulseScale(rivalNext, t) {
  return 1 + pulseWave(rivalNext, t) * 0.025;
}
