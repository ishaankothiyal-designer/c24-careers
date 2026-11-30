import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { renderIceberg, initializeIceberg } from '../src/runtime/about-iceberg.js';

function environment(t, { reduced = false, touch = false, width = 1280, height = 900, sceneHeight = 600 } = {}) {
  const original = new Map();
  const globals = values => Object.entries(values).forEach(([key, value]) => {
    original.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, writable: true, configurable: true });
  });
  t.after(() => original.forEach((value, key) => value ? Object.defineProperty(globalThis, key, value) : delete globalThis[key]));
  const style = { values: new Map(), setProperty(k, v) { this.values.set(k, v); }, removeProperty(k) { this.values.delete(k); } };
  const classes = new Set(), runways = [], track = {}, surfaceFade = {}, depthFade = {}, attributes = new Map();
  const drawing = { setAttribute(k,v) {attributes.set(k,v);} };
  const stage = { scrollHeight: sceneHeight, getBoundingClientRect: () => ({ height: sceneHeight }), classList: { contains: v => classes.has(v), add: v => classes.add(v), remove: v => classes.delete(v) } };
  const numbers = Array.from({ length: 4 }, (_, i) => ({ innerHTML: `0${i + 1}` }));
  const steps = numbers.map(number => ({ dataset: {}, querySelector: () => number }));
  const section = { dataset: {}, style, querySelector: () => stage, querySelectorAll: () => steps, after: node => runways.push(node) };
  const parts = { '[data-ice-track]': track, '.iceberg-drawing': drawing, '.iceberg-surface-fade': surfaceFade, '.iceberg-depth-fade': depthFade };
  const figure = { dataset: {}, closest: () => section, querySelector: selector => parts[selector] };
  const listeners = new Map(), settings = [], timelines = [], frames = new Map();
  const media = { matches: reduced, addEventListener(type,fn) {listeners.set('preference',fn);}, removeEventListener() {listeners.delete('preference');} };
  let refreshes = 0, reversions = 0, id=0, fontsReady;
  const gsap = { registerPlugin() {}, set(targets, values) { settings.push({ targets, values }); }, context(fn) { fn(); return { revert() { reversions++; } }; }, timeline(options) { const timeline = { options, tweens: [], to(...args) { this.tweens.push(args); return this; } }; timelines.push(timeline); return timeline; } };
  const ScrollTrigger = { refresh() { refreshes++; } };
  globals({ innerWidth: width, innerHeight: height, matchMedia: query => query.includes('prefers-reduced-motion') ? media : {matches:touch},
    document: { fonts: { ready: { then(fn) { fontsReady = fn; } } }, querySelector: selector => selector === '#Navbar-V2' ? { getBoundingClientRect: () => ({ height: 80 }) } : figure,
      createElement: () => ({style:{},setAttribute(){},remove(){this.removed=true;}}) },
    addEventListener: (type, callback) => listeners.set(type, callback), removeEventListener: type => listeners.delete(type),
    cancelAnimationFrame: key => frames.delete(key), requestAnimationFrame: callback => {frames.set(++id,callback);return id;} });
  return { gsap, ScrollTrigger, figure, section, stage, settings, timelines, numbers, steps, listeners, media, track, depthFade, surfaceFade, runways, attributes,
    finishFonts(){fontsReady?.();},
    flush(){const pending=[...frames.values()];frames.clear();pending.forEach(fn=>fn());},get reversions() { return reversions; },get refreshes(){return refreshes;} };
}

test('Careers document includes refined artwork, all four steps and local assets', async () => {
  const html = await readFile(new URL('../src/sections/career-03-how-we-work.html', import.meta.url), 'utf8');
  assert.ok(html.includes(renderIceberg()));
  for (const text of ['Look below the surface.', 'See what happened', 'Find the pattern', 'Question the system', 'Change what matters', 'Keep scrolling']) assert.ok(html.includes(text), text);
  assert.equal((html.match(/<li>/g) || []).length, 4);
  assert.doesNotMatch(html, /principle-card|data-ice-layer|Close to the problem/);
  for(const match of html.matchAll(/<image href="([^"]+)"/g))assert.ok(existsSync(new URL(`../public${match[1]}`,import.meta.url)),match[1]);
});

for (const width of [1280, 768]) test(`refined choreography pins below the Careers header at ${width}px`, t => {
  const env = environment(t, { width });
  const dispose = initializeIceberg(env.gsap, env.ScrollTrigger);
  assert.equal(env.section.dataset.icebergScene, width >= 901 ? 'desktop' : 'compact');
  const trigger = env.timelines[0].options.scrollTrigger;
  assert.equal(trigger.pin, env.stage); assert.equal(trigger.scrub, .35); assert.equal(trigger.pinSpacing, false);
  assert.equal(trigger.start(), 'top top+=104');
  assert.equal(env.runways.length,1);
  assert.equal(env.runways[0].style.height,width>=901?'1125px':'1500px');
  assert.equal(env.figure.dataset.revealPhase, 'events');
  trigger.onUpdate({ progress: width>=901?.4:.25, isActive: true });
  env.timelines[0].options.onUpdate.call({time:()=>width>=901?.4:.45});
  assert.equal(env.figure.dataset.revealPhase, 'structures'); assert.equal(env.section.dataset.activeIceStep, '2');
  trigger.onUpdate({ progress: .8, isActive: true });
  env.timelines[0].options.onUpdate.call({time:()=>.8});
  assert.equal(env.figure.dataset.revealPhase, 'assumptions'); assert.equal(env.section.dataset.icebergPinned, 'false');
  assert.equal(initializeIceberg(env.gsap, env.ScrollTrigger), dispose);
  const movements=env.timelines[0].tweens.filter(tween=>tween[0]===env.track);
  assert.deepEqual(movements.map(tween=>tween[1].y),[-349,-649,-946,-1236]);
  assert.equal(env.timelines[0].tweens.some(tween=>tween[0]===env.depthFade&&tween[1].opacity===0),false,'bottom fade stays visible');
  dispose();
  assert.equal(env.section.dataset.icebergScene, undefined); assert.equal(env.listeners.size, 0);
  assert.equal(env.runways[0].removed,true);
  assert.deepEqual(env.numbers.map(number => number.innerHTML), ['01', '02', '03', '04']);
});

for (const options of [{ reduced: true }, { sceneHeight: 1200 },{width:440,height:1200}]) test(`complete unpinned fallback stays readable: ${JSON.stringify(options)}`, t => {
  const env = environment(t, options);
  const dispose = initializeIceberg(env.gsap, env.ScrollTrigger);
  assert.equal(env.section.dataset.icebergScene, options.reduced ? 'reduced' : 'static');
  assert.equal(env.figure.dataset.revealPhase, 'all'); assert.equal(env.section.dataset.activeIceStep, undefined);
  assert.equal(env.timelines.length, 0);assert.equal(env.runways.length,0);
  assert.equal(env.section.dataset.lenisPrevent,'');
  assert.equal(env.settings[0].values.opacity, 1);
  assert.ok(env.steps.every(step => env.settings[0].targets.includes(step)));
  assert.equal(env.attributes.get('viewBox'),'0 0 814 1828');
  dispose();
  assert.equal(env.section.dataset.lenisPrevent,undefined);
});

test('touch toolbar height changes preserve the live phase; genuine width changes rebuild once',t=>{
 const env=environment(t,{touch:true,width:768});
 const dispose=initializeIceberg(env.gsap,env.ScrollTrigger);
 env.timelines[0].options.scrollTrigger.onUpdate({progress:.25,isActive:true});
 env.timelines[0].options.onUpdate.call({time:()=>.45});
 globalThis.innerHeight=980;env.listeners.get('resize')();env.flush();
 assert.equal(env.timelines.length,1);assert.equal(env.reversions,0);assert.equal(env.figure.dataset.revealPhase,'structures');
 globalThis.innerWidth=1024;env.listeners.get('resize')();env.listeners.get('resize')();env.flush();
 assert.equal(env.timelines.length,2);assert.equal(env.reversions,1);assert.equal(env.runways[0].removed,true);
 assert.equal(env.section.dataset.icebergScene,'desktop');dispose();
});

test('preference changes remove the scroll runway and reveal the complete scene',t=>{
 const env=environment(t);const dispose=initializeIceberg(env.gsap,env.ScrollTrigger);
 env.media.matches=true;env.listeners.get('preference')();
 assert.equal(env.runways[0].removed,true);assert.equal(env.figure.dataset.revealPhase,'all');
 assert.equal(env.section.dataset.icebergScene,'reduced');dispose();
});


test('Careers smooth scrub keeps phase labels on the rendered playhead and freezes pin geometry',t=>{
 const env=environment(t,{touch:true,width:768});
 const dispose=initializeIceberg(env.gsap,env.ScrollTrigger);
 const timeline=env.timelines[0],trigger=timeline.options.scrollTrigger;
 assert.equal(trigger.scrub,.35);
 assert.equal(env.section.style.values.get('--iceberg-header-space'),'104px');
 assert.equal(env.section.style.values.get('--iceberg-scene-height'),'772px');
 trigger.onUpdate({progress:.8,isActive:true});
 assert.equal(env.figure.dataset.revealPhase,'events');
 timeline.options.onUpdate.call({time:()=>.2});
 assert.equal(env.figure.dataset.revealPhase,'patterns');
 timeline.options.onUpdate.call({time:()=>.7});
 assert.equal(env.figure.dataset.revealPhase,'assumptions');
 timeline.options.onUpdate.call({time:()=>.1});
 assert.equal(env.figure.dataset.revealPhase,'events');
 globalThis.innerHeight=980;env.listeners.get('resize')();env.flush();
 assert.equal(env.section.style.values.get('--iceberg-viewport-height'),'900px');
 assert.equal(env.section.style.values.get('--iceberg-scene-height'),'772px');
 dispose();
 assert.equal(env.section.style.values.has('--iceberg-viewport-height'),false);
 assert.equal(env.section.style.values.has('--iceberg-scene-height'),false);
});


test('already-settled Careers fonts do not tear down an active iceberg pin',t=>{
 const env=environment(t);const dispose=initializeIceberg(env.gsap,env.ScrollTrigger);
 env.finishFonts();assert.equal(env.reversions,0);assert.equal(env.refreshes,0);
 env.stage.scrollHeight=610;env.finishFonts();assert.equal(env.reversions,1);assert.equal(env.refreshes,1);
 dispose();
});
