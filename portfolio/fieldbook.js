(() => {
  const stage=$('work'), rack=$('projects');
  const topics=['Organizational intelligence','Procurement automation','A family assistant','Market expansion'];
  let active=0,position=0,velocity=0,frame=0,lastFrame=0,drag=null,ignoreClick=false;
  const bound=(v,a,b)=>Math.max(a,Math.min(b,v));
  function range(){return Math.max(1,stage.offsetHeight-stage.firstElementChild.offsetHeight);}
  function target(){return bound((scrollY-stage.offsetTop)/range()*3.6-.3,0,3);}
  function jump(n){
    n=bound(n,0,3);
    scrollTo({top:stage.offsetTop+range()*(n+.3)/3.6,behavior:reduced.matches?'instant':'smooth'});
  }
  function detail(i){
    const p=projects[i];
    openDetail('<img class="stamp-detail" src="props/stamp-'+(i+1)+'.webp" alt=""><h2>'+p[0]+'</h2><p class="stamp-info">'+topics[i]+'</p><p>'+p[1]+'</p>'+projectLinks(p));
  }
  const stamps=projects.map((p,i)=>{
    const el=document.createElement('button');el.className='work-stamp';el.setAttribute('aria-label','Open '+p[0]);
    const img=document.createElement('img');img.className='stamp-print';img.src='props/stamp-'+(i+1)+'.webp';img.alt='';img.draggable=false;const print=document.createElement('span');print.className='stamp-fold';
    const reverse=document.createElement('span');reverse.className='stamp-reverse';
    const title=document.createElement('strong');title.textContent=p[0];
    const description=document.createElement('span');description.textContent=p[1];
    reverse.append(title,description);print.append(img,reverse);el.append(print);rack.append(el);
    el.onclick=e=>{if(ignoreClick&&e.detail){ignoreClick=false;return;}if(i===active)detail(i);else jump(i);};
    el.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      drag={id:e.pointerId,start:e.clientX,value:position,delta:0};ignoreClick=false;el.setPointerCapture(e.pointerId);
    };
    el.onpointermove=e=>{
      if(drag?.id!==e.pointerId)return;
      drag.delta=e.clientX-drag.start;ignoreClick ||= Math.abs(drag.delta)>8;wake();
    };
    el.onpointerup=e=>{
      if(drag?.id!==e.pointerId)return;
      const end=drag;drag=null;
      if(Math.abs(end.delta)>32)jump(Math.round(end.value)+(end.delta<0?1:-1));wake();
    };
    el.onpointercancel=()=>{drag=null;wake();};
    return el;
  });
  function draw(){
    const mobile=innerWidth<=680;
    const spacing=mobile?innerWidth*.74:Math.min(innerWidth*.32,500);
    for(let i=0;i<stamps.length;i++){
      const d=i-position,abs=Math.abs(d),fall=Math.min(1,abs),scale=1-.27*fall;
      const angle=d*4+Math.sin(i*2.2+.9)*2+velocity*12;
      const el=stamps[i];
      el.style.transform='translate(-50%,-50%) translate3d('+d*spacing+'px,'+(25*fall)+'px,'+(-54*fall)+'px) rotateZ('+angle+'deg) rotateY('+(-d*5)+'deg) scale('+scale+')';
      el.style.zIndex=String(10-Math.round(abs*3));
      el.style.visibility=abs>2?'hidden':'visible';
    }
    const selected=bound(Math.round(position),0,3);active=selected;
    $('stampTitle').textContent=projects[selected][0];$('stampTopic').textContent=topics[selected];
    $('prevStamp').disabled=selected===0;$('nextStamp').disabled=selected===3;
  }
  function tick(now){
    frame=0;const dt=bound((now-lastFrame)/16.667,.2,1.6);lastFrame=now;
    const dest=drag?bound(drag.value-drag.delta/(innerWidth*.65),0,3):target();
    velocity=(velocity+(dest-position)*.105*dt)*Math.pow(.76,dt);
    position=reduced.matches?dest:position+velocity*dt;
    draw();if(Math.abs(dest-position)+Math.abs(velocity)>.0007)frame=requestAnimationFrame(tick);
  }
  function wake(){if(!frame){lastFrame=performance.now();frame=requestAnimationFrame(tick);}}
  $('openStamp').onclick=()=>detail(active);$('prevStamp').onclick=()=>jump(active-1);$('nextStamp').onclick=()=>jump(active+1);
  stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(active+(e.key==='ArrowLeft'?-1:1));}});
  let spread=0;
  function openSpread(n){
    const dir=n>spread?1:-1;spread=bound(n,0,9);const container=$('spread');
    const pages=[2*spread,2*spread+1].map((i,j)=>{
      const b=document.createElement('button');b.className='mounted';b.onclick=()=>showPrint(i);
      const img=document.createElement('img');img.src='art/'+(i+1)+'.jpg';img.alt='';
      const label=document.createElement('span');label.textContent=scenes[i];b.append(img,label);
      if(!reduced.matches){b.style.transformOrigin=j===0?'right center':'left center';b.animate([{transform:'rotateY('+dir*(j===0?18:57)+'deg)',opacity:.45},{transform:'rotateY(0)',opacity:1}],{duration:470,easing:'cubic-bezier(.19,.72,.2,1)'});}
      return b;
    });
    container.replaceChildren(...pages);$('folio').textContent=(spread+1)+' / 10';
    $('albumPrev').disabled=spread===0;$('albumNext').disabled=spread===9;
  }
  $('albumPrev').onclick=()=>openSpread(spread-1);$('albumNext').onclick=()=>openSpread(spread+1);openSpread(0);
  const table=document.querySelector('.table');
  function scroll(){
    const p=bound(scrollY/travel(),0,1),leave=bound((p-.72)/.28,0,1);
    table.style.setProperty('--depart',reduced.matches?0:leave);
    const approach=bound(p/.26,0,1);
    table.style.setProperty('--ink-reveal',bound((p-.065)/.125,0,1));
    table.style.setProperty('--approach',reduced.matches?0:approach*approach*(3-2*approach));
    wake();
  }
  addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);scroll();
})();

(() => {
  const table=document.querySelector('.table');
  const insect=document.createElement('div');insect.className='butterfly';insect.setAttribute('aria-hidden','true');insect.innerHTML='<span class="wing left"></span><span class="wing right"></span>';
  const sh=document.createElement('div');sh.className='fly-shadow';sh.setAttribute('aria-hidden','true');table.append(sh,insect);
  const wings=insect.children;
  let width=0,height=0,visible=true,raf=0,epoch=performance.now(),last=0,scare=-100,px=0,py=0,aimX=0,aimY=0;
  function resize(){width=innerWidth;height=innerHeight;}
  function loop(now){
    raf=0;const t=(now-epoch)/1000;

    if(visible&&!reduced.matches){
      px+=(aimX-px)*.045;py+=(aimY-py)*.045;
      const phase=t%14,fly=phase<4.8?Math.sin(Math.PI*phase/4.8)**2:0;
      const startled=Math.max(0,1-(t-scare)/2.8);
      const lift=Math.max(fly,startled);
      const sx=width*.58+width*.18*Math.sin(phase*1.2)*fly+startled*width*.08+px*5;
      const sy=height*.23+height*.16*Math.cos(phase*1.55)*fly-startled*height*.12+py*2;
      const fold=(.5+.5*Math.sin(t*(lift>.05?41:3.0)))*(lift>.05?72:18);
      insect.style.transform='translate3d('+sx+'px,'+sy+'px,0) rotate('+(-22+45*Math.sin(phase)*fly)+'deg) scale('+(1+lift*.18)+')';
      wings[0].style.transform='rotateY('+fold+'deg)';wings[1].style.transform='rotateY('+(-fold)+'deg)';
      sh.style.transform='translate('+(sx+3+lift*26)+'px,'+(sy+4+lift*33)+'px) scale('+(1-lift*.22)+')';sh.style.opacity=String(.6-lift*.32);
    }
    if(!document.hidden&&!reduced.matches)raf=requestAnimationFrame(loop);
  }
  const start=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(loop);};
  table.addEventListener('pointermove',e=>{aimX=(e.clientX/width-.5)*2;aimY=(e.clientY/height-.5)*2;
    const r=insect.getBoundingClientRect();if(Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)<53)scare=(performance.now()-epoch)/1000;
  },{passive:true});
  document.addEventListener('visibilitychange',start);
  reduced.addEventListener('change',()=>{if(reduced.matches){cancelAnimationFrame(raf);raf=0;}else start();});
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;}).observe(table);
  addEventListener('resize',resize);resize();start();
})();
