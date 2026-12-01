import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { builderDetailPage } from '../src/builder-detail.js';

test('manual carousel uses the twelve approved Careers projects with clickable cards',async()=>{
  const html=await readFile(new URL('../src/sections/career-01-invitation.html',import.meta.url),'utf8');
  assert.doesNotMatch(html,/Builders building|id="builder-title"/);
  const roster=['manvi-mehrotra','nishant-arora','saumy-omar','ayush-gupta','vishal-thakur','anshul-sharma','ayush-upadhyay','priyanshu-jha','gaurav-saxena','nikhil-meena','shyamal-anand','suraj-hatwal'];
  assert.deepEqual([...html.matchAll(/data-builder-href="\/builders\/([^/]+)\/"/g)].map(m=>m[1]),roster);
  assert.equal((html.match(/aria-haspopup="dialog"/g)||[]).length,12);
  for(const [,path] of html.matchAll(/src="([^" ]+)"/g))await readFile(new URL(`../public${path}`,import.meta.url));
  assert.match(html,/Previous builder story/);assert.match(html,/Next builder story/);assert.doesNotMatch(html,/data-forward-pause/);
  assert.match(html,/chevron-left-small-outline/);assert.match(html,/chevron-small-right-outline/);
  assert.doesNotMatch(html,/People who stayed|Harshal Puri|forward-builders\/b/);
});

test('Ishaan has a linked story grounded in shared skills and the team prototype',()=>{
  const page=builderDetailPage('/builders/ishaan-kothiyal/','','');
  assert.match(page.title,/Ishaan Kothiyal/);
  assert.match(page.html,/ten design-system skill/);
  assert.match(page.html,/early prototype/);
  assert.doesNotMatch(page.html,/@cars24\.com|U08QJHNGJ4A/);
});

test('project navigation has previous and next neighbors without wrapping at either end',async()=>{
  const stories=JSON.parse(await readFile(new URL('../src/builder-stories.json',import.meta.url),'utf8'));
  for(let i=0;i<stories.length;i++){
    const page=builderDetailPage(`/builders/${stories[i].slug}/`,'','');
    const nav=page.html.match(/<nav class="builder-story-next"[\s\S]*?<\/nav>/)[0];
    assert.equal((nav.match(/<a\b/g)||[]).length,(i>0?1:0)+(i<stories.length-1?1:0));
    if(i>0)assert.ok(nav.includes(`href="/builders/${stories[i-1].slug}/" rel="prev"`));
    if(i<stories.length-1)assert.ok(nav.includes(`href="/builders/${stories[i+1].slug}/" rel="next"`));
    assert.doesNotMatch(nav,/All builders|>Previous builder:|>Next builder:/);
    for(const link of nav.matchAll(/<a[^>]+>([^<]+)<\/a>/g)){assert.ok(stories.some(story=>story.name===link[1]));}
    assert.match(page.html,/<ol class="solution__list">/);
    assert.doesNotMatch(page.html,/class="solution__cards"/);
    assert.doesNotMatch(page.html,/<span class="label[^\"]*">The (?:challenge|work|outcome)<\/span>/);
  }
});
