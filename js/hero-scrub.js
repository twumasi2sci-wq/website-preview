(function(){
const hero=document.getElementById('home'),stage=document.getElementById('stage'),video=document.getElementById('heroVid'),
  poster=document.getElementById('poster'),ring=stage.querySelector('.ring');
const GATES=['(max-width: 720px)','(orientation: portrait) and (max-width: 1024px)','(orientation: portrait) and (pointer: coarse)','(orientation: landscape) and (pointer: coarse) and (max-height: 560px)','(prefers-reduced-motion: reduce)'];
const bands=[{el:document.getElementById('band1'),a:0,b:.5,op:-1,k:-1},{el:document.getElementById('band2'),a:.6,b:1,op:-1,k:-1}];
const clamp=(v,l,h)=>Math.min(h,Math.max(l,v));
const sstep=(p,e0,e1)=>{const t=clamp((p-e0)/(e1-e0),0,1);return t*t*(3-2*t)};
let target=0,shown=0,rafId=null,lastTick=0,onScreen=true,scrubOn=false,inited=false,seekBusy=false,pending=null;
const progress=()=>{const r=hero.getBoundingClientRect(),range=hero.offsetHeight-innerHeight;return range>0?clamp(-r.top/range,0,1):0};
function requestSeek(t){if(!video.duration)return;if(seekBusy){pending=t;return}seekBusy=true;video.currentTime=t}
video.addEventListener('seeked',()=>{seekBusy=false;if(pending!==null){const t=pending;pending=null;requestSeek(t)}});
video.addEventListener('error',()=>{seekBusy=false;pending=null;stage.classList.add('video-failed')});
function updateCaptions(p){bands.forEach((b,i)=>{const f=.07;let o=1;
  if(i>0)o*=sstep(p,b.a,b.a+f); if(i<bands.length-1)o*=1-sstep(p,b.b-f,b.b);
  const k=clamp((p-b.a)/.05,0,1)*(i===0?1:1)||(i===0?1:0);
  const kk=i===0?1:k;
  if(Math.abs(o-b.op)>.004){b.op=o;b.el.style.opacity=o.toFixed(3);b.el.style.pointerEvents=o>.5?'auto':'none'}
  if(Math.abs(kk-b.k)>.008){b.k=kk;b.el.style.setProperty('--k',kk.toFixed(3))}})}
function tick(now){const dt=Math.min(100,now-(lastTick||now));lastTick=now;
  shown+=(target-shown)*(1-Math.pow(1-.16,dt/16.667));
  if(Math.abs(target-shown)<.0005){shown=target;rafId=null;lastTick=0}else rafId=requestAnimationFrame(tick);
  requestSeek(shown*video.duration);updateCaptions(shown)}
function onScroll(){target=progress();if(rafId===null&&onScreen)rafId=requestAnimationFrame(tick)}
new IntersectionObserver(e=>{onScreen=e[0].isIntersecting;if(onScreen)onScroll()}).observe(hero);
async function loadBlob(){
  const ctrl=new AbortController();let wd=setTimeout(()=>ctrl.abort(),20000);
  const res=await fetch('assets/hero-scrub.mp4',{priority:'low',signal:ctrl.signal});
  const total=Number(res.headers.get('Content-Length'))||1643019,reader=res.body.getReader(),chunks=[];let got=0;
  for(;;){const{done,value}=await reader.read();if(done)break;clearTimeout(wd);wd=setTimeout(()=>ctrl.abort(),20000);
    chunks.push(value);got+=value.length;ring.style.setProperty('--ld',Math.round(126*(1-Math.min(1,got/total))))}
  clearTimeout(wd);
  video.src=URL.createObjectURL(new Blob(chunks,{type:'video/mp4'}));video.load();
  video.addEventListener('canplay',()=>{requestSeek(progress()*video.duration);stage.classList.add('video-ready')},{once:true})}
function loadDirect(){
  /* file:// and hosts that block fetch: play the file directly, scrubbing still works */
  stage.classList.remove('video-failed');
  video.addEventListener('canplay',()=>{stage.classList.remove('video-failed');requestSeek(progress()*video.duration);stage.classList.add('video-ready')},{once:true});
  video.src='assets/hero-scrub.mp4';video.load()}
function initOnce(){if(inited)return;inited=true;
  poster.style.backgroundImage="url('assets/hero-poster.jpg')";
  let started=false;const go=()=>{if(started)return;started=true;loadBlob().catch(loadDirect)};
  const im=new Image();im.onload=go;im.onerror=go;im.src='assets/hero-poster.jpg';setTimeout(go,4000)}
function enable(){if(scrubOn)return;scrubOn=true;initOnce();addEventListener('scroll',onScroll,{passive:true});
  bands.forEach(b=>{b.op=-1;b.k=-1});updateCaptions(progress());onScroll()}
function disable(){if(!scrubOn)return;scrubOn=false;removeEventListener('scroll',onScroll);
  if(rafId!==null){cancelAnimationFrame(rafId);rafId=null}bands.forEach(b=>{b.el.style.opacity='';b.el.style.removeProperty('--k');b.op=-1;b.k=-1})}
function apply(){GATES.some(q=>matchMedia(q).matches)?disable():enable()}
const MQLS=GATES.map(q=>matchMedia(q));MQLS.forEach(m=>m.addEventListener('change',apply));
addEventListener('resize',()=>{if(scrubOn)onScroll()},{passive:true});
apply();
})();
