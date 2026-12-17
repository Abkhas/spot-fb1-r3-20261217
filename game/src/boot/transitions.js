// Screen transitions: hands a finished hunt to the result card once its one-second
// grace delay has passed, and clears expired toasts.
export function stepTransitions(app) {
  const s = app.session;
  if (app.screen === 'hunt' && s && s.ended && !app.shot && app.now >= (app.endAt || 0)) {
    app.screen = 'result';
    app.endAt = 0;
  }
  if (app.toast && !app.shot && app.now > app.toast.until) app.toast = null;
}
