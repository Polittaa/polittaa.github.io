// Language and navigation. Static bilingual content; no remote translation service.
const pages = [...document.querySelectorAll('[data-page]')];
const nav = [...document.querySelectorAll('[data-nav]')];
const langButtons = [...document.querySelectorAll('[data-lang]')];
let language = 'en';
try { const saved = localStorage.getItem('litta-language'); if (['en','pt'].includes(saved)) language = saved; else if (navigator.language.toLowerCase().startsWith('pt')) language = 'pt'; } catch (_) {}
{const q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='pt')language=q;}
const pageNames = {home:['Cybersecurity & Digital Investigation','Cibersegurança e Investigação Digital'],about:['About','Sobre'],projects:['Projects','Projetos'],investigations:['Case files','Investigações'],contact:['Contact','Contato']};
let currentPage = 'home',booted=false;
function updateTitle(){ document.title = 'LITTA — '+pageNames[currentPage][language==='pt'?1:0]; }
function setLanguage(value){
 language=value; const index=value==='pt'?1:0;
 document.documentElement.lang=value==='pt'?'pt-BR':'en';
 document.querySelectorAll('[data-i]').forEach(el=>{ const words=translations[el.dataset.i]; if(words)el.innerHTML=words[index]; });
 langButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===value)));
 document.querySelector('.topnav').setAttribute('aria-label',index?'Navegação principal':'Main navigation');
 document.querySelector('meta[name=description]').content=index?'LITTA — Portfólio de Poliana em desenvolvimento de sistemas, cibersegurança e investigação digital.':'LITTA — Poliana’s portfolio in software development, cybersecurity and digital investigation.';
 updateTitle(); updateMotionLabel(); renderProjects();
 try{localStorage.setItem('litta-language',value);}catch(_){}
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
}
const filters=[...document.querySelectorAll('[data-filter]')];
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(f=>{f.classList.toggle('active',f===b);f.setAttribute('aria-pressed',String(f===b));});document.querySelectorAll('[data-project]').forEach(c=>c.hidden=b.dataset.filter!=='all'&&c.dataset.project!==b.dataset.filter);}));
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
