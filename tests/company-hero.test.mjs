import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
const source = file => readFile(new URL(`../src/${file}`, import.meta.url), 'utf8');

test('company section preserves Careers hierarchy and removes annotated copy with all eight Forward companies', async () => {
 const html = await source('sections/career-00-company.html');
 assert.match(html, /id="company" class="company-section"/);
 assert.match(html, /<h2[^>]+id="company-title"[^>]*>The Ecosystem<\/h2>/);
 assert.doesNotMatch(html, /<h1|company-hero-video/);
 assert.doesNotMatch(html, /company-section__intro|Our next ambition/);
 assert.doesNotMatch(html, /company-section__about|Explore Forward/);
 const companies = ['cars24','loans24','insure24','carinfo','vehicleinfo','teambhp','crashfree','deployment'];
 assert.equal([...html.matchAll(/class="company-card"/g)].length, companies.length);
 for (const key of companies) {
  assert.ok(html.includes(`data-company-open="${key}"`));
  assert.ok(html.includes(`id="company-detail-${key}"`));
 }
 const files = new Set([...html.matchAll(/src="(\/[^" ]+)"/g)].map(match=>match[1]));
 assert.equal(files.size,21);
 for(const file of files) await access(new URL(`../public${file}`,import.meta.url));
 assert.match(html, /<dialog[^>]*aria-labelledby="company-dialog-title"/);
 assert.doesNotMatch(html, /company-ticker|data-company-ticker-pause/);
});
