// Language and navigation. Static bilingual content; no remote translation service.
const pages = [...document.querySelectorAll('[data-page]')];
const nav = [...document.querySelectorAll('[data-nav]')];
const langButtons = [...document.querySelectorAll('[data-lang]')];
let language = 'en';
try { const saved = localStorage.getItem('poliana-language'); if (['en','pt'].includes(saved)) language = saved; else if (navigator.language.toLowerCase().startsWith('pt')) language = 'pt'; } catch (_) {}
{const q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='pt')language=q;}
const pageNames = {home:['Cybersecurity & Digital Investigation','Cibersegurança e Investigação Digital'],about:['About','Sobre'],projects:['Projects','Projetos'],investigations:['Case files','Investigações'],contact:['Contact','Contato']};
let currentPage = 'home',booted=false;
function updateTitle(){ document.title = 'Poliana — '+pageNames[currentPage][language==='pt'?1:0]; }
function setLanguage(value){
 language=value; const index=value==='pt'?1:0;
 document.documentElement.lang=value==='pt'?'pt-BR':'en';
 document.querySelectorAll('[data-i]').forEach(el=>{ const words=translations[el.dataset.i]; if(words)el.innerHTML=words[index]; });
 langButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===value)));
 document.querySelector('.topnav').setAttribute('aria-label',index?'Navegação principal':'Main navigation');
 document.querySelector('meta[name=description]').content=index?'Poliana — Portfólio em desenvolvimento de sistemas, cibersegurança e investigação digital.':'Poliana — Software development, cybersecurity and digital investigation.';
 updateTitle(); updateMotionLabel(); renderProjects(); if(typeof refreshThemeLabel === "function") refreshThemeLabel();
 try{localStorage.setItem('poliana-language',value);}catch(_){}
}
langButtons.forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
function navigate(){
 const name=location.hash.slice(1)||'home';
 currentPage=pages.some(p=>p.dataset.page===name)?name:'home';
 pages.forEach(p=>p.hidden=p.dataset.page!==currentPage);
 nav.forEach(a=>{const active=a.dataset.nav===currentPage;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 updateTitle(); window.scrollTo({top:0,behavior:'instant'});
 if(booted){const h=document.querySelector('[data-page="'+currentPage+'"] h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
}
document.querySelector('#main').tabIndex=-1;
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();document.querySelector('#main').focus();});
window.addEventListener('hashchange',()=>{if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.startViewTransition(navigate);else navigate();});
// Cards are populated from projects-data.js. Text content is inserted safely.
const statusLabels={development:['IN DEVELOPMENT','EM DESENVOLVIMENTO'],completed:['COMPLETED','CONCLUÍDO'],academic:['ACADEMIC WORK','TRABALHO ACADÊMICO']};
function renderProjects(){
 const grid=document.getElementById('project-grid'),pt=language==='pt',idx=pt?1:0;
 grid.querySelectorAll('[data-generated]').forEach(el=>el.remove());
 for(const p of portfolioProjects){
  const card=document.createElement('article');card.className='work-card';card.dataset.project=p.status;card.dataset.generated='true';
  const top=document.createElement('div');top.className='card-top';const icon=document.createElement('span');icon.className='file-icon';icon.textContent='◎';const status=document.createElement('span');status.className='status';status.textContent=(statusLabels[p.status]||statusLabels.development)[idx];top.append(icon,status);
  const title=document.createElement('h3');title.textContent=p.name;const desc=document.createElement('p');desc.textContent=p.description[language];const tags=document.createElement('div');tags.className='tags';for(const t of p.technologies){const span=document.createElement('span');span.textContent=t;tags.append(span);}
  const details=document.createElement('details');details.className='project-details';const summary=document.createElement('summary');summary.className='text-link';summary.textContent=pt?'Ver detalhes do projeto':'View project details';const content=document.createElement('p');content.textContent=p.details[language];details.append(summary,content);card.append(top,title,desc,tags,details);
  if(p.github&&p.github.startsWith('https://github.com/')){const a=document.createElement('a');a.className='text-link';a.href=p.github;a.target='_blank';a.rel='noopener noreferrer';a.textContent=pt?'Ver código no GitHub ↗':'View source on GitHub ↗';card.append(a);}
  const active=document.querySelector('[data-filter].active')?.dataset.filter||'all';card.hidden=active!=='all'&&active!==p.status;grid.insertBefore(card,grid.querySelector('[data-project="academic"]'));
  if(p.id==='vestigia'){const f=document.getElementById('featured-vestigia');if(f){f.querySelector('.status').textContent=status.textContent;f.querySelector('p').textContent=p.description[language];}}
 }
 applyProjectFilter();
}
function applyProjectFilter(){
 const active=document.querySelector('[data-filter].active')?.dataset.filter||'all';
 const cards=[...document.querySelectorAll('#projects [data-project]')];
 cards.forEach(c=>c.hidden=active!=='all'&&c.dataset.project!==active);
 const empty=document.getElementById('projects-empty');
 empty.hidden=cards.some(c=>!c.hidden);
 empty.querySelector('strong').textContent=translations[active==='completed'?'t164':'t162'][language==='pt'?1:0];
}
const filters=[...document.querySelectorAll('[data-filter]')];
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(f=>{f.classList.toggle('active',f===b);f.setAttribute('aria-pressed',String(f===b));});applyProjectFilter();}));
// Native accessible dialogs provide deeper project and case-method information.
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.open).showModal()));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
// Cinematic background. Only subtle lighting motion; no synthetic fingerprint.
const motion=document.querySelector('#motion'),reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches;
function updateMotionLabel(){const label=language==='pt'?(paused?'Retomar animação':'Pausar animação'):(paused?'Resume animation':'Pause animation');motion.title=label;motion.setAttribute('aria-label',label);motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'▶':'Ⅱ';}
function setPaused(value){paused=value;document.body.classList.toggle('motion-paused',paused);updateMotionLabel();}
motion.addEventListener('click',()=>setPaused(!paused));reduced.addEventListener('change',e=>setPaused(e.matches));
setLanguage(language);navigate();booted=true;setPaused(paused);
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>e.target.classList.remove('reveal'),1300);}),{threshold:.12});
document.querySelectorAll('.strip,.section-top,.work-card,.method-step,.panel,.notice,.ethics').forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--d',(i%4)*70+'ms');io.observe(el);});
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.work-card');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px');});
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

function refreshThemeLabel(){const b=document.getElementById('theme'),light=document.documentElement.dataset.theme==='light';b.textContent=light?'☾':'☼';const label=language==='pt'?(light?'Ativar tema escuro':'Ativar tema claro'):(light?'Switch to dark theme':'Switch to light theme');b.title=label;b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',String(light));}
function applyTheme(value){document.documentElement.dataset.theme=value;document.querySelector('meta[name=theme-color]').content=value==='light'?'#ffffff':'#070b06';refreshThemeLabel();try{localStorage.setItem('poliana-theme',value)}catch(_){}}
let savedTheme='dark';try{if(localStorage.getItem('poliana-theme')==='light')savedTheme='light'}catch(_){}{const q=new URLSearchParams(location.search).get('theme');if(q==='light'||q==='dark')savedTheme=q;}applyTheme(savedTheme);
document.getElementById('theme').addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='light'?'dark':'light'));
const board=document.querySelector('.investigation-art');const hero4=document.querySelector('.hero');hero4.addEventListener('pointermove',e=>{if(paused||e.pointerType==='touch')return;const r=hero4.getBoundingClientRect();board.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*9+'px');board.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*7+'px')});hero4.addEventListener('pointerleave',()=>{board.style.setProperty('--mx','0px');board.style.setProperty('--my','0px')});
// A short cinematic montage. Uses the same photographic board as the hero.
// This is decorative, not authentication; it does not inspect the visitor.
const intro=document.getElementById('intro'),scene=document.getElementById('intro-scene'),g=scene.getContext('2d');
const introMessage=document.getElementById('intro-message'),introSubtitle=document.getElementById('intro-subtitle'),introIndex=document.getElementById('intro-index'),introBar=intro.querySelector('.intro-progress i');
const introPhoto=new Image();introPhoto.src=board.querySelector('.art-dark img').getAttribute('src');const lensPhoto=new Image();lensPhoto.src='assets/intro-lens.webp';
let introFrame=0,introTimeout=0,introCloseTimer=0,introRun=0,introReturn=null,introStarted=0,introStage=-1,W=0,H=0,D=1;
const duration=2550,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
function introSize(){W=intro.clientWidth||innerWidth;H=intro.clientHeight||innerHeight;D=Math.min(devicePixelRatio||1,2);scene.width=Math.round(W*D);scene.height=Math.round(H*D);g.setTransform(D,0,0,D,0,0)}
function introText(stage){if(stage===introStage)return;introStage=stage;const i=language==='pt'?1:0;introMessage.textContent=translations[['t153','t154','t155','t156'][stage]][i];introSubtitle.textContent=translations[['t158','t159','t160','t157'][stage]][i];introIndex.textContent='0'+(stage+1)+' / 04';intro.classList.toggle('intro-verified',stage===3)}
function closeIntro(immediate=false){introRun++;cancelAnimationFrame(introFrame);clearTimeout(introTimeout);clearTimeout(introCloseTimer);if(!intro.open)return;const finish=()=>{if(intro.open)intro.close()};if(immediate){finish()}else{intro.classList.add('departing');introCloseTimer=setTimeout(finish,340)}}
function camera(t){ // Normalized photographic landmarks, not screen-dependent coordinates.
 const iw=introPhoto.naturalWidth,ih=introPhoto.naturalHeight,cover=Math.max(W/iw,H/ih),mobile=W<=650;
 const a=smooth(t/.32),b=smooth((t-.32)/.34),c=smooth((t-.66)/.21);
 let z=mix(2.25,1.92,a),cx=mix(.86,.81,a),cy=mix(.38,.53,a);
 z=mix(z,1.76,b);cx=mix(cx,.628,b);cy=mix(cy,.482,b);
 let scale=cover*z,x=W*(mobile?.50:.57)-cx*iw*scale,y=H*.44-cy*ih*scale;
 // Land at the hero's actual viewport position. The final dissolve reveals its text and theme.
 if(c>0){const target=board.getBoundingClientRect();const isLight=document.documentElement.dataset.theme==='light';const image=board.querySelector(isLight?'.art-clear img':'.art-dark img');const r=image.getBoundingClientRect();const endRect=r.width?r:target;const endScale=Math.max(endRect.width/iw,endRect.height/ih);let ex=endRect.left+(endRect.width-iw*endScale)*.5,ey=endRect.top+(endRect.height-ih*endScale)*.49;if(mobile){ex=endRect.left+(endRect.width-iw*endScale)*.80;ey=endRect.top+(endRect.height-ih*endScale)*.42;}else{ex=endRect.left;}
 scale=mix(scale,endScale,c);x=mix(x,ex,c);y=mix(y,ey,c)}
 return {x,y,s:scale,iw,ih};
}
function drawLens(x,y,r,cam,alpha){if(alpha<=0)return;g.save();g.globalAlpha=alpha;
 // The glass refracts the underlying map; the rim and handle are from the actual cover photo.
 g.beginPath();g.arc(x,y,r*.965,0,Math.PI*2);g.save();g.clip();const m=1.38;g.drawImage(introPhoto,x+(cam.x-x)*m,y+(cam.y-y)*m,cam.iw*cam.s*m,cam.ih*cam.s*m);g.fillStyle='#8ed23a10';g.fillRect(x-r,y-r,2*r,2*r);g.restore();
 if(lensPhoto.complete&&lensPhoto.naturalWidth){const k=r/166;g.drawImage(lensPhoto,x-228*k,y-214*k,580*k,610*k)}else{g.strokeStyle='#98a791';g.lineWidth=5;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.stroke()}
 g.restore();}
const nodes=[[.77,.205],[.645,.22],[.83,.50],[.874,.75],[.525,.32],[.628,.482]];
function drawLinks(t,cam){const links=[[0,1],[0,2],[2,3],[1,4],[2,5]];g.save();g.globalAlpha=1-smooth((t-.70)/.23);for(let i=0;i<links.length;i++){const p=clamp((t-.14-i*.065)/.21),a=nodes[links[i][0]],b=nodes[links[i][1]],x=cam.x+a[0]*cam.iw*cam.s,y=cam.y+a[1]*cam.ih*cam.s,xx=cam.x+b[0]*cam.iw*cam.s,yy=cam.y+b[1]*cam.ih*cam.s;if(!p)continue;g.strokeStyle='#bdff70b0';g.lineWidth=1.3;g.shadowColor='#8aff35';g.shadowBlur=9;g.beginPath();g.moveTo(x,y);g.lineTo(mix(x,xx,p),mix(y,yy,p));g.stroke();for(const n of [[x,y],[mix(x,xx,p),mix(y,yy,p)]]){g.beginPath();g.arc(n[0],n[1],3.2,0,Math.PI*2);g.fillStyle='#d7ffb2';g.fill();}}g.restore()}
function renderIntro(now){if(!intro.open||intro.classList.contains('departing'))return;const t=clamp((now-introStarted)/duration);g.clearRect(0,0,W,H);g.fillStyle='#070b06';g.fillRect(0,0,W,H);introText(t<.24?0:t<.52?1:t<.76?2:3);introBar.style.transform='scaleX('+t+')';
 if(introPhoto.complete&&introPhoto.naturalWidth){const cam=camera(t);g.globalAlpha=smooth(t/.09);g.drawImage(introPhoto,cam.x,cam.y,cam.iw*cam.s,cam.ih*cam.s);g.globalAlpha=1;drawLinks(t,cam);
 // The moving optical lens tracks across the existing map, then resolves into the photographed lens.
 const travel=smooth((t-.05)/.53),lx=mix(.91,.628,travel),ly=mix(.32,.482,travel),r=Math.min(W*.20,H*.20,cam.iw*cam.s*.085),fade=smooth(t/.12)*(1-smooth((t-.43)/.18));drawLens(cam.x+lx*cam.iw*cam.s,cam.y+ly*cam.ih*cam.s,r,cam,fade);
 const shine=g.createRadialGradient(W*.62,H*.4,0,W*.62,H*.4,Math.max(W,H)*.65);shine.addColorStop(0,'#00000000');shine.addColorStop(1,'#05080566');g.fillStyle=shine;g.fillRect(0,0,W,H);
 }
 if(t>=.87){closeIntro();return}introFrame=requestAnimationFrame(renderIntro);
}
function playIntro(){if(intro.open)return;if(paused||reduced.matches)return;introReturn=document.activeElement;introStage=-1;intro.classList.remove('departing','intro-verified');intro.showModal();document.documentElement.classList.add('intro-playing');introSize();introText(0);introBar.style.transform='scaleX(0)';const run=++introRun;const begin=()=>{if(run!==introRun||!intro.open)return;clearTimeout(introTimeout);introStarted=performance.now();introFrame=requestAnimationFrame(renderIntro);introTimeout=setTimeout(()=>closeIntro(),duration+250)};if(introPhoto.complete)begin();else{introPhoto.addEventListener('load',begin,{once:true});introTimeout=setTimeout(()=>{if(run===introRun){closeIntro(true)}},650)}}
intro.addEventListener('close',()=>{introRun++;cancelAnimationFrame(introFrame);clearTimeout(introTimeout);clearTimeout(introCloseTimer);intro.classList.remove('departing','intro-verified');document.documentElement.classList.remove('intro-playing');if(introReturn&&introReturn!==document.body&&introReturn.isConnected)introReturn.focus({preventScroll:true})});intro.addEventListener('cancel',e=>{e.preventDefault();closeIntro(true)});document.getElementById('skip-intro').addEventListener('click',()=>closeIntro(true));document.getElementById('replay').addEventListener('click',playIntro);window.addEventListener('resize',()=>{if(intro.open)introSize()});reduced.addEventListener('change',e=>{if(e.matches)closeIntro(true)});let seen=false;try{seen=sessionStorage.getItem('poliana-intro-cinematic')==='1';sessionStorage.setItem('poliana-intro-cinematic','1')}catch(_){}if(!seen&&!paused&&currentPage==='home')playIntro();
