import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {parseStrataPaths,perturbStrataPoint} from '../src/runtime/hero-strata-field.js';

test('hero field retains the original SVG rest-shape geometry',async()=>{
  const source=await readFile(new URL('../public/img/hero/strata-lines.svg',import.meta.url),'utf8');
  const field=parseStrataPaths(source);
  assert.equal(field.width,1600);assert.equal(field.height,640);
  assert.ok(field.paths.length>30);assert.ok(field.paths.every(path=>path.length>100));
  assert.deepEqual(field.paths[0][0],[-20,7.89]);
});

test('strata response remains local and radius/entropy change its footprint and amplitude',()=>{
  const pointer={x:100,y:100};
  assert.deepEqual(perturbStrataPoint(100,161,pointer),[100,161],'outside60px radius unchanged');
  assert.deepEqual(perturbStrataPoint(100,130,pointer,{strength:0}),[100,130],'rest/reduced-motion state unchanged');
  const near=perturbStrataPoint(100,130,pointer);
  assert.ok(near[1]>130);assert.equal(near[0],100);
  assert.ok(perturbStrataPoint(100,130,pointer,{entropy:.2})[1]>near[1],'entropy controls displacement');
  assert.deepEqual(perturbStrataPoint(100,130,pointer,{radius:20}),[100,130],'radius limits footprint');
  assert.ok(perturbStrataPoint(100,70,pointer)[1]<70,'lines bend away on both sides');
});
