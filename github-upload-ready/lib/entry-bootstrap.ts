// Runs before first paint. The overlay stays opt-in so a disabled script can
// never cover the server-rendered portfolio. The inline script also owns the
// fail-open path if the React controller never mounts.
export const entryBootstrap = `(() => {
  const root = document.documentElement;
  const key = 'sa-entry-v2';
  let entered = false;

  try {
    entered = window.sessionStorage.getItem(key) === 'entered';
  } catch {}

  if (entered) {
    root.dataset.saEntry = 'done';
    window.__saReady = true;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('anim');
      window.setTimeout(() => {
        if (!window.__saChoreo) root.classList.remove('anim');
      }, 4000);
    }
    return;
  }

  root.dataset.saEntry = 'intro';
  window.__saReady = false;
  window.__saEntryControllerReady = false;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('anim');
  window.__saEntryFallbackTimer = window.setTimeout(() => {
    if (root.dataset.saEntry !== 'intro' || window.__saEntryControllerReady) return;
    try {
      window.sessionStorage.setItem(key, 'entered');
    } catch {}
    root.dataset.saEntry = 'done';
    root.classList.remove('anim');
    window.__saReady = true;
    window.dispatchEvent(new Event('sa:ready'));
  }, 6000);
})();`
