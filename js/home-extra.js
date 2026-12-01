(function(){
const secs=[...document.querySelectorAll('.xs')];
secs.forEach(sec=>['tl','tr','bl','br'].forEach(c=>{const m=document.createElement('span');m.className='mk '+c;m.setAttribute('aria-hidden','true');m.innerHTML='<i class="h"></i><i class="v"></i>';sec.insertBefore(m,sec.firstChild)}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');setTimeout(()=>e.target.classList.add('done'),1800);io.unobserve(e.target)}}),{threshold:.12});
secs.forEach(s=>io.observe(s));
const chips=[...document.querySelectorAll('.chip')];
chips.forEach(ch=>ch.addEventListener('click',()=>{chips.forEach(c=>c.setAttribute('aria-pressed',c===ch?'true':'false'));document.querySelectorAll('.face').forEach(f=>f.classList.toggle('on',f.dataset.face===ch.dataset.look))}));
})();
