/* Option 2: milestone explorer. Auto-advances, pauses on hover/focus or when off screen; no autoplay with reduced motion. */
(function(){
  var root=document.querySelector('#home-anniversary-2 [data-explorer]'); if(!root)return;
  var imgs=root.querySelectorAll('.ex-frame img'), btns=root.querySelectorAll('.ex-rail button');
  var cap=root.querySelector('.ex-caption'), yr=cap.querySelector('.ex-year'), cat=cap.querySelector('.ex-cat'), ttl=cap.querySelector('.ex-title'), cnt=cap.querySelector('.ex-count');
  var rail=root.querySelector('.ex-rail'), n=btns.length, i=0, timer=null, paused=false, visible=false;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pad(x){return (x<10?'0':'')+x;}
  function show(k,first){
    i=(k+n)%n; var b=btns[i];
    imgs.forEach(function(im,j){im.classList.toggle('is-active',j===i);});
    btns.forEach(function(x,j){x.setAttribute('aria-pressed',j===i?'true':'false');x.classList.toggle('is-past',j<i);});
    rail.style.setProperty('--fill',(b.parentNode.offsetLeft+b.offsetWidth/2)/rail.offsetWidth*100+'%');
    var set=function(){yr.textContent=b.dataset.year;cat.textContent=b.dataset.cat;ttl.textContent=b.dataset.title;cnt.textContent=pad(i+1)+' / '+pad(n);cap.classList.remove('is-swapping');};
    if(first||still){set();}else{cap.classList.add('is-swapping');setTimeout(set,300);}
    if(rail.scrollWidth>rail.clientWidth)rail.scrollTo({left:b.parentNode.offsetLeft-rail.clientWidth/2+b.offsetWidth/2,behavior:still?'auto':'smooth'});
  }
  function tick(){ if(!paused&&visible&&!still)show(i+1); }
  function start(){ clearInterval(timer); timer=setInterval(tick,5000); }
  btns.forEach(function(b,j){b.addEventListener('click',function(){show(j);start();});});
  root.querySelector('[data-prev]').addEventListener('click',function(){show(i-1);start();});
  root.querySelector('[data-next]').addEventListener('click',function(){show(i+1);start();});
  root.addEventListener('mouseenter',function(){paused=true;}); root.addEventListener('mouseleave',function(){paused=false;});
  root.addEventListener('focusin',function(){paused=true;}); root.addEventListener('focusout',function(){paused=false;});
  if('IntersectionObserver' in window){new IntersectionObserver(function(e){visible=e[0].isIntersecting;},{threshold:.35}).observe(root);}else visible=true;
  addEventListener('resize',function(){show(i,true);});
  show(0,true); start();
})();
