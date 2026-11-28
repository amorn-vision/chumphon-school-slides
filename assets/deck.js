(function(){
'use strict';
var I={
flag:'<path d="M4 22V4"/><path d="M4 4h13l-2.5 4L17 12H4"/>',
award:'<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20"/>',
headset:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 14v3a2 2 0 0 1-2 2h-2v-6h4"/><path d="M3 14v3a2 2 0 0 0 2 2h2v-6H3"/>',
cctv:'<path d="m22 8-6 4 6 4V8z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
rocket:'<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"/><path d="M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="10" r="3"/><path d="M7 18a5 5 0 0 1 10 0"/>',
alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
hardhat:'<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1z"/><path d="M10 15V6.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V15"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><path d="M14 6a6 6 0 0 1 6 6v3"/>',
face:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>',
car:'<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><path d="M3 12h18"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/>',
users:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4.1a4 4 0 0 1 0 7.8"/><path d="M22 21a7 7 0 0 0-4.5-6.5"/>',
user:'<circle cx="12" cy="8" r="5"/><path d="M3 21a9 9 0 0 1 18 0"/>',
shirt:'<path d="M20.4 3.5 16 2a4 4 0 0 1-8 0L3.6 3.5a2 2 0 0 0-1.3 2.2l.6 3.5a1 1 0 0 0 1 .8H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.1a1 1 0 0 0 1-.8l.6-3.5a2 2 0 0 0-1.3-2.2z"/>',
glasses:'<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M14 15a2 2 0 0 0-4 0"/><path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2"/><path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
pie:'<path d="M21.2 15.9A10 10 0 1 1 8 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
map:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M10 2h4"/>',
wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
star:'<path d="M12 2l3.1 6.3 6.9 1-5 4.8 1.2 6.9L12 17.8 5.8 21 7 14.1 2 9.3l6.9-1z"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
ladder:'<path d="M8 2v20M16 2v20M8 6h8M8 11h8M8 16h8"/>',
server:'<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.01M6 17.5h.01"/>',
store:'<path d="M3 9h18"/><path d="M4 9l1-5h14l1 5"/><path d="M5 9v11h14V9"/><path d="M10 20v-6h4v6"/>',
cable:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
tag:'<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1"/>',
bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
box:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16"/><path d="M8 6h.01M8 12h.01M8 18h.01"/>',
sparkle:'<path d="M12 3l1.9 5.8L20 10.5l-6.1 1.8L12 18l-1.9-5.7L4 10.5l6.1-1.7z"/><path d="M19 17v4M17 19h4"/>',
expand:'<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
clipboard:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
gamepad:'<rect x="2" y="6" width="20" height="12" rx="5"/><path d="M6 12h4M8 10v4"/><path d="M15 13h.01M18 11h.01"/>',
building:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
line:'<path d="M21 11.2c0-4.3-4-7.7-9-7.7s-9 3.4-9 7.7c0 3.8 3.2 7 7.5 7.6.3.1.7.2.8.5.1.2.1.6 0 .8l-.1.8c0 .2-.2.9.8.5s5.4-3.2 7.4-5.5c1.1-1.3 1.6-2.9 1.6-4.7z"/><path d="M7 9.5v3h2M11 9.5v3M13.5 12.5v-3l2.5 3v-3M18.5 9.5h-2v3h2M16.5 11h2"/>'
};
document.querySelectorAll('i[data-i]').forEach(function(el){
  var p=I[el.getAttribute('data-i')]; if(!p) return;
  el.outerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';
});

var root=document.documentElement, stage=document.getElementById('stage');
var slides=[].slice.call(stage.querySelectorAll(':scope > .slide'));
var N=slides.length, cur=-1;
var rmq=window.matchMedia('(prefers-reduced-motion: reduce)');
function rm(){return rmq.matches}
function applyRM(){root.classList.toggle('rm',rm())}
applyRM(); if(rmq.addEventListener) rmq.addEventListener('change',applyRM);

// decorate slides: brand mark, footer, page number, stagger indexes
slides.forEach(function(s,i){
  s.dataset.n=i+1;
  s.setAttribute('aria-label',(i+1)+' / '+N+' '+(s.dataset.title||''));
  if(!s.classList.contains('cover')){
    var b=document.createElement('img'); b.className='brand'; b.alt=''; b.src=s.classList.contains('dark')?'assets/img/logo-white.webp':'assets/img/logo-color.webp'; s.appendChild(b);
    var f=document.createElement('div'); f.className='foot'; f.textContent='Amorn Vision · รร.เทศบาล 1 บ้านท่าตะเภา ชุมพร'; s.appendChild(f);
  }
  if(i>0){var pg=document.createElement('div'); pg.className='pg'; pg.textContent=String(i+1).padStart(2,'0')+' / '+String(N).padStart(2,'0'); s.appendChild(pg);}
  [].slice.call(s.querySelectorAll('.rv')).forEach(function(el,k){el.style.setProperty('--i',k)});
});

// donut setup
var C=2*Math.PI*50;
function donut(s,on){
  var off=0;
  [].slice.call(s.querySelectorAll('.donut .seg')).forEach(function(c){
    var v=parseFloat(c.dataset.v)/100*C;
    c.style.strokeDashoffset=String(-off);
    c.style.strokeDasharray=(on?v:0)+' '+C;
    off+=v;
  });
}
slides.forEach(function(s){donut(s,false)});

// count-up
function fmt(v,dec){return v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})}
function countUp(s){
  [].slice.call(s.querySelectorAll('[data-count]')).forEach(function(el){
    var raw=el.dataset.count, to=parseFloat(raw), dec=(raw.split('.')[1]||'').length;
    if(rm()){el.textContent=fmt(to,dec);return}
    var t0=null, dur=1600+Math.min(800,to);
    el.textContent=fmt(0,dec);
    function step(t){ if(!t0)t0=t; var k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3);
      el.textContent=fmt(to*e,dec); if(k<1&&s.classList.contains('active')) requestAnimationFrame(step); else el.textContent=fmt(to,dec);}
    setTimeout(function(){requestAnimationFrame(step)},350);
  });
}

var progress=document.getElementById('progress'), counter=document.getElementById('counter');
function pad(n){return String(n).padStart(2,'0')}
function go(n,opts){
  n=Math.max(0,Math.min(N-1,n|0));
  if(n===cur&&!(opts&&opts.force)) return;
  slides.forEach(function(s,i){
    s.classList.toggle('past',i<n);
    var was=s.classList.contains('active');
    s.classList.toggle('active',i===n);
    s.setAttribute('aria-hidden',i===n?'false':'true');
    if(i===n&&!was){countUp(s);donut(s,true);if(window.__live3d)window.__live3d(s)}
    if(i!==n&&was){donut(s,false)}
  });
  cur=n; stage.scrollLeft=0; stage.scrollTop=0;
  progress.style.width=((n+1)/N*100)+'%';
  counter.textContent=pad(n+1)+' / '+pad(N);
  var h='#slide-'+(n+1); if(location.hash!==h) history.replaceState(null,'',h);
}
function next(){go(cur+1)} function prev(){go(cur-1)}
function fromHash(){var m=/slide-(\d+)/.exec(location.hash);return m?parseInt(m[1],10)-1:0}

// scale stage
var mobile=false;
function isMobile(){return window.innerWidth<820&&window.innerHeight>window.innerWidth}
function fit(){
  var m=isMobile();
  if(m!==mobile){mobile=m;root.classList.toggle('mobile',m);setupMode()}
  if(!mobile){var s=Math.min(window.innerWidth/1920,window.innerHeight/1080);stage.style.transform='translate(-50%,-50%) scale('+s+')'}
  if(ovOpen) sizeThumbs();
}
var io=null;
function setupMode(){
  if(mobile){
    slides.forEach(function(s){s.classList.remove('past');s.removeAttribute('aria-hidden')});
    io=new IntersectionObserver(function(es){es.forEach(function(e){
      var s=e.target;
      if(e.isIntersecting&&!s.classList.contains('active')){s.classList.add('active');countUp(s);donut(s,true)}
    })},{threshold:.18});
    slides.forEach(function(s){s.classList.remove('active');io.observe(s)});
    var i=fromHash(); if(i>0) setTimeout(function(){slides[i].scrollIntoView()},50);
  } else {
    if(io){io.disconnect();io=null}
    window.scrollTo(0,0);
    var c=cur<0?fromHash():cur; cur=-1; go(c,{force:true});
  }
}
window.addEventListener('scroll',function(){
  if(!mobile) return;
  var h=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(h>0?window.scrollY/h*100:100)+'%';
  var mid=window.innerHeight/2, k=0;
  slides.forEach(function(s,i){if(s.getBoundingClientRect().top<mid)k=i});
  counter.textContent=pad(k+1)+' / '+pad(N);
},{passive:true});

// overview
var ov=document.getElementById('overview'), grid=ov.querySelector('.ov-grid'), ovOpen=false, built=false;
function buildOv(){
  slides.forEach(function(s,i){
    var b=document.createElement('button'); b.className='thumb'; b.setAttribute('aria-label','ไปสไลด์ '+(i+1)+' '+(s.dataset.title||''));
    var ts=document.createElement('div'); ts.className='ts';
    var c=s.cloneNode(true); c.removeAttribute('id'); c.classList.add('active','static');[].slice.call(c.querySelectorAll('iframe')).forEach(function(f){f.remove()}); c.classList.remove('past'); c.removeAttribute('aria-hidden');
    [].slice.call(c.querySelectorAll('[data-count]')).forEach(function(el){var r=el.dataset.count,d=(r.split('.')[1]||'').length;el.textContent=fmt(parseFloat(r),d);el.removeAttribute('data-count')});
    ts.appendChild(c); donut(c,true); b.appendChild(ts);
    var em=document.createElement('em'); em.textContent=pad(i+1)+'  '+(s.dataset.title||''); b.appendChild(em);
    b.addEventListener('click',function(e){e.stopPropagation();closeOv();go(i)});
    grid.appendChild(b);
  });
  built=true;
}
function sizeThumbs(){[].slice.call(grid.children).forEach(function(b){var w=b.clientWidth;b.firstChild.style.transform='scale('+(w/1920)+')'})}
function openOv(){ if(mobile) return; if(!built)buildOv(); ov.classList.add('open'); ovOpen=true; sizeThumbs();
  [].slice.call(grid.children).forEach(function(b,i){b.classList.toggle('cur',i===cur)}); var t=grid.children[cur]; if(t){t.focus({preventScroll:true});t.scrollIntoView({block:'center'})}}
function closeOv(){ov.classList.remove('open');ovOpen=false}
function toggleOv(){ovOpen?closeOv():openOv()}
ov.addEventListener('click',function(e){if(e.target===ov)closeOv()});

function fs(){ if(!document.fullscreenElement){(root.requestFullscreen||root.webkitRequestFullscreen||function(){}).call(root)} else {(document.exitFullscreen||document.webkitExitFullscreen).call(document)} }

document.addEventListener('keydown',function(e){
  if(e.altKey||e.ctrlKey||e.metaKey) return;
  if(e.target&&e.target.closest&&e.target.closest('.av-clients')) return;
  var k=e.key;
  if(ovOpen){
    if(k==='Escape'||k==='o'||k==='O'){e.preventDefault();closeOv();return}
    if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].indexOf(k)>-1){
      e.preventDefault(); var items=[].slice.call(grid.children), i=items.indexOf(document.activeElement); if(i<0)i=cur;
      var cols=Math.max(1,Math.round(grid.clientWidth/(items[0].clientWidth+26)));
      i+= k==='ArrowRight'?1:k==='ArrowLeft'?-1:k==='ArrowDown'?cols:-cols; i=Math.max(0,Math.min(N-1,i)); items[i].focus(); return}
    return;
  }
  if(mobile) return;
  switch(k){
    case 'ArrowRight':case 'ArrowDown':case 'PageDown':case ' ':case 'Enter': e.preventDefault(); next(); break;
    case 'ArrowLeft':case 'ArrowUp':case 'PageUp':case 'Backspace': e.preventDefault(); prev(); break;
    case 'Home': e.preventDefault(); go(0); break;
    case 'End': e.preventDefault(); go(N-1); break;
    case 'f':case 'F': e.preventDefault(); fs(); break;
    case 'o':case 'O':case 'Escape': e.preventDefault(); toggleOv(); break;
  }
  hideHint();
});
stage.addEventListener('click',function(e){
  if(mobile||e.target.closest('a,button,.av-clients')) return;
  if(e.clientX<window.innerWidth*0.3) prev(); else next(); hideHint();
});
document.getElementById('bPrev').onclick=function(){mobile?scrollBy(0,-innerHeight*.8):prev()};
document.getElementById('bNext').onclick=function(){mobile?scrollBy(0,innerHeight*.8):next()};
document.getElementById('bOv').onclick=toggleOv;
document.getElementById('bFs').onclick=fs;

// touch swipe
var tx=0,ty=0,tt=0;
stage.addEventListener('touchstart',function(e){var t=e.changedTouches[0];tx=t.clientX;ty=t.clientY;tt=Date.now()},{passive:true});
stage.addEventListener('touchend',function(e){
  if(mobile) return; if(e.target.closest&&e.target.closest('.av-clients')) return; var t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2&&Date.now()-tt<800){dx<0?next():prev();e.preventDefault()}
},{passive:false});
window.addEventListener('hashchange',function(){if(!mobile)go(fromHash())});

// parallax on title slides
document.addEventListener('mousemove',function(e){
  if(rm()||mobile) return; var s=slides[cur]; if(!s) return;
  var mx=(e.clientX/window.innerWidth-.5), my=(e.clientY/window.innerHeight-.5);
  s.style.setProperty('--mx',mx.toFixed(3)); s.style.setProperty('--my',my.toFixed(3));
  wake();
});

// idle UI + hint
var ui=document.getElementById('ui'), hint=document.getElementById('hint'), idleT;
function wake(){ui.classList.remove('idle');clearTimeout(idleT);idleT=setTimeout(function(){if(!mobile)ui.classList.add('idle')},2800)}
function hideHint(){hint.classList.add('hide')}
setTimeout(hideHint,5000); wake();

window.addEventListener('resize',fit);
fit(); if(!mobile){cur=-1;go(fromHash(),{force:true})}
// expose for testing

// logo carousel (slide 12) — no external libraries
function initClients(root){
  if(!root||root.__avc) return;
  var viewport=root.querySelector('.av-clients-viewport');
  var track=root.querySelector('.av-clients-track');
  var btnPrev=root.querySelector('.av-clients-prev');
  var btnNext=root.querySelector('.av-clients-next');
  if(!viewport||!track) return;
  var originals=[].slice.call(track.children);
  var n=originals.length; if(!n) return;
  var index=0, per=5, itemW=0, gap=0, busy=false, timer=null, hover=false;
  var INTERVAL=5000;
  root.__avc=true;

  function perView(){
    var mobile=document.documentElement.classList.contains('mobile')||root.closest('#av-profile')&&root.closest('#av-profile').classList.contains('mobile');
    if(mobile){ return window.innerWidth<=480?2:3; }
    return 5;
  }
  function measure(){
    var cs=getComputedStyle(track);
    gap=parseFloat(cs.columnGap||cs.gap)||0;
    var vw=viewport.clientWidth;
    itemW=(vw-gap*(per-1))/per;
    if(itemW<1) return;
    [].slice.call(track.children).forEach(function(el){
      el.style.width=itemW+'px';
      el.style.flex='0 0 '+itemW+'px';
    });
  }
  function setX(anim){
    var x=-(index*(itemW+gap));
    track.style.transition=(anim&&!rm())?'transform 1s cubic-bezier(.2,.8,.2,1)':'none';
    track.style.transform='translate3d('+x+'px,0,0)';
    if(!anim){ void track.offsetWidth; }
  }
  function rebuild(){
    var p=perView();
    [].slice.call(track.querySelectorAll('.is-clone')).forEach(function(el){el.parentNode.removeChild(el)});
    originals.forEach(function(el){track.appendChild(el)});
    per=p;
    for(var i=0;i<per;i++){
      var head=originals[n-per+i].cloneNode(true);
      head.classList.add('is-clone');
      head.setAttribute('aria-hidden','true');
      track.insertBefore(head, track.firstChild);
    }
    for(var j=0;j<per;j++){
      var tail=originals[j].cloneNode(true);
      tail.classList.add('is-clone');
      tail.setAttribute('aria-hidden','true');
      track.appendChild(tail);
    }
    index=per;
    measure();
    setX(false);
  }
  function step(dir){
    if(busy) return;
    busy=true;
    index+=dir;
    setX(true);
    var done=false;
    function finish(){
      if(done) return; done=true;
      if(index>=n+per){ index=index-n; setX(false); }
      if(index<per){ index=index+n; setX(false); }
      busy=false;
    }
    if(rm()){ finish(); return; }
    function te(e){ if(e.target!==track) return; track.removeEventListener('transitionend',te); finish(); }
    track.addEventListener('transitionend',te);
    setTimeout(finish,1100);
  }
  function onScreen(){
    var slide=root.closest('.slide');
    if(!slide) return true;
    var isMob=document.documentElement.classList.contains('mobile')||(root.closest('#av-profile')&&root.closest('#av-profile').classList.contains('mobile'));
    if(isMob){ var r=slide.getBoundingClientRect(); return r.top<innerHeight&&r.bottom>0; }
    return slide.classList.contains('active');
  }
  function stop(){ if(timer){ clearInterval(timer); timer=null; } }
  function play(){
    stop();
    if(rm()) return;
    timer=setInterval(function(){ if(!hover&&onScreen()) step(1); }, INTERVAL);
  }
  function interact(dir){ step(dir); play(); }

  btnPrev&&btnPrev.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();interact(-1)});
  btnNext&&btnNext.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();interact(1)});
  root.addEventListener('click',function(e){e.stopPropagation()});
  root.addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault(); e.stopPropagation();
      interact(e.key==='ArrowLeft'?-1:1);
    }
  });
  root.addEventListener('mouseenter',function(){hover=true});
  root.addEventListener('mouseleave',function(){hover=false});
  var sx=0,sy=0,st=0;
  viewport.addEventListener('touchstart',function(e){var t=e.changedTouches[0];sx=t.clientX;sy=t.clientY;st=Date.now()},{passive:true});
  viewport.addEventListener('touchend',function(e){
    var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2&&Date.now()-st<800){
      e.stopPropagation(); e.preventDefault(); interact(dx<0?1:-1);
    }
  },{passive:false});

  rebuild();
  play();
  window.addEventListener('resize',function(){
    var p=perView();
    if(p!==per) rebuild(); else { measure(); setX(false); }
  });
  root.__avcNext=function(){interact(1)};
  root.__avcPrev=function(){interact(-1)};
  root.__avcRebuild=rebuild;
}
[].slice.call(document.querySelectorAll('[data-av-clients]')).forEach(function(el){
  if(el.closest&&el.closest('.static')) return;
  initClients(el);
});

window.deck={go:go,count:N,get index(){return cur},openOverview:openOv,closeOverview:closeOv,clientsNext:function(){var el=document.querySelector('[data-av-clients]'); if(el&&el.__avcNext) el.__avcNext();}};
})();
