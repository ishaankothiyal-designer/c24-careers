// Tune the existing controller, retaining native touch and reduced-motion paths.
export function configureSmoothScrolling() {
  const lenis = window.lenis;
  if (lenis?.options && typeof lenis.raf === 'function') {
    lenis.options.lerp = .08;
    lenis.options.smoothWheel = true;
  }
  initializeAnchorScrolling();
}

export function anchorOffset(headerHeight) {
  return Math.ceil(Math.max(0, headerHeight)) + 20;
}

export function initializeAnchorScrolling() {
  if (document.documentElement.dataset.careersAnchorsReady) return;
  document.documentElement.dataset.careersAnchorsReady = 'true';
  const destination = hash => {
    try { return hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; }
    catch { return null; }
  };
  const navigate = (target, animate) => {
    const header = document.querySelector('#Navbar-V2');
    const offset = anchorOffset(header?.getBoundingClientRect().height || 0);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = window.lenis;
    if (typeof lenis?.scrollTo === 'function' && !reduced) {
      lenis.resize?.();
      lenis.scrollTo(target, { offset: -offset, duration: animate ? .8 : 0, immediate: !animate });
    } else {
      window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset), behavior: animate && !reduced ? 'smooth' : 'instant' });
    }
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;
    const target = destination(url.hash);
    if (!target) return;
    event.preventDefault();
    if (location.hash !== url.hash) history.pushState(history.state, '', url);
    navigate(target, true);
  });
  window.addEventListener('hashchange', () => {
    const target = destination(location.hash);
    if (target) navigate(target, false);
  });
  const initial = destination(location.hash);
  if (initial) requestAnimationFrame(() => navigate(initial, false));
}
