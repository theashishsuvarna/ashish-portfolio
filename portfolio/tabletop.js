(() => {
  const table = document.querySelector('.table');
  const canvas = table.querySelector('.cloth');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const bounded = (n,a,b)=>Math.min(b,Math.max(a,n));
  // A pinned lattice of damped springs. The third coordinate is fabric height.
  const nx=30, ny=20, count=(nx+1)*(ny+1);
  const rest=new Float32Array(count*2), pos=new Float32Array(count*3), vel=new Float32Array(count*3);
  const indices=[];
  for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++){
    const k=j*(nx+1)+i;rest[k*2]=i/nx;rest[k*2+1]=j/ny;
    if(i<nx && j<ny)indices.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1);
  }
  const fabric=new Image();fabric.src='props/picnic-weave-4k.jpg';
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});
  let render,ctx,fallbackCanvas;
  function canvasRenderer(){
    fallbackCanvas=document.createElement('canvas');fallbackCanvas.className='cloth';
    fallbackCanvas.style.pointerEvents='none'; canvas.after(fallbackCanvas);
    ctx=fallbackCanvas.getContext('2d');
    return ()=>{
      if(!fabric.naturalWidth)return;
      if(fallbackCanvas.width!==canvas.width||fallbackCanvas.height!==canvas.height){
        fallbackCanvas.width=canvas.width;fallbackCanvas.height=canvas.height;
      }
      const w=canvas.width,h=canvas.height,sx=w/nx,sy=h/ny;
      const crop=cover();
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
        const k=j*(nx+1)+i, x=i*sx+pos[k*3]*w,y=j*sy+pos[k*3+1]*h;
        ctx.setTransform(1+(pos[(k+1)*3]-pos[k*3])*nx,(pos[(k+1)*3+1]-pos[k*3+1])*h/sx,(pos[(k+nx+1)*3]-pos[k*3])*w/sy,1+(pos[(k+nx+1)*3+1]-pos[k*3+1])*ny,x,y);
        ctx.drawImage(fabric,crop.x+i*crop.w/nx,crop.y+j*crop.h/ny,crop.w/nx,crop.h/ny,0,0,sx+1,sy+1);
      }
      ctx.setTransform(1,0,0,1,0,0);
    };
  }
  function cover(){
    const iw=fabric.naturalWidth,ih=fabric.naturalHeight,scale=Math.max(canvas.width/iw,canvas.height/ih);
    const w=canvas.width/scale,h=canvas.height/scale;
    return {x:(iw-w)/2,y:(ih-h)/2,w,h};
  }
  function glRenderer(){
    const shader=(type,source)=>{
      const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
      return sh;
    };
    const program=gl.createProgram();
    gl.attachShader(program,shader(gl.VERTEX_SHADER,`attribute vec2 uv;attribute vec3 offset;attribute float light;uniform vec4 crop;varying vec2 tex;varying float shade;void main(){vec2 p=uv+offset.xy+vec2(-.018,-.055)*offset.z;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);tex=crop.xy+uv*crop.zw;shade=light;}`));
    gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`precision mediump float;uniform sampler2D cloth;varying vec2 tex;varying float shade;void main(){vec3 c=texture2D(cloth,tex).rgb;gl_FragColor=vec4(c*shade,1.);}`));
    gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Fabric shader link');
    gl.useProgram(program);
    function attribute(name,data,n){
      const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);
      const a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,n,gl.FLOAT,false,0,0);return b;
    }
    const light=new Float32Array(count).fill(1);
    attribute('uv',rest,2);const pb=attribute('offset',pos,3),lb=attribute('light',light,1);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
    for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR);
    let uploaded=false;const cropLoc=gl.getUniformLocation(program,'crop');
    return ()=>{
      if(!fabric.naturalWidth)return;
      if(!uploaded){try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,fabric);uploaded=true;}catch{render=canvasRenderer();render();return;}}
      const c=cover();gl.uniform4f(cropLoc,c.x/fabric.width,c.y/fabric.height,c.w/fabric.width,c.h/fabric.height);
      for(let k=0;k<count;k++){
        const right=Math.min(count-1,k+1),down=Math.min(count-1,k+nx+1);
        light[k]=bounded(1+(pos[right*3+2]-pos[k*3+2])*3.3+(pos[down*3+2]-pos[k*3+2])*2.4,.60,1.27);
      }
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferSubData(gl.ARRAY_BUFFER,0,pos);
      gl.bindBuffer(gl.ARRAY_BUFFER,lb);gl.bufferSubData(gl.ARRAY_BUFFER,0,light);
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    };
  }
  try{render=gl ? glRenderer() : canvasRenderer();}catch{render=canvasRenderer();}
  let grab=null,raf=0,last=0,clock=0,visible=true;
  function size(){
    const dpr=Math.min(2,devicePixelRatio||1);
    canvas.width=Math.round(table.clientWidth*dpr);canvas.height=Math.round(table.clientHeight*dpr);
    render();
  }
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    canvas.style.opacity='0';
    render=canvasRenderer();
    render();
  });
  fabric.onload=size;new ResizeObserver(size).observe(table);
  const start=()=>{if(!raf&&visible&&!motion.matches){last=performance.now();raf=requestAnimationFrame(frame);}};
  function frame(now){
    raf=0;const dt=bounded((now-last)/16.667,.15,1.6);last=now;clock+=dt/60;
    // Integrate with small steps so a delayed touch frame cannot destabilize the mesh.
    for(let step=0;step<2;step++){
      const t=dt/2;
      for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){
        const k=j*(nx+1)+i,p=k*3,u=rest[k*2],v=rest[k*2+1];
        const wind=.024*Math.sin(u*13+clock*1.8+v*5)*Math.sin(v*Math.PI)*Math.sin(u*Math.PI);
        const dx=grab?(u-grab.sx)*canvas.clientWidth:0,dy=grab?(v-grab.sy)*canvas.clientHeight:0;
        const weight=grab?Math.exp(-(dx*dx+dy*dy)/19500):0;
        const targets=[(grab?.dx||0)*weight,(grab?.dy||0)*weight,wind+weight*(.22+Math.min(.20,Math.hypot(grab?.dx||0,grab?.dy||0)))];
        for(let a=0;a<3;a++){
          const q=p+a,lap=pos[q-3]+pos[q+3]+pos[q-(nx+1)*3]+pos[q+(nx+1)*3]-4*pos[q];
          vel[q]=(vel[q]+(lap*.21+(targets[a]-pos[q])*(weight>.1?.16:.035))*t)*Math.pow(.92,t);
        }
      }
      for(let q=0;q<pos.length;q++)pos[q]+=vel[q]*t;
    }
    render();if(visible&&!motion.matches)raf=requestAnimationFrame(frame);
  }
  function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};}
  canvas.onpointerdown=e=>{if(motion.matches||!e.isPrimary||e.button!==0)return;const p=point(e);grab={id:e.pointerId,sx:p.x,sy:p.y,dx:0,dy:0};canvas.setPointerCapture(e.pointerId);table.classList.add('handling');start();};
  let prev=null;
  canvas.onpointermove=e=>{
    const p=point(e);
    if(grab?.id===e.pointerId){if(prev)window.tugTabletop?.(e.clientX,e.clientY,(p.x-prev.x)*canvas.clientWidth,(p.y-prev.y)*canvas.clientHeight);grab.dx=bounded(p.x-grab.sx,-.20,.20);grab.dy=bounded(p.y-grab.sy,-.22,.22);}
    else if(prev&&!motion.matches && e.pointerType==='mouse'){
      const k=bounded(Math.round(p.y*ny),1,ny-1)*(nx+1)+bounded(Math.round(p.x*nx),1,nx-1);
      vel[k*3+2]+=Math.min(.025,Math.hypot(p.x-prev.x,p.y-prev.y)*.6);
    }
    prev=p;start();
  };
  canvas.onpointerleave=()=>{prev=null;};
  canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{if(grab?.id===e.pointerId){grab=null;table.classList.remove('handling');}};
  let oldScroll=scrollY;
  addEventListener('scroll',()=>{const d=bounded((scrollY-oldScroll)/6000,-.012,.012);oldScroll=scrollY;if(!visible||motion.matches)return;
    for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){const k=j*(nx+1)+i;vel[k*3+1]+=d*Math.sin(i*Math.PI/nx)*Math.sin(j*Math.PI/ny);vel[k*3+2]+=d*.85*Math.sin(i*.48+j*.30);}
    start();
  },{passive:true});
  function restMotion(){if(motion.matches){cancelAnimationFrame(raf);raf=0;grab=null;pos.fill(0);vel.fill(0);render();}else start();}
  motion.addEventListener('change',restMotion);
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)start();else{cancelAnimationFrame(raf);raf=0;}});io.observe(table);
})();

(() => {
  const ribs=document.createElement('div');
  ribs.className='paper-ribs';ribs.inert=true;ribs.setAttribute('aria-hidden','true');card.append(ribs);
  let slices=[], width=0, depth=0;
  function faceStrip(source,isBack,index,total){
    const panel=document.createElement('div'),wrap=document.createElement('div');
    panel.className='paper-panel'+(isBack?' reverse':'');
    const face=document.createElement('div');
    face.className=source.className+' copy';
    for(const child of source.children)face.append(child.cloneNode(true));
    for(const el of face.querySelectorAll('[id]'))el.removeAttribute('id');
    wrap.style.cssText='position:absolute;top:0;bottom:0;width:'+width+'px;left:'+(-width*(isBack?total-1-index:index)/total)+'px';
    panel.append(wrap);wrap.append(face);return panel;
  }
  function build(){
    width=deck.clientWidth;if(!width)return;
    const total=innerWidth<650?12:18,frag=document.createDocumentFragment();
    slices=[];
    for(let i=0;i<total;i++){
      const rib=document.createElement('div');rib.className='paper-rib';
      rib.style.width=(width/total+.55)+'px';
      rib.append(faceStrip(front,false,i,total),faceStrip(back,true,i,total));
      frag.append(rib);slices.push(rib);
    }
    ribs.replaceChildren(frag);window.posePostcard(angle,x,y);
  }
  const castShadow=deck.querySelector('.paper-shadow');
  window.posePostcard=(turn,dragX,dragY)=>{
    if(!slices.length)return;
    const phase=Math.sin(turn*Math.PI/180);
    const lift=reduced.matches?0:Math.min(1,Math.abs(phase)+Math.hypot(dragX,dragY)/190);
    castShadow.style.transform='translate('+(6+lift*10)+'px,'+(8+lift*23)+'px) scaleX('+(1-.43*lift)+') rotate('+(-6+turn*.04)+'deg)';
    castShadow.style.filter='blur('+(5+lift*10)+'px)';
    const curl=reduced.matches?0:phase*.96+Math.max(-.52,Math.min(.52,dragX/140+dragY/240));
    const curved=Math.abs(curl)>.018;card.classList.toggle('is-curved',curved);
    deck.classList.toggle('bending',curved);ribs.hidden=!curved;
    if(!curved)return;
    const n=slices.length, sw=width/n, segments=[];
    let px=0,pz=0;
    for(let i=0;i<n;i++){
      const u=(i+.5)/n;
      const tilt=curl*((u-.5)*1.9+.22*Math.sin(u*Math.PI*2-turn*.018));
      const dx=sw*Math.cos(tilt),dz=-sw*Math.sin(tilt);
      segments.push([px+dx/2,pz+dz/2,tilt]);px+=dx;pz+=dz;
    }
    depth=segments[Math.floor(n/2)][1];
    for(let i=0;i<n;i++){
      const [cx,cz,tilt]=segments[i],el=slices[i];
      el.style.transform='translate3d('+(cx+(width-px)/2-sw/2)+'px,0,'+(cz-depth+8*Math.abs(curl))+'px) rotateY('+tilt+'rad)';
      el.style.setProperty('--shade',Math.min(.27,Math.abs(tilt)*.27));
    }
  };
  new ResizeObserver(build).observe(deck);
  new MutationObserver(()=>{for(const img of ribs.querySelectorAll('.picture img'))img.src=$('heroArt').src;}).observe($('heroArt'),{attributes:true,attributeFilter:['src']});
  build();
})();

(async () => {
  const glass=document.querySelector('.matcha');
  function loadImage(name){
    const image=new Image();image.src='props/'+name;
    return image.decode().then(()=>image);
  }
  let layers;
  try{layers=await Promise.all(['matcha-liquid.webp','matcha-rim.png','ice-1.png','ice-2.png','ice-3.png','ice-4.png'].map(loadImage));}catch{return;}
  const [liquid,rim,...iceImages]=layers;
  const surface=document.createElement('canvas');surface.setAttribute('aria-hidden','true');
  surface.width=surface.height=320;
  const ctx=surface.getContext('2d');if(!ctx)return;
  const wall=document.createElement('span');
  wall.className='tumbler-wall';wall.setAttribute('aria-hidden','true');
  glass.append(wall,surface);glass.classList.add('live-glass');
  const cubeSize=46, ice=[[-28,-31],[32,-25],[-24,33],[32,31]].map(([x,y],i)=>({
    x,y,vx:0,vy:0,angle:i*.65,spin:0,texture:iceImages[i],mass:.79+i*.13
  }));
  let x=0,y=0,vx=0,vy=0,rotation=0,swirl=0,time=0,last=0,raf=0,visible=true;
  const limit=(n,max)=>Math.max(-max,Math.min(max,n));
  function start(){
    if(!visible||raf)return;
    last=performance.now();raf=requestAnimationFrame(frame);
  }
  const milk=milkSurface();
  const tip={x:20,y:-20,vx:0,vy:0};
  // Three projected points retain the correct pointer coordinates while the table
  // zooms and the glass rotates. All physics below uses a 200-unit cup diameter.
  const basis = [[50,50],[100,50],[50,100]].map(([left,top]) => {
    const marker = document.createElement('i');
    marker.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none;left:'+left+'%;top:'+top+'%';
    marker.setAttribute('aria-hidden','true');
    glass.append(marker);
    return marker;
  });
  function localPoint(event) {
    const [o,u,v] = basis.map(marker => marker.getBoundingClientRect());
    const ax=u.x-o.x, ay=u.y-o.y, bx=v.x-o.x, by=v.y-o.y;
    const dx=event.clientX-o.x, dy=event.clientY-o.y, det=ax*by-ay*bx;
    return {x:100*(dx*by-dy*bx)/det,y:100*(ax*dy-ay*dx)/det};
  }
  const handle={x:51,y:-97};
  let hovering=false, aimX=handle.x, aimY=handle.y, flow=0, grip=null, skipSip=false;
  function aim(event) {
    if(reduced.matches || !event.isPrimary || (event.buttons && !grip))return;
    const point=localPoint(event), radius=Math.hypot(point.x,point.y);
    const fraction=Math.min(1,93/Math.max(radius,.001));
    aimX=point.x*fraction; aimY=point.y*fraction;
    if(!hovering && targetFill)milk.pour();
    hovering=true;start();
  }
  function releaseStraw(){hovering=false;aimX=51;aimY=-97;start();}
  glass.addEventListener('pointerdown',event=>{
    if(!event.isPrimary||event.button!==0)return;
    skipSip=false;
    const p=localPoint(event);
    if(reduced.matches || Math.hypot(p.x,p.y)>90)return;
    event.stopImmediatePropagation();
    grip={id:event.pointerId,x:event.clientX,y:event.clientY};
    glass.setPointerCapture(event.pointerId);
    aim(event);
  },true);
  glass.addEventListener('pointermove',event=>{
    if(grip && Math.hypot(event.clientX-grip.x,event.clientY-grip.y)>5)skipSip=true;
    aim(event);
  });
  glass.addEventListener('pointerenter',aim);
  glass.addEventListener('pointerleave',()=>{if(!grip)releaseStraw()});
  for(const name of ['pointerup','pointercancel','lostpointercapture']){
    glass.addEventListener(name,event=>{
      if(grip?.id!==event.pointerId)return;
      grip=null;
      if(name!=='pointerup'||event.pointerType!=='mouse'||!glass.matches(':hover'))releaseStraw();
    });
  }
  glass.addEventListener('click',event=>{
    if(skipSip && event.detail){event.stopImmediatePropagation();event.preventDefault();}
    skipSip=false;
  },true);
  function stir(dt) {
    const orbit=hovering?1:0;
    const follow=1-Math.exp(-dt*.60);
    handle.x+=(aimX-handle.x)*follow;handle.y+=(aimY-handle.y)*follow;
    const rawX=hovering ? handle.x-28 : 20, rawY=hovering ? handle.y+46 : -20;
    const inside=Math.min(1,76/Math.max(1,Math.hypot(rawX,rawY)));
    const tx=rawX*inside, ty=rawY*inside;
    tip.vx=(tip.vx+(tx-tip.x)*.24*dt)*Math.pow(.64,dt);
    tip.vy=(tip.vy+(ty-tip.y)*.24*dt)*Math.pow(.64,dt);
    tip.x+=tip.vx*dt;tip.y+=tip.vy*dt;
    const torque=limit((tip.x*tip.vy-tip.y*tip.vx)*.015,3);
    flow+=(torque*orbit-flow)*(1-Math.exp(-dt*(hovering?.095:.035)));
    const sx=handle.x-tip.x,sy=handle.y-tip.y;
    glass.style.setProperty('--tip-x',tip.x*.5+'%');
    glass.style.setProperty('--tip-y',tip.y*.5+'%');
    glass.style.setProperty('--shaft',Math.max(5,Math.hypot(sx,sy)*.5)+'%');
    glass.style.setProperty('--lean',Math.atan2(sx,-sy)+'rad');
    if(fill>.015)milk.evolve(dt,tip,flow);
    for(const cube of ice){
      const dx=cube.x-tip.x,dy=cube.y-tip.y,dist=Math.max(.01,Math.hypot(dx,dy));
      const push=Math.max(0,25-dist)*.14*orbit;
      cube.vx+=(dx/dist*push-cube.y*flow*.0021*fill)*dt;
      cube.vy+=(dy/dist*push+cube.x*flow*.0021*fill)*dt;
      cube.spin+=flow*.0009*fill*dt;
    }
  }
  let fill=1, targetFill=1;
  glass.addEventListener('click',()=>{
    targetFill=targetFill===0?1:0;
    if(targetFill){milk.reset();if(hovering)milk.pour();}
    glass.setAttribute('aria-label',targetFill?'Drink the iced matcha':'Refill the matcha glass');
    if(reduced.matches)fill=targetFill;
    start();
  });
  window.pushMatcha=(ax,ay)=>{
    if(reduced.matches||Math.abs(ax)+Math.abs(ay)<.012)return;
    vx-=limit(ax*.92,12);vy-=limit(ay*.92,12);
    swirl+=limit((ay-ax)*.0012,.045);
    for(const c of ice){c.vx-=limit(ax*.48/c.mass,7);c.vy-=limit(ay*.48/c.mass,7);c.spin+=limit((c.x*ay-c.y*ax)*.000035,.035);}
    start();
  };
  function frame(now){
    raf=0;const dt=Math.min(1.6,Math.max(.1,(now-last)/16.67));last=now;time+=dt;
    stir(dt);
    vx=(vx-x*.065*dt)*Math.pow(.939,dt);vy=(vy-y*.065*dt)*Math.pow(.939,dt);
    x=limit(x+vx*dt,34);y=limit(y+vy*dt,34);
    swirl*=Math.pow(.965,dt);rotation+=(swirl+flow*.009*fill)*dt;
    for(const c of ice){
      c.vx=(c.vx+vx*.032*dt)*Math.pow(.948,dt);c.vy=(c.vy+vy*.032*dt)*Math.pow(.948,dt);
      c.x+=c.vx*dt;c.y+=c.vy*dt;c.spin*=Math.pow(.965,dt);c.angle+=c.spin*dt;
      const d=Math.hypot(c.x,c.y);
      if(d>67){const nx=c.x/d,ny=c.y/d;c.x=nx*67;c.y=ny*67;const normal=Math.max(0,c.vx*nx+c.vy*ny);c.vx-=1.45*normal*nx;c.vy-=1.45*normal*ny;c.spin+=normal*.004;}
    }
    for(let i=0;i<ice.length;i++)for(let j=i+1;j<ice.length;j++){
      const a=ice[i],b=ice[j],dx=b.x-a.x,dy=b.y-a.y,dist=Math.max(.01,Math.hypot(dx,dy)),gap=37-dist;
      if(gap<=0)continue;
      const nx=dx/dist,ny=dy/dist,imp=Math.max(0,(a.vx-b.vx)*nx+(a.vy-b.vy)*ny)*.66;
      a.x-=nx*gap/2;a.y-=ny*gap/2;b.x+=nx*gap/2;b.y+=ny*gap/2;
      a.vx-=nx*imp;a.vy-=ny*imp;b.vx+=nx*imp;b.vy+=ny*imp;
    }
    ctx.setTransform(1.6,0,0,1.6,160,160);ctx.clearRect(-100,-100,200,200);
    ctx.save();ctx.beginPath();ctx.arc(0,0,96,0,Math.PI*2);ctx.clip();
    const change=targetFill-fill;
    fill=Math.abs(change)<.004?targetFill:fill+change*(1-Math.exp(-dt*.075));
    const base=ctx.createRadialGradient(-16,-22,5,0,0,95);
    base.addColorStop(0,'rgba(255,255,245,.19)');base.addColorStop(.70,'rgba(183,201,165,.20)');base.addColorStop(.91,'rgba(67,80,58,.36)');base.addColorStop(1,'rgba(252,255,233,.7)');
    ctx.fillStyle=base;ctx.fillRect(-100,-100,200,200);
    ctx.save();ctx.beginPath();ctx.arc(0,3,76,0,Math.PI*2);ctx.strokeStyle='rgba(255,255,243,.55)';ctx.lineWidth=2;ctx.stroke();ctx.restore();
    ctx.save();ctx.scale(.81+.19*fill,.81+.19*fill);ctx.beginPath();ctx.arc(0,0,96,0,Math.PI*2);ctx.clip();ctx.globalAlpha=fill;ctx.rotate(rotation);
    // Overscan keeps the glass filled as the textured surface oscillates under the rim.
    for(let row=0;row<32;row++){
      const wave=Math.sin(row/5-time*.10);
      ctx.drawImage(liquid,0,row*liquid.height/32,liquid.width,liquid.height/32,-117+x*.25+wave*y*.16,-117+row*234/32+y*.22,234,234/32+1);
    }
    ctx.restore();
    // The piece below the waterline refracts away from the exposed shaft.
    const speed=Math.hypot(tip.vx,tip.vy),wakeStrength=Math.min(1,speed*.19+Math.abs(flow)*.18);
    ctx.save();ctx.globalAlpha=fill;ctx.drawImage(milk.layer,-100,-100,200,200);ctx.restore();
    ctx.save();
    ctx.lineCap='round';ctx.lineWidth=6;ctx.strokeStyle='rgba(226,239,193,'+(.18+.22*(1-fill))+')';
    ctx.beginPath();ctx.moveTo(tip.x,tip.y);ctx.lineTo(tip.x-(handle.x-tip.x)*.29,tip.y-(handle.y-tip.y)*.29);ctx.stroke();
    if(wakeStrength>.035 && fill>.04){
      ctx.translate(tip.x,tip.y);ctx.rotate(Math.atan2(tip.vy,tip.vx));
      for(let j=0;j<3;j++){const phase=(time*.026+j/3)%1;
        ctx.beginPath();ctx.ellipse(-phase*9,0,6+phase*21,5+phase*15,0,.72,5.56);
        ctx.strokeStyle='rgba(247,255,223,'+(.55*wakeStrength*(1-phase)*fill)+')';ctx.lineWidth=1.15;ctx.stroke();}
    }
    ctx.restore();
    for(const c of ice){
      ctx.save();ctx.globalAlpha=.48+.52*fill;ctx.translate(c.x*(.82+.18*fill),c.y*(.82+.18*fill)+3*(1-fill));ctx.scale(.78+.22*fill,.78+.22*fill);ctx.rotate(c.angle);
      ctx.shadowColor='rgba(39,66,24,.36)';ctx.shadowBlur=3;ctx.shadowOffsetY=2;
      ctx.drawImage(c.texture,-cubeSize/2,-cubeSize/2,cubeSize,cubeSize);ctx.restore();
    }
    const energy=Math.min(1,(Math.hypot(x,y)+Math.hypot(vx,vy))*.035);
    if(energy>.01){
      ctx.save();ctx.rotate(Math.atan2(y,x));
      for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(x*.04,y*.04,83-i*9+Math.sin(time*.13+i)*2,84-i*8,0,-1.15+i*.09,.97+i*.09);ctx.strokeStyle='rgba(253,255,213,'+energy*(.45-i*.11)+')';ctx.lineWidth=1.3-i*.25;ctx.stroke();}
      ctx.restore();
    }
    ctx.restore();ctx.drawImage(rim,-100,-100,200,200);
    const moving=Math.abs(vx)+Math.abs(vy)+Math.abs(x)+Math.abs(y)+Math.abs(swirl)*100+ice.reduce((s,c)=>s+Math.hypot(c.vx,c.vy)+Math.abs(c.spin)*15,0);
    if(visible&&(Math.abs(targetFill-fill)>.001||moving>.055||Math.abs(flow)>.01||Math.hypot(handle.x-aimX,handle.y-aimY)>.10||Math.hypot(tip.vx,tip.vy)>.015)&&!reduced.matches)raf=requestAnimationFrame(frame);
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)start();else{cancelAnimationFrame(raf);raf=0;}}).observe(glass);
  start();
})();
