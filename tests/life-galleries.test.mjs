import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {lifeGalleries,lifeGallery} from '../src/life-galleries.js';
import {lifeStoryHtml} from '../src/runtime/life-galleries.js';

test('three Life choices each select their own nonempty story collection',async()=>{
  const html=await readFile(new URL('../src/sections/career-05-life.html',import.meta.url),'utf8');
  const ids=[...html.matchAll(/data-life-gallery="([^"]+)"/g)].map(match=>match[1]);
  assert.deepEqual(ids,['thriving','wellbeing','inclusion']);
  assert.doesNotMatch(html,/challenge__text|data-life-carousel|life-track/);
  for(const id of ids){
    const gallery=lifeGallery(id);assert.ok(gallery.stories.length);
    assert.equal(new Set(gallery.stories.map(story=>story.id)).size,gallery.stories.length);
  }
  assert.equal(lifeGallery('missing'),undefined);
});

test('gallery photography exists and retains source dimensions and truthful captions',async()=>{
  for(const gallery of lifeGalleries)for(const story of gallery.stories){
    const html=lifeStoryHtml(story);
    assert.match(html,/id="life-story-title"/);
    if(story.src){
      await access(new URL(`../public${story.src}`,import.meta.url));
      assert.ok(story.width>0&&story.height>0);
      assert.ok(story.alt);assert.match(html,/data-life-image-retry/);
      assert.match(html,/This image couldn’t load/);
      assert.doesNotMatch(html,/This photo couldn’t load/);
    }
  }
  const running=lifeGallery('wellbeing').stories.find(story=>story.id==='running');
  assert.equal(running.date,'September 2025');
  assert.doesNotMatch(running.caption,/Run Circle/);
  assert.ok(lifeGallery('thriving').stories.find(story=>story.id==='ubuntu').caption.includes('families'));
});

test('Thriving presentation omits dates while preserving source dates and other galleries',()=>{
  for(const story of lifeGallery('thriving').stories){
    assert.ok(story.date);
    assert.doesNotMatch(lifeStoryHtml(story,{showDate:false}),/life-story__date/);
  }
  const running=lifeGallery('wellbeing').stories.find(story=>story.id==='running');
  assert.match(lifeStoryHtml(running),/September 2025/);
});

test('inclusion labels its generated illustration and keeps the supported maternity story without invented policies',()=>{
  const gallery=lifeGallery('inclusion');
  assert.equal(gallery.title,'Diversity, Inclusivity & Equity');
  assert.equal(gallery.stories.length,1);
  const html=lifeStoryHtml(gallery.stories[0]);
  assert.match(html,/CareHer/);assert.match(html,/maternity/);
  assert.match(html,/AI-generated editorial image/);
  assert.match(html,/Illustrative image · AI-generated/);
  assert.doesNotMatch(html,/paternity leave|LGBTQIA\+/);
  assert.match(html,/current policy, eligibility/);
});


test('the inclusion button exposes its visible illustration disclosure as its accessible description',async()=>{
  const html=await readFile(new URL('../src/sections/career-05-life.html',import.meta.url),'utf8');
  const button=html.match(/<button\b[^>]*data-life-gallery="inclusion"[^>]*>/)?.[0];
  const describedBy=button?.match(/aria-describedby="([^"]+)"/)?.[1];
  assert.match(button,/aria-label="Explore Inclusion: Diversity, Inclusivity and Equity"/,'accessible name preserves the visible action and full pillar title');
  assert.ok(describedBy,'a named button must also expose the illustration disclosure');
  const disclosures=[...html.matchAll(new RegExp(`id="${describedBy}"[^>]*>([^<]+)<`,'g'))];
  assert.equal(disclosures.length,1,'the accessible description resolves uniquely');
  assert.equal(disclosures[0][1],'Illustrative image');
});
