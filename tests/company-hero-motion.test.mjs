import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const source = readFileSync(new URL('../src/runtime/company-hero-motion.js', import.meta.url), 'utf8');
const fn = source.replace(/^export /m, '');
function setup(reduce = false, rejects = false, hero = false, controls = true) {
  const handlers = () => ({ events: {}, addEventListener(type, cb) { this.events[type] = cb; } });
  const media = { dataset: {} };
  const video = Object.assign(handlers(), {
    paused: true, readyState: 0, dataset: { src: 'motion.mp4' }, src: '',
    parentElement:media, getAttribute(name) { return this[name]; }, load() {},
    play() { if (rejects) return Promise.reject(new Error('autoplay denied')); this.paused = false; return Promise.resolve(); },
    pause() { this.paused = true; this.events.pause?.(); },
    requestVideoFrameCallback(cb) { this.frameCallback = cb; },
  });
  const button = Object.assign(handlers(), { hidden: true, attributes: {}, setAttribute(k,v) { this.attributes[k]=v; } });
  const reduced = Object.assign(handlers(), { matches: reduce });
  const observers = [];
  let timer;
  const setTimeout = cb => { timer = cb; return 1; };
  const clearTimeout = () => { timer = undefined; };
  const document = Object.assign(handlers(), { hidden: false, querySelector(s) { return s.includes('video') ? video : button; } });
  class IntersectionObserver { constructor(cb, options) { this.cb = cb; this.options = options; observers.push(this); } observe() {} disconnect() {} }
  vm.runInNewContext(`(${fn})(${hero ? "'#hero-video','#hero-motion-control','landscape','hero landscape',"+controls : ''})`, { document, matchMedia: () => reduced, IntersectionObserver, setTimeout, clearTimeout });
  const visible = () => observers.find(o => o.options.threshold)?.cb([{ isIntersecting:true, intersectionRatio:1 }]);
  return { video, button, media, reduced, document, visible, observers, flushBuffering: () => { const cb=timer; timer=undefined; cb?.(); } };
}
test('poster remains until a decoded playing frame', () => {
 const s=setup();s.visible();
 assert.equal(s.media.dataset.videoReady,undefined);
 s.video.readyState=4;s.video.events.playing();
 assert.equal(s.media.dataset.videoReady,undefined);
 s.video.frameCallback();assert.equal(s.media.dataset.videoReady,'true');
 assert.equal(s.media.dataset.playing,'true');
});
test('sustained buffering restores the image, brief interruptions retain the decoded frame', () => {
 const s=setup();s.visible();s.video.events.playing();s.video.frameCallback();
 s.video.events.waiting();assert.equal(s.media.dataset.videoReady,'true');
 s.flushBuffering();assert.equal(s.media.dataset.videoReady,undefined);
 s.video.events.playing();s.video.frameCallback();assert.equal(s.media.dataset.videoReady,'true');
});
test('reduced motion stays static and can change at runtime', () => {
 const s=setup(true);s.visible();assert.equal(s.video.src,'');
 s.reduced.matches=false;s.reduced.events.change();assert.equal(s.video.paused,false);
 s.video.events.playing();s.video.frameCallback();
 s.reduced.matches=true;s.reduced.events.change();
 assert.equal(s.video.paused,true);assert.equal(s.media.dataset.videoReady,undefined);
});
test('autoplay denial preserves the poster without controls', async () => {
 const s=setup(false,true);s.visible();await Promise.resolve();
 assert.equal(s.media.dataset.videoReady,undefined);assert.equal(s.media.dataset.playing,'false');
});
test('offscreen and hidden document pause and return to still', () => {
 const s=setup();s.visible();s.video.events.playing();s.video.frameCallback();
 s.document.hidden=true;s.document.events.visibilitychange();
 assert.equal(s.video.paused,true);assert.equal(s.media.dataset.videoReady,undefined);
 s.document.hidden=false;s.document.events.visibilitychange();assert.equal(s.video.paused,false);
 s.observers.find(o=>o.options.threshold).cb([{isIntersecting:false,intersectionRatio:0}]);
 assert.equal(s.video.paused,true);
});
test('errors prevent retries and invalidate queued decoded frames', () => {
 const s=setup();s.visible();s.video.events.playing();s.video.events.error();s.video.frameCallback();
 assert.equal(s.video.hidden,true);assert.equal(s.media.dataset.videoReady,undefined);
 s.visible();assert.equal(s.video.paused,true);
});
test('resumed playback cancels a pending poster swap', () => {
 const s=setup();s.visible();s.video.events.playing();s.video.frameCallback();
 s.video.events.waiting();s.video.events.playing();s.video.frameCallback();
 s.flushBuffering();assert.equal(s.media.dataset.videoReady,'true');
});
