// Per-frame sound cues for the live hunt: the Tide Clerk's tick in the last three
// seconds of the countdown and the carry heartbeat while the doubled carry is at risk.
import { sfx } from '../audio/sfx.js';

export function tickAudio(app, s) {
  if (s.ended) return;
  if (s.rivalNext <= 3 && s.rivalNext > 0) {
    const sec = Math.ceil(s.rivalNext);
    if (app.rivalTickSec !== sec) {
      app.rivalTickSec = sec;
      sfx('rivalTick');
    }
  } else {
    app.rivalTickSec = -1;
  }
  if (s.armed) {
    if (!app.hbAt || app.now >= app.hbAt) {
      app.hbAt = app.now + 0.8;
      sfx('heartbeat');
    }
  } else {
    app.hbAt = 0;
  }
}
