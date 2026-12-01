// Five original Forward value drawings; see docs/builder-values-reference.md.
const TAU=Math.PI*2, PERI='#4736fe', FG='23,23,23';
const ease=(a,b,k)=>a+(b-a)*k;
const G={};
G.doppler={draw(c,W,H,t,m,s,r){s.r=s.r||[];const px=m.on?m.x:((t*.07)%1.4-.2)*W,py=m.on?m.y:H*.5;s.x=ease(s.x??px,px,.06);s.y=ease(s.y??py,py,.06);
  if(m.on){if(s.lx===undefined||Math.hypot(m.x-s.lx,m.y-s.ly)>18*r){s.r.push({x:m.x,y:m.y,t});s.lx=m.x;s.ly=m.y}}else{s.lx=undefined;if(!s.last||t-s.last>.32){s.r.push({x:s.x,y:s.y,t});s.last=t}}s.r=s.r.filter(q=>t-q.t<4);
  for(const q of s.r){const R=(t-q.t)*30*r,a=Math.max(0,.6-(t-q.t)/4*.6);c.strokeStyle=`rgba(${FG},${a.toFixed(3)})`;c.beginPath();c.arc(q.x,q.y,R,0,TAU);c.stroke()}
  if(!m.on){c.fillStyle=PERI;c.beginPath();c.arc(s.x,s.y,3.4*r,0,TAU);c.fill()}const fd=c.createLinearGradient(0,0,0,H*.16);fd.addColorStop(0,'#000');fd.addColorStop(1,'rgba(0,0,0,0)');c.globalCompositeOperation='destination-out';c.fillStyle=fd;c.fillRect(0,0,W,H*.16);c.globalCompositeOperation='source-over'}};
const ivR=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
/* careers values (26 Nov): AI-first, First principles, Broken windows, Seen and understood */
const VDOT=(c,x,y,rad,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,rad,0,TAU);c.fill()},VLINE=(c,a,b,x,y,col)=>{c.strokeStyle=col;c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()},VMONO=(c,r,sz)=>{c.font=`500 ${sz*r}px JetBrains Mono, monospace`},VCLAMP=(v,a,b)=>Math.max(a,Math.min(b,v)),VHEART=(c,x,y,sz,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x,y+sz*.9);c.bezierCurveTo(x-sz*1.6,y-sz*.1,x-sz*.7,y-sz*1.3,x,y-sz*.45);c.bezierCurveTo(x+sz*.7,y-sz*1.3,x+sz*1.6,y-sz*.1,x,y+sz*.9);c.fill()};
G.vai={draw(c,W,H,t,m,s,r){const rnd=ivR,dot=VDOT,line=VLINE,mono=VMONO,heart=VHEART,clamp=VCLAMP,BG=FG==='242,242,242'?'#141414':'#ffffff';
if(!s.n){s.n=[...Array(34)].map((_,i)=>({x:W*(.06+.88*rnd(i)),y:H*(.08+.84*rnd(i+50)),e:0}));s.l=[];s.n.forEach((a,i)=>{s.n.map((b,j)=>[j,Math.hypot(a.x-b.x,a.y-b.y)]).sort((p,q)=>p[1]-q[1]).slice(1,4).forEach(([j])=>{if(i<j)s.l.push([i,j])})});s.sig=[]}
  const sx=m.on?m.x:W*(.5+.4*Math.sin(t*.5)),sy=m.on?m.y:H*(.5+.35*Math.cos(t*.37));let near=0,bd=1e9;s.n.forEach((p,i)=>{const d=Math.hypot(p.x-sx,p.y-sy);if(d<bd){bd=d;near=i}});if(Math.random()<(m.on?.2:.05)){s.n[near].e=1;s.l.forEach(([a,b])=>{if(a===near||b===near)s.sig.push({a:a===near?a:b,b:a===near?b:a,p:0})})}
  s.l.forEach(([a,b])=>line(c,s.n[a].x,s.n[a].y,s.n[b].x,s.n[b].y,`rgba(${FG},.12)`));
  s.sig=s.sig.filter(q=>{q.p+=.035;const A=s.n[q.a],B=s.n[q.b];const x=A.x+(B.x-A.x)*q.p,y=A.y+(B.y-A.y)*q.p;line(c,A.x+(B.x-A.x)*Math.max(0,q.p-.25),A.y+(B.y-A.y)*Math.max(0,q.p-.25),x,y,PERI);if(q.p>=1){B.e=1;if(Math.random()<.35)s.l.forEach(([a,b])=>{if((a===q.b||b===q.b)&&s.sig.length<60)s.sig.push({a:q.b,b:a===q.b?b:a,p:0})});return false}return true});
  s.n.forEach(p=>{p.e*=.97;dot(c,p.x,p.y,(1.8+p.e*2.4)*r,p.e>.3?PERI:`rgba(${FG},.6)`)})}};
G.vfirst={draw(c,W,H,t,m,s,r){const rnd=ivR,dot=VDOT,line=VLINE,mono=VMONO,heart=VHEART,clamp=VCLAMP,BG=FG==='242,242,242'?'#141414':'#ffffff';
const tg=m.on?1:(Math.sin(t*.5)>.6?1:0);s.k=ease(s.k||0,tg,.04);const k=s.k,cx=W*.5,cy=H*.5,R=Math.min(W*.16,H*.26);
  const shapes=[(u)=>[cx-R*1.9-R*.6+u*R*1.2,cy+R*.6-u*R*1.2],(u)=>[cx+Math.cos(u*TAU)*R*.65,cy+Math.sin(u*TAU)*R*.65],(u)=>{const q=u*4,e=q%1;const P=[[1,1],[1,-1],[-1,-1],[-1,1],[1,1]],i=Math.floor(q);const a=P[i],b=P[i+1]||P[0];return[cx+R*1.9+(a[0]+(b[0]-a[0])*e)*R*.6,cy+(a[1]+(b[1]-a[1])*e)*R*.6]}];
  shapes.forEach((f,si)=>{c.strokeStyle=k>.9?PERI:`rgba(${FG},${(.4+.5*k).toFixed(3)})`;c.lineWidth=(1+k*.4)*r;c.beginPath();for(let i=0;i<=80;i++){const u=i/80;let [x,y]=f(u);const n=(1-k)*R*.45;x+=Math.sin(u*31+si*5+t*1.5)*n+Math.sin(u*13+si)*n*.6;y+=Math.cos(u*27+si*3+t*1.2)*n+Math.cos(u*9+si*2)*n*.6;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()});c.lineWidth=r}};
G.vwindows={draw(c,W,H,t,m,s,r){const rnd=ivR,dot=VDOT,line=VLINE,mono=VMONO,heart=VHEART,clamp=VCLAMP,BG=FG==='242,242,242'?'#141414':'#ffffff';
const cols=16,rows=6,gw=W*.92/cols,gh=H*.86/rows,ox=W*.04,oy=H*.07;s.b=s.b||new Float32Array(cols*rows);s.f=s.f||new Float32Array(cols*rows);
  if(Math.random()<.02)s.b[Math.floor(Math.random()*cols*rows)]=.01;
  for(let i=0;i<cols*rows;i++){if(s.b[i]>0){s.b[i]=Math.min(1,s.b[i]+.003);if(s.b[i]>.6&&Math.random()<.01){const nb=[i-1,i+1,i-cols,i+cols][Math.floor(Math.random()*4)];if(nb>=0&&nb<cols*rows&&!s.b[nb])s.b[nb]=.01}}
   const x=ox+(i%cols)*gw,y=oy+Math.floor(i/cols)*gh;if(m.on&&m.x>x&&m.x<x+gw&&m.y>y&&m.y<y+gh&&s.b[i]>0){s.b[i]=0;s.f[i]=1}s.f[i]*=.94;
   c.strokeStyle=s.f[i]>.1?PERI:`rgba(${FG},${(.3+s.b[i]*.3).toFixed(3)})`;c.strokeRect(x+3*r,y+3*r,gw-6*r,gh-6*r);
   if(s.b[i]>0){const k=s.b[i],cx=x+gw*(.3+rnd(i)*.4),cy=y+gh*(.3+rnd(i+1)*.4);c.strokeStyle=`rgba(${FG},${(.4+k*.5).toFixed(3)})`;for(let j=0;j<4;j++){const a=rnd(i*7+j)*TAU,L=k*Math.min(gw,gh)*.5;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*L*.5,cy+Math.sin(a)*L*.5+2*r);c.lineTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L);c.stroke()}}}}};
G.vseen={draw(c,W,H,t,m,s,r){const rnd=ivR,dot=VDOT,line=VLINE,mono=VMONO,heart=VHEART,clamp=VCLAMP,BG=FG==='242,242,242'?'#141414':'#ffffff';
const tx=m.on?m.x:W*(.5+.3*Math.sin(t*.4)),ty=m.on?m.y:H*(.5+.25*Math.sin(t*.53));s.x=ease(s.x??tx,tx,.1);s.y=ease(s.y??ty,ty,.1);const g=16*r,R=Math.min(W,H)*.22;s.k=s.k||{};
  for(let y=g/2;y<H;y+=g)for(let x=g/2+((y/g|0)%2)*g/2;x<W;x+=g){const id=(x|0)+'_'+(y|0);const d=Math.hypot(x-s.x,y-s.y);const tgt=d<R?1-d/R:0;s.k[id]=ease(s.k[id]||0,tgt,.08);const k=s.k[id];
   if(k<.25){dot(c,x,y,1.3*r,`rgba(${FG},${(.25+k).toFixed(3)})`)}else{const sz=(2+k*4.5)*r;heart(c,x,y,sz,k>.6?PERI:`rgba(${FG},${(.4+k*.5).toFixed(3)})`)}}}};

// Forward's value-specific cursor shapes and phrases, in the Careers brand colour.
const VALUE_CURSORS={
  doppler:{tag:'Let your care ripple',icon:'<svg width="22" height="20" viewBox="0 0 24 22"><path d="M12 21s-9-5.6-9-12.1C3 5.6 5.4 3 8.4 3c1.6 0 2.9.8 3.6 2 .7-1.2 2-2 3.6-2C18.6 3 21 5.6 21 8.9 21 15.4 12 21 12 21z" fill="currentColor"/></svg>'},
  vai:{tag:'AI-first, engineering-first'},vfirst:{tag:'First principles'},vwindows:{tag:'Fix it now'},
  vseen:{tag:'Do more, be more',icon:'<svg width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>'},
};
const TARGET_CURSOR='<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/></svg>';

export function initializeValueDrawings(track, {staticOnly=false}={}) {
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const section=track.closest('section');
  const button=section.querySelector('[data-values-art-pause]');
  const cleanups=[];
  const listen=(target,type,handler)=>{
    target.addEventListener(type,handler);
    cleanups.push(()=>target.removeEventListener(type,handler));
  };
  let paused=false,frame=0,last=0,time=3;
  const items=[...track.querySelectorAll('[data-value-drawing]')].map(host=>{
    const canvas=host.querySelector('canvas'),context=canvas.getContext('2d');
    const config=VALUE_CURSORS[host.dataset.valueDrawing];
    const cursor=document.createElement('div'),icon=document.createElement('span'),tag=document.createElement('span');
    cursor.className='value-cursor';cursor.setAttribute('aria-hidden','true');
    icon.className='value-cursor__icon';icon.innerHTML=config.icon||TARGET_CURSOR;
    tag.className='value-cursor__tag';tag.textContent=config.tag;
    cursor.append(icon,tag);host.append(cursor);cleanups.push(()=>{cursor.remove();host.classList.remove('is-value-hovered');host.style.removeProperty('--value-cursor-opacity');});
    const item={host,canvas,context,cursor,tag,state:{},mouse:{on:false,x:0,y:0},visible:false,width:0,height:0,ratio:1,t0:Math.random()*20,cx:0,cy:0,tx:0,ty:0,pcx:0};
    const position=event=>{const box=canvas.getBoundingClientRect();item.tx=event.clientX-box.left;item.ty=event.clientY-box.top;return item.tx>=0&&item.ty>=0&&item.tx<=box.width&&item.ty<=box.height;};
    listen(host,'pointerenter',event=>{position(event);item.cx=item.tx;item.cy=item.ty;item.pcx=item.cx;});
    listen(host,'pointermove',event=>{const inside=position(event);item.mouse={on:inside,x:item.tx*item.ratio,y:item.ty*item.ratio};host.classList.toggle('is-value-hovered',inside);});
    listen(host,'pointerleave',()=>{item.mouse.on=false;host.classList.remove('is-value-hovered');});
    return item;
  });
  const draw=(item,t)=>{
    if(!item.context||!item.width||!item.height)return;
    const c=item.context;c.clearRect(0,0,item.width,item.height);c.lineWidth=item.ratio;c.lineCap='round';
    G[item.host.dataset.valueDrawing].draw(c,item.width,item.height,t+item.t0,item.mouse,item.state,item.ratio);
  };
  const still=()=>items.forEach(item=>{
    item.state={};
    const mouse=item.mouse;
    // The original Doppler entrance starts off-canvas. Its still composition
    // must show the completed subject rather than freezing that entrance.
    if(item.host.dataset.valueDrawing==='doppler')item.mouse={on:true,x:item.width*.5,y:item.height*.5};
    for(let i=0;i<25;i++)draw(item,time-3.12+i*.13);
    item.mouse=mouse;
  });
  if (staticOnly) {
    if(button)button.hidden=true;items.forEach(item=>{item.cursor.hidden=true;});
    const observer=new ResizeObserver(entries=>{
      for (const entry of entries) {
        const item=items.find(item=>item.host===entry.target);
        item.ratio=Math.min(devicePixelRatio||1,2);
        item.width=Math.round(entry.contentRect.width*item.ratio);
        item.height=Math.round(entry.contentRect.height*item.ratio);
        item.canvas.width=item.width;item.canvas.height=item.height;
      }
      still();
    });
    items.forEach(item=>observer.observe(item.host));
    return ()=>{observer.disconnect();cleanups.forEach(dispose=>dispose());};
  }
  const follow=item=>{
    item.cx+=(item.tx-item.cx)*.35;item.cy+=(item.ty-item.cy)*.35;
    const edge=Math.min(item.cx,item.cy,item.width/item.ratio-item.cx,item.height/item.ratio-item.cy);
    item.host.style.setProperty('--value-cursor-opacity',Math.max(0,Math.min(1,edge/48)).toFixed(3));
    const velocity=item.cx-item.pcx;item.pcx=item.cx;
    item.cursor.style.transform=`translate(${item.cx}px,${item.cy}px)`;
    item.tag.style.setProperty('--value-tag-rotation',Math.max(-8,Math.min(8,-velocity*.6)).toFixed(2)+'deg');
  };
  const tick=now=>{
    frame=0;
    if(paused||motion.matches||document.hidden||!items.some(item=>item.visible))return;
    // Forward updates each drawing and its eased cursor on every animation frame.
    time+=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
    items.filter(item=>item.visible).forEach(item=>{draw(item,time);follow(item);});
    frame=requestAnimationFrame(tick);
  };
  const restart=()=>{items.forEach(item=>{item.cursor.hidden=staticOnly||motion.matches||paused;});cancelAnimationFrame(frame);frame=0;last=performance.now();if(motion.matches)still();else if(!paused&&!document.hidden&&items.some(item=>item.visible))frame=requestAnimationFrame(tick);if(button)button.hidden=motion.matches;};
  const resize=new ResizeObserver(entries=>{
    entries.forEach(entry=>{const item=items.find(item=>item.host===entry.target);item.ratio=Math.min(devicePixelRatio||1,2);item.width=Math.round(entry.contentRect.width*item.ratio);item.height=Math.round(entry.contentRect.height*item.ratio);item.canvas.width=item.width;item.canvas.height=item.height;item.state={};});
    still();restart();
  });
  const visible=new IntersectionObserver(entries=>{entries.forEach(entry=>{items.find(item=>item.host===entry.target).visible=entry.isIntersecting;});restart();},{rootMargin:'80px'});
  items.forEach(item=>{resize.observe(item.host);visible.observe(item.host);});
  if(button)listen(button,'click',()=>{paused=!paused;button.querySelector('.craft-button-label').textContent=paused?'Play artwork':'Pause artwork';button.setAttribute('aria-pressed',String(paused));restart();});
  listen(motion,'change',restart);listen(document,'visibilitychange',restart);
  return ()=>{cancelAnimationFrame(frame);resize.disconnect();visible.disconnect();cleanups.forEach(dispose=>dispose());};
}
