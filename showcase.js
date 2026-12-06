'use strict';
const frames=[["Питч","pitch","assets/projects/pitch/01.avif",1920,1080],["НГУЕН · В сердце","v-serdtse","assets/projects/selected/klipchik-8d24f05ce5f95e8e454a.avif",1600,670],["Пьета","pieta","assets/projects/mariya/01.avif",1600,900],["Киноэтюды","kino-reels","assets/projects/v-kredit/01.avif",1600,670],["No Sides","no-sides","assets/projects/aaron/02.avif",1600,670],["НГУЕН · Давай мириться","davai-miritsya","assets/projects/selected/mirit-sya-3e84fb23aab6e0a5e0b2.avif",1600,670]];
const link=document.getElementById('showcase-link'), title=document.getElementById('showcase-title'), toggle=document.getElementById('showcase-toggle'), count=document.getElementById('showcase-count');
const imgs=[...link.querySelectorAll('img')], motion=matchMedia('(prefers-reduced-motion: reduce)');
let current=0, layer=0, timer, paused=motion.matches, seq=0, inside=false;
const formatted=i=>String(i).padStart(2,'0');
function stop(){clearTimeout(timer);seq++}
function allowed(){return !paused&&!inside&&!document.hidden&&frames.length>1}
function schedule(){clearTimeout(timer);if(allowed())timer=setTimeout(advance,6200)}
async function advance(){
 const id=++seq,n=(current+1)%frames.length,other=1-layer,im=imgs[other],[name,slug,src,w,h]=frames[n];
 im.dataset.frame=slug; im.src=src; im.width=w;im.height=h;
 try{await im.decode()}catch{schedule();return}
 if(id!==seq||!allowed())return;
 im.alt='Кадр из проекта «'+name+'»';im.removeAttribute('aria-hidden');imgs[layer].setAttribute('aria-hidden','true');
 im.classList.add('is-visible');imgs[layer].classList.remove('is-visible');
 current=n;layer=other;link.href=title.href='projects/'+slug+'.html';title.querySelector('span').textContent=name;count.textContent=formatted(n+1)+' / '+formatted(frames.length);schedule();
}
function update(){toggle.dataset.paused=String(paused);toggle.textContent=paused?'Автопоказ':'Пауза';toggle.setAttribute('aria-label',paused?'Включить автоматическую смену кадров':'Приостановить автоматическую смену кадров');stop();schedule()}
toggle.hidden=frames.length<2;toggle.addEventListener('click',()=>{paused=!paused;update()});
link.addEventListener('focus',()=>{inside=true;stop()});link.addEventListener('blur',()=>{inside=false;schedule()});
document.addEventListener('visibilitychange',()=>{stop();schedule()});
motion.addEventListener('change',()=>{paused=motion.matches;update()});update();
const filters=document.getElementById('work-filters');
if(filters){
 const cards=[...document.querySelectorAll('#work .grid article')], btns=[...filters.querySelectorAll('[data-filter]')];
 const groups=[['light','dark'],['warm','cool']], selected=[null,null];
 function apply(){let n=0;for(const c of cards){const tags=c.dataset.tones.split(' ');c.hidden=!selected.every(t=>!t||tags.includes(t));if(!c.hidden)n++}for(const b of btns){b.setAttribute('aria-pressed',String(b.dataset.filter==='all'?!selected.some(Boolean):selected.includes(b.dataset.filter)))}document.getElementById('filter-count').textContent=n+' / '+cards.length;document.getElementById('work-empty').hidden=!!n}
 filters.hidden=false;btns.forEach(b=>b.onclick=()=>{const t=b.dataset.filter,k=groups.findIndex(a=>a.includes(t));if(k===-1)selected.fill(null);else selected[k]=selected[k]===t?null:t;apply()});apply();
}