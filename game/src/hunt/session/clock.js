// Time helpers over a session: seconds left on the Survey Light and the low-time flag
// that turns the timer digits red under 30 seconds.
export function timeLeft(s) {
  return Math.max(0, s.startTime - s.time);
}

export function isLowTime(s) {
  return timeLeft(s) < 30;
}
