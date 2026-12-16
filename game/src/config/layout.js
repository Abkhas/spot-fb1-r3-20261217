// Fixed logical canvas and the chrome layout every screen shares.
export const VIEW = { width: 1024, height: 640 };
export const HEADER_H = 58;
export const FOOTER_H = 120;
export const FOOTER_Y = VIEW.height - FOOTER_H;

export const PANEL = {
  w: 458,
  h: 457,
  y: 60,
  leftX: 43,
  rightX: 523,
  gutter: 22,
  margin: 43,
};

export const RIVAL_PILL = { x: 552, y: 64, w: 400, h: 60 };
export const HERO = { x: 14, y: 526, w: 318, h: 108 };
export const DECISION = { x: 340, y: 526, w: 344, h: 108 };
export const LOG = { x: 692, y: 526, w: 318, h: 108 };

export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
export const MONO = '"Consolas", "Courier New", monospace';
