import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeAnchorScrolling } from '../src/runtime/smooth-scroll.js';
import { initializeLifeCarousel } from '../src/runtime/life-carousel.js';

function globals(t, values) {
  const originals = Object.keys(values).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]);
  t.after(() => originals.forEach(([key, value]) => value ? Object.defineProperty(globalThis, key, value) : delete globalThis[key]));
  for (const [key, value] of Object.entries(values)) Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
}

for (const reduced of [false, true]) test(`same-page navigation clears the header and focuses the destination with reduced motion ${reduced}`, t => {
  let click, scroll, focused, url;
  const target = { getBoundingClientRect: () => ({ top: 900 }), hasAttribute: () => false, setAttribute() {}, focus(options) { focused = options; } };
  const location = new URL('https://careers.test/');
  const document = { documentElement: { dataset: {} }, getElementById: id => id === 'problems' ? target : null,
    querySelector: () => ({ getBoundingClientRect: () => ({ height: 72 }) }), addEventListener(type, callback) { click = callback; } };
  const window = { scrollY: 100, addEventListener() {}, scrollTo(value) { scroll = value; }, lenis: { scrollTo(...args) { scroll = args; }, resize() {} } };
  globals(t, { document, window, location, history: { state: {}, pushState(_, __, value) { url = value; } }, matchMedia: () => ({ matches: reduced }) });
  initializeAnchorScrolling();
  const link = { href: 'https://careers.test/#problems', hasAttribute: () => false };
  const event = { button: 0, target: { closest: () => link }, preventDefault() { this.prevented = true; } };
  click(event);
  assert.equal(event.prevented, true);
  assert.equal(url.hash, '#problems');
  assert.deepEqual(focused, { preventScroll: true });
  if (reduced) assert.deepEqual(scroll, { top: 908, behavior: 'instant' });
  else { assert.equal(scroll[0], target); assert.equal(scroll[1].offset, -92); }
  scroll = null;
  click({ ...event, prevented: false, ctrlKey: true });
  assert.equal(scroll, null, 'modified links retain native browser behavior');
  link.href = 'https://another.test/#problems';
  click(event); assert.equal(scroll, null, 'external destinations are not intercepted');
});

test('photo carousel tracks keyboard and button navigation at its clamped final snap position', t => {
  const control = () => ({ dataset: {}, addEventListener(type, callback) { this[type] = callback; } });
  const previous = control(), next = control(), status = {};
  const track = { ...control(), children: [0, 920, 1840].map(offsetLeft => ({ offsetLeft })), scrollLeft: 0, clientWidth: 1000, scrollWidth: 2760,
    scrollTo(options) { this.scrollLeft = options.left; this.behavior = options.behavior; this.scroll(); } };
  const root = { dataset: {}, querySelector: selector => ({ '.life-carousel__track': track, '[data-life-previous]': previous, '[data-life-next]': next, '[data-life-status]': status })[selector] };
  globals(t, { document: { querySelectorAll: () => [root] }, matchMedia: () => ({ matches: true }), ResizeObserver: class { observe() {} } });
  initializeLifeCarousel();
  assert.equal(previous.disabled, true); assert.equal(status.textContent, '1 of 3');
  next.click(); assert.equal(status.textContent, '2 of 3');
  track.keydown({ target: track, key: 'End', preventDefault() {} });
  assert.equal(track.scrollLeft, 1760); assert.equal(status.textContent, '3 of 3'); assert.equal(next.disabled, true);
  previous.click(); assert.equal(status.textContent, '2 of 3');
  assert.equal(track.behavior, 'instant');
});
