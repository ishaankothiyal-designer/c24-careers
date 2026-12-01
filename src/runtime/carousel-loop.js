// Step a native horizontal rail. Wrap physical endpoints, not clamped card
// indices: multiple visible cards can share the same final scroll position.
export function carouselStepTarget(positions, left, maximum, direction) {
  const end=Math.max(0,maximum);
  if(end<=2)return 0;
  const stops=[...new Set([0,...positions.map(position=>Math.max(0,Math.min(end,position))),end])].sort((a,b)=>a-b);
  if(direction>0)return left>=end-2?0:stops.find(position=>position>left+2)??end;
  return left<=2?end:stops.findLast(position=>position<left-2)??0;
}
export const carouselCanMove = maximum => maximum > 2;

// Native touch owns normal panning/vertical reading. Only a deliberate outward
// swipe that starts at an edge wraps; cancellation and pinch gestures never do.
export function initializeCarouselEdgeSwipe(track, step) {
  let gesture;
  track.addEventListener('touchstart',event=>{
    gesture=undefined;
    if(event.touches.length!==1||event.target.closest?.('button,input,select,textarea'))return;
    const point=event.touches[0];
    gesture={id:point.identifier,x:point.clientX,y:point.clientY,left:track.scrollLeft,end:Math.max(0,track.scrollWidth-track.clientWidth)};
  },{passive:true});
  track.addEventListener('touchmove',event=>{if(event.touches.length!==1)gesture=undefined;},{passive:true});
  track.addEventListener('touchcancel',()=>{gesture=undefined;},{passive:true});
  track.addEventListener('touchend',event=>{
    const start=gesture;gesture=undefined;
    if(!start||event.touches.length||!carouselCanMove(start.end))return;
    const point=[...event.changedTouches].find(point=>point.identifier===start.id);
    if(!point)return;
    const dx=point.clientX-start.x,dy=point.clientY-start.y;
    if(Math.abs(dx)<40||Math.abs(dx)<=Math.abs(dy)*1.2)return;
    if(dx>0&&start.left<=2)step(-1);
    else if(dx<0&&start.left>=start.end-2)step(1);
  },{passive:true});
}
