import assert from 'node:assert/strict';
import test from 'node:test';
import {initializeProblemCarousel} from '../src/runtime/problem-filters.js';

test('problem rail anchors left, stops at physical ends and resets after filtering', t => {
  const originals=new Map(['document','matchMedia','ResizeObserver'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
  t.after(()=>originals.forEach((value,key)=>value?Object.defineProperty(globalThis,key,value):delete globalThis[key]));
  const element=()=>({handlers:{},addEventListener(name,fn){this.handlers[name]=fn;},focus(){}});
  const previous=element(),next=element();
  const cards=[0,336,672,1008].map(offsetLeft=>({offsetLeft,hidden:false}));
  const track={...element(),focus(){this.focused=true;},scrollLeft:0,scrollWidth:1328,clientWidth:640,scrollTo({left}){this.scrollLeft=left;this.handlers.scroll?.();}};
  const root={dataset:{},querySelector:s=>({'#problem-track':track,'.problem-carousel__previous':previous,'.problem-carousel__next':next})[s]};
  let resize;
  globalThis.document={activeElement:null};
  globalThis.matchMedia=()=>({matches:true});
  globalThis.ResizeObserver=class{constructor(fn){resize=fn;}observe(){}disconnect(){}};
  const rail=initializeProblemCarousel(root,cards);
  assert.equal(root.dataset.carouselLoop,'false');
  assert.equal(previous.hidden,true);assert.equal(next.hidden,false);
  next.handlers.click();assert.equal(track.scrollLeft,336);assert.equal(previous.hidden,false);
  track.handlers.keydown({target:track,key:'End',preventDefault(){}});
  assert.equal(track.scrollLeft,688);assert.equal(next.hidden,true);
  next.handlers.click();assert.equal(track.scrollLeft,688);
  document.activeElement=next;
  cards.slice(1).forEach(card=>card.hidden=true);track.scrollWidth=track.clientWidth;
  rail.reset();resize();
  assert.equal(track.scrollLeft,0);assert.equal(previous.hidden,true);assert.equal(next.hidden,true);
  assert.equal(track.focused,true);
});
