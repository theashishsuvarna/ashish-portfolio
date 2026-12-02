const $ = id => document.getElementById(id);
const scenes = ['Himalayan prayer flags','Kolkata tram','Jatayu sculpture','Desert arch','Living root bridge','Palace pavilion','Kathakali','Varanasi ghats','Kerala backwaters','Desert caravan','Red Fort','Bamboo village','Temple blossoms','Ladakh monastery','Bengal tiger','Himalayan valley','Mountain pass','Hill cottage','Palace courtyard','Peacock'];
const projects = [
 ['AIKYA','An organization builder and simulator for finding overlapping roles and reporting bottlenecks. Search the organization in natural language and model workforce changes.','aikya','aikyaos.vercel.app',5],
 ['NEXORA','A procurement workspace for vendor onboarding, RFQs, orders and invoicing. Its AI copilot compares quotes and helps teams understand spend.','Nexora-Procurement-OS','osnexora.vercel.app',2],
 ['ALEXAAUDE','A concept for a persistent family assistant that learns household schedules, finances and responsibilities to help with everyday planning.','alexaaude','alexaaude.vercel.app',9],
 ['REVANTA AI','Market analysis and localization workflows designed to help businesses research new markets and plan cross-border expansion.','revantaai','revantaai.vercel.app',17]
];
function projectLinks(p) {
 return '<div class="links"><a href="https://'+p[3]+'">Live demo</a><a href="https://github.com/theashishsuvarna/'+p[2]+'">Source code</a></div>';
}
const modal=$('modal');
function openDetail(html) {
 $('detail').innerHTML=html;
 if(!modal.open) modal.showModal();
 modal.scrollTop=0;
}
$('minimal').onclick=()=>openDetail(`
  <div class="resume-view"><div class="profile-intro"><div class="resume-intro"><span class="location">Navi Mumbai, India</span>
  <h1>Ashish Suvarna<span>.</span></h1><p>Software engineer and product builder working across AI, fintech, procurement and community platforms.</p>
  <div class="resume-actions"><a href="ADS.pdf" download>Download résumé ↓</a><a href="mailto:ashishsuvarna23@gmail.com">Email me ↗</a></div></div><img class="profile-photo" src="props/ashish-portrait.webp" width="490" height="580" alt="Ashish Suvarna taking a mirror selfie"></div>
  <h2>Selected work</h2><div class="resume-projects">${projects.map((p,i)=>`<article><div class="project-cover cover-${i}"><img src="props/stamp-${i+1}.webp" alt=""></div><h3>${p[0]}</h3><p>${p[1]}</p>${projectLinks(p)}</article>`).join('')}</div>
  <div class="resume-notes"><section><h2>Experience</h2><p>Freelance web developer, designer and video editor. Websites, UI, graphics and short-form content for creators and clients.</p></section>
  <section><h2>Education</h2><p>B.Tech. in Computer Technology · 2024–2028<br>Ratan Tata Maharashtra State Skills University, Kharghar</p></section>
  <section><h2>Toolkit</h2><p>Python, TypeScript, SQL, Java, React, Next.js, Tailwind CSS, PostgreSQL, MySQL, Git and Figma.</p></section></div></div>`);
$('close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close();}});
function showPrint(i){
 openDetail('<small>POSTCARD '+(i+1)+' / '+scenes.length+'</small><h2>'+scenes[i]+'</h2><img src="art/'+(i+1)+'.jpg" alt="'+scenes[i]+'"><div class="links"><button id="prevPrint">Previous</button><button id="nextPrint">Next</button></div>');
 $('prevPrint').onclick=()=>{showPrint((i+19)%20);$('prevPrint').focus()};
 $('nextPrint').onclick=()=>{showPrint((i+1)%20);$('nextPrint').focus()};
}
let art=0;
function changeArt(dir){art=(art+dir+scenes.length)%scenes.length;$('heroArt').src='art/'+(art+1)+'.jpg';$('heroArt').alt=scenes[art];if(!reduced.matches)$('heroArt').animate([{opacity:.55,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],{duration:320});}
$('previous').onclick=()=>{changeArt(-1);if(onBack)scrollToSide(false)};
$('next').onclick=()=>{changeArt(1);if(onBack)scrollToSide(false)};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const card=$('card'),front=$('front'),back=$('back'),deck=document.querySelector('.deck');
let onBack=false,angle=0,angularSpeed=0,frame=0,x=0,y=0,vx=0,vy=0,targetX=0,targetY=0,drag=null,dragged=false;
function travel(){return Math.max(1,$('home').offsetHeight-document.querySelector('.table').offsetHeight)}
function scrollToSide(reverse){window.scrollTo({top:reverse?travel()*.92:0,behavior:reduced.matches?'instant':'smooth'})}
function update(){
 frame=0;
 const progress=Math.max(0,Math.min(1,(window.scrollY/travel()-.38)/.46));
 const goal=reduced.matches?(progress>.5?180:0):180*progress*progress*(3-2*progress);
 angularSpeed=(angularSpeed+(goal-angle)*.11)*.73;angle=reduced.matches?goal:angle+angularSpeed;
 vx=(vx+(targetX-x)*.15)*.72;vy=(vy+(targetY-y)*.15)*.72;x+=vx;y+=vy;
 card.style.transform='translate3d('+x+'px,'+y+'px,0) rotateZ('+(-10+angle/23+x*.035)+'deg) rotateY('+(angle+x*.12)+'deg) rotateX('+(-y*.1)+'deg)';
 if (window.posePostcard) window.posePostcard(angle, x, y);
 const reverse=angle>90;
 if(reverse!==onBack){onBack=reverse;front.inert=reverse;back.inert=!reverse;$('flip').textContent=reverse?'Turn back':'Scroll to flip'}
 if(Math.abs(goal-angle)+Math.abs(angularSpeed)+Math.abs(x-targetX)+Math.abs(y-targetY)+Math.abs(vx)+Math.abs(vy)>.025)wake();
}
function wake(){if(!frame)frame=requestAnimationFrame(update)}
window.addEventListener('scroll',wake,{passive:true});window.addEventListener('resize',wake);wake();
front.onpointerdown=e=>{if(e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};dragged=false;front.setPointerCapture(e.pointerId)};
front.onpointermove=e=>{if(reduced.matches)return;if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;dragged ||= Math.abs(dx)+Math.abs(dy)>8;targetX=Math.max(-110,Math.min(110,dx));targetY=Math.max(-65,Math.min(65,dy));}else if(e.pointerType==='mouse'){const b=deck.getBoundingClientRect();targetX=((e.clientX-b.left)/b.width-.5)*16;targetY=((e.clientY-b.top)/b.height-.5)*16}wake()};
function release(e){if(!drag)return;if(e.type==='pointerup'&&Math.abs(e.clientX-drag.x)>55)changeArt(e.clientX<drag.x?1:-1);drag=null;targetX=targetY=0;wake()}
front.onpointerup=release;front.onpointercancel=release;front.onpointerleave=()=>{if(!drag){targetX=targetY=0;wake()}};
front.onclick=e=>{if(!dragged||e.detail===0)scrollToSide(true);dragged=false};
$('flipBack').onclick=()=>scrollToSide(false);$('flip').onclick=()=>scrollToSide(!onBack);
const menu=$('menu'),menuBtn=$('menuBtn');
function closeMenu(){menu.hidden=true;menuBtn.setAttribute('aria-expanded','false')}
menuBtn.onclick=()=>{menu.hidden=!menu.hidden;menuBtn.setAttribute('aria-expanded',String(!menu.hidden))};
document.addEventListener('click',e=>{if(e.target!==menuBtn)closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeMenu();menuBtn.focus()}});
