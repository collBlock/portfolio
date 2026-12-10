'use strict';
{
  const $=id=>document.getElementById(id);
  const d=$('gallery'),cards=[...document.querySelectorAll('.case-still')];
  for(const a of document.querySelectorAll('[data-catalog-return]'))a.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
    try{sessionStorage.setItem('portfolio-catalog-v1-return','1')}catch{}
  });
  if(d&&typeof d.showModal==='function'&&cards.length){
    // One lightbox shell for every project and both page languages.
    const labels=document.documentElement.lang==='en'
      ? {close:'Close',previous:'Previous still',next:'Next still'}
      : {close:'Закрыть',previous:'Предыдущий кадр',next:'Следующий кадр'};
    d.innerHTML=`
      <div class="gallery-shell">
      <div class="gallery-head"><h2 id="gallery-title"></h2>
        <button id="gallery-close" type="button" aria-label="${labels.close}" autofocus>×</button></div>
      <div class="gallery-frame" id="gallery-frame"><img alt="" id="gallery-img"></div>
      <div class="gallery-controls"><span id="gallery-count" aria-live="polite"></span>
      <div class="gallery-arrows">
        <button id="gallery-prev" type="button" aria-label="${labels.previous}"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg></button>
        <button id="gallery-next" type="button" aria-label="${labels.next}"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg></button></div></div></div>
    `;
    const frame=$('gallery-frame'),img=$('gallery-img');
    let i=0,opened,scale=1,x=0,y=0;
    let gesture=null;const pointers=new Map();
    const idx=(k,n)=>String(k+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
    const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
    function paint(){
      const w=frame.clientWidth,h=frame.clientHeight;
      const ratioW=img.naturalWidth||img.width,ratioH=img.naturalHeight||img.height;
      const fit=ratioW>0&&ratioH>0?Math.min(w/ratioW,h/ratioH):0;
      const maxX=Math.max(0,(ratioW*fit*scale-w)/2);
      const maxY=Math.max(0,(ratioH*fit*scale-h)/2);
      x=clamp(x,-maxX,maxX);y=clamp(y,-maxY,maxY);
      img.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
      frame.toggleAttribute('data-zoomed',scale>1);
    }
    function zoom(next,anchor){
      const old=scale;scale=clamp(next,1,4);
      if(scale===1){x=0;y=0}
      else if(anchor&&scale!==old){
        x=anchor.x+(x-anchor.x)*scale/old;
        y=anchor.y+(y-anchor.y)*scale/old;
      }
      paint()
    }
    frame.addEventListener('wheel',e=>{
      if(!d.open||e.ctrlKey||e.metaKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
      e.preventDefault();
      const bounds=frame.getBoundingClientRect();
      const pixels=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?bounds.height:1);
      zoom(scale*Math.exp(clamp(-pixels*.003,-.5,.5)),{
        x:e.clientX-bounds.left-bounds.width/2,y:e.clientY-bounds.top-bounds.height/2
      });
    },{passive:false});
    function show(n){
      i=(n+cards.length)%cards.length;const a=cards[i];
      img.src=a.href;img.alt=a.querySelector('img').alt;
      const still=a.querySelector('img');img.width=still.width;img.height=still.height;
      img.style.aspectRatio=still.getAttribute('width')+' / '+still.getAttribute('height');
      $('gallery-count').textContent=idx(i,cards.length);
      $('gallery-prev').disabled=$('gallery-next').disabled=cards.length<2;
      zoom(1);
    }
    $('gallery-title').textContent=document.querySelector('h1').firstChild.nodeValue;
    cards.forEach((a,k)=>a.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
      e.preventDefault();opened=a;show(k);d.showModal();paint();
    }));
    $('gallery-close').onclick=()=>d.close();
    $('gallery-prev').onclick=()=>show(i-1);$('gallery-next').onclick=()=>show(i+1);
    img.addEventListener('load',paint);img.draggable=false;
    const ro=new ResizeObserver(()=>{if(d.open)paint()});ro.observe(frame);
    d.addEventListener('keydown',e=>{
      if(e.altKey||e.metaKey||e.ctrlKey)return;
      if(e.key==='Tab'){
        const all=[...d.querySelectorAll('button:not(:disabled)')],first=all[0],last=all.at(-1);
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
      }else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();show(i+(e.key==='ArrowLeft'?-1:1));
      }else if(e.key==='+'||e.key==='='||e.key==='-'){
        e.preventDefault();zoom(e.key==='-'?scale/1.5:scale*1.5);
      }
    });
    let outside=false;
    d.addEventListener('pointerdown',e=>{outside=e.target===d});
    d.addEventListener('click',e=>{if(outside&&e.target===d)d.close()});
    const distance=()=>{const [a,b]=pointers.values();return a&&b?Math.hypot(a[0]-b[0],a[1]-b[1]):0};
    frame.addEventListener('pointerdown',e=>{
      if(e.button!==0)return;
      pointers.set(e.pointerId,[e.clientX,e.clientY]);frame.setPointerCapture(e.pointerId);
      if(pointers.size===1)gesture={sx:e.clientX,sy:e.clientY,x,y,scale,dist:0,multi:false};
      else if(gesture){gesture.multi=true;gesture.scale=scale;gesture.dist=distance()}
    });
    frame.addEventListener('pointermove',e=>{
      if(!pointers.has(e.pointerId)||!gesture)return;
      pointers.set(e.pointerId,[e.clientX,e.clientY]);
      if(pointers.size===2&&gesture.dist>0)zoom(gesture.scale*distance()/gesture.dist);
      else if(pointers.size===1&&scale>1){x=gesture.x+e.clientX-gesture.sx;y=gesture.y+e.clientY-gesture.sy;paint()}
    });
    function end(e,active){
      if(!pointers.delete(e.pointerId)||!gesture)return;
      if(pointers.size===1){const [a]=pointers.values();gesture={sx:a[0],sy:a[1],x,y,scale,dist:0,multi:true};return}
      if(active&&!gesture.multi&&scale===1&&e.pointerType==='touch'){
        const dx=e.clientX-gesture.sx,dy=e.clientY-gesture.sy;
        if(Math.abs(dx)>=42&&Math.abs(dx)>Math.abs(dy)*1.25)show(i+(dx<0?1:-1));
      }
      gesture=null;
    }
    frame.addEventListener('pointerup',e=>end(e,true));
    frame.addEventListener('pointercancel',e=>end(e,false));
    d.addEventListener('close',()=>{pointers.clear();gesture=null;opened?.focus({preventScroll:true})});
  }
}
