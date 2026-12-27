'use strict';
const projects = [
  {id:'phishdetect',number:'01',title:'PhishDetect',subtitle:'Phishing detection concept',status:'Concept',kind:'security',topics:['security'],technologies:[],labels:['Phishing awareness','Threat detection'],summary:'Exploring how potentially fraudulent and phishing content can be identified.',overview:'An academic cybersecurity concept focused on identifying potentially fraudulent or phishing content. The implemented detection method and completed features are still to be confirmed.',scope:'Phishing detection and awareness concepts.',contribution:'[Personal contribution to add]',stack:'[Implementation technologies to confirm]',notes:'[Detection approach, testing and results to add]'},
  {id:'towncare',number:'02',title:'TownCare',subtitle:'Community issue reporting system',status:'Academic project',kind:'web',topics:['web'],technologies:['PHP','MySQL','HTML','CSS','JavaScript','Bootstrap'],labels:['PHP','MySQL','JavaScript'],summary:'A web-based concept for submitting and managing issues in a local community.',overview:'A university web application project centered on community issue reporting. The project uses PHP, MySQL, HTML, CSS, JavaScript and Bootstrap.',scope:'Submitting and managing community issues through a web-based system.',contribution:'[Personal contribution and team responsibilities to add]',stack:'PHP · MySQL · HTML · CSS · JavaScript · Bootstrap',notes:'[Implemented features and validation evidence to add]'},
  {id:'authorization',number:'03',title:'Web Authorization Attacks',subtitle:'Access control through a security lens',status:'Academic project',kind:'authorization',topics:['security','web'],technologies:['WordPress'],labels:['WordPress','Authorization'],summary:'Exploring web authorization and access-control concepts through WordPress.',overview:'A WordPress-based university project exploring authorization and access-control security concepts in web applications.',scope:'Web authorization, permissions and access-control concepts.',contribution:'[Personal contribution and exercise scope to add]',stack:'WordPress',notes:'[Lab environment, observations and findings to add]'},
  {id:'os-labs',number:'04',title:'C# OS Labs',subtitle:'Operating systems coursework',status:'Coursework',kind:'systems',topics:['systems'],technologies:['C#','Windows','WMI'],labels:['C#','Windows','WMI'],summary:'Operating systems laboratory work exploring monitoring and Windows system information.',overview:'University operating systems laboratory work involving C# and Windows Management Instrumentation (WMI) for working with system information and monitoring concepts.',scope:'Operating systems, monitoring tools and Windows system information.',contribution:'[Lab tasks and personal implementation to add]',stack:'C# · Windows · WMI',notes:'[Completed labs, code samples and results to add]'},
  {id:'scripting',number:'05',title:'Bash & PowerShell',subtitle:'Systems and scripting laboratory work',status:'Coursework',kind:'scripting',topics:['systems'],technologies:['Bash','PowerShell','Linux','Windows'],labels:['Bash','PowerShell','Linux'],summary:'Coursework in Linux environments, shell scripting and Windows administration.',overview:'Academic laboratory work involving Linux virtual-machine tasks, Bash scripts and PowerShell/Windows administration exercises.',scope:'Shell scripting, Linux environments and Windows administration.',contribution:'[Scripts and personal implementation to add]',stack:'Bash · PowerShell · Linux · Windows',notes:'[Script examples, lab details and verification results to add]'},
  {id:'smartcare',number:'06',title:'SmartCare',subtitle:'Android application prototype',status:'Prototype',kind:'mobile',topics:['mobile'],technologies:['Android Studio'],labels:['Android Studio','Mobile'],summary:'An academic Android application prototype developed in Android Studio.',overview:'An Android Studio prototype created as part of university project work. Its specific functionality and implementation details are still to be documented.',scope:'Android application prototyping.',contribution:'[Personal contribution to add]',stack:'Android Studio · [Programming language to confirm]',notes:'[Application purpose, screens and completed features to add]'}
];

const icons = {
  security:'<path d="m24 5 15 6v12c0 11-15 19-15 19S9 34 9 23V11Z"/><path d="m17 23 5 5 10-11"/>',
  web:'<rect x="5" y="8" width="38" height="31" rx="4"/><path d="M5 17h38M12 12h1m4 0h1m4 0h1M17 24l-5 4 5 4m14-8 5 4-5 4m-6-10-3 14"/>',
  authorization:'<rect x="10" y="20" width="28" height="22" rx="4"/><path d="M16 20v-8a8 8 0 0 1 16 0v8M24 28v7"/><circle cx="24" cy="28" r="1"/>',
  systems:'<rect x="6" y="6" width="36" height="27" rx="3"/><path d="M16 41h16M24 33v8M11 25h5l4-10 7 13 4-8h6"/>',
  scripting:'<rect x="5" y="8" width="38" height="32" rx="4"/><path d="m12 19 7 6-7 6m14 0h10"/>',
  mobile:'<rect x="13" y="3" width="22" height="42" rx="5"/><path d="M20 8h8M21 39h6m-8-19 4 4 7-8"/>'
};
const grid=document.getElementById('project-grid');
grid.innerHTML=projects.map(p=>`<button class="project-card ${p.kind}" data-project="${p.id}" aria-haspopup="dialog" aria-label="View ${p.title} project details"><div class="card-art"><span class="card-number">PROJECT / ${p.number}</span><svg viewBox="0 0 48 48" aria-hidden="true">${icons[p.kind]}</svg><span class="art-bracket left" aria-hidden="true"></span><span class="art-bracket right" aria-hidden="true"></span><span class="card-topic">${p.topics[0]==='security'?'SECURITY':p.topics[0]==='web'?'WEB DEVELOPMENT':p.topics[0]==='mobile'?'MOBILE DEVELOPMENT':'SYSTEMS & SCRIPTING'}</span></div><div class="card-body"><div class="card-title-row"><h3>${p.title}</h3><span class="card-arrow" aria-hidden="true">→</span></div><p>${p.summary}</p><div class="card-tags">${p.labels.map(t=>`<span>${t}</span>`).join('')}</div><div class="card-bottom"><span>${p.status}</span><span>View project <span aria-hidden="true">→</span></span></div></div></button>`).join('');

let activeTopic='all';
const search=document.getElementById('project-search');
const tech=document.getElementById('technology');
const resetButton=document.getElementById('reset-filters');
function applyFilters(){
  const query=search.value.toLowerCase().trim();
  let count=0;
  projects.forEach(p=>{
    const text=[p.title,p.subtitle,p.summary,...p.labels,...p.technologies].join(' ').toLowerCase();
    const visible=(activeTopic==='all'||p.topics.includes(activeTopic))&&(tech.value==='all'||p.technologies.includes(tech.value))&&text.includes(query);
    grid.querySelector(`[data-project="${p.id}"]`).hidden=!visible;
    if(visible) count++;
  });
  document.getElementById('result-count').textContent=`Showing ${count} of ${projects.length} projects`;
  document.getElementById('empty-state').hidden=count!==0;
  resetButton.hidden=activeTopic==='all'&&tech.value==='all'&&!query;
}
document.querySelectorAll('[data-topic]').forEach(button=>button.addEventListener('click',()=>{
  activeTopic=button.dataset.topic;
  document.querySelectorAll('[data-topic]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  applyFilters();
}));
search.addEventListener('input',applyFilters);
tech.addEventListener('change',applyFilters);
function resetFilters(){activeTopic='all';search.value='';tech.value='all';document.querySelectorAll('[data-topic]').forEach(b=>{b.classList.toggle('active',b.dataset.topic==='all');b.setAttribute('aria-pressed',String(b.dataset.topic==='all'));});applyFilters();}
resetButton.addEventListener('click',resetFilters);
document.getElementById('empty-reset').addEventListener('click',()=>{resetFilters();search.focus();});

const dialog=document.getElementById('project-dialog');
let lastProjectButton;
grid.addEventListener('click',event=>{
  const button=event.target.closest('[data-project]');if(!button)return;
  lastProjectButton=button;
  const p=projects.find(p=>p.id===button.dataset.project);
  document.getElementById('dialog-content').innerHTML=`<p class="dialog-category">${p.status} <span>PROJECT / ${p.number}</span></p><h2 id="dialog-title">${p.title}</h2><p class="dialog-subtitle">${p.subtitle}</p><p class="dialog-overview">${p.overview}</p><dl class="project-facts"><div><dt>Focus</dt><dd>${p.scope}</dd></div><div><dt>Technology</dt><dd>${p.stack}</dd></div><div><dt>My contribution</dt><dd class="placeholder">${p.contribution}</dd></div><div><dt>Project dates</dt><dd class="placeholder">[Project dates to add]</dd></div><div><dt>Source / demo</dt><dd class="placeholder">[Repository or demo link to add]</dd></div></dl><div class="evidence-note"><strong>Documentation to add</strong><p>${p.notes}</p></div>`;
  dialog.showModal();document.body.classList.add('dialog-open');
});
function closeDialog(){dialog.close();}
document.getElementById('close-dialog').addEventListener('click',closeDialog);
document.getElementById('done-dialog').addEventListener('click',closeDialog);
dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)closeDialog();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');lastProjectButton?.focus({preventScroll:true});});

const menuButton=document.querySelector('.menu-toggle');
const navigation=document.getElementById('navigation');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');navigation.classList.remove('is-open');menuButton.querySelector('.sr-only').textContent='Open navigation';}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));navigation.classList.toggle('is-open',open);menuButton.querySelector('.sr-only').textContent=open?'Close navigation':'Open navigation';});
navigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){closeMenu();menuButton.focus();}});
document.getElementById('copy-email').addEventListener('click',async()=>{
  const status=document.getElementById('copy-status');
  try{await navigator.clipboard.writeText('mdtanvirislamshanto56@gmail.com');status.textContent='Email copied to clipboard.';}catch{status.textContent='Select the email address above to copy it, or tap it to open your email app.';}
});
