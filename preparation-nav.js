'use strict';
{
 const head=document.querySelector('#head'),nav=document.querySelector('#nav'),button=document.querySelector('#hamb'),contact=document.querySelector('.contact'),en=document.documentElement.lang==='en';
 const small=matchMedia('(max-width:740px)');
 function close(open=false){nav.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));button.querySelector('use').setAttribute('href',open?'#close':'#menu')}
 function render(){contact.firstChild.nodeValue=small.matches?(en?'Contact':'Связаться'):(en?'Get in touch':'Обсудить проект');if(!small.matches)close()}
 button.addEventListener('click',()=>close(!nav.classList.contains('open')));
 document.addEventListener('click',e=>{if(!e.target.closest('#nav,#hamb'))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 addEventListener('scroll',()=>head.classList.toggle('scrolled',scrollY>45),{passive:true});small.addEventListener('change',render);render();
}
