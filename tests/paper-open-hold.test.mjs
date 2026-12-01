import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('letter holds open forward and backward, completes writing, and resets only above the section',async t=>{
  const source=(await readFile(new URL('../src/runtime/paper-letter.js',import.meta.url),'utf8'))
    .replace("await import('./paper-letter-scene.js')",'({createPaperLetterScene:async()=>({update(){}})})');
  const {initializePaperLetter}=await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
  const observers=[],events={},frames=new Map(),classes=new Set();
  let top=1100,id=0,now=0;
  const sheet={getBoundingClientRect:()=>({width:600,height:600,top:100,bottom:700}),style:{setProperty(){}}};
  const root={dataset:{},querySelector:()=>sheet,getBoundingClientRect:()=>({top,height:3000,bottom:top+3000}),classList:{toggle(k,on){on?classes.add(k):classes.delete(k);},remove(k){classes.delete(k);}}};
  const globals={document:{hidden:false,querySelectorAll:()=>[root],fonts:{load:async()=>[],ready:Promise.resolve()},addEventListener(){}},innerHeight:1000,
    matchMedia:()=>({matches:false,addEventListener(){}}),ResizeObserver:class{observe(){}},
    IntersectionObserver:class{constructor(callback){observers.push(callback);}observe(){}disconnect(){}},
    addEventListener:(type,cb)=>{events[type]=cb;},requestAnimationFrame:cb=>{frames.set(++id,cb);return id;},cancelAnimationFrame:key=>frames.delete(key)};
  const originals=Object.keys(globals).map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]);
  t.after(()=>originals.forEach(([key,value])=>value?Object.defineProperty(globalThis,key,value):delete globalThis[key]));
  Object.entries(globals).forEach(([key,value])=>Object.defineProperty(globalThis,key,{configurable:true,writable:true,value}));
  const flush=(count=140)=>{for(let i=0;i<count&&frames.size;i++){const callbacks=[...frames.values()];frames.clear();now+=32;callbacks.forEach(cb=>cb(now));}};
  const scroll=progress=>{top=1000-progress*4000;events.scroll();flush();};
  initializePaperLetter();observers[0]([{isIntersecting:true}]);await new Promise(resolve=>setImmediate(resolve));
  top=600;observers[1]([{isIntersecting:true}]);flush();
  assert.ok(Number(root.dataset.paperCrumple)>0,'entrance starts folded');
  scroll(.35);assert.equal(root.dataset.paperCrumple,'0.000');
  scroll(.8);assert.equal(root.dataset.paperCrumple,'0.000','later scroll does not refold');
  scroll(.15);assert.equal(root.dataset.paperCrumple,'0.000','reverse scrolling within section stays open');
  assert.equal(root.dataset.paperWriting,'1.000','writing and signature reach completion');
  top=-3100;observers[1]([{isIntersecting:false}]);
  top=-1000;observers[1]([{isIntersecting:true}]);flush();
  assert.equal(root.dataset.paperCrumple,'0.000','returning from below preserves the open sheet');
  top=1100;observers[1]([{isIntersecting:false}]);
  assert.equal(root.dataset.paperCrumple,'1.000');assert.equal(root.dataset.paperWriting,'0.000');
  top=600;observers[1]([{isIntersecting:true}]);flush();
  assert.ok(Number(root.dataset.paperCrumple)>0,'fresh entrance resets after fully retreating above');
});
