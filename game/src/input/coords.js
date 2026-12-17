// Maps a pointer event on the letterboxed canvas into the fixed 1024 x 640 logical space.
import { VIEW } from '../config/view.js';

export function toLogical(canvas, e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) * VIEW.width) / r.width,
    y: ((e.clientY - r.top) * VIEW.height) / r.height,
  };
}
