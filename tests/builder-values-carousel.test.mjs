import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeBuilderValues, clampValuesPosition, getVisibleValuesRange } from '../src/runtime/builder-values.js';

test('builder values use bounded manual controls, keyboard endpoints and independent cleanup', () => {
 const original = globalThis.ResizeObserver;
 const node = () => ({events:new Map(),addEventListener(type,fn){this.events.set(type,fn);},removeEventListener(type){this.events.delete(type);}});
 const track = Object.assign(node(),{dataset:{},scrollLeft:0,scrollWidth:900,clientWidth:300,getBoundingClientRect:()=>({left:0,right:300})});
 const cards = [0,1,2].map(index=>({offsetLeft:index*300,offsetWidth:300,attributes:{'aria-label':`Value ${index+1}`},setAttribute(k,v){this.attributes[k]=v;},getAttribute(k){return this.attributes[k];},getBoundingClientRect:()=>({left:index*300-track.scrollLeft,right:(index+1)*300-track.scrollLeft})}));
 track.querySelectorAll=()=>cards;
 const previous=node(), next=node(), status={textContent:''};
 const root={querySelector:selector=>({'#builder-values-track':track,'[data-values-prev]':previous,'[data-values-next]':next,'#builder-values-status':status}[selector])};
 let disconnected=false;
 globalThis.ResizeObserver=class{observe(){}disconnect(){disconnected=true;}};
 try {
  const dispose=initializeBuilderValues(root);
  assert.equal(previous.disabled,true);assert.equal(next.disabled,false);
  next.events.get('click')();assert.equal(track.scrollLeft,300);assert.equal(status.textContent,'Principle 2 of 3');
  next.events.get('click')();next.events.get('click')();assert.equal(track.scrollLeft,600);assert.equal(next.disabled,true);
  let prevented=false;
  track.events.get('keydown')({target:track,key:'Home',preventDefault(){prevented=true;}});
  assert.equal(prevented,true);assert.equal(track.scrollLeft,0);
  track.events.get('keydown')({target:{},key:'End',preventDefault(){assert.fail('nested controls keep native keys');}});
  assert.equal(track.scrollLeft,0);
  track.events.get('keydown')({target:track,key:'End',preventDefault(){}});assert.equal(track.scrollLeft,600);
  dispose();assert.equal(disconnected,true);assert.equal(track.events.size,0);assert.equal(next.events.size,0);
 } finally {if(original===undefined)delete globalThis.ResizeObserver;else globalThis.ResizeObserver=original;}
});

test('value position/range helpers handle boundaries and partially visible cards',()=>{
 assert.equal(clampValuesPosition(-100,600),0);
 assert.equal(clampValuesPosition(900,600),600);
 assert.deepEqual(getVisibleValuesRange([{left:-100,right:200},{left:200,right:500}],0,300),[1,1]);
 assert.deepEqual(getVisibleValuesRange([],0,300),[0,0]);
});
