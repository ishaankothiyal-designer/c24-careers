// Cursor-local perturbation of the original Careers strata drawing.
export function parseStrataPaths(source) {
  const viewBox=source.match(/viewBox="([^"]+)"/)?.[1].trim().split(/\s+/).map(Number)||[0,0,1600,640];
  const paths=[...source.matchAll(/<path\b[^>]*\bd="([^"]+)"/g)].map(([,path])=>
    [...path.matchAll(/[ML]\s*(-?[\d.]+),\s*(-?[\d.]+)/g)].map(([,x,y])=>[Number(x),Number(y)]));
  if(!paths.length)throw new Error('Strata drawing contains no line paths');
  return {width:viewBox[2],height:viewBox[3],paths};
}

export function perturbStrataPoint(x,y,pointer,{radius=60,entropy=.1,strength=1}={}) {
  const dx=x-pointer.x,dy=y-pointer.y,distance=Math.hypot(dx,dy);
  if(!radius||distance>=radius||!strength||!entropy)return [x,y];
  const falloff=(1-distance/radius)**2;
  // A bounded local lens bends lines above and below the pointer; no global drift.
  const direction=dy/Math.max(8,distance);
  return [x,y+direction*radius*entropy*strength*falloff*2];
}

export function initializeHeroStrataField(root=document) {
  const disposers=[];
  root.querySelectorAll('.hero--centered .hero__stage, [data-founder-strata]').forEach(stage=>{
    if(stage.dataset.strataInitialized)return;
    stage.dataset.strataInitialized='true';
    const canvas=document.createElement('canvas');canvas.className='hero-strata-field';canvas.setAttribute('aria-hidden','true');
    const context=canvas.getContext('2d');
    if(!context){delete stage.dataset.strataInitialized;return;}
    stage.prepend(canvas);
    const builders=stage.closest('.hero--centered')?.nextElementSibling;
    const extension=builders?.matches('#builder.forward-builders')?builders.querySelector('.dc-stage'):null;
    const motion=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
    const abort=new AbortController(),cleanups=[];
    const listen=(target,type,fn)=>{target.addEventListener(type,fn);cleanups.push(()=>target.removeEventListener(type,fn));};
    let geometry,width=0,height=0,frame=0,disposed=false,visible=true,focused=false,hovered=false,strength=0,target=0;
    let pointer={x:0,y:0},radius=60,entropy=.1,color='#4736fe';
    const config=()=>{
      const style=getComputedStyle(stage);
      const number=(value,fallback)=>Number.isFinite(parseFloat(value))?parseFloat(value):fallback;
      radius=Math.max(0,Math.min(240,number(stage.dataset.strataRadius||style.getPropertyValue('--strata-perturbation-radius'),60)));
      entropy=Math.max(0,Math.min(1,number(stage.dataset.strataEntropy||style.getPropertyValue('--strata-system-entropy'),.1)));
      color=style.getPropertyValue('--cf-brand').trim()||'#4736fe';
      stage.dataset.strataRadiusApplied=String(radius);stage.dataset.strataEntropyApplied=String(entropy);
    };
    const draw=()=>{
      if(!geometry||!width||!height)return;
      const ratio=Math.min(devicePixelRatio||1,2);context.setTransform(ratio,0,0,ratio,0,0);context.clearRect(0,0,width,height);
      const scale=Math.max(width/geometry.width,height/geometry.height),ox=(width-geometry.width*scale)/2,oy=(height-geometry.height*scale)/2;
      context.strokeStyle=color;context.lineWidth=.85*scale;
      for(const path of geometry.paths){context.beginPath();path.forEach(([x,y],i)=>{
        const point=perturbStrataPoint(x*scale+ox,y*scale+oy,pointer,{radius,entropy,strength});
        i?context.lineTo(...point):context.moveTo(...point);
      });context.stroke();}
      stage.dataset.strataStrength=strength.toFixed(3);
    };
    const tick=()=>{frame=0;if(disposed||!visible||document.hidden)return;
      strength+=(target-strength)*.18;
      if(Math.abs(target-strength)<.002)strength=target;
      draw();if(strength!==target)frame=requestAnimationFrame(tick);
    };
    const request=()=>{if(!frame&&!disposed&&visible&&!document.hidden)frame=requestAnimationFrame(tick);};
    const activate=()=>{
      target=!motion.matches&&fine.matches&&(hovered||focused)?1:0;
      stage.dataset.strataActive=String(Boolean(target));request();
    };
    const resize=new ResizeObserver(()=>{
      const box=stage.getBoundingClientRect();width=box.width;
      const rail=extension?.getBoundingClientRect();
      const railStyle=extension?getComputedStyle(extension):null;
      const insetTop=parseFloat(railStyle?.paddingTop)||0,insetBottom=parseFloat(railStyle?.paddingBottom)||0;
      const extra=rail?Math.max(0,rail.top+(rail.height+insetTop-insetBottom)/2-box.bottom):0;
      stage.style.setProperty('--hero-field-extension',`${extra}px`);
      height=box.height+extra;
      const ratio=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
      config();draw();
    });resize.observe(stage);if(extension)resize.observe(extension);
    const observer=new IntersectionObserver(entries=>{visible=entries.some(entry=>entry.isIntersecting);if(!visible){cancelAnimationFrame(frame);frame=0;strength=0;draw();}else request();});observer.observe(stage);
    listen(stage,'pointermove',event=>{
      if(event.pointerType==='touch'||!fine.matches)return;
      const box=stage.getBoundingClientRect();pointer={x:event.clientX-box.left,y:event.clientY-box.top};hovered=true;config();activate();
    });
    listen(stage,'pointerleave',()=>{hovered=false;activate();});
    listen(stage,'focusin',()=>{focused=true;pointer={x:width/2,y:height/2};activate();});
    listen(stage,'focusout',event=>{if(!stage.contains(event.relatedTarget)){focused=false;activate();}});
    listen(motion,'change',()=>{if(motion.matches){strength=0;target=0;cancelAnimationFrame(frame);frame=0;draw();}activate();});
    listen(fine,'change',activate);
    listen(document,'visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else request();});
    fetch('/img/hero/strata-lines.svg',{signal:abort.signal}).then(response=>{
      if(!response.ok)throw new Error('Strata drawing unavailable');return response.text();
    }).then(source=>{if(disposed)return;geometry=parseStrataPaths(source);config();draw();stage.dataset.strataReady='true';request();}).catch(()=>{/* Original SVG remains visible if the interactive layer cannot load. */});
    disposers.push(()=>{disposed=true;abort.abort();cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();cleanups.forEach(dispose=>dispose());canvas.remove();
      for(const key of ['strataInitialized','strataReady','strataActive','strataStrength','strataRadiusApplied','strataEntropyApplied'])delete stage.dataset[key];
    });
  });
  return ()=>disposers.forEach(dispose=>dispose());
}
