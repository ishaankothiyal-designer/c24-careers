import {createContentPopup} from './content-popup.js';
import {lifeGallery} from '../life-galleries.js';

const escape=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
export function lifeStoryHtml(story, {showDate=true}={}) {
  const media=story.src?`<div class="life-story__media"><img src="${escape(story.src)}" alt="${escape(story.alt)}" width="${story.width}" height="${story.height}" decoding="async"><p class="life-story__error" hidden role="status">This image couldn’t load. <button type="button" data-life-image-retry>Try again</button></p></div>`:'';
  return `<div class="life-story${story.src?'':' life-story--text'}">${media}<div class="life-story__copy">${story.imageCredit?`<p class="life-story__credit">${escape(story.imageCredit)}</p>`:''}${showDate&&story.date?`<p class="life-story__date">${escape(story.date)}</p>`:''}<h2 id="life-story-title" data-no-roll>${escape(story.title)}</h2><p>${escape(story.caption)}</p>${story.detail?`<p class="life-story__note">${escape(story.detail)}</p>`:''}</div></div>`;
}
export function initializeLifeGalleries(){
  const root=document.querySelector('[data-life-galleries]');
  if(!root||root.dataset.galleriesReady)return;
  root.dataset.galleriesReady='true';
  const track=root.querySelector('.life-galleries__grid');
  const controls=root.querySelector('.life-galleries__controls');
  const previous=root.querySelector('[data-life-pillar-previous]');
  const next=root.querySelector('[data-life-pillar-next]');
  const cards=[...track.children];
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const maximum=()=>Math.max(0,track.scrollWidth-track.clientWidth);
  const position=card=>Math.min(maximum(),card.offsetLeft-cards[0].offsetLeft);
  const update=()=>{
    const overflow=maximum()>2;
    controls.hidden=!overflow;
    if(overflow)track.tabIndex=0;else track.removeAttribute('tabindex');
    previous.disabled=!overflow||track.scrollLeft<=2;
    next.disabled=!overflow||track.scrollLeft>=maximum()-2;
  };
  const step=direction=>{
    const stops=[...new Set([0,...cards.map(position),maximum()])].sort((a,b)=>a-b);
    const left=direction>0?stops.find(stop=>stop>track.scrollLeft+2)??maximum():stops.findLast(stop=>stop<track.scrollLeft-2)??0;
    track.scrollTo({left,behavior:motion.matches?'instant':'smooth'});
  };
  previous.addEventListener('click',()=>step(-1));
  next.addEventListener('click',()=>step(1));
  track.addEventListener('scroll',update,{passive:true});
  track.addEventListener('keydown',event=>{
    if(event.target!==track)return;
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();step(event.key==='ArrowRight'?1:-1);
    }else if(event.key==='Home'||event.key==='End'){
      event.preventDefault();track.scrollTo({left:event.key==='Home'?0:maximum(),behavior:motion.matches?'instant':'smooth'});
    }
  });
  new ResizeObserver(update).observe(track);
  update();
  const popups=new Map();
  root.addEventListener('click',event=>{
    const trigger=event.target.closest('[data-life-gallery]');
    if(!trigger)return;
    const gallery=lifeGallery(trigger.dataset.lifeGallery);
    if(!gallery?.stories.length)return;
    let popup=popups.get(gallery.id);
    if(!popup){
      popup=createContentPopup({animate:true,label:gallery.title,title:gallery.title,closeLabel:`Close ${gallery.title}`,previousLabel:'Previous story',nextLabel:'Next story',
        items:gallery.stories.map((story,index)=>({id:`life-${gallery.id}-${story.id}`,label:`${index+1} of ${gallery.stories.length}`,headingId:`life-${gallery.id}-${story.id}-life-story-title`,html:()=>lifeStoryHtml(story,{showDate:gallery.id!=='thriving'})})),
      });
      popup.dialog.classList.add('life-popup');popup.dialog.dataset.lifePillar=gallery.id;
      if(gallery.stories.length===1){
        popup.dialog.querySelector('.role-carousel__navigation').hidden=true;
        popup.dialog.querySelector('[data-role-hint]').hidden=true;
      }
      popup.dialog.addEventListener('error',event=>{
        if(event.target.tagName!=='IMG')return;
        event.target.hidden=true;
        event.target.parentElement.querySelector('.life-story__error').hidden=false;
      },true);
      popup.dialog.addEventListener('click',event=>{
        const button=event.target.closest('[data-life-image-retry]');if(!button)return;
        const media=button.closest('.life-story__media'),image=media.querySelector('img');
        image.addEventListener('load',()=>{image.hidden=false;media.querySelector('.life-story__error').hidden=true;},{once:true});
        image.src=image.getAttribute('src');
      });
      popups.set(gallery.id,popup);
    }
    popup.open(`life-${gallery.id}-${gallery.stories[0].id}`,trigger);
  });
}
