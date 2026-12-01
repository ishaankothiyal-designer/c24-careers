import { initializeValueDrawings } from './builder-value-art.js';
/* Manual values carousel. Careers' manual ambition/craft-work reel
 * supplies the interaction reference; every value remains readable to AT.
 * Visible range counts cards at least halfway in view, falling back to the
 * most exposed card for unusually narrow/zoomed viewports. */
export function getVisibleValuesRange(rects, viewportLeft, viewportRight) {
  const visible = [];
  let best = -1, largest = 0;
  rects.forEach((rect, index) => {
    const width = rect.right - rect.left;
    const overlap = Math.max(0, Math.min(rect.right, viewportRight) - Math.max(rect.left, viewportLeft));
    if (width > 0 && overlap / width >= .5) visible.push(index);
    if (overlap > largest) { largest = overlap; best = index; }
  });
  if (!visible.length && best >= 0) visible.push(best);
  return visible.length ? [visible[0] + 1, visible[visible.length - 1] + 1] : [0, 0];
}

export function clampValuesPosition(position, maximum) {
  return Math.max(0, Math.min(Math.max(0, maximum), position));
}

export function initializeBuilderValues(root = document) {
  const track = root.querySelector('#builder-values-track');
  if (!track || track.dataset.valuesWired) return () => {};
  if (track.hasAttribute?.('data-values-cards')) {
    track.dataset.valuesWired = 'true';
    const dispose = initializeValueDrawings(track);
    return () => { dispose(); delete track.dataset.valuesWired; };
  }
  const cards = [...track.querySelectorAll('.value-story')];
  if (!cards.length) return () => {};
  track.dataset.valuesWired = 'true';
  const previous = root.querySelector('[data-values-prev]');
  const next = root.querySelector('[data-values-next]');
  const status = root.querySelector('#builder-values-status');
  const cleanups = [];
  let maximum = 0, step = 0, statusTimer;
  const listen = (target, type, handler, options) => {
    target?.addEventListener(type, handler, options);
    cleanups.push(() => target?.removeEventListener(type, handler, options));
  };
  cards.forEach((card, index) => {
    card.setAttribute('role', 'group');
    card.setAttribute('aria-roledescription', 'slide');
    card.setAttribute('aria-label', `${card.getAttribute('aria-label') || ''}, ${index + 1} of ${cards.length}`);
  });
  const measure = () => {
    step = cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].offsetWidth;
    maximum = Math.max(0, track.scrollWidth - track.clientWidth);
    track.scrollLeft = clampValuesPosition(track.scrollLeft, maximum);
    updateStatus();
  };
  const updateStatus = () => {
    if (previous) previous.disabled = track.scrollLeft <= 1;
    if (next) next.disabled = track.scrollLeft >= maximum - 1;
    const bounds = track.getBoundingClientRect();
    const [first, lastVisible] = getVisibleValuesRange(cards.map(card => card.getBoundingClientRect()), bounds.left, bounds.right);
    if (status) status.textContent = first === lastVisible ? `Principle ${first} of ${cards.length}` : `Principles ${first}–${lastVisible} of ${cards.length}`;
  };
  const move = direction => {
    track.scrollLeft = clampValuesPosition(track.scrollLeft + direction * step, maximum);
    updateStatus();
  };
  listen(previous, 'click', () => move(-1));
  listen(next, 'click', () => move(1));
  listen(track, 'scrollend', updateStatus);
  listen(track, 'scroll', () => {
    clearTimeout(statusTimer);
    statusTimer = setTimeout(updateStatus, 120);
    if (previous) previous.disabled = track.scrollLeft <= 1;
    if (next) next.disabled = track.scrollLeft >= maximum - 1;
  }, { passive: true });
  listen(track, 'keydown', event => {
    if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey) return;
    if (['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {
      event.preventDefault();
      if (event.key === 'Home' || event.key === 'End') {
        track.scrollLeft = event.key === 'End' ? maximum : 0;
        updateStatus();
      } else move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  const observer = new ResizeObserver(measure);
  observer.observe(track);
  measure();
  return () => {
    clearTimeout(statusTimer); observer.disconnect();
    cleanups.forEach(dispose => dispose());
    delete track.dataset.valuesWired;
  };
}
