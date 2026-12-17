// The Tide Clerk: the single named rival who erases one exposed sounding on a visible
// countdown. Deep tiers shorten the countdown; eclipse shortens it further.
export const RIVAL_NAME = 'THE TIDE CLERK';

export function rivalFor() {
  return RIVAL_NAME;
}

export function rivalPulse(rivalNext) {
  return rivalNext < 5;
}
