'use strict';
const cards=[...document.querySelectorAll('.project-card')];
const filters=[...document.querySelectorAll('.filter')];
const search=document.getElementById('project-search');
const reset=document.getElementById('reset-filters');
let topic='all';
function filterProjects(){
 const query=search.value.toLowerCase().trim(); let n=0;
 cards.forEach(card=>{const show=(topic==='all'||card.dataset.topic.split(' ').includes(topic))&&(!query||card.dataset.search.includes(query));card.hidden=!show;if(show)n++;});
 document.getElementById('result-count').textContent=`Showing ${n} of ${cards.length} projects`;
 document.getElementById('empty-state').hidden=n!==0;
 reset.hidden=topic==='all'&&!query;
}
function chooseTopic(value){topic=value;filters.forEach(b=>{const active=b.dataset.topic===topic;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});filterProjects();}
filters.forEach(button=>button.addEventListener('click',()=>chooseTopic(button.dataset.topic)));
search.addEventListener('input',filterProjects);
reset.addEventListener('click',()=>{search.value='';chooseTopic('all');search.focus();});
document.getElementById('total-count').textContent=cards.length;filterProjects();
const dialog=document.getElementById('project-dialog');const dialogContent=document.getElementById('dialog-content');let lastButton;
function node(tag,text,className){const el=document.createElement(tag);if(text)el.textContent=text;if(className)el.className=className;return el;}
for(const card of cards){const button=card.querySelector('.project-open');button.addEventListener('click',()=>{
 lastButton=button;const p=card.dataset;
 const title=node('h2',p.title);title.id='dialog-title';const facts=node('dl',null,'lab-facts');
 for(const [label,value] of [['Context',p.context],['Tools / focus',p.tags],['Learning outcome',p.outcome]]){const div=node('div');div.append(node('dt',label),node('dd',value));facts.append(div);}
 dialogContent.replaceChildren(node('span',p.status,'badge'),title,node('p',p.overview),facts);
 if(p.evidence){const a=node('a','See related lab evidence');a.href='#evidence';a.addEventListener('click',()=>dialog.close());dialogContent.append(a);}
 dialog.showModal();document.body.classList.add('dialog-open');
});}
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());document.getElementById('done-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();}});dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');lastButton?.focus({preventScroll:true});});
const nav=document.getElementById('navigation');const menu=document.querySelector('.menu-toggle');function closeMenu(){nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{if(nav.classList.toggle('is-open')){menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');}else closeMenu();});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){closeMenu();menu.focus();}});
document.getElementById('copy-email').addEventListener('click',async()=>{const status=document.getElementById('copy-status');try{await navigator.clipboard.writeText('mdtanvirislamshanto56@gmail.com');status.textContent='Email copied.';}catch{status.textContent='Select the email above to copy it.';}});
