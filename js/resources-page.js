/* ===== YOUR DOWNLOADS =====
   To add one: put the file in /resources/files/ and add a line below.
   category: 'Templates', 'Mock-ups' or 'Other'.  file: the file name inside /resources/files/ (leave '' for "Coming soon"). */
const RESOURCES = [
  {title:'Free template', category:'Templates', desc:'Your first template goes here.', format:'', size:'', file:''},
  {title:'Free mock-up', category:'Mock-ups', desc:'Your first mock-up goes here.', format:'', size:'', file:''},
  {title:'More resources', category:'Other', desc:'Fonts, brushes, guides and more will land here.', format:'', size:'', file:''},
];
const CATEGORIES = ['All','Templates','Mock-ups','Other'];

const header=document.getElementById('siteHeader');
const navToggle=document.getElementById('navToggle'),mobileMenu=document.getElementById('mobileMenu'),mobileClose=document.getElementById('mobileClose');
navToggle.addEventListener('click',()=>mobileMenu.classList.add('open'));
mobileClose.addEventListener('click',()=>mobileMenu.classList.remove('open'));
mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobileMenu.classList.remove('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')mobileMenu.classList.remove('open')});

const row=document.getElementById('resFilters'),grid=document.getElementById('resGrid');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function render(cat){
  const list=RESOURCES.filter(r=>cat==='All'||r.category===cat);
  grid.innerHTML=list.length?list.map(r=>{
    const meta=[r.format,r.size].filter(Boolean).join(' · ');
    const btn=r.file?`<a class="res-dl" href="/resources/files/${encodeURI(r.file)}" download>Download</a>`:`<span class="res-dl soon">Coming soon</span>`;
    return `<article class="res-card reveal"><div class="res-tag">${esc(r.category)}</div><h3>${esc(r.title)}</h3><p>${esc(r.desc)}</p>${meta?`<div class="res-meta">${esc(meta)}</div>`:''}${btn}</article>`}).join(''):'<p class="res-empty">Nothing here yet. Check back soon.</p>';
  grid.querySelectorAll('.reveal').forEach((el,i)=>setTimeout(()=>el.classList.add('is-visible'),60*i));
}
CATEGORIES.forEach((c,i)=>{const b=document.createElement('button');b.className='filter-btn'+(i?'':' active');b.type='button';b.textContent=c;
  b.addEventListener('click',()=>{row.querySelectorAll('.filter-btn').forEach(x=>x.classList.toggle('active',x===b));render(c)});row.appendChild(b)});
render('All');
