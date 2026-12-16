// Reads the ?shot=name query that stages a screenshot scene.
export function parseQuery(search) {
  return new URLSearchParams(search || '');
}
