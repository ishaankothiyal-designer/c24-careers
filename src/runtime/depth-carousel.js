import { gsap as defaultGsap } from 'gsap';

export function depthAppearance(signed,width) {
  const distance=Math.min(3.5,Math.abs(signed));
  return {scale:Math.max(.65,1-.12*distance),
    shift:-Math.sign(signed)*width*.06*Math.min(3,distance)**2,
    blur:distance<.04?0:Math.min(18,2.5*Math.max(0,distance-.12)**1.75),
    elevation:Math.max(0,1-distance/2.6),opacity:Math.max(.22,1-.19*distance)};
}

// Convert pixel scroll positions to a continuous card index. Life photographs
// have source-ratio widths, so adjacent center distances can differ.
export function fractionalDepthIndex(positions,left) {
  if(!positions.length)return 0;
  const next=positions.findIndex(position=>position>=left);
  if(next<=0)return next===0?0:positions.length-1;
  const previous=next-1;
  return previous+(left-positions[previous])/Math.max(1,positions[next]-positions[previous]);
}

// Shared GSAP depth rail. Reset reconstructs visual copies after filtering;
// only original cards remain keyboard/screen-reader stops.
export function createDepthCarousel({root,track,cards:allCards,previous,next,status,label='Card',onOpen,overlap=.08,animation=defaultGsap}) {
  const gsap=animation;
  const mount=()=>{
    const controller=new AbortController();
    const listen=(target,type,callback,options={})=>target.addEventListener(type,callback,{...options,signal:controller.signal});
    allCards.forEach(card=>{card.classList.remove('is-active');card.removeAttribute('aria-current');});
    const cards=allCards.filter(card=>!card.hidden);
    root.dataset.motionEngine='gsap';root.dataset.carouselLoop='true';
    previous.disabled=next.disabled=cards.length<2;
    previous.hidden=next.hidden=cards.length===0;
    if(!cards.length)return ()=>controller.abort();
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const cloneCount=cards.length>1?Math.min(3,cards.length):0;
  const copy=(card,index)=>{
    const clone=card.cloneNode(true);clone.dataset.builderIndex=index;clone.dataset.carouselClone='true';
    clone.setAttribute('aria-hidden','true');clone.removeAttribute('role');clone.removeAttribute('aria-haspopup');clone.removeAttribute('aria-label');
    clone.tabIndex=-1;clone.removeAttribute('href');clone.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
    clone.querySelectorAll('img').forEach(image=>{image.loading='lazy';});return clone;
  };
  cards.forEach((card,index)=>{card.dataset.builderIndex=index;card.removeAttribute('aria-hidden');card.tabIndex=0;});
  if(cloneCount)track.prepend(...cards.slice(-cloneCount).map((card,i)=>copy(card,cards.length-cloneCount+i)));
  track.append(...cards.slice(0,cloneCount).map(copy));
  const rail=[...track.children].filter(card=>!card.hidden);
  const setters=rail.map(card=>({
    scale:gsap.quickSetter(card,'--builder-scale'),shift:gsap.quickSetter(card,'--builder-shift','px'),
    blur:gsap.quickSetter(card,'--builder-blur','px'),opacity:gsap.quickSetter(card,'--builder-opacity'),
    elevation:gsap.quickSetter(card,'--builder-elevation'),
  }));
  let positions=[],widths=[],width=0,pitch=1,active=0,nearest=cloneCount,target=cloneCount;
  let tween,settle,frame=0,drag,touchGesture,touching=false,dragged=false,announced=-1;
  const suppressClick=()=>{dragged=true;track.dataset.depthGesture='dragged';};
  const clearGesture=()=>{dragged=false;track.dataset.depthGesture='idle';};
  const measure=()=>{
    widths=rail.map(card=>card.offsetWidth);width=cards[0].offsetWidth;
    track.style.setProperty?.('--depth-first-width',`${widths[0]}px`);
    track.style.setProperty?.('--depth-last-width',`${widths.at(-1)}px`);
    positions=rail.map(card=>card.offsetLeft+card.offsetWidth/2-track.clientWidth/2);
    pitch=positions[1]-positions[0]||width;
  };
  const closest=left=>positions.reduce((best,value,index)=>Math.abs(value-left)<Math.abs(positions[best]-left)?index:best,0);
  const render=()=>{
    frame=0;
    const left=track.scrollLeft;
    const center=fractionalDepthIndex(positions,left);
    nearest=closest(left);active=Number(rail[nearest].dataset.builderIndex);
    rail.forEach((card,index)=>{
      const signed=index-center,distance=Math.min(3.5,Math.abs(signed));
      // Continuous geometry: no size/blur jumps when the next card takes focus.
      const {scale,shift,blur,elevation,opacity}=depthAppearance(signed,widths[index]);
      const set=setters[index];
      set.scale(scale);set.shift(shift-Math.sign(signed)*widths[index]*overlap*Math.min(3,distance));set.blur(blur);set.opacity(opacity);set.elevation(elevation);
      card.style.zIndex=String(100-Math.round(distance*20));
      card.dataset.depth=String(Math.min(3,Math.round(distance)));
      card.classList.toggle('is-active',index===nearest);
      if(card===cards[active])card.setAttribute('aria-current','true');else card.removeAttribute('aria-current');
    });
    if(status&&active!==announced){status.textContent=`${label} ${active+1} of ${cards.length}`;announced=active;}
  };
  const queueRender=()=>{if(!frame)frame=requestAnimationFrame(render);};
  const cancel=()=>{tween?.kill();tween=null;settle?.kill();root.dataset.motionState='idle';};
  const normalize=()=>{
    render();
    if(rail[nearest].dataset.carouselClone){track.scrollLeft=positions[cloneCount+active];render();}
    target=nearest;
  };
  const move=(index,animate=true,velocity=false)=>{
    cancel();target=Math.max(0,Math.min(rail.length-1,index));
    const destination=positions[target];
    if(!animate||reduce.matches||Math.abs(destination-track.scrollLeft)<.5){track.scrollLeft=destination;normalize();return;}
    root.dataset.motionState='animating';
    const state={left:track.scrollLeft};
    tween=gsap.to(state,{left:destination,duration:velocity?.7:.82,ease:velocity?'power3.out':'power3.inOut',overwrite:true,
      onUpdate:()=>{track.scrollLeft=state.left;render();},
      onComplete:()=>{tween=null;root.dataset.motionState='idle';normalize();},
    });
  };
  const logical=index=>{
    const destination=(index+cards.length)%cards.length;
    if(tween&&Number(rail[target].dataset.builderIndex)===destination)return;
    const candidates=rail.map((card,i)=>Number(card.dataset.builderIndex)===destination?i:-1).filter(i=>i>=0);
    move(candidates.reduce((best,i)=>Math.abs(positions[i]-track.scrollLeft)<Math.abs(positions[best]-track.scrollLeft)?i:best));
  };
  const step=direction=>{
    const from=tween?target:nearest;
    const destination=from+direction;
    // Fast repeated input can outrun the three visual copies at either end.
    // Retarget the intended logical story rather than clamping on a copy.
    if(destination<0||destination>=rail.length)logical(Number(rail[from].dataset.builderIndex)+direction);
    else move(destination);
  };
  const scheduleSettle=()=>{
    settle?.kill();
    if(!touching&&!drag&&!tween)settle=gsap.delayedCall(.16,()=>move(closest(track.scrollLeft),true,true));
  };
  previous.disabled=next.disabled=cards.length<2;
  listen(previous,'click',()=>step(-1));listen(next,'click',()=>step(1));
  listen(track,'scroll',()=>{queueRender();scheduleSettle();},{passive:true});
  // Horizontal trackpad/touch scrolling remains native; GSAP settles only after input stops.
  listen(track,'wheel',event=>{
    if(Math.abs(event.deltaX)>Math.abs(event.deltaY)||event.shiftKey){cancel();scheduleSettle();}
  },{passive:true});
  listen(track,'touchstart',event=>{
    cancel();clearGesture();touching=true;touchGesture=undefined;
    if(event.touches.length!==1){suppressClick();return;}
    const point=event.touches[0];touchGesture={id:point.identifier,x:point.clientX,y:point.clientY};
  },{passive:true});
  listen(track,'touchmove',event=>{
    if(event.touches.length!==1){touchGesture=undefined;suppressClick();return;}
    const point=[...event.touches].find(point=>point.identifier===touchGesture?.id);
    if(point&&Math.hypot(point.clientX-touchGesture.x,point.clientY-touchGesture.y)>8)suppressClick();
  },{passive:true});
  listen(track,'touchend',event=>{touching=event.touches.length>0;if(!touching)touchGesture=undefined;scheduleSettle();},{passive:true});
  listen(track,'touchcancel',()=>{touching=false;touchGesture=undefined;suppressClick();scheduleSettle();},{passive:true});
  listen(track,'keydown',event=>{
    clearGesture();
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();
    if(event.key==='Home'||event.key==='End')logical(event.key==='Home'?0:cards.length-1);
    else step(event.key==='ArrowRight'?1:-1);
    if(event.target!==track)cards[Number(rail[target].dataset.builderIndex)].focus({preventScroll:true});
  });
  rail.forEach(card=>{
    listen(card,'click',event=>{
      if(!onOpen&&(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0))return;
      if(dragged){event.preventDefault();event.stopPropagation();return;}
      if(card!==cards[active]||!card.classList.contains('is-active')||tween){event.preventDefault();event.stopPropagation();logical(Number(card.dataset.builderIndex));return;}
      if(onOpen){event.preventDefault();onOpen(card);}
    });
    if(card.dataset.carouselClone)return;
    listen(card,'focus',()=>{
      if(drag||card===rail[nearest])return;
      logical(Number(card.dataset.builderIndex));
    });
    listen(card,'keydown',event=>{
      if(onOpen&&(event.key==='Enter'||event.key===' ')){event.preventDefault();cancel();move(rail.indexOf(card),false);onOpen(card);}
    });
  });
  listen(track,'pointerdown',event=>{
    clearGesture();
    if(event.pointerType!=='mouse'||event.button!==0)return;
    cancel();drag={x:event.clientX,left:track.scrollLeft,lastX:event.clientX,time:performance.now(),velocity:0};
  });
  listen(track,'pointermove',event=>{
    if(!drag)return;
    const dx=event.clientX-drag.x,now=performance.now();
    drag.velocity=(event.clientX-drag.lastX)/Math.max(1,now-drag.time);drag.lastX=event.clientX;drag.time=now;
    if(Math.abs(dx)>5){suppressClick();track.setPointerCapture(event.pointerId);track.classList.add('dragging');track.scrollLeft=drag.left-dx;queueRender();}
  });
  listen(track,'dragstart',event=>{if(drag)event.preventDefault();});
  const end=event=>{
    if(!drag)return;
    const start=drag;drag=null;track.classList.remove('dragging');
    if(dragged){
      const momentum=event.type==='pointerup'&&performance.now()-start.time<90?Math.max(-pitch,Math.min(pitch,-start.velocity*160)):0;
      move(closest(track.scrollLeft+momentum),true,true);
    }
  };
  listen(track,'pointerup',end);listen(track,'pointercancel',end);listen(track,'lostpointercapture',end);
  listen(reduce,'change',()=>{cancel();move(closest(track.scrollLeft),false);});
  const observer=new ResizeObserver(()=>{cancel();measure();move(cloneCount+active,false);});observer.observe(track);
  measure();move(cloneCount,false);
  return ()=>{cancel();if(frame)cancelAnimationFrame(frame);observer.disconnect();controller.abort();rail.filter(card=>card.dataset.carouselClone).forEach(card=>card.remove());};
  };
  let dispose=mount();
  return {reset(){dispose();dispose=mount();},destroy(){dispose();}};
}
