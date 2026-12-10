'use strict';
{
  const frames=[
    ["НГУЕН · В сердце","v-serdtse","assets/projects/selected/klipchik-8d24f05ce5f95e8e454a.avif",1600,670,"Девушка смотрит на мужчину на берегу, на фоне воды и зелени","Музыкальный клип"],
    ["Пьета","pieta","assets/projects/mariya/01.avif",1600,900,"Фигура в холодном свете между каменными колоннами, перед ней красный постамент","Короткий метр"],
    ["Питч","pitch","assets/projects/pitch/01.avif",1920,1080,"Двое мужчин разговаривают в офисном коридоре, один в фиолетовом шарфе","Короткий метр"],
    ["Киноэтюды","kino-reels","assets/projects/v-kredit/01.avif",1600,670,"Женщина за столом у большого окна с растениями","Подборка кадров"],
    ["No Sides","no-sides","assets/projects/aaron/02.avif",1600,670,"Крупный план мужчины на фоне серого неба и металлических перил","Короткий метр"],
    ["НГУЕН · Стая","staya","assets/projects/staya/01.avif",1600,670,"Саша Нгуен у окна машины на фоне золотого заката","Музыкальный клип"]
  ];
  const byId=id=>document.getElementById(id);
  const link=byId('showcase-link'), title=byId('showcase-title'),toggle=byId('showcase-toggle'), count=byId('showcase-count'),controls=byId('showcase-controls');
  const showcase=link.closest('.showcase'), imgs=[...link.querySelectorAll('img')], motion=matchMedia('(prefers-reduced-motion: reduce)');
  const announce=document.createElement('span');announce.className='visually-hidden';announce.setAttribute('role','status');showcase.append(announce);
  const pitchMobile=matchMedia('(max-width: 650px)');
  const pitchOriginal='assets/projects/pitch/01.avif', pitchCover='assets/cards/pitch-mobile.webp';
  const pitchSource=()=>pitchMobile.matches?pitchCover:pitchOriginal;
  pitchMobile.addEventListener('change',()=>imgs.forEach(im=>{if(im.dataset.frame==='pitch')im.src=pitchSource();}));
  const firstFrame=imgs[0];
  const firstSrcset=firstFrame.getAttribute('srcset'), firstSizes=firstFrame.getAttribute('sizes');
  let current=0,wanted=0,layer=0,timer,paused=motion.matches, seq=0,focusHold=false,start=null, suppressClick=false;
  const formatted=i=>String(i).padStart(2,'0');
  function allowed(){return !paused&&!focusHold&&!document.hidden}
  function schedule(){clearTimeout(timer);if(allowed())timer=setTimeout(()=>show(current+1,false),8000)}
  async function show(index,user){
    clearTimeout(timer);
    const id=++seq,n=(index+frames.length)%frames.length,other=1-layer,im=imgs[other],[name,slug,src,w,h,alt,kind]=frames[n];
    wanted=n;
    if(n===current){schedule();return}
    im.dataset.frame=slug; im.width=w;im.height=h;
    if(n===0 && firstSrcset){
      im.sizes=firstSizes;
      im.srcset=firstSrcset;
    }else{
      im.removeAttribute('sizes');
      im.removeAttribute('srcset');
      im.removeAttribute('fetchpriority');
    }
    im.src=slug==='pitch'?pitchSource():src;
    try{await im.decode()}catch{
      if(id===seq){wanted=current;if(user)announce.textContent='Не удалось загрузить кадр';schedule()}
      return;
    }
    if(id!==seq||(!user&&!allowed()))return;
    im.alt=alt;im.removeAttribute('aria-hidden');imgs[layer].setAttribute('aria-hidden','true');
    im.classList.add('is-visible');imgs[layer].classList.remove('is-visible');
    current=n;layer=other;
    link.href=title.href='projects/'+slug+'.html';
    link.setAttribute('aria-label','Открыть проект «'+name+'»');
    byId('showcase-name').textContent=name;
    byId('showcase-kind').textContent=kind;
    count.textContent=formatted(n+1)+' / '+formatted(frames.length);
    if(user)announce.textContent='Кадр '+(n+1)+' из '+frames.length+': '+name;
    schedule();
  }
  function update(){
    toggle.dataset.paused=String(paused);
    toggle.setAttribute('aria-label',paused?'Включить автопоказ':'Приостановить автопоказ');
    toggle.title=toggle.getAttribute('aria-label');
    schedule();
  }
  const step=delta=>show(wanted+delta,true);
  controls.hidden=false;
  byId('showcase-prev').onclick=()=>step(-1);byId('showcase-next').onclick=()=>step(1);
  toggle.onclick=()=>{paused=!paused;focusHold=false;update()};
  for(const target of [link,title]){
    target.addEventListener('focus',()=>{focusHold=true;schedule()});
    target.addEventListener('blur',()=>{focusHold=false;schedule()});
  }
  showcase.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();step(e.key==='ArrowLeft'?-1:1);
  });
  link.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.isPrimary){suppressClick=false;start=[e.pointerId,e.clientX,e.clientY]}});
  link.addEventListener('pointerup',e=>{
    if(!start||start[0]!==e.pointerId)return;
    const dx=e.clientX-start[1],dy=e.clientY-start[2];start=null;
    if(Math.abs(dx)>=42&&Math.abs(dx)>Math.abs(dy)*1.25){suppressClick=true;step(dx<0?1:-1)}
  });
  link.addEventListener('pointercancel',()=>{start=null});
  link.addEventListener('click',e=>{if(suppressClick){e.preventDefault();suppressClick=false}});
  document.addEventListener('visibilitychange',schedule);
  motion.addEventListener('change',()=>{paused=motion.matches;update()});
  update();
}
{
  const filters=document.getElementById('work-filters'), reset=document.getElementById('work-reset');
  const key='portfolio-catalog-v1',returnKey=key+'-return';
  const read=()=>{try{return JSON.parse(sessionStorage.getItem(key))||{}}catch{return {}}};
  const save=v=>{try{sessionStorage.setItem(key,JSON.stringify(v))}catch{}};
  const cards=[...document.querySelectorAll('#work .grid article')], btns=[...filters.querySelectorAll('[data-filter]')];
  const groups=[['light','dark'],['warm','cool']];
  const stored=read(), selected=groups.map((g,i)=>g.includes(stored.filters?.[i])?stored.filters[i]:null);
  function apply(){
    let n=0;
    for(const c of cards){const tags=c.dataset.tones.split(' ');c.hidden=!selected.every(t=>!t||tags.includes(t));if(!c.hidden)n++}
    for(const b of btns)b.setAttribute('aria-pressed',String(b.dataset.filter==='all'?!selected.some(Boolean):selected.includes(b.dataset.filter)));
    document.getElementById('filter-count').textContent='Работ в подборке: '+n+' из '+cards.length;
    document.getElementById('work-empty').hidden=!!n;
    if(reset)reset.hidden=!selected.some(Boolean);
  }
  filters.hidden=false;
  btns.forEach(b=>b.onclick=()=>{
    const t=b.dataset.filter,k=groups.findIndex(a=>a.includes(t));
    if(k===-1)selected.fill(null);else selected[k]=selected[k]===t?null:t;
    apply();save({...read(),filters:selected});
  });
  if(reset)reset.onclick=()=>{
    const focusTarget=filters.querySelector('button[aria-pressed="true"]');
    selected.fill(null);apply();save({...read(),filters:selected});
    focusTarget?.focus({preventScroll:true});
  };
  for (const card of cards){
    const a=card.querySelector('.project');
    a.addEventListener('click',e=>{
      if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
      const snapshot={filters:selected,anchor:a.getAttribute('href'),top:scrollY,offset:card.getBoundingClientRect().top};
      save(snapshot);history.replaceState({...history.state,portfolioCatalog:snapshot},'');
    });
  }
  function restore(s){
    if(!s||!Number.isFinite(s.top))return;
    apply();
    const card=cards.find(c=>c.querySelector('a').getAttribute('href')===s.anchor&&!c.hidden);
    const top=card?scrollY+card.getBoundingClientRect().top-s.offset:s.top;
    scrollTo({top:Math.max(0,top),behavior:'instant'});
    card?.querySelector('a').focus({preventScroll:true});
  }
  window.addEventListener('pageshow',()=>{
    let returning=false;
    try{returning=sessionStorage.getItem(returnKey)==='1';if(returning)sessionStorage.removeItem(returnKey)}catch{}
    const back=performance.getEntriesByType('navigation')[0]?.type==='back_forward';
    if(returning||back)document.fonts.ready.then(()=>requestAnimationFrame(()=>restore(returning?read():history.state?.portfolioCatalog)));
  });
  const nav=[...document.querySelectorAll('.home .site-nav a')];
  const sections=['work','credits','about','contact'].map(x=>document.getElementById(x));
  let ticking=false;
  function active(){
    const line=Math.min(innerHeight*.32,240);
    const section=[...sections].reverse().find(s=>s.getBoundingClientRect().top<=line);
    for(const a of nav) if(section&&a.hash==='#'+section.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
    ticking=false;
  }
  const queue=()=>{if(!ticking){ticking=true;requestAnimationFrame(active)}};
  ['scroll','resize','hashchange','pageshow'].forEach(e=>addEventListener(e,queue,{passive:true}));
  document.fonts.ready.then(queue);active();
}
