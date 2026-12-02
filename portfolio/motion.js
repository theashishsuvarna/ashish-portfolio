(() => {
  const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));
  const props = [...document.querySelectorAll('.prop')];
  const objects = [...props, ...document.querySelectorAll('.project img, .thumb, .sectionhead, footer .wrap')];
  const bodies = new Map();
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const b = bodies.get(entry.target);
      if (entry.isIntersecting) visible.add(b);
      else if (!b.drag) {
        visible.delete(b);
        b.x = b.y = b.vx = b.vy = b.restX = b.restY = 0;
        b.el.style.translate = b.el.style.transform = '';
      }
    }
  }, { rootMargin: '65px' });
  let frame = 0, last = 0;
  function wake() {
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }
  function tick(now) {
    frame = 0;
    const dt = Math.min(2, Math.max(.1, (now-last)/16.67));
    last = now;
    let moving = false;
    for (const b of visible) {
      const tx = b.drag?.tx ?? b.restX, ty = b.drag?.ty ?? b.restY;
      const spring = b.drag ? .26 : b.spring;
      const damping = Math.pow(b.drag ? .65 : .78, dt);
      b.vx = (b.vx + (tx-b.x)*spring*dt)*damping;
      b.vy = (b.vy + (ty-b.y)*spring*dt)*damping;
      b.x += b.vx*dt; b.y += b.vy*dt;
      if (b.el.classList.contains('matcha') && window.pushMatcha) {
        window.pushMatcha(b.vx-(b.lastVx||0), b.vy-(b.lastVy||0));
        b.lastVx=b.vx; b.lastVy=b.vy;
      }
      if (Math.abs(b.x-tx)+Math.abs(b.y-ty)+Math.abs(b.vx)+Math.abs(b.vy) < .1) {
        b.x = tx; b.y = ty; b.vx = b.vy = 0;
      } else moving = true;
      if (b.el.classList.contains('prop')) b.el.style.setProperty('--lift', Math.min(1,(Math.hypot(b.vx,b.vy)/22)+(b.drag ? .38 : 0)).toFixed(3));
      b.el.style.translate = b.x.toFixed(2)+'px '+b.y.toFixed(2)+'px';
      b.el.style.transform = 'rotate('+clamp((b.x*.12+b.y*.18)*b.spin,16).toFixed(2)+'deg)';
    }
    if (moving) frame=requestAnimationFrame(tick);
  }
  for (const [i, el] of objects.entries()) {
    const b = { el, restX:0, restY:0, x:0, y:0, vx:0, vy:0, spring:.045+(i%5)*.013, spin:i%2?-1:1, drag:null, skip:false };
    bodies.set(el,b); observer.observe(el);
    if(el.matches('.sectionhead,footer .wrap')) continue;
    el.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button!==0) return;
      b.skip=false;
      if(reduced.matches) return;
      b.drag={ id:e.pointerId, startX:e.clientX-b.x, startY:e.clientY-b.y, tx:b.x, ty:b.y };
      visible.add(b); el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', e => {
      if (b.drag?.id!==e.pointerId) return;
      const dx=e.clientX-b.drag.startX, dy=e.clientY-b.drag.startY;
      if(Math.hypot(dx-b.restX,dy-b.restY)>8)b.skip=true;
      b.drag.tx=clamp(dx,innerWidth*.30); b.drag.ty=clamp(dy,innerHeight*.30);
      wake();
    });
    const release=e=>{
      if(b.drag?.id!==e.pointerId)return;
      if(b.skip && el.matches('.prop') && e.type==='pointerup'){
        const r=el.getBoundingClientRect(), cx=r.left+r.width/2-b.x, cy=r.top+r.height/2-b.y;
        b.restX=Math.max(20-cx,Math.min(innerWidth-20-cx,b.drag.tx+b.vx*2.4));
        b.restY=Math.max(30-cy,Math.min(innerHeight-30-cy,b.drag.ty+b.vy*2.4));
      }
      b.drag=null;wake();
    };
    el.addEventListener('lostpointercapture',release);
    el.addEventListener('pointercancel',release);
    el.addEventListener('pointerup',release);
    el.addEventListener('click',e=>{
      if(b.skip && e.detail){b.skip=false;e.stopImmediatePropagation();e.preventDefault();return;}
      if(!reduced.matches){b.vy=-13;b.vx=b.spin*5;wake();}
    },true);
  }
  window.tugTabletop=(x,y,dx,dy)=>{
    if(reduced.matches)return;
    for(const el of props){
      const b=bodies.get(el);if(b.drag||!visible.has(b))continue;
      const rect=el.getBoundingClientRect();
      const w=Math.exp(-((rect.left+rect.width/2-x)**2+(rect.top+rect.height/2-y)**2)/62000);
      b.vx+=clamp(dx*.24*w,5); b.vy+=clamp(dy*.24*w,5);
    }
    wake();
  };
  let previous=window.scrollY;
  window.addEventListener('scroll',()=>{
    const delta=clamp(window.scrollY-previous,90);previous=window.scrollY;
    if(reduced.matches)return;
    for(const b of visible){
      if(b.drag)continue;
      b.vy=clamp(b.vy-delta*b.spring*1.45,16);
      b.vx=clamp(b.vx+delta*b.spin*b.spring*.6,8);
    }
    wake();
  },{passive:true});
  document.querySelector('.camera').addEventListener('click',()=>$('next').click());
  const radio=document.querySelector('.radio'),station=$('station'),holder=$('player');
  const sample=new Audio('https://p.scdn.co/mp3-preview/9086f94c6ed4874779d1e7d5a7b1d2916d47738b');
  sample.preload='none';
  function stop(){
    sample.pause(); sample.currentTime=0; holder.replaceChildren();
    station.hidden=true; radio.setAttribute('aria-expanded','false');
    $('radioStatus').textContent=''; $('sample').textContent='Play preview';
    radio.focus({preventScroll:true});
  }
  function open(){
    station.hidden=false;radio.setAttribute('aria-expanded','true');
    const player=document.createElement('iframe');
    player.title='Barsaat by Seedhe Maut — music player';
    player.allow='autoplay; encrypted-media; fullscreen';
    player.referrerPolicy='strict-origin-when-cross-origin';
    if(location.protocol==='file:'){
      playSample(); $('stopRadio').focus({preventScroll:true}); return;
    }else{
      player.src='https://www.youtube.com/embed/l9i_jJhoXGk?autoplay=1&playsinline=1&rel=0';
    }
    holder.replaceChildren(player);$('stopRadio').focus({preventScroll:true});
  }
  function playSample(){
    holder.replaceChildren();
    sample.play().then(()=>{if(!station.hidden){$('sample').textContent='Pause preview';$('radioStatus').textContent='Playing the Spotify preview.';}}).catch(()=>{$('radioStatus').textContent='Use Open full track to listen on Spotify.';});
  }
  radio.onclick=()=>station.hidden?open():stop();
  $('sample').onclick=()=>{if(sample.paused)playSample();else{sample.pause();$('sample').textContent='Resume preview';$('radioStatus').textContent='Preview paused.';}};
  sample.onended=()=>{$('sample').textContent='Replay preview';$('radioStatus').textContent='Preview finished.'};
  $('stopRadio').onclick=stop;
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!station.hidden&&!document.querySelector('dialog[open]'))stop()});
})();
