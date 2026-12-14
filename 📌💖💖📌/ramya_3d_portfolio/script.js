const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('navMenu');
toggle.addEventListener('click',()=>{const opened=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(opened));toggle.textContent=opened?'×':'☰';});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';nav.querySelectorAll('a').forEach(a=>a.classList.remove('active'));link.classList.add('active');}));
const sections=[...document.querySelectorAll('main section[id], main .journey-card[id]')];
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const id=entry.target.id;nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+id));}}),{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section=>observer.observe(section));
const scene=document.getElementById('heroScene');
if(window.matchMedia('(pointer:fine)').matches){scene.addEventListener('pointermove',e=>{const r=scene.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;scene.style.backgroundPosition=`calc(50% + ${x*-12}px) calc(43% + ${y*-8}px)`;});scene.addEventListener('pointerleave',()=>scene.style.backgroundPosition='center 43%');}
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('copyEmail').addEventListener('click',async()=>{const status=document.getElementById('copyStatus');try{await navigator.clipboard.writeText('ramya0486a@gmail.com');status.textContent='Copied!';}catch{status.textContent='Email: ramya0486a@gmail.com';}setTimeout(()=>status.textContent='',2200)});

(()=>{
const TO='ramya0486a@gmail.com';
const btn=document.getElementById('getInTouch'),panel=document.getElementById('connectPanel'),form=document.getElementById('connectForm');
const status=document.getElementById('cStatus'),send=document.getElementById('cSend');
const say=(t,ok)=>{status.textContent=t;status.className='f-status '+(ok===true?'ok':ok===false?'err':'')};
function openPanel(){panel.hidden=false;btn.setAttribute('aria-expanded','true');
  setTimeout(()=>{panel.scrollIntoView({behavior:'smooth',block:'center'});document.getElementById('cName').focus({preventScroll:true})},60)}
btn.addEventListener('click',()=>panel.hidden?openPanel():panel.scrollIntoView({behavior:'smooth',block:'center'}));
if(location.hash==='#connect')openPanel();
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const d=Object.fromEntries(new FormData(form));
  if(d._honey)return;
  if(!d.name.trim())return say('Enter your name.',false);
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim()))return say('Enter a valid email address.',false);
  if(d.message.trim().length<10)return say('Write at least 10 characters in your message.',false);
  send.disabled=true;send.textContent='Sending…';say('');
  try{
    const r=await fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({name:d.name.trim(),email:d.email.trim(),topic:d.topic,message:d.message.trim(),_subject:`Portfolio: ${d.topic} from ${d.name.trim()}`,_template:'table',_captcha:'false'})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||j.success==='false'||j.success===false)throw new Error(j.message||'failed');
    say('Message sent. Thank you, I will reply soon.',true);form.reset();
  }catch(err){
    say('Could not send from here. Opening your mail app instead.',false);
    location.href=`mailto:${TO}?subject=${encodeURIComponent('Portfolio: '+d.topic+' from '+d.name)}&body=${encodeURIComponent(d.message+'\n\nFrom: '+d.name+' ('+d.email+')')}`;
  }finally{send.disabled=false;send.textContent='Send message'}
});
})();
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches)document.querySelectorAll('.project-card,.certification-card,.skill,.journey-card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateX(${-y*10}deg) rotateY(${x*10}deg) translateZ(8px)`});c.addEventListener('pointerleave',()=>c.style.transform='')});

/* wow layer */
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const add=(tag,id)=>{const e=document.createElement(tag);e.id=id;document.body.appendChild(e);return e};
const bar=add('div','bar'),sc=()=>bar.style.transform=`scaleX(${scrollY/Math.max(1,document.body.scrollHeight-innerHeight)})`;
addEventListener('scroll',sc,{passive:true});sc();
if(calm)return;
const glow=add('div','glow'),cv=add('canvas','fx'),g=cv.getContext('2d');
let W,H,mx=0,my=0,a=0;
const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();addEventListener('resize',size);
addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';mx=e.clientX/W-.5;my=e.clientY/H-.5});
const pts=Array.from({length:innerWidth<700?45:100},()=>[Math.random()*2-1,Math.random()*2-1,Math.random()*2-1]);
(function draw(){g.clearRect(0,0,W,H);a+=.0015;const c=Math.cos(a+mx),s=Math.sin(a+mx);
 const q=pts.map(([x,y,z])=>{const X=x*c-z*s,Z=x*s+z*c,k=1.6/(2.4+Z);return[W/2+X*k*W*.6,H/2+(y+my*.3)*k*H*.7,k]});
 q.forEach(([x,y,k],i)=>{g.fillStyle='#c5a8ff';g.beginPath();g.arc(x,y,k*2,0,7);g.fill();
  for(let j=i+1;j<q.length;j++){const d=Math.hypot(x-q[j][0],y-q[j][1]);if(d<110){g.strokeStyle=`rgba(120,170,255,${(1-d/110)*.35})`;g.beginPath();g.moveTo(x,y);g.lineTo(q[j][0],q[j][1]);g.stroke()}}});
 requestAnimationFrame(draw)})();
const role=document.querySelector('.role');
if(role){const words=['BCA Student','Full Stack Developer','Cyber Security Enthusiast','Graphic Designer'];role.innerHTML='<span id="typed"></span>';const t=role.firstChild;let w=0,n=0,dir=1;
 (function type(){n+=dir;t.textContent=words[w].slice(0,n);let wait=dir>0?90:40;if(n===words[w].length){dir=-1;wait=1400}else if(n===0){dir=1;w=(w+1)%words.length}setTimeout(type,wait)})()}
const cards=document.querySelectorAll('.certification-card,.project-card,.skill,.journey-card');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
cards.forEach(c=>{c.classList.add('js-reveal');io.observe(c);c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
})();

(()=>{const w=document.getElementById('cubeWrap'),c=document.getElementById('cube'),hint=document.querySelector('.cube-hint');
const faces=c.querySelectorAll('.f'),cards=[...document.querySelectorAll('.project-card')];
let x=-20,y=30,down=false,picked=false,px=0,py=0;
const show=()=>c.style.transform=`rotateX(${x}deg) rotateY(${y}deg)`;
const el=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n};
// Selected card details -> cube faces
function fill(card){
  const title=card.querySelector('h3').textContent,about=card.querySelector('p').textContent;
  const tags=[...card.querySelectorAll('.tags span')].map(t=>t.textContent).join(', ');
  const type=card.querySelector('.art-label').textContent;
  const sets=[[el('strong',title),el('p',about),el('small',tags)],[el('strong','About'),el('p',about)],
    [el('strong',title)],[el('strong','Built with'),el('p',tags)],[el('strong',type)],[el('strong',title)]];
  faces.forEach((f,i)=>f.replaceChildren(...sets[i]));
  cards.forEach(k=>k.classList.toggle('selected',k===card));
  w.setAttribute('aria-label',`${title}. ${about} Built with ${tags}`);
}
function pick(card){
  fill(card);picked=true;
  y=Math.round(y/360)*360;x=0;               // turn the front face towards the viewer
  c.style.transition='transform .7s ease';show();
  hint.textContent=`${card.querySelector('h3').textContent}: drag to rotate`;
  w.scrollIntoView({behavior:'smooth',block:'center'});
}
cards.forEach(k=>{k.addEventListener('click',()=>pick(k));
  k.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(k)}})});
fill(cards[0]);
w.onpointerdown=e=>{down=true;c.style.transition='none';px=e.clientX;py=e.clientY;w.setPointerCapture(e.pointerId)};
w.onpointerup=w.onpointercancel=()=>down=false;
w.onpointermove=e=>{if(!down)return;y+=(e.clientX-px)*.5;x-=(e.clientY-py)*.5;px=e.clientX;py=e.clientY;show()};
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)(function spin(){if(!down&&!picked){y+=.4;show()}requestAnimationFrame(spin)})()})();

/* Viewer: certificates & resume open in-page with a Back button */
(()=>{
const m=document.createElement('div');m.id='viewer';m.hidden=true;
m.innerHTML='<div class="v-bar"><button type="button" class="v-back" aria-label="Back to portfolio">← Back</button><span class="v-title"></span><a class="v-dl" download>↓ Download</a><button type="button" class="v-x" aria-label="Close">✕</button></div><div class="v-body"></div>';
document.body.appendChild(m);
const body=m.querySelector('.v-body'),title=m.querySelector('.v-title'),dl=m.querySelector('.v-dl');
let open=false;
function show(href,label,isPdf){
  body.replaceChildren();
  if(isPdf){const f=document.createElement('iframe');f.src=href;f.title=label;body.appendChild(f)}
  else{const i=document.createElement('img');i.src=href;i.alt=label;body.appendChild(i)}
  title.textContent=label;dl.href=href;dl.setAttribute('download','');
  m.hidden=false;document.body.style.overflow='hidden';
  if(!open){history.pushState({viewer:1},'');open=true}
  m.querySelector('.v-back').focus();
}
function hide(fromPop){
  if(!open)return;open=false;m.hidden=true;body.replaceChildren();document.body.style.overflow='';
  if(!fromPop&&history.state&&history.state.viewer)history.back();
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a.certificate-link, a.resume-btn, .contact-actions a');if(!a)return;
  const href=a.getAttribute('href');if(!href||href.startsWith('#'))return;
  const pdf=/\.pdf$/i.test(href);
  if(pdf&&matchMedia('(pointer:coarse)').matches)return; // phones: normal download
  e.preventDefault();
  const card=a.closest('.certification-card');
  show(href,card?card.querySelector('h3').textContent:'Ramya — Resume',pdf);
});
m.querySelector('.v-back').onclick=m.querySelector('.v-x').onclick=()=>hide(false);
m.addEventListener('click',e=>{if(e.target===body)hide(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')hide(false)});
addEventListener('popstate',()=>hide(true));
})();
