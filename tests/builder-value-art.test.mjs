import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeBuilderValues } from '../src/runtime/builder-values.js';

for(const withButton of [true,false])test(`value artwork lifecycle with ${withButton?'optional pause control':'no visible pause control'}`, () => {
  const keys = ['document','matchMedia','ResizeObserver','IntersectionObserver','requestAnimationFrame','cancelAnimationFrame','devicePixelRatio'];
  const originals = new Map(keys.map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  const target = () => ({events:new Map(),addEventListener(type,fn){this.events.set(type,fn);},removeEventListener(type){this.events.delete(type);}});
  const styles=()=>({values:{},setProperty(k,v){this.values[k]=v;},removeProperty(k){delete this.values[k];}});
  const element=()=>({style:styles(),attributes:{},children:[],hidden:false,setAttribute(k,v){this.attributes[k]=v;},append(...nodes){this.children.push(...nodes);},remove(){this.removed=true;}});
  const motion = Object.assign(target(), {matches:false});
  const label = {textContent:'Pause artwork'};
  const button = Object.assign(target(), {hidden:false,attributes:{},querySelector:()=>label,setAttribute(k,v){this.attributes[k]=v;}});
  let draws=0, next=0;
  const frames=new Map();
  const context = new Proxy({clearRect(){draws++;},createLinearGradient:()=>({addColorStop(){}})}, {get:(obj,key)=>obj[key] || (()=>{})});
  const canvas={getContext:()=>context,getBoundingClientRect:()=>({left:0,top:0,width:350,height:220})};
  const classes=new Set();
  const host = Object.assign(target(),element(), {dataset:{valueDrawing:'doppler'},classList:{toggle(k,on){on?classes.add(k):classes.delete(k);},remove(k){classes.delete(k);}},querySelector:()=>canvas,getBoundingClientRect:()=>({left:0,top:0,width:350,height:220})});
  const section={querySelector:()=>withButton?button:null};
  const track={dataset:{},hasAttribute:()=>true,closest:()=>section,querySelectorAll:()=>[host]};
  let resize, visibility, disconnected=0;
  Object.assign(globalThis, {
    document:Object.assign(target(),{hidden:false,createElement:element,documentElement:{hasAttribute:()=>true}}),
    matchMedia:()=>motion, devicePixelRatio:1,
    ResizeObserver:class {constructor(fn){resize=fn;}observe(){}disconnect(){disconnected++;}},
    IntersectionObserver:class {constructor(fn){visibility=fn;}observe(){}disconnect(){disconnected++;}},
    requestAnimationFrame:fn=>{frames.set(++next,fn);return next;},
    cancelAnimationFrame:id=>frames.delete(id)
  });
  try {
    const dispose=initializeBuilderValues({querySelector:()=>track});
    resize([{target:host,contentRect:{width:350,height:220}}]);
    assert.ok(draws>0,'initial artwork is drawn');
    visibility([{target:host,isIntersecting:true}]);
    assert.equal(frames.size,1,'editorial theme permits animation');
    const cursor=host.children[0],tag=cursor.children[1];
    assert.equal(tag.textContent,'Let your care ripple');
    assert.match(cursor.children[0].innerHTML,/viewBox="0 0 24 22"/,'Customer love uses the Forward heart cursor');
    host.events.get('pointerenter')({clientX:100,clientY:100});
    host.events.get('pointermove')({clientX:130,clientY:110});
    assert.ok(classes.has('is-value-hovered'));
    const [id,frame]=frames.entries().next().value;frames.delete(id);const before=draws;frame(performance.now()+16);
    assert.ok(draws>before,'drawings advance every frame without the former 32ms throttle');
    assert.match(cursor.style.transform,/translate\(110.5px,103.5px\)/,'cursor follows with Forward easing');
    assert.equal(tag.style.values['--value-tag-rotation'],'-6.30deg');
    host.events.get('pointerleave')();assert.ok(!classes.has('is-value-hovered'));
    if(withButton){
    button.events.get('click')();
    assert.equal(frames.size,0);assert.equal(button.attributes['aria-pressed'],'true');assert.equal(label.textContent,'Play artwork');assert.equal(cursor.hidden,true);
    button.events.get('click')();
    assert.equal(frames.size,1);assert.equal(button.attributes['aria-pressed'],'false');
    }
    motion.matches=true;motion.events.get('change')();
    assert.equal(frames.size,0);if(withButton)assert.equal(button.hidden,true);
    motion.matches=false;motion.events.get('change')();
    assert.equal(frames.size,1);if(withButton)assert.equal(button.hidden,false);
    document.hidden=true;document.events.get('visibilitychange')();assert.equal(frames.size,0);
    document.hidden=false;document.events.get('visibilitychange')();assert.equal(frames.size,1);
    visibility([{target:host,isIntersecting:false}]);assert.equal(frames.size,0);
    dispose();
    assert.equal(cursor.removed,true,'generated cursor is removed on disposal');
    assert.equal(disconnected,2);assert.equal(host.events.size,0);assert.equal(button.events.size,0);
    assert.equal(motion.events.size,0);assert.equal(document.events.size,0);assert.equal(track.dataset.valuesWired,undefined);
  } finally {
    for(const [key,descriptor] of originals) {
      if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];
    }
  }
});
