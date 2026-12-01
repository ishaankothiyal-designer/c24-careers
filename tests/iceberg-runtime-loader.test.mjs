import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

function environment(t, base = '/') {
  const previous = ['window', 'document'].map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]);
  t.after(() => previous.forEach(([key, value]) => value ? Object.defineProperty(globalThis, key, value) : delete globalThis[key]));
  const window = new EventTarget(), scripts = [];
  const document = { querySelector: () => ({ content: base }), createElement: () => Object.assign(new EventTarget(), { remove() { this.removed = true; } }), head: { appendChild(script) { scripts.push(script); } } };
  Object.defineProperty(globalThis, 'window', { configurable: true, value: window });
  Object.defineProperty(globalThis, 'document', { configurable: true, value: document });
  return { window, document, scripts, ready(detail) { const event = new Event('careers:iceberg-runtime-ready'); event.detail = detail; window.dispatchEvent(event); } };
}

test('shared runtime uses a native module script with the configured site base and one pending load', async t => {
  const ui = environment(t, '/preview/');
  const { loadSharedIcebergRuntime } = await import('../src/runtime/careers-iceberg.js?loader-success');
  const first = loadSharedIcebergRuntime(), second = loadSharedIcebergRuntime();
  assert.equal(first, second); assert.equal(ui.scripts.length, 1);
  assert.equal(ui.scripts[0].type, 'module');
  assert.equal(ui.scripts[0].src, '/preview/_astro/careers-iceberg-bridge.js');
  const runtime = { gsap: {}, ScrollTrigger: {} };
  ui.ready(runtime);
  assert.equal(await first, runtime);
  assert.equal(await loadSharedIcebergRuntime(), runtime);
});

test('failed bridge loading rejects and permits a clean retry instead of keeping a broken pending load', async t => {
  const ui = environment(t);
  const { loadSharedIcebergRuntime } = await import('../src/runtime/careers-iceberg.js?loader-retry');
  const failed = loadSharedIcebergRuntime();
  ui.scripts[0].dispatchEvent(new Event('error'));
  await assert.rejects(failed, /could not load/);
  assert.equal(ui.scripts[0].removed, true);
  const retried = loadSharedIcebergRuntime();
  assert.equal(ui.scripts.length, 2);
  const runtime = { gsap: {}, ScrollTrigger: {} };
  ui.ready(runtime);
  assert.equal(await retried, runtime);
});

test('public bridge hands off the existing library exports without constructing a second runtime', async () => {
  const source = await readFile(new URL('../public/_astro/careers-iceberg-bridge.js', import.meta.url), 'utf8');
  assert.match(source, /from '\.\/live-dither\.56UUjvFN\.js'/);
  const gsap = {}, ScrollTrigger = {};
  let emitted;
  vm.runInNewContext(source.replace(/^import .*?;$/m, ''), { gsap, ScrollTrigger,
    CustomEvent: class { constructor(type, options) { this.type = type; this.detail = options.detail; } },
    window: { dispatchEvent(event) { emitted = event; } },
  });
  assert.equal(emitted.type, 'careers:iceberg-runtime-ready');
  assert.equal(emitted.detail.gsap, gsap); assert.equal(emitted.detail.ScrollTrigger, ScrollTrigger);
});

test('listing routes without an iceberg do not request its animation bridge', async t => {
  const ui = environment(t); ui.document.querySelector = () => null;
  const { initializeCareersIceberg } = await import('../src/runtime/careers-iceberg.js?loader-no-scene');
  await initializeCareersIceberg();
  assert.equal(ui.scripts.length, 0);
});
