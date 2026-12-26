'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
function compatibleImage(value){return value.replace(/assets\/(.+)\.avif$/i,'assets/compat/$1.webp')}
function setFrameSource(img,original,classicSet=null,sizes=null){
 const box=img.parentElement;if(!box||box.tagName!=='PICTURE')return;
 let source=box.querySelector('source');const wants=classicSet||(/\.avif$/i.test(original)?original:null);
 if(wants){if(!source){source=document.createElement('source');source.type='image/avif';box.insertBefore(source,img)}
  if(sizes)source.sizes=sizes;else source.removeAttribute('sizes');
  source.srcset=wants
 }else if(source){source.remove()}
 img.dataset.original=original;img.src=compatibleImage(original)
}
// A few legacy engines advertise an AVIF decoder and then reject the bitstream.
document.addEventListener('error',e=>{const img=e.target;if(img?.tagName!=='IMG')return;
 const box=img.closest('picture'),source=box?.querySelector('source');
 if(source&&/\.avif(?:\?|$)/i.test(img.currentSrc)){source.remove();img.src=compatibleImage(img.dataset.original||img.src)}
},true);
const en=document.documentElement.lang==='en',t=(ru,eng)=>en?eng:ru;
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const two=n=>String(n).padStart(2,'0');
function swipe(el,cb){
 let x,y,block=0;
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{const a=e.changedTouches[0],dx=a.clientX-x;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(a.clientY-y)*1.3){block=Date.now();cb(dx>0?-1:1)}},{passive:true});
 el.addEventListener('click',e=>{if(Date.now()-block<280){e.preventDefault();e.stopPropagation()}},true);
}
document.addEventListener('pointermove',ev=>{
 if(ev.pointerType!=='mouse')return;
 const el=ev.target.closest('.glass');if(!el)return;
 el.style.setProperty('--beam',Math.round(ev.clientX-el.getBoundingClientRect().left)+'px');
});
const small=matchMedia('(max-width:740px)');
if($('#collection')){
 const nav=$('#nav'),slides=all('#strip button'),cards=all('.tile'),filters=all('#filters button');
 let selected=[],slide=0,wanted=0,request=0;
 const everyScene=all('#background .scene'),scenes=everyScene.filter(el=>!el.hasAttribute('data-mobile-only'));
 const alternateScenes=new Map(everyScene.filter(el=>el.hasAttribute('data-mobile-only')).map(el=>[Number(el.dataset.mobileOnly),el]));
 const desktopURLs=new Map([...alternateScenes.keys()].map(n=>[n,slides[n].dataset.url]));
 const activeScene=()=>everyScene.find(el=>el.classList.contains('on'));
 const frameFor=n=>small.matches&&alternateScenes.has(n)?alternateScenes.get(n):scenes[n];
 const thumbFor=(n,mobile)=>slides[n]?.querySelector(mobile?'.hero-mobile-thumb img':'.hero-desktop-thumb img');
 async function loadThumb(n,mobile){
  const el=thumbFor(n,mobile);if(!el)return;
  el.loading='eager';await el.decode();if(!el.complete||!el.naturalWidth)throw Error('Thumbnail did not decode');
 }
 function syncAlternateThumb(n,mobile){
  const button=slides[n];if(!alternateScenes.has(n)||!button)return;
  button.dataset.thumbMobile=String(mobile);
  button.dataset.url=mobile?button.dataset.mobileUrl:desktopURLs.get(n);
 }
 function prepareAlternateThumbs(){
  const mobile=small.matches;
  for(const n of alternateScenes.keys()){
   if(slide===n&&activeScene()!==frameFor(n))continue;
   loadThumb(n,mobile).then(()=>{
    if(small.matches===mobile&&(slide!==n||activeScene()===frameFor(n)))syncAlternateThumb(n,mobile);
   }).catch(()=>{});
  }
 }
 const heroStatus=document.createElement('span');heroStatus.id='hero-status';heroStatus.setAttribute('role','status');$('#top').append(heroStatus);
 const decoded=new WeakSet();const tasks=new WeakMap();
 function pending(n,waiting){
  slides.forEach((b,j)=>{if(j===n&&waiting)b.dataset.pending='true';else delete b.dataset.pending});
  $('#background').setAttribute('aria-busy',String(waiting));
 }
 function commit(n,frame){
  slide=wanted=n;
  everyScene.forEach(el=>{el.classList.toggle('on',el===frame);el.setAttribute('aria-hidden',String(el!==frame))});
  if(alternateScenes.has(n))syncAlternateThumb(n,frame===alternateScenes.get(n));
  prepareAlternateThumbs();
  slides.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
  const a=$('#project');a.href=slides[n].dataset.url;a.firstChild.nodeValue=slides[n].dataset.name;
  pending(n,false);heroStatus.textContent='';
 }
 function loadScene(el){
  if(decoded.has(el)&&el.complete&&el.naturalWidth)return Promise.resolve();
  if(tasks.has(el))return tasks.get(el);
  const p=(async()=>{
   if(el.dataset.lazyCover){el.loading='eager';setFrameSource(el,el.dataset.original);delete el.dataset.lazyCover}
   try{await el.decode()}catch(e){
    // If source selection changes to the compatible image during decode, wait
    // for the actual resulting resource, never promote a broken image.
    if(!/\.avif$/i.test(el.dataset.original))throw e;
    const source=el.parentElement.querySelector('source');if(source)source.remove();
    el.src=compatibleImage(el.dataset.original);await el.decode();
   }
   if(!el.complete||!el.naturalWidth)throw Error('Image did not decode');
   decoded.add(el)
  })();
  tasks.set(el,p);p.finally(()=>tasks.delete(el)).catch(()=>{});return p
 }
 async function choose(i){
  if(!Number.isFinite(i))return;
  const n=(i+slides.length)%slides.length, token=++request,frame=frameFor(n);
  wanted=n;pending(n,n!==slide||frame!==activeScene());
  if(n===slide&&frame===activeScene()){commit(n,frame);return}
  try{
   await Promise.all([loadScene(frame),alternateScenes.has(n)?loadThumb(n,frame===alternateScenes.get(n)):Promise.resolve()]);
   if(token===request)commit(n,frame);
  }catch(e){
   if(token===request){wanted=slide;pending(slide,false);heroStatus.textContent=t('Не удалось загрузить кадр','The still could not load')}
  }
 }
 everyScene.forEach(el=>el.setAttribute('aria-hidden',String(!el.classList.contains('on'))));
 loadScene(scenes[0]).catch(()=>{});prepareAlternateThumbs();
 small.addEventListener('change',()=>{if(alternateScenes.has(slide)||alternateScenes.has(wanted))choose(wanted);else prepareAlternateThumbs()});
 slides.forEach((b,j)=>b.onclick=()=>choose(j));
 $('#nextSlide').onclick=()=>choose(wanted+1);$('#backSlide').onclick=()=>choose(wanted-1);swipe($('#top'),d=>choose(wanted+d));
 function menu(isOpen){
  nav.classList.toggle('open',isOpen);$('#hamb').setAttribute('aria-expanded',isOpen);$('#hamb').innerHTML=icon(isOpen?'close':'menu');
 }
 $('#hamb').onclick=()=>menu(!nav.classList.contains('open'));
 document.addEventListener('click',e=>{if(!e.composedPath().some(el=>el.id==='hamb'))menu(false)});
 function updateNav(){
   $('#head').classList.toggle('scrolled',scrollY>45);
   const id=['work','about','credits','talk'].filter(id=>$('#'+id).getBoundingClientRect().top<=145).pop();
   all('#nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id));
 }
 addEventListener('scroll',updateNav,{passive:true});
 function contact(){$('.contact').firstChild.nodeValue=small.matches?t('Связаться','Contact'):t('Обсудить проект','Get in touch')}
 small.addEventListener('change',contact);contact();
 function filter(){
   filters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.tag?selected.includes(b.dataset.tag):!selected.length));
   const shown=[];
   cards.forEach(a=>{a.hidden=!selected.every(tag=>a.dataset.tones.split(' ').includes(tag));if(!a.hidden)shown.push(a)});
   let at=0;
   while(at<shown.length){
     const n=shown.length-at, count=n<=3?n:n===4||n===5||!at?2:3;
     for(let k=0;k<count;k++)shown[at++].dataset.layout=count;
   }
   $('#empty').hidden=!!shown.length;
 }
 filters.forEach(b=>b.onclick=()=>{
  const tag=b.dataset.tag,group=['dark','light'].includes(tag)?['dark','light']:['warm','cool'],yes=selected.includes(tag);
  selected=tag?selected.filter(v=>!group.includes(v)):[];
  if(tag&&!yes)selected.push(tag);filter()
 });
 $('#empty button').onclick=()=>{selected=[];filter();filters[0].focus()};
 cards.forEach(card=>{
   const thumb=card.querySelector('img'), pictureSource=thumb.closest('picture')?.querySelector('source'), originalSet=pictureSource?.getAttribute('srcset'), originalSizes=pictureSource?.getAttribute('sizes'), originalAlt=thumb.alt, captions=JSON.parse(card.dataset.captions||'[]');
   let idx=0;const frames=card.dataset.frames.split('|').map(f=>f.split('=')),dest=card.getAttribute('href');
   function preview(n){
     if(idx===n)return;idx=n;
     const [j,file]=frames[idx]; setFrameSource(thumb,file,idx===0?originalSet:null,idx===0?originalSizes:null);thumb.alt=idx?(captions[idx]||originalAlt):originalAlt;
     card.href=dest+(+j?'#still-'+(+j+1):'');
     card.querySelectorAll('i').forEach((a,i)=>a.classList.toggle('lit',i===idx));
   }
   card.onpointermove=e=>{if(e.pointerType!=='mouse')return;let r=card.getBoundingClientRect();preview(Math.min(frames.length-1,Math.max(0,Math.floor((e.clientX-r.left)/r.width*frames.length))))};
   card.onpointerleave=()=>preview(0);
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menu(false);
  if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key))return;
  if(scrollY<$('#top').offsetHeight*.6){e.preventDefault();choose(wanted+(e.key==='ArrowRight'?1:-1))}
 });
 document.addEventListener('click',e=>{
  if(!e.target.closest('.tile,#project'))return;
  try{history.replaceState({selected,slide,y:scrollY},'');sessionStorage.setItem('sananda-return-'+document.documentElement.lang,JSON.stringify({selected,slide,y:scrollY}))}catch{}
 },true);
 function restore(){
  let state=history.state;
  if(location.hash==='#work'&&!state)try{state=JSON.parse(sessionStorage.getItem('sananda-return-'+document.documentElement.lang));sessionStorage.removeItem('sananda-return-'+document.documentElement.lang)}catch{}
  if(state?.selected){selected=state.selected;filter();choose(state.slide);if(state.y>0){const y=state.y;scrollTo({top:y,behavior:'instant'});requestAnimationFrame(()=>requestAnimationFrame(()=>scrollTo({top:y,behavior:'instant'})))}}
  updateNav()
 }
 addEventListener('pageshow',restore);updateNav();
}else{
 const buttons=all('#rail a'),stage=$('.screen'),photo=$('#still'),large=$('#large'),viewer=$('#lightbox');
 let index=0;
 function change(i,save=true){
  index=(i+buttons.length)%buttons.length;
  const frame=buttons[index],pic=frame.querySelector('img');
  const original=frame.getAttribute('href');setFrameSource(photo,original);photo.alt=pic.alt;const ratio=Number(pic.getAttribute('width'))/Number(pic.getAttribute('height'));if(ratio>0)stage.style.setProperty('--frame-ratio',ratio);$('#enlarge').href=frame.href;
  if(viewer.open){setFrameSource(large,original);large.alt=pic.alt}
  $('#counter').textContent=two(index+1)+' / '+two(buttons.length);
  $('#colorcode').textContent='';$('#colors').replaceChildren();
  frame.dataset.palette.split(',').forEach(hex=>{
   const b=document.createElement('button');b.title=hex;b.ariaLabel=hex;b.style.backgroundColor=hex;b.style.setProperty('--swatch',hex);
   b.onclick=()=>$('#colorcode').textContent=hex;$('#colors').append(b);
  });
  buttons.forEach((b,j)=>{b.setAttribute('aria-current',index===j?'true':'false')});
  const rail=$('#rail');if(!rail.classList.contains('expanded'))rail.scrollLeft=frame.offsetLeft-rail.clientWidth/2+frame.clientWidth/2;
  const hash=index?'#still-'+(index+1):'';
  if(save)try{history.replaceState(null,'',location.pathname+location.search+hash)}catch{}
  $('#lang').hash=hash;
 }
 const rail=$('#rail'), toggle=$('.sheet-toggle');
 buttons.forEach(b=>{const im=b.querySelector('img');const ratio=Number(im.getAttribute('width'))/Number(im.getAttribute('height'));if(ratio>0)b.style.setProperty('--frame-ratio',ratio)});
 if(toggle)toggle.onclick=()=>{const all=rail.classList.toggle('expanded');toggle.setAttribute('aria-expanded',String(all));toggle.textContent=all?t('Свернуть','Collapse'):t('Все кадры','View all');if(!all)change(index,false)};
 const fromURL=()=>{const n=Number(location.hash.match(/^#still-(\d+)$/)?.[1]);change(n>=1&&n<=buttons.length?n-1:0,false)};
 fromURL();addEventListener('hashchange',fromURL);
 buttons.forEach((b,j)=>b.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();change(j);if(rail.classList.contains('expanded')&&small.matches){photo.closest('a').focus({preventScroll:true});photo.scrollIntoView({block:'center',behavior:'instant'})}});
 function zoom(e){e?.preventDefault();setFrameSource(large,photo.dataset.original);large.alt=photo.alt;viewer.showModal()}
 $('#enlarge').onclick=zoom;$('#scale').onclick=zoom;
 $('#leave').onclick=()=>viewer.close();large.onclick=()=>viewer.close();
 for(const b of all('[data-step]'))b.onclick=()=>change(index+Number(b.dataset.step));
 swipe(stage,d=>change(index+d));swipe(large,d=>change(index+d));
 document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();change(index+(e.key==='ArrowRight'?1:-1))}
  if(e.key==='Escape'&&!viewer.open&&!e.repeat)location.href=$('.return').href;
 });
}
