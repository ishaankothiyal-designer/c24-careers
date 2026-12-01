import test from 'node:test';
import assert from 'node:assert/strict';
import {initializePageScrollMotion} from '../src/runtime/page-scroll-motion.js';

function fixture(t,{reduce=false}={}){
  const saved=['IntersectionObserver','MutationObserver'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]);
  t.after(()=>saved.forEach(([key,value])=>value?Object.defineProperty(globalThis,key,value):delete globalThis[key]));
  const eventTarget=()=>({events:new Map(),addEventListener(name,fn){this.events.set(name,fn);},removeEventListener(name){this.events.delete(name);}});
  const element=tag=>{
    const properties=new Map();
    return {tagName:tag,isConnected:true,children:[],style:{getPropertyValue:key=>properties.get(key)||'',getPropertyPriority:()=>'',setProperty:(key,value)=>properties.set(key,value),removeProperty:key=>properties.delete(key)},contains(target){return this.children.includes(target);},matches:()=>false,querySelectorAll(){return this.children;}};
  };
  const header=element('HEADER'),heading=element('H2'),body=element('DIV'),track=element('DIV');
  header.style.setProperty('box-shadow','none');
  const root=Object.assign(eventTarget(),{hidden:false,querySelector:selector=>selector==='#Navbar-V2'?header:track,querySelectorAll:()=>[heading,body]});
  const motion=Object.assign(eventTarget(),{matches:reduce});
  const viewport=Object.assign(eventTarget(),{scrollY:0,matchMedia:()=>motion,requestAnimationFrame:fn=>{viewport.pending=fn;return 1;},cancelAnimationFrame:()=>{viewport.pending=null;}});
  let intersection,mutation;const observed=new Set();
  globalThis.IntersectionObserver=class{constructor(fn){intersection=fn;}observe(el){observed.add(el);}unobserve(el){observed.delete(el);}disconnect(){observed.clear();}};
  globalThis.MutationObserver=class{constructor(fn){mutation=fn;}observe(){}disconnect(){this.disconnected=true;}};
  const animations=[];
  const tween=()=>({pauses:0,resumes:0,kills:0,pause(){this.pauses++;},resume(){this.resumes++;},kill(){this.kills++;}});
  const gsap={fromTo(element,from,to){const value=Object.assign(tween(),{element,from,to,kind:'reveal'});animations.push(value);return value;},to(element,to){const value=Object.assign(tween(),{element,to,kind:'shadow'});animations.push(value);return value;},set(element,to){animations.push({element,to,kind:'set'});}};
  const dispose=initializePageScrollMotion(root,{animation:gsap,viewport});
  return {root,header,heading,body,track,motion,viewport,animations,observed,dispose,element,intersect:entries=>intersection(entries),mutate:records=>mutation(records)};
}

test('reveals inner content once, pauses offscreen/hidden, completes on focus and restores styles',t=>{
  const f=fixture(t);
  assert.equal(f.animations.filter(x=>x.kind==='reveal').length,1,'only header enters immediately');
  f.intersect([{target:f.heading,isIntersecting:true},{target:f.body,isIntersecting:true}]);
  const reveal=f.animations.find(x=>x.element===f.heading);
  assert.equal(reveal.from.y,12);assert.equal(reveal.from.opacity,.85);
  f.intersect([{target:f.heading,isIntersecting:false}]);assert.equal(reveal.pauses,1);
  f.intersect([{target:f.heading,isIntersecting:true}]);assert.equal(reveal.resumes,1);
  f.root.hidden=true;f.root.events.get('visibilitychange')();assert.equal(reveal.pauses,2);
  f.root.hidden=false;f.root.events.get('visibilitychange')();assert.equal(reveal.resumes,2);
  const link={};f.body.children.push(link);f.root.events.get('focusin')({target:link});
  const bodyReveal=f.animations.find(x=>x.element===f.body);
  assert.equal(bodyReveal.kills,1);assert.equal(f.observed.has(f.body),false,'focused reading finishes immediately');
  reveal.to.onComplete();f.intersect([{target:f.heading,isIntersecting:true}]);
  assert.equal(f.animations.filter(x=>x.element===f.heading).length,1,'completed heading does not repeat');
  f.viewport.scrollY=30;f.viewport.events.get('scroll')();f.viewport.pending();
  assert.match(f.animations.at(-1).to.boxShadow,/0.07/);
  f.dispose();assert.equal(f.observed.size,0);assert.equal(f.root.events.size,0);assert.equal(f.viewport.events.size,0);assert.equal(f.motion.events.size,0);
  assert.equal(f.header.style.getPropertyValue('box-shadow'),'none');
});

test('dynamic roles reveal without touching card roots and reduced motion finishes active motion',t=>{
  const f=fixture(t),role=f.element('ARTICLE'),title=f.element('H3');role.nodeType=1;role.children=[title];
  f.mutate([{addedNodes:[role]}]);assert.ok(f.observed.has(title));assert.ok(!f.observed.has(role));
  f.intersect([{target:title,isIntersecting:true}]);
  const reveal=f.animations.find(x=>x.element===title);assert.equal(reveal.from.y,10);assert.ok(reveal.from.opacity>0);
  f.motion.matches=true;f.motion.events.get('change')();assert.equal(reveal.kills,1);
  const count=f.animations.filter(x=>x.kind==='reveal').length;
  f.intersect([{target:f.heading,isIntersecting:true}]);
  assert.equal(f.animations.filter(x=>x.kind==='reveal').length,count,'reduced motion never starts a reveal');
  f.dispose();
});
