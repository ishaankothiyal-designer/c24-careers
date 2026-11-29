import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
const source = file => readFile(new URL(`../src/${file}`, import.meta.url), 'utf8');

test('company uses About hero media while preserving Careers company copy and page heading hierarchy', async () => {
 const html = await source('sections/career-00-company.html');
 assert.match(html, /id="company" class="about-company-hero"/);
 assert.match(html, /<h2[^>]+id="company-title"[^>]*>The company<br>you’ll help build<\/h2>/);
 assert.doesNotMatch(html, /<h1|Build what matters|company-overview__box|id="hero-video"/);
 for(const copy of ['Cars24 builds technology for buying, selling and owning cars. LOANS24, CarInfo, VehicleInfo and Team-BHP are part of the wider ecosystem.', 'Our next ambition is to build a global consumer AI company from India.']) assert.ok(html.includes(copy));
 assert.match(html, /href="https:\/\/www.cars24.com\/about-us\/" target="_blank" rel="noopener noreferrer"/);
 assert.match(html, /id="company-hero-video" muted loop playsinline preload="none"/);
 assert.match(html, /class="hero-clouds"/);assert.match(html, /class="hero-car-shine"/);
 const files = new Set([...html.matchAll(/(?:src|srcset|data-src)="(\/[^" ]+)"/g)].map(match=>match[1]));
 assert.equal(files.size,4);
 for(const file of files)await access(new URL(`../public${file}`,import.meta.url));
 const originalHero=await source('sections/02-00-hero.html');
 assert.match(originalHero, /<h1/);assert.doesNotMatch(originalHero, /company-hero-video|hero-gestures10/);
});
