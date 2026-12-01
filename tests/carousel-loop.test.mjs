import test from 'node:test';
import assert from 'node:assert/strict';
import {carouselStepTarget,carouselCanMove,initializeCarouselEdgeSwipe} from '../src/runtime/carousel-loop.js';

test('native rail loops physical endpoints despite duplicate clamped card stops',()=>{
  const positions=[0,320,640,960,1280,1600],max=1160;
  assert.equal(carouselStepTarget(positions,0,max,-1),1160);
  assert.equal(carouselStepTarget(positions,1160,max,1),0);
  assert.equal(carouselStepTarget(positions,960,max,1),1160);
  assert.equal(carouselStepTarget(positions,1160,max,-1),960);
  assert.equal(carouselStepTarget(positions,640,max,1),960);
  assert.equal(carouselStepTarget(positions,1159,max,1),0);
});
test('zero, single and all-fitting collections have no artificial loop',()=>{
  for(const max of [-50,0,1,2]){
    assert.equal(carouselCanMove(max),false);
    assert.equal(carouselStepTarget([],0,max,1),0);
    assert.equal(carouselStepTarget([0],0,max,-1),0);
  }
});
test('touch wraps only deliberate outward edge swipes, preserving vertical, pinch and cancellation',()=>{
  const events={},steps=[];
  const track={scrollLeft:0,scrollWidth:1200,clientWidth:400,addEventListener(name,callback){events[name]=callback;}};
  initializeCarouselEdgeSwipe(track,direction=>steps.push(direction));
  const point=(x,y=100)=>({identifier:1,clientX:x,clientY:y});
  const start=()=>events.touchstart({target:{},touches:[point(100)]});
  const end=(x,y=100)=>events.touchend({touches:[],changedTouches:[point(x,y)]});
  start();end(160);assert.deepEqual(steps,[-1]);
  track.scrollLeft=800;start();end(40);assert.deepEqual(steps,[-1,1]);
  track.scrollLeft=300;start();end(160);
  track.scrollLeft=0;start();end(160,300);
  start();events.touchcancel();end(160);
  start();events.touchmove({touches:[point(110),point(120)]});end(160);
  assert.deepEqual(steps,[-1,1]);
});
