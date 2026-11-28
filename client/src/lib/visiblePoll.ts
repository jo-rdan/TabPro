// Screens that ask the server for news every few seconds (dashboard, kitchen,
// MoMo to confirm) stop while the screen is hidden or the phone is locked, and
// catch up the moment it's back. Each request wakes the database, and Neon's
// free plan bills every minute it's awake: a dashboard left open overnight kept
// it awake all night (28 Nov 2026). Returns the cleanup for useEffect.
export function pollWhileVisible(load: () => unknown, everyMs: number) {
  const run = () => { if (!document.hidden) load(); };
  const timer = window.setInterval(run, everyMs);
  document.addEventListener("visibilitychange", run);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", run);
  };
}
