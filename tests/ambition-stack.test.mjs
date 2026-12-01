import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {initializeAmbitionStack,initializeAmbitionCarousel,shouldPauseAmbitionForNetwork} from '../src/runtime/ambition-stack.js';

test('connection changes pause and resume visible animations without a user control',async t=>{
  const {cards,observers}=environment(t);
  const events=new Map();
  navigator.connection={effectiveType:'4g',downlink:10,saveData:false,addEventListener(k,v){events.set(k,v);},removeEventListener(k){events.delete(k);}};
  const figures=[];
  const cleanup=initializeAmbitionStack({loadFigures:async()=>({createAmbitionFigure(){const figure={update(v){this.play=v.play;},destroy(){}};figures.push(figure);return figure;}})});
  observers[0].callback([{target:cards[0],isIntersecting:true}]);
  observers[1].callback([{isIntersecting:true}]);await new Promise(done=>setImmediate(done));
  assert.equal(figures[0].play,true);
  navigator.connection.effectiveType='3g';events.get('change')();
  assert.equal(figures[0].play,false);
  navigator.connection.effectiveType='4g';navigator.connection.downlink=.5;events.get('change')();
  assert.equal(figures[0].play,false);
  navigator.connection.downlink=10;events.get('change')();
  assert.equal(figures[0].play,true);
  navigator.connection.saveData=true;events.get('change')();assert.equal(figures[0].play,false);
  navigator.connection.saveData=false;navigator.onLine=false;events.get('change')();assert.equal(figures[0].play,false);
  navigator.onLine=true;events.get('change')();assert.equal(figures[0].play,true);
  assert.equal(figures[1].play,false,'offscreen cards must stay paused after recovery');
  cleanup();assert.equal(events.size,0);
});

test('network hints distinguish slow, offline and unknown connections',()=>{
  assert.equal(shouldPauseAmbitionForNetwork({}),false);
  for(const effectiveType of ['slow-2g','2g','3g'])assert.equal(shouldPauseAmbitionForNetwork({connection:{effectiveType}}),true);
  assert.equal(shouldPauseAmbitionForNetwork({connection:{effectiveType:'4g',downlink:10}}),false);
  assert.equal(shouldPauseAmbitionForNetwork({onLine:false}),true);
  assert.equal(shouldPauseAmbitionForNetwork({connection:{saveData:true}}),true);
});

test('the original query selects the preserved SVG renderer',async t=>{
  const before=Object.getOwnPropertyDescriptor(globalThis,'location');
  t.after(()=>{if(before)Object.defineProperty(globalThis,'location',before);else delete globalThis.location;});
  Object.defineProperty(globalThis,'location',{configurable:true,value:{search:'?ambition-art=original'}});
  const {root,cards,observers}=environment(t);let selected;
  const labels=[];
  cards.forEach((card,index)=>{card.querySelector=()=>({dataset:{originalLabel:'Original '+index},setAttribute(key,value){if(key==='aria-label')labels[index]=value;}});});
  const cleanup=initializeAmbitionStack({loadFigures:async version=>{selected=version;return {createAmbitionFigure(){return null;}};}});
  observers[1].callback([{isIntersecting:true}]);await new Promise(done=>setImmediate(done));
  assert.equal(selected,'original');
  assert.equal(root.dataset.illustrationVersion,'original');
  assert.deepEqual(labels,cards.map((_,index)=>'Original '+index));
  cleanup();
});


test('cards retain the five stakeholder anchors beneath decorative art, with copy outside card silhouettes',async()=>{
  const html=await readFile(new URL('../src/sections/career-02-ambition.html',import.meta.url),'utf8');
  assert.equal((html.match(/<li\b/g)||[]).length,5);
  for(const [card] of html.matchAll(/<article\b[\s\S]*?<\/article>/g)){
    assert.equal((card.match(/data-hairline-figure=/g)||[]).length,1);
    assert.match(card,/class="ambition-stack__visual"[^>]+aria-hidden="true"/);
    const artwork=card.match(/<img class="ambition-sticker-art" src="([^"]+)" alt=""/);
    assert.ok(artwork,'illustration is decorative; the card message remains accessible text');
    await readFile(new URL(`../public${artwork[1]}`,import.meta.url));
    assert.doesNotMatch(card,/aria-label="(?:A bold arrow|A ten-times|A loop|A numbered ticket|A compass star)/);
    assert.ok(card.indexOf('ambition-stack__visual')<card.indexOf('conviction-heading'));
    assert.ok(card.indexOf('conviction-heading')<card.indexOf('ambition-stack__copy'));
    assert.doesNotMatch(card,/sticker-silhouette/);
    assert.doesNotMatch(card,/CARS24 · BUILDERS/);
    assert.doesNotMatch(card,/ambition-stack__rail/);
  }
  assert.deepEqual([...html.matchAll(/data-hairline-figure="([^"]+)"/g)].map(match=>match[1]),['vault','cursor-tab','funnel','slow','elevator']);
  assert.doesNotMatch(html,/<header|ambition-stack__intro/);
  assert.ok(html.includes('consumer AI company'));
  assert.ok(html.includes('from India'));
  assert.doesNotMatch(html,/by 2028|ambition__destination|10×|10yrs|100 founders|sticker-caption/);
  const headings=[...html.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)].map(match=>match[1]);
  assert.deepEqual(headings,['Think Bigger','Learn by Building','Make it Count','Opportunity is Not a Prerequisite','Build Here, Take it Everywhere']);
});


function environment(t) {
  const keys=['document','navigator','matchMedia','IntersectionObserver'];
  const originals=keys.map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]);
  t.after(()=>{for(const [key,value] of originals){if(value)Object.defineProperty(globalThis,key,value);else delete globalThis[key];}});
  const cards=Array.from({length:5},()=>({dataset:{},style:{removeProperty(){}},querySelector:()=>({})}));
  const root={dataset:{},querySelectorAll:()=>cards};
  const events=new Map(),observers=[];
  const motion={matches:false,addEventListener(type,callback){this.change=callback;},removeEventListener(){}};
  const doc={hidden:false,querySelectorAll:()=>[root],addEventListener(type,callback){events.set(type,callback);},removeEventListener(type){events.delete(type);}};
  const globals={document:doc,navigator:{hardwareConcurrency:8,deviceMemory:8},matchMedia:query=>query==='(prefers-reduced-motion: reduce)'?motion:{matches:false,addEventListener(){},removeEventListener(){}},IntersectionObserver:class{constructor(callback){this.callback=callback;observers.push(this);}observe(){}disconnect(){this.disconnected=true;}}};
  for(const [key,value] of Object.entries(globals))Object.defineProperty(globalThis,key,{configurable:true,writable:true,value});
  return {root,cards,events,observers,motion,doc};
}

test('illustrations load near the section, play only visible figures, and release resources',async t=>{
  const {root,cards,events,observers,motion,doc}=environment(t);
  const created=[];let loads=0;
  const cleanup=initializeAmbitionStack({loadFigures:async()=>{
    loads++;
    return {createAmbitionFigure(host,options){
      const figure={options,destroyed:false,update(options){this.options=options;},destroy(){this.destroyed=true;}};
      created.push(figure);return figure;
    }};
  }});
  assert.equal(loads,0,'the library must not load with the opening page');
  assert.equal(root.dataset.illustrationVersion,'generated');
  observers[0].callback([{target:cards[0],isIntersecting:true},{target:cards[1],isIntersecting:false}]);
  observers[1].callback([{isIntersecting:true}]);
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(loads,1);assert.equal(created.length,5);
  assert.equal(cards[0].dataset.revealed,'true');
  assert.equal(cards[1].dataset.revealed,undefined);
  assert.equal(created[0].options.play,true);assert.equal(created[1].options.play,false);
  doc.hidden=true;events.get('visibilitychange')();assert.equal(created[0].options.play,false);
  doc.hidden=false;events.get('visibilitychange')();assert.equal(created[0].options.play,true);
  motion.matches=true;motion.change();assert.equal(created[0].options.play,false);
  motion.matches=false;motion.change();assert.equal(created[0].options.play,true);
  observers[0].callback([{target:cards[0],isIntersecting:false}]);assert.equal(created[0].options.play,false);
  assert.equal(cards[0].dataset.revealed,'true','scrolling past must not hide a revealed card');
  cleanup();
  assert.ok(created.every(figure=>figure.destroyed));
  assert.ok(observers.every(observer=>observer.disconnected));
  assert.equal(events.size,0);
});

test('a lazy illustration response cannot mount after the section is disposed',async t=>{
  const {observers}=environment(t);
  let resolve,created=0;
  const cleanup=initializeAmbitionStack({loadFigures:()=>new Promise(done=>{resolve=done;})});
  observers[1].callback([{isIntersecting:true}]);
  await Promise.resolve();
  cleanup();
  resolve({createAmbitionFigure(){created++;}});
  await new Promise(done=>setImmediate(done));
  assert.equal(created,0);
});

test('constrained devices retain the figures without autoplay',async t=>{
  const {cards,observers}=environment(t);
  navigator.hardwareConcurrency=2;
  const options=[];
  initializeAmbitionStack({loadFigures:async()=>({createAmbitionFigure(){return {update(value){options.push(value);},destroy(){}};}})});
  observers[0].callback([{target:cards[0],isIntersecting:true}]);
  observers[1].callback([{isIntersecting:true}]);
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(options.length,5);
  assert.ok(options.every(value=>value.play===false));
});


test('manual carousel navigates cards, honors boundaries and reduced motion, and releases listeners',t=>{
  const original=globalThis.ResizeObserver;
  t.after(()=>{if(original)globalThis.ResizeObserver=original;else delete globalThis.ResizeObserver;});
  let resize,disconnected=false;
  globalThis.ResizeObserver=class{constructor(fn){resize=fn;}observe(){}disconnect(){disconnected=true;}};
  const element=()=>({events:new Map(),addEventListener(type,fn){this.events.set(type,fn);},removeEventListener(type){this.events.delete(type);}});
  const previous=element(),next=element(),list=Object.assign(element(),{
    scrollLeft:0,clientWidth:640,scrollWidth:1520,
    children:[0,384,768,1152].map(offsetLeft=>({offsetLeft:offsetLeft+32})),
    scrollTo(options){this.last=options;this.scrollLeft=Math.max(0,Math.min(880,options.left));this.events.get('scroll')();},
  });
  const root={querySelector:selector=>({'.ambition-stack__list':list,'[data-ambition-previous]':previous,'[data-ambition-next]':next})[selector]};
  const motion={matches:false};
  const cleanup=initializeAmbitionCarousel(root,{motion});
  assert.equal(previous.disabled,true);assert.equal(next.disabled,false);
  next.events.get('click')();assert.equal(list.scrollLeft,384);assert.equal(list.last.behavior,'smooth');
  assert.equal(previous.disabled,false);
  motion.matches=true;
  let prevented=false;
  list.events.get('keydown')({key:'ArrowRight',target:list,preventDefault(){prevented=true;}});
  assert.equal(prevented,true);assert.equal(list.scrollLeft,768);assert.equal(list.last.behavior,'instant');
  next.events.get('click')();assert.equal(next.disabled,true);assert.equal(list.scrollLeft,880);assert.equal(list.last.left,880);
  previous.events.get('click')();assert.equal(list.scrollLeft,768);
  list.events.get('keydown')({key:'End',target:list,preventDefault(){}});assert.equal(list.scrollLeft,880);
  list.events.get('keydown')({key:'Home',target:list,preventDefault(){}});assert.equal(list.scrollLeft,0);
  const lastTarget=list.last;
  list.events.get('keydown')({key:'ArrowRight',target:{},preventDefault(){assert.fail('descendant keys must remain available');}});
  list.events.get('keydown')({key:'ArrowDown',target:list,preventDefault(){assert.fail('vertical keys must scroll normally');}});
  assert.equal(list.last,lastTarget);
  list.clientWidth=1520;list.scrollLeft=0;resize();assert.equal(previous.disabled,true);assert.equal(next.disabled,true);
  cleanup();assert.equal(disconnected,true);
  assert.equal(previous.events.size+next.events.size+list.events.size,0);
});

test('whole-card stickers remain static without loading movies or requiring a pause control',async t=>{
  const {root,observers,motion}=environment(t);
  root.hasAttribute=name=>name==='data-sticker-cards';
  root.querySelector=()=>null;
  let loads=0;
  const cleanup=initializeAmbitionStack({loadFigures:async()=>{loads++;return {createAmbitionFigure(){}};}});
  assert.equal(root.dataset.illustrationVersion,'stickers');
  observers[1].callback([{isIntersecting:true}]);await new Promise(done=>setImmediate(done));
  assert.equal(loads,0);assert.equal(root.dataset.artStatic,'true');
  motion.matches=true;motion.change();assert.equal(root.dataset.artStatic,'true');
  motion.matches=false;motion.change();assert.equal(root.dataset.artStatic,'true');
  cleanup();
});
