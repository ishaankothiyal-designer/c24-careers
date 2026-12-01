// VAT loader/animation data adapted from Toi Nagasawa's MIT Paper Crumple demo.
import * as THREE from 'three';
import {loadVATData} from './paper-vat.js';
import {fitPaperText} from './paper-text-layout.js';

export async function createPaperLetterScene(root) {
  const host = root.querySelector('[data-paper-canvas]');
  const stage = root.querySelector('[data-paper-stage]');
  const sheet = root.querySelector('[data-paper-sheet]');
  const renderer = new THREE.WebGLRenderer({alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000,0);
  renderer.domElement.setAttribute('aria-hidden','true');
  let data;
  try { data = await loadVATData('/paper-crumple/vat/'); }
  catch (error) { renderer.dispose(); throw error; }
  // Adapt the retained crumple choreography to a landscape sheet, including
  // inverse scaling of normals so the folded surface keeps correct lighting.
  const stretch = 1.5 * data.flat.depth / data.flat.width;
  for (let i=0;i<data.positions.length;i+=3) {
    data.positions[i] *= stretch;
    const nx=data.normals[i]/stretch,ny=data.normals[i+1],nz=data.normals[i+2];
    const length=Math.hypot(nx,ny,nz)||1;
    data.normals[i]=nx/length;data.normals[i+1]=ny/length;data.normals[i+2]=nz/length;
  }
  data.flat.width *= stretch;
  let paperGrain;
  try { paperGrain=await new THREE.ImageLoader().loadAsync('/img/letter/ivory-paper-higgsfield.webp'); }
  catch { /* The warm plain sheet remains usable if the decorative image fails. */ }
  const geometry = new THREE.BufferGeometry();
  const position = new THREE.BufferAttribute(new Float32Array(data.vertexCount*3),3).setUsage(THREE.DynamicDrawUsage);
  const normal = new THREE.BufferAttribute(new Float32Array(data.vertexCount*3),3).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position',position);geometry.setAttribute('normal',normal);
  geometry.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(data.uvs),2));
  geometry.setIndex(data.indices);
  const textureCanvas = document.createElement('canvas');
  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.rotation = Math.PI;texture.center.set(.5,.5);texture.repeat.set(1,-1);
  // Keep the same warm texture as the HTML sheet; a diffuse-only surface turns
  // gray on folds facing away from the key light. Retain gentle fold shading.
  const material = new THREE.MeshStandardMaterial({
    map:texture,color:new THREE.Color().setScalar(.35),
    emissive:0xffffff,emissiveMap:texture,emissiveIntensity:.8,
    roughness:.9,metalness:0,side:THREE.DoubleSide
  });
  const paper = new THREE.Mesh(geometry,material);paper.frustumCulled = false;paper.castShadow=true;paper.receiveShadow=true;
  const scene = new THREE.Scene();scene.add(paper);
  // Use the reference's actual directional/PCF floor shadow. The transparent
  // floor is angled for this front-facing camera and retains the white CSS floor.
  const shadowReceiver = new THREE.Mesh(new THREE.PlaneGeometry(12,12),new THREE.ShadowMaterial({opacity:0,depthWrite:false}));
  // Fade only the floor shadow before the transparent canvas boundary. The
  // paper stays crisp while the projected shadow cannot end in a hard rectangle.
  const shadowViewport = {value:new THREE.Vector2(1,1)};
  shadowReceiver.material.onBeforeCompile = shader => {
    shader.uniforms.shadowViewport = shadowViewport;
    shader.fragmentShader = 'uniform vec2 shadowViewport;\n' + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>', `
      vec2 shadowUv = gl_FragCoord.xy / shadowViewport;
      vec2 edgeDistance = min(shadowUv, 1.0 - shadowUv);
      gl_FragColor.a *= smoothstep(0.0, 0.12, min(edgeDistance.x, edgeDistance.y));
      #include <tonemapping_fragment>
    `);
  };
  shadowReceiver.rotation.x=-Math.PI*.35;
  shadowReceiver.receiveShadow=true;scene.add(shadowReceiver);
  scene.add(new THREE.AmbientLight(0xffffff,1.25));
  const key = new THREE.DirectionalLight(0xffffff,1.15);key.position.set(-2,2.6,1.4);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-4;key.shadow.camera.right=4;key.shadow.camera.top=4;key.shadow.camera.bottom=-3;key.shadow.camera.near=.1;key.shadow.camera.far=12;key.shadow.bias=-.001;key.shadow.normalBias=.03;scene.add(key);
  const camera = new THREE.OrthographicCamera(-1,1,1,-1,.01,50);camera.position.set(0,0,8);
  const face = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1,0,0),new THREE.Vector3(0,0,1),new THREE.Vector3(0,1,0)));
  const center = new THREE.Vector3();let scale=1,last=1,lastWriting=0,paintedWriting=-1;
  const visibleBounds=new THREE.Box3(),visibleVertex=new THREE.Vector3();
  const closedPose=new THREE.Object3D();closedPose.quaternion.copy(face);closedPose.rotateY(.18);closedPose.rotateZ(-.25);
  let inkLayout=null,inkLayoutKey='';
  function drawTexture(writing=lastWriting){
    const rect=sheet.getBoundingClientRect();const factor=1440/rect.width;
    textureCanvas.width=1440;textureCanvas.height=Math.round(rect.height*factor);
    const ctx=textureCanvas.getContext('2d');ctx.scale(factor,factor);ctx.fillStyle=getComputedStyle(sheet).backgroundColor;ctx.fillRect(0,0,rect.width,rect.height);
    if(paperGrain)ctx.drawImage(paperGrain,0,0,rect.width,rect.height);
    const style=getComputedStyle(sheet),pad=parseFloat(style.paddingLeft);
    const layoutKey=[rect.width,rect.height,style.fontSize,style.lineHeight,style.paddingTop,style.paddingBottom,pad,sheet.textContent].join('|');
    if(!inkLayout || inkLayoutKey!==layoutKey){
      const blocks=[...sheet.children].map(el=>{
        const cs=getComputedStyle(el),fontSize=parseFloat(cs.fontSize);
        return {text:cs.textTransform==='uppercase'?el.textContent.trim().toUpperCase():el.textContent.trim(),
          fontSize,fontWeight:cs.fontWeight,fontFamily:cs.fontFamily,lineHeight:parseFloat(cs.lineHeight)||fontSize*1.5,
          marginTop:parseFloat(cs.marginTop)||0,marginBottom:parseFloat(cs.marginBottom)||0,color:cs.color,spacing:cs.letterSpacing,
          signature:el.hasAttribute('data-paper-signature'),body:el.hasAttribute('data-paper-paragraph')};
      });
      inkLayout=fitPaperText(blocks,{width:rect.width,height:rect.height,paddingInline:pad,paddingTop:parseFloat(style.paddingTop),paddingBottom:parseFloat(style.paddingBottom)},(text,metrics)=>{
        ctx.font=metrics.font;ctx.letterSpacing=metrics.spacing;return ctx.measureText(text).width;
      });
      // Center the entire paragraph/signature group inside the paper, matching
      // the HTML fallback, instead of leaving unused space below the signature.
      const offset=Math.max(0,(rect.height-parseFloat(style.paddingBottom)-inkLayout.inkBottom)/2);
      inkLayout.lines.forEach(line=>{line.y+=offset;});
      inkLayout.inkBottom+=offset;
      inkLayoutKey=layoutKey;
    }
    const {lines,totalWidth,inkBottom:y}=inkLayout;
    const bodyProgress=Math.min(1,writing/.86),signatureProgress=Math.max(0,Math.min(1,(writing-.86)/.14));let remaining=totalWidth*bodyProgress;
    for(const line of lines){
      ctx.save();ctx.font=line.font;ctx.fillStyle=line.color;ctx.textBaseline='top';ctx.letterSpacing=line.spacing;
      let fraction=1;if(line.body){fraction=Math.max(0,Math.min(1,remaining/line.width));remaining-=line.width;}if(line.signature)fraction=signatureProgress;
      if(fraction>0){
        if(line.signature){ctx.translate(rect.width-pad-line.width,line.y);ctx.rotate(-Math.PI/60);ctx.beginPath();ctx.rect(-8,-12,(line.width+16)*fraction,line.lineHeight+28);ctx.clip();ctx.fillText(line.line,0,0);ctx.strokeStyle=line.color;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(2,line.lineHeight-7);ctx.quadraticCurveTo(line.width*.45,line.lineHeight-13,line.width*.82,line.lineHeight-9);ctx.stroke();}
        else{ctx.beginPath();ctx.rect(pad-8,0,(line.width+16)*fraction,rect.height);ctx.clip();ctx.fillText(line.line,pad,line.y);}
      }
      ctx.restore();
    }
    root.dataset.paperTextScale=inkLayout.scale.toFixed(3);root.dataset.paperSignature=signatureProgress.toFixed(3);root.dataset.paperInkBottom=y.toFixed(1);root.dataset.paperInkHeight=rect.height.toFixed(1);
    paintedWriting=writing;texture.needsUpdate=true;
  }
  function update(amount,writing=lastWriting){
    root.style.setProperty('--paper-shadow-opacity',`${.07*(1-amount)}`);
    // The reference rests at frame 4: open, with softly curled corners. Keep the
    // existing normalized fold/writing timing and only change its visual pose.
    const openFrame = Math.min(4,data.frameCount-1);
    last=amount;lastWriting=writing;if(Math.abs(writing-paintedWriting)>.001)drawTexture(writing);const frame=openFrame+amount*(data.frameCount-1-openFrame),a=Math.floor(frame),b=Math.min(a+1,data.frameCount-1),mix=frame-a,stride=data.vertexCount*3;
    for(let i=0;i<stride;i++){position.array[i]=data.positions[a*stride+i]*(1-mix)+data.positions[b*stride+i]*mix;normal.array[i]=data.normals[a*stride+i]*(1-mix)+data.normals[b*stride+i]*mix;}
    position.needsUpdate=true;normal.needsUpdate=true;
    paper.quaternion.copy(face);paper.rotateY(amount*.18);paper.rotateZ(-amount*.25);
    paper.scale.setScalar(scale);paper.position.set(0,0,0);
    // Lock the rendered silhouette to the open sheet's visual center. VAT frame
    // centers drift as vertices fold; endpoint interpolation cannot cancel it.
    paper.updateMatrixWorld(true);
    // VAT includes unused vertices; measure only the rendered index set.
    visibleBounds.makeEmpty();
    for(const index of data.indices)visibleBounds.expandByPoint(visibleVertex.fromBufferAttribute(position,index).applyMatrix4(paper.matrixWorld));
    visibleBounds.getCenter(center);paper.position.copy(center).negate();
    shadowReceiver.position.set(0,visibleBounds.min.y-center.y-.015,0);
    shadowReceiver.material.opacity=.24*amount*amount;
    renderer.render(scene,camera);
  }
  function resize(){const width=stage.clientWidth,height=stage.clientHeight;if(!width||!height)return;const aspect=width/height;camera.left=-aspect;camera.right=aspect;camera.top=1;camera.bottom=-1;camera.updateProjectionMatrix();renderer.setSize(width,height);renderer.getDrawingBufferSize(shadowViewport.value);
    scale=Math.min(2*aspect*.9/data.flat.width,2*.96/data.flat.depth,2*840/(height*data.flat.width));
    // A fixed horizon crosses 70% of the closed silhouette. Calculate it once
    // per resize, never from the animated frame, so the floor cannot drift.
    closedPose.scale.setScalar(scale);closedPose.updateMatrixWorld(true);visibleBounds.makeEmpty();
    const stride=data.vertexCount*3,closedFrame=(data.frameCount-1)*stride;
    for(const index of data.indices)visibleBounds.expandByPoint(visibleVertex.fromArray(data.positions,closedFrame+index*3).applyMatrix4(closedPose.matrixWorld));
    const closedHeight=visibleBounds.max.y-visibleBounds.min.y,pin=root.querySelector('.paper-letter__pin');
    const stageTop=stage.getBoundingClientRect().top-pin.getBoundingClientRect().top;
    const horizon=(stageTop+height/2+closedHeight*height*.1)/pin.clientHeight*100;
    root.style.setProperty('--paper-horizon',`${horizon}%`);
    root.style.setProperty('--paper-intro-center',`${pin.clientHeight*horizon/200-stageTop}px`);
    inkLayout=null;inkLayoutKey='';
    root.style.setProperty('--paper-width',`${data.flat.width*scale*height/2}px`);root.style.setProperty('--paper-height',`${data.flat.depth*scale*height/2}px`);drawTexture();update(last);
  }
  host.append(renderer.domElement);new ResizeObserver(resize).observe(stage);resize();
  // A later font load must refresh the same canvas rather than reveal a second UI.
  document.fonts.addEventListener('loadingdone',resize);
  renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();root.classList.remove('is-paper-ready');root.dataset.paperState='fallback';});
  return {update};
}
