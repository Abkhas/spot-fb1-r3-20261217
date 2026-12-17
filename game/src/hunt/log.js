// The Sounding Log: an append-only list of finds, erasures, banks and mistakes. The log
// is shared across plates so its history survives a new hunt; the footer shows the tail.
export const LOG_CAP = 24;

export function pushLog(s, text, kind, struck = false) {
  s.log.push({ text, kind, struck, at: s.time });
  if (s.log.length > LOG_CAP) s.log.shift();
}
