import assert from 'node:assert/strict';
import test from 'node:test';
import {initializeCompanyHero} from '../src/runtime/company-hero.js';

test('company navigation stops at the physical ends, hides unavailable arrows and adapts when all cards fit',t=>{
  const originals=new Map(['document','matchMedia','ResizeObserver'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
  t.after(()=>originals.forEach((value,key)=>value?Object.defineProperty(globalThis,key,value):delete globalThis[key]));
  const element=()=>({handlers:{},addEventListener(name,callback){this.handlers[name]=callback;}});
  const previous=element(),next=element(),status=element(),dialog=element(),close=element();
  const track={...element(),children:[0,320,640,960].map(offsetLeft=>({offsetLeft})),scrollLeft:0,scrollWidth:1280,clientWidth:640,
    scrollTo({left}){this.scrollLeft=left;this.handlers.scroll?.();}};
  dialog.querySelector=selector=>selector==='[data-company-detail]'?{}:close;
  const root={...element(),dataset:{},querySelectorAll:()=>[],querySelector:selector=>({'.company-track':track,'[data-company-previous]':previous,'[data-company-next]':next,'[data-company-status]':status,'.company-dialog':dialog})[selector]};
  let resize;
  globalThis.document={querySelector:()=>root};
  globalThis.matchMedia=()=>({matches:true});
  globalThis.ResizeObserver=class{constructor(callback){resize=callback;}observe(){}};
  initializeCompanyHero();
  assert.equal(previous.hidden,true);
  assert.equal(next.hidden,false);
  next.handlers.click();
  assert.equal(track.scrollLeft,320);
  assert.equal(previous.hidden,false);
  assert.equal(next.hidden,false);
  next.handlers.click();
  assert.equal(track.scrollLeft,640);
  assert.equal(next.hidden,true);
  next.handlers.click();
  assert.equal(track.scrollLeft,640,'an endpoint never wraps to the first company');
  track.handlers.keydown({target:track,key:'Home',preventDefault(){}});
  assert.equal(track.scrollLeft,0);
  assert.equal(previous.hidden,true);
  track.clientWidth=1280;
  resize();
  assert.equal(previous.hidden,true);
  assert.equal(next.hidden,true);
});
