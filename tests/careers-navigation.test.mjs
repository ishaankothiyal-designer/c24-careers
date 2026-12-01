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

test('shared depth carousel wraps, keeps endpoints centered and rebuilds after filtering', async t => {
  const {createDepthCarousel}=await import('../src/runtime/depth-carousel.js');
  const {setMaxListeners}=await import('node:events');
  const NativeAbort=globalThis.AbortController;
  class QuietAbort extends NativeAbort {constructor(){super();setMaxListeners(0,this.signal);}}
  class Node extends EventTarget {
    constructor(){super();this.dataset={};this.style={};this.attrs={};this.hidden=false;this.children=[];this.classes=new Set();
      this.classList={add:x=>this.classes.add(x),remove:x=>this.classes.delete(x),contains:x=>this.classes.has(x),toggle:(x,on)=>on?this.classes.add(x):this.classes.delete(x)};}
    setAttribute(k,v){this.attrs[k]=v;} removeAttribute(k){delete this.attrs[k];}
    querySelectorAll(){return [];}
    cloneNode(){const n=new Node();n.dataset={...this.dataset};return n;}
    get offsetWidth(){return 300;}
    get offsetLeft(){return 350+this.parent.children.indexOf(this)*340;}
    prepend(...nodes){nodes.forEach(n=>{n.parent=this;});this.children.unshift(...nodes);}
    append(...nodes){nodes.forEach(n=>{n.parent=this;});this.children.push(...nodes);}
    remove(){this.parent.children=this.parent.children.filter(n=>n!==this);}
    click(){const event=new Event('click');Object.defineProperty(event,'button',{value:0});this.dispatchEvent(event);}
  }
  const motion=Object.assign(new Node(),{matches:true});
  globals(t,{matchMedia:()=>motion,AbortController:QuietAbort,
    ResizeObserver:class{observe(){}disconnect(){}},cancelAnimationFrame(){}});
  const track=new Node(),root=new Node(),previous=new Node(),next=new Node(),status={};
  track.clientWidth=1000;track.scrollLeft=0;
  const cards=[new Node(),new Node(),new Node()];track.append(...cards);
  let pending,kills=0;
  const animation={to:(state,options)=>{pending={state,options};return {kill(){kills++;}};},quickSetter:(card,key,unit='')=>value=>{card.style[key]=String(value)+unit;},delayedCall:()=>({kill(){}})};
  const rail=createDepthCarousel({root,track,cards,previous,next,status,label:'Photo',animation});
  t.after(()=>rail.destroy());
  const key=value=>{const event=new Event('keydown');Object.defineProperty(event,'key',{value});track.dispatchEvent(event);};
  assert.equal(status.textContent,'Photo 1 of 3');assert.equal(track.scrollLeft,1020);
  next.click();assert.equal(status.textContent,'Photo 2 of 3');
  key('End');assert.equal(status.textContent,'Photo 3 of 3');
  next.click();assert.equal(status.textContent,'Photo 1 of 3');assert.equal(track.scrollLeft,1020);
  previous.click();assert.equal(status.textContent,'Photo 3 of 3');
  key('Home');assert.equal(status.textContent,'Photo 1 of 3');
  cards[0].hidden=true;cards[2].hidden=true;rail.reset();
  assert.equal(track.children.length,3,'single filtered result has no duplicate previews');
  assert.equal(previous.disabled,true);assert.equal(next.disabled,true);
  assert.equal(cards[1].classList.contains('is-active'),true);
  assert.equal(cards[0].classList.contains('is-active'),false);
  cards[1].hidden=true;rail.reset();assert.equal(previous.hidden,true);assert.equal(next.hidden,true);
  cards.forEach(card=>{card.hidden=false;});rail.reset();
  next.click();assert.equal(status.textContent,'Photo 2 of 3','reset does not retain duplicate click handlers');
  key('Home');motion.matches=false;
  for(let i=0;i<14;i++)next.click();
  const complete=()=>{const {state,options}=pending;state.left=options.left;options.onUpdate();options.onComplete();};
  complete();assert.equal(status.textContent,'Photo 3 of 3','rapid input keeps wrapping beyond visual copies');
  next.click();const beforeVertical=kills;
  const vertical=new Event('wheel');Object.assign(vertical,{deltaX:0,deltaY:120});track.dispatchEvent(vertical);
  assert.equal(kills,beforeVertical,'vertical reading does not interrupt horizontal animation');
  complete();assert.equal(status.textContent,'Photo 1 of 3');
  previous.click();const beforeHorizontal=kills;
  const horizontal=new Event('wheel');Object.assign(horizontal,{deltaX:80,deltaY:0});track.dispatchEvent(horizontal);
  assert.equal(kills,beforeHorizontal+1,'horizontal input can take control from the animation');
  motion.matches=true;key('Home');
  const fire=(type,properties={})=>{const event=new Event(type,{cancelable:true});Object.assign(event,properties);track.dispatchEvent(event);return event;};
  const point=(x,y=100)=>({identifier:1,clientX:x,clientY:y});
  const cardClick=()=>{const event=new Event('click',{cancelable:true});Object.defineProperty(event,'button',{value:0});cards[0].dispatchEvent(event);return event;};
  fire('touchstart',{touches:[point(100)]});fire('touchmove',{touches:[point(65)]});fire('touchend',{touches:[]});
  assert.equal(track.dataset.depthGesture,'dragged');assert.equal(cardClick().defaultPrevented,true,'swiping never activates a card');
  fire('touchstart',{touches:[point(100)]});fire('touchend',{touches:[]});
  assert.equal(track.dataset.depthGesture,'idle');assert.equal(cardClick().defaultPrevented,false,'the next deliberate tap works');
  fire('touchstart',{touches:[point(100)]});fire('touchmove',{touches:[point(102,160)]});fire('touchend',{touches:[]});
  assert.equal(cardClick().defaultPrevented,true,'vertical reading is not mistaken for a card tap');
  fire('touchstart',{touches:[point(100)]});fire('touchcancel');assert.equal(cardClick().defaultPrevented,true);
  fire('touchstart',{touches:[point(100),{...point(180),identifier:2}]});fire('touchend',{touches:[]});
  assert.equal(cardClick().defaultPrevented,true,'pinch gestures never activate cards');
  key('Home');assert.equal(track.dataset.depthGesture,'idle');

});
