import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
const source = file => readFile(new URL(`../src/${file}`, import.meta.url), 'utf8');

test('About corporate values replace the removed convictions section before FAQ', async () => {
  const sections = JSON.parse(await source('sections.json'));
  const files = sections.map(section => section.file);
  const index = files.indexOf('career-11-builder-values.html');
  assert.equal(files.filter(file => file === 'career-11-builder-values.html').length, 1);
  assert.equal(files.includes('career-02-ambition.html'), false);
  assert.equal(files[index - 1], 'career-06-letter.html');
  assert.equal(files.includes('career-03-how-we-work.html'), false);
  assert.equal(files[index + 1], '02-09-faq.html');
  assert.deepEqual(sections.filter(section => section.main || section.file === '03-site-footer.html').slice(-3).map(section => section.file), ['career-11-builder-values.html', '02-09-faq.html', '03-site-footer.html']);
  const html = await source('sections/career-11-builder-values.html');
  assert.match(html, /Our values/);
  const titles = [...html.matchAll(/<h3 class="value-title">([^<]+)<\/h3>/g)].map(match => match[1]);
  assert.deepEqual(titles, ['Customer love', 'Builder mindset', 'Seek truth', 'Whatever we tolerate becomes our culture', 'Better humans']);
  assert.equal((html.match(/<article\b/g) || []).length, 5);
  for (const [, asset] of html.matchAll(/src="([^"]+)"/g)) await access(new URL(`../public${asset}`, import.meta.url));
  assert.equal((html.match(/data-value-drawing=/g) || []).length, 5);
  assert.doesNotMatch(html, /data-values-art-pause|Pause artwork/);
  assert.doesNotMatch(html, /value-explanation|values-arrow/);
  assert.doesNotMatch(html, /id="ambition-track"|data-ambition-stack|data-auto-reel/);
  const ambition = await source('sections/career-02-ambition.html');
  assert.match(ambition, /The ambition behind the work/);
  assert.match(ambition, /Think Bigger/);
});
