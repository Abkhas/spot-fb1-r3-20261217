// Sizes the canvas backing store for the display and letterboxes the fixed 1024 x 640
// logical view in the window.
import { VIEW } from '../config/view.js';

export function setupCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(VIEW.width * dpr);
  canvas.height = Math.round(VIEW.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const fit = () => {
    const s = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
    canvas.style.width = `${Math.round(VIEW.width * s)}px`;
    canvas.style.height = `${Math.round(VIEW.height * s)}px`;
    canvas.style.left = `${Math.round((window.innerWidth - VIEW.width * s) / 2)}px`;
    canvas.style.top = `${Math.round((window.innerHeight - VIEW.height * s) / 2)}px`;
    canvas.style.right = 'auto';
    canvas.style.bottom = 'auto';
  };
  window.addEventListener('resize', fit);
  fit();
  return ctx;
}
