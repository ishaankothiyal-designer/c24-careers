import {gsap as defaultGsap} from 'gsap';

const REVEAL_TARGETS='main > section h2, .company-card__body, .life-pillar__copy, .role-card__title, .role-card__summary';

// Finite, readable arrivals. The carousel surfaces retain their own transforms.
export function initializePageScrollMotion(root=document,{animation=defaultGsap,viewport=window}={}) {
  const gsap=animation,motion=viewport.matchMedia('(prefers-reduced-motion: reduce)');
  const documentNode=root.ownerDocument||root;
  const header=root.querySelector('#Navbar-V2');
  const items=new Map(),cleanups=[];
  let disposed=false,scrollFrame=0,shadowTween,shadowed;
  const listen=(target,type,handler,options)=>{
    target.addEventListener(type,handler,options);
    cleanups.push(()=>target.removeEventListener(type,handler,options));
  };
  const save=(element,names)=>names.map(name=>[name,element.style.getPropertyValue(name),element.style.getPropertyPriority(name)]);
  const restore=(element,values)=>values.forEach(([name,value,priority])=>value?element.style.setProperty(name,value,priority):element.style.removeProperty(name));
  const finish=item=>{
    if(item.done)return;
    item.tween?.kill();item.tween=null;item.done=true;
    restore(item.element,item.original);observer.unobserve(item.element);
  };
  const synchronize=item=>{
    if(item.done)return;
    if(motion.matches){finish(item);return;}
    if(!item.visible||documentNode.hidden){item.tween?.pause();return;}
    if(item.tween){item.tween.resume();return;}
    const heading=item.element.tagName==='H2';
    item.tween=gsap.fromTo(item.element,{y:item.header?-6:heading?12:10,opacity:item.header?.9:heading?.85:.9},{
      y:0,opacity:1,duration:item.header?.42:.5,ease:'power2.out',overwrite:'auto',
      onComplete:()=>finish(item),
    });
  };
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      const item=items.get(entry.target);if(!item||item.done)return;
      item.visible=entry.isIntersecting;synchronize(item);
    });
  },{threshold:.12});
  const register=(element,isHeader=false)=>{
    if(items.has(element))return;
    const item={element,header:isHeader,visible:isHeader,done:false,tween:null,original:save(element,['transform','opacity','translate','scale','rotate'])};
    items.set(element,item);
    observer.observe(element);
    if(isHeader)synchronize(item);
  };
  root.querySelectorAll(REVEAL_TARGETS).forEach(element=>register(element));
  const headerShadow=header?save(header,['box-shadow']):null;
  const updateHeader=()=>{
    scrollFrame=0;if(!header||disposed)return;
    const next=viewport.scrollY>12;
    if(next===shadowed)return;shadowed=next;
    shadowTween?.kill();
    const boxShadow=next?'0px 4px 20px rgba(10,10,10,0.07)':'0px 0px 0px rgba(10,10,10,0)';
    if(motion.matches)gsap.set(header,{boxShadow});
    else shadowTween=gsap.to(header,{boxShadow,duration:.25,ease:'power2.out',overwrite:'auto'});
    if(documentNode.hidden)shadowTween?.pause();
  };
  const scroll=()=>{if(!scrollFrame)scrollFrame=viewport.requestAnimationFrame(updateHeader);};
  if(header){register(header,true);updateHeader();listen(viewport,'scroll',scroll,{passive:true});}
  // Roles arrive asynchronously; avoid observing unrelated animated page trees.
  const roleTrack=root.querySelector('#problem-track');
  const dynamic=roleTrack?new MutationObserver(records=>{
    records.forEach(record=>record.addedNodes.forEach(node=>{
      if(node.nodeType!==1)return;
      if(node.matches(REVEAL_TARGETS))register(node);
      node.querySelectorAll(REVEAL_TARGETS).forEach(element=>register(element));
    }));
    for(const [element,item] of items){if(roleTrack.contains(element)||item.header||element.isConnected)continue;item.tween?.kill();observer.unobserve(element);items.delete(element);}
  }):null;
  dynamic?.observe(roleTrack,{childList:true,subtree:true});
  listen(root,'focusin',event=>{
    for(const item of items.values())if(item.element===event.target||item.element.contains(event.target))finish(item);
  });
  listen(motion,'change',()=>{
    for(const item of items.values())synchronize(item);
    shadowTween?.kill();shadowed=undefined;updateHeader();
  });
  listen(documentNode,'visibilitychange',()=>{
    for(const item of items.values())synchronize(item);
    if(documentNode.hidden)shadowTween?.pause();else shadowTween?.resume();
  });
  return ()=>{
    if(disposed)return;disposed=true;
    viewport.cancelAnimationFrame(scrollFrame);shadowTween?.kill();observer.disconnect();dynamic?.disconnect();
    cleanups.forEach(dispose=>dispose());
    for(const item of items.values()){item.tween?.kill();restore(item.element,item.original);}
    if(header)restore(header,headerShadow);
    items.clear();
  };
}
