import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { initializeProblemFilters } from '../src/runtime/problem-filters.js';
const read = name => readFile(new URL(`../src/${name}`, import.meta.url),'utf8');

test('landing story leads with AI builders and roles, closing with working principles and values',async()=>{
  const sections=JSON.parse(await read('sections.json')).map(s=>s.file);
  const story=['02-00-hero.html','career-01-invitation.html','career-02-problems.html','career-00-company.html','career-04-support.html','career-05-life.html','career-06-letter.html','career-11-builder-values.html','02-09-faq.html'];
  const positions=story.map(s=>sections.indexOf(s));
  assert.ok(positions.every((p,i)=>p>=0&&(!i||p>positions[i-1])));
  for(const removed of ['career-03-how-we-work.html','career-07-ai-progress.html','career-03-beliefs.html','career-08-roles.html','career-09-hiring.html','career-07-exchange.html'])assert.ok(!sections.includes(removed));
  const support=await read('sections/career-04-support.html');
  assert.equal((support.match(/class="support-benefit"/g)||[]).length,6);
  for(const name of ['Own a piece of Forward','Compassionate Policy','Future Fund','Fitness &amp; Wellness','Flexible Hours','Mission Elevate'])assert.ok(support.includes(`<h3>${name}</h3>`));
});

test('homepage role carousel loads live roles without shipping invented briefs', async () => {
  const html = await read('sections/career-02-problems.html');
  assert.match(html, /data-live-jobs="carousel"/);
  assert.match(html, /data-job-results/);
  assert.match(html, /data-job-retry/);
  assert.doesNotMatch(html, /preview-problem|illustrative|<article/);
});

test('native carousels leave vertical wheel input with the page scroll controller',async()=>{
  for (const [file,id] of [['career-02-problems.html','problem-track']]) {
    const html=await read(`sections/${file}`);
    const track=html.match(new RegExp(`<div\\b[^>]*id="${id}"[^>]*>`))?.[0];
    assert.ok(track, id);
    assert.match(track,/\bdata-lenis-prevent-horizontal\b/);
    assert.doesNotMatch(track,/\bdata-lenis-prevent(?:-wheel|-vertical)?(?=[\s>])/);
  }
});

test('craft selection filters visible problems, updates its announcement and resets to all',t=>{
  const previousDocument=Object.getOwnPropertyDescriptor(globalThis,'document');
  const previousWindow=Object.getOwnPropertyDescriptor(globalThis,'window');
  t.after(()=>{for(const [key,previous] of [['document',previousDocument],['window',previousWindow]])previous?Object.defineProperty(globalThis,key,previous):delete globalThis[key];});
  const buttons=['All','AI','Design'].map(craft=>({dataset:{problemFilter:craft},setAttribute(key,value){this[key]=value;},addEventListener(name,handler){this[name]=handler;}}));
  const cards=['AI','Design'].map(craft=>({dataset:{problemCraft:craft},hidden:false}));
  const status={};const root={dataset:{},querySelectorAll:selector=>selector==='[data-problem-filter]'?buttons:cards,querySelector:selector=>selector==='[role="status"]'?status:null};
  globalThis.document={querySelector:()=>root};globalThis.window={dispatchEvent(){}};
  initializeProblemFilters();buttons[2].click();
  assert.deepEqual(cards.map(c=>c.hidden),[true,false]);assert.equal(status.textContent,'1 problem · Design');assert.equal(buttons[2]['aria-pressed'],'true');
  buttons[0].click();assert.ok(cards.every(c=>!c.hidden));assert.equal(status.textContent,'2 problems · All crafts');assert.equal(buttons[2]['aria-pressed'],'false');
});

test('continuous depth stays symmetric, sharp at center and progressively softer outside',async()=>{
  const {depthAppearance}=await import('../src/runtime/depth-carousel.js');
  const center=depthAppearance(0,500);
  assert.equal(center.scale,1);assert.equal(center.blur,0);assert.equal(center.elevation,1);
  let previous=center;
  for(let distance=.01;distance<=3.5;distance+=.01){
    const right=depthAppearance(distance,500),left=depthAppearance(-distance,500);
    assert.equal(right.scale,left.scale);assert.equal(right.blur,left.blur);assert.equal(right.shift,-left.shift);
    assert.ok(right.blur>=previous.blur);assert.ok(right.scale<=previous.scale);assert.ok(right.elevation<=previous.elevation);
    assert.ok(Math.abs(right.scale-previous.scale)<.002);assert.ok(Math.abs(right.blur-previous.blur)<.2);
    previous=right;
  }
  assert.ok(depthAppearance(3,500).blur>15);assert.ok(depthAppearance(1,500).blur<3);
});


test('landing carousel controls follow their tracks in document and keyboard order',async()=>{
  for(const [file,track] of [['career-01-invitation.html','builder-viewport'],['career-02-problems.html','problem-track']]){
    const html=await read(`sections/${file}`);
    assert.ok(html.indexOf('landing-carousel__toolbar')>html.indexOf(`id="${track}"`),file);
    assert.match(html,new RegExp(`aria-controls="${track}"`));
  }
});


test('variable image widths interpolate depth by adjacent centers rather than a fixed pitch',async()=>{
  const {fractionalDepthIndex}=await import('../src/runtime/depth-carousel.js');
  const positions=[0,340,570,900];
  assert.equal(fractionalDepthIndex(positions,0),0);
  assert.equal(fractionalDepthIndex(positions,170),.5);
  assert.equal(fractionalDepthIndex(positions,340),1);
  assert.equal(fractionalDepthIndex(positions,455),1.5);
  assert.equal(fractionalDepthIndex(positions,735),2.5);
  assert.equal(fractionalDepthIndex(positions,999),3);
  assert.equal(fractionalDepthIndex([],30),0);
});
