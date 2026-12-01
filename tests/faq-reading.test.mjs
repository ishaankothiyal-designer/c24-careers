import test from 'node:test';
import assert from 'node:assert/strict';
import {activeFaqIndex, initializeFaq} from '../src/runtime/faq.js';

test('FAQ reading line advances and reverses through a stacked set', () => {
  assert.equal(activeFaqIndex([500,600,700],300),0);
  assert.equal(activeFaqIndex([-100,260,400],300),1);
  assert.equal(activeFaqIndex([-200,-100,240],300),2);
  assert.equal(activeFaqIndex([100,400,500],300),0);
});

test('FAQ scroll selection yields to an exclusive manual choice without collapsing the clicked answer', t => {
  const keys=['document','addEventListener','requestAnimationFrame','innerHeight'];
  const original=keys.map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]);
  t.after(()=>original.forEach(([key,value])=>value?Object.defineProperty(globalThis,key,value):delete globalThis[key]));
  const listeners={},frames=[];
  let tops=[100,400,500];
  const panels=[0,1,2].map(()=>({attrs:{},setAttribute(k,v){this.attrs[k]=v;}}));
  const buttons=panels.map((panel,index)=>({events:{},attrs:{'aria-controls':String(index),'aria-expanded':String(index===0)},getAttribute(k){return this.attrs[k];},setAttribute(k,v){this.attrs[k]=v;},addEventListener(k,v){this.events[k]=v;},getBoundingClientRect(){return {top:tops[index]};}}));
  const list={dataset:{},querySelectorAll:()=>buttons,getBoundingClientRect:()=>({top:100,bottom:1000})};
  Object.assign(globalThis,{document:{querySelectorAll:()=>[list],getElementById:id=>panels[Number(id)]},innerHeight:800,addEventListener:(key,handler)=>listeners[key]=handler,requestAnimationFrame:handler=>{frames.push(handler);return frames.length;}});
  initializeFaq();frames.shift()();
  tops=[-100,200,500];listeners.scroll();frames.shift()();
  assert.deepEqual(buttons.map(b=>b.attrs['aria-expanded']),['false','true','false']);
  assert.deepEqual(panels.map(p=>p.inert),[true,false,true]);
  buttons[2].events.click();
  assert.equal(list.dataset.mode,'manual');
  assert.deepEqual(buttons.map(b=>b.attrs['aria-expanded']),['false','false','true']);
  tops=[100,400,500];listeners.scroll();frames.shift()();
  assert.deepEqual(buttons.map(b=>b.attrs['aria-expanded']),['false','false','true']);
  buttons[2].events.click();
  assert.equal(buttons[2].attrs['aria-expanded'],'true');
  assert.equal(panels[2].attrs['aria-hidden'],'false');
});
