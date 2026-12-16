// FNV-1a string hash used by the atlas audit to fingerprint pictures.
export function hashString(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

export function hashCommands(cmds) {
  return hashString(JSON.stringify(cmds));
}
