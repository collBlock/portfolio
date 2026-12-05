'use strict';
const $=id=>document.getElementById(id);
const idx=(i,n)=>String(i+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
const d=$('gallery'),cards=[...document.querySelectorAll('.case-still')];
if(d&&typeof d.showModal==='function'&&cards.length){
 let i=0,opened;
 function show(n){i=(n+cards.length)%cards.length;const a=cards[i],im=$('gallery-img');im.src=a.href;im.alt=a.querySelector('img').alt;$('gallery-count').textContent=idx(i,cards.length);$('gallery-prev').disabled=$('gallery-next').disabled=cards.length<2}
 $('gallery-title').textContent=document.querySelector('h1').firstChild.nodeValue;
 cards.forEach((a,k)=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;e.preventDefault();opened=a;show(k);d.showModal()}));
 $('gallery-close').onclick=()=>d.close();$('gallery-prev').onclick=()=>show(i-1);$('gallery-next').onclick=()=>show(i+1);
 d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(i+(e.key==='ArrowLeft'?-1:1))}});
 let start;d.addEventListener('pointerdown',e=>{start=e.target});d.addEventListener('click',e=>{if(start===d&&e.target===d)d.close()});d.addEventListener('close',()=>opened?.focus({preventScroll:true}));
}
