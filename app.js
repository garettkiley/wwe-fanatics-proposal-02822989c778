(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var rv=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});rv.forEach(function(el){io.observe(el);});}
else rv.forEach(function(el){el.classList.add('in');});
var links=[].slice.call(document.querySelectorAll('#nav a')),prog=document.getElementById('prog');
var secs=[].slice.call(document.querySelectorAll('section[data-nav]'));
function onScroll(){var h=document.documentElement;prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%';
 var cur=-1;secs.forEach(function(s){if(s.getBoundingClientRect().top<140)cur=+s.getAttribute('data-nav');});
 links.forEach(function(a,i){a.classList.toggle('on',i===cur);});
 if(cur>=0){var a=links[cur],n=a.parentNode;if(a.offsetLeft<n.scrollLeft||a.offsetLeft+a.offsetWidth>n.scrollLeft+n.clientWidth)n.scrollTo({left:a.offsetLeft-20,behavior:'smooth'});}}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
document.querySelectorAll('[data-count]').forEach(function(el){var t=+el.getAttribute('data-count');if(reduce)return;var done=false;var o=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!done){done=true;var s=performance.now();(function f(n){var u=Math.min(1,(n-s)/1100);el.textContent=Math.round(t*(1-Math.pow(1-u,3)));if(u<1)requestAnimationFrame(f);})(s);o.disconnect();}},{threshold:.5});o.observe(el);});
var gal=document.getElementById('gal');
var lb=document.getElementById('lb'),li=document.getElementById('lbimg'),lc=document.getElementById('lbcap'),list=[],idx=0;
function show(i){idx=(i+list.length)%list.length;var e=list[idx];li.src=e.getAttribute('data-src');li.alt=e.getAttribute('data-name')+' card';lc.innerHTML=e.getAttribute('data-name')+' · <span>'+e.getAttribute('data-type')+'</span>';li.style.transform='';}
function open(scope,el){list=[].slice.call(scope.querySelectorAll('[data-src]'));show(list.indexOf(el));lb.classList.add('open');document.body.style.overflow='hidden';}
function close(){lb.classList.remove('open');document.body.style.overflow='';}
[gal,document.getElementById('fan'),document.querySelector('.crow')].forEach(function(sc){sc.addEventListener('click',function(ev){var el=ev.target.closest('[data-src]');if(el)open(sc,el);});});
lb.querySelector('.x').onclick=close;lb.querySelector('.pv').onclick=function(e){e.stopPropagation();show(idx-1);};lb.querySelector('.nx').onclick=function(e){e.stopPropagation();show(idx+1);};
lb.addEventListener('click',function(e){if(e.target===lb)close();});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(idx+1);if(e.key==='ArrowLeft')show(idx-1);});
if(!reduce)li.addEventListener('mousemove',function(e){var r=li.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;li.style.transform='rotateY('+(x*14)+'deg) rotateX('+(-y*14)+'deg)';});
li.addEventListener('mouseleave',function(){li.style.transform='';});
var tx=null;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;},{passive:true});lb.addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)show(idx+(d<0?1:-1));tx=null;});
})();