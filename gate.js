(function(){
var PK='MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtX7870+SKqlvlIOGNsOy6FggVmNcJK/i43K1mXQWDiow+jH7az1hV75Ef6QLBbpd+SjnTOZDwgloIXTBjDIM6zpLo14wmosfP5WU6TcuL4LDKwrzaTPqw/Qd+3jyhQhSqvVeWIAyqHuqbyubOVn7EPqWmJ4lfZN+w2JjzyvaC2DnWdhDHv7vRSRMdIwejjLzAq5pXSSZREYRNqNKIFTjYErl+kjm9BN7v3RCOc/0tWYzpm4HAEsXqMnHLk0xL1ceIaSpk8JzKbhJIiHCyQM2xt/2oLGqSoZ9A8HhNHbpDCVVt/z74awmY+tEt6eNYTSsi3mcAMCDEG+euHjyHA42DwIDAQAB',CK='G4UJDIvbv8+MC8LiQbgnnaqGghXVLGmQMDr2R03vHKM=';
var ENDPOINT='https://docs.google.com/forms/d/e/1FAIpQLSerH9TJMAbpmtCKnDBHps0cnnRdG-SYGaHZzHLEgR3hteR7jw/formResponse',FIELD='entry.931489162',HEARTBEAT_MS=60000,KEY='wwe_viewer';
var root=document.documentElement,gate=document.getElementById('gate'),app=document.getElementById('app');
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function uuid(){try{return crypto.randomUUID();}catch(e){return 'v'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);}}
function b64(buf){var s='',b=new Uint8Array(buf);for(var i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return btoa(s);}
function unb64(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0);});}
var viewer=null,returning=false;try{viewer=JSON.parse(ls(KEY)||'null');}catch(e){}
returning=!!(viewer&&viewer.email);
var DECK='wwe-fanatics-proposal-02822989c778',TAG_KEY='wwe028_tag',tag='';
try{var q=new URLSearchParams(location.search);tag=(q.get('r')||'').trim().slice(0,40).replace(/[^A-Za-z0-9_.\-]/g,'');}catch(e){}
if(tag){try{sessionStorage.setItem(TAG_KEY,tag);}catch(e){}try{localStorage.setItem(TAG_KEY,tag);}catch(e){}}
else{try{tag=sessionStorage.getItem(TAG_KEY)||localStorage.getItem(TAG_KEY)||'';}catch(e){}}
var vid=uuid(),openedAt=null,locked=true,totalActive=0,lastTick=0,sections=[],spent={},inView=new Set(),lastSentActive=-1,sealed=null,enc=null,started=false;
var cryptoReady=(function(){try{if(!(window.crypto&&crypto.subtle))return Promise.resolve();
 return crypto.subtle.importKey('spki',unb64(PK),{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']).then(function(pub){
  return crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt']).then(function(k){
   return crypto.subtle.exportKey('raw',k).then(function(raw){return crypto.subtle.encrypt({name:'RSA-OAEP'},pub,raw);}).then(function(wk){enc={k:k,wk:b64(wk)};});});}).catch(function(){});}catch(e){return Promise.resolve();}})();
function seal(o){if(!enc)return Promise.reject(new Error('no crypto'));var iv=crypto.getRandomValues(new Uint8Array(12));
 return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},enc.k,new TextEncoder().encode(JSON.stringify(o))).then(function(ct){return 'v1.'+enc.wk+'.'+b64(iv)+'.'+b64(ct);});}
function post(url,body){if(!body)return;var fb=FIELD+'='+encodeURIComponent(body);try{if(navigator.sendBeacon&&navigator.sendBeacon(url,new Blob([fb],{type:'application/x-www-form-urlencoded'})))return;}catch(e){}try{fetch(url,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'application/x-www-form-urlencoded'},body:fb});}catch(e){}}
function labelFor(pg,i){var h=pg.querySelector('.ph h2'),f=pg.querySelector('.pf span:last-child');
 if(pg.classList.contains('cover'))return 'Page 1: Cover';var m=f&&f.textContent.match(/^(\d+)\s*\/\s*(\d+)/);var n=m?m[1]:String(i+1);
 return 'Page '+n+': '+(h?h.textContent.trim():'Section '+(i+1));}
function setupSections(){[].slice.call(document.querySelectorAll('section.pg')).forEach(function(pg,i){sections.push({label:labelFor(pg,i),el:pg});});
 sections.forEach(function(s){spent[s.label]=0;});
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)inView.add(e.target);else inView.delete(e.target);});},{threshold:[0,.25,.5,.75,1]});sections.forEach(function(s){io.observe(s.el);});}else sections.forEach(function(s){inView.add(s.el);});}
function visiblePx(el){var r=el.getBoundingClientRect(),h=window.innerHeight||root.clientHeight;return Math.max(0,Math.min(r.bottom,h)-Math.max(r.top,0));}
function tick(){var now=performance.now();if(lastTick&&!locked&&document.visibilityState==='visible'){var dt=Math.min((now-lastTick)/1000,5);totalActive+=dt;var best=null,bp=0;
 sections.forEach(function(s){if(!inView.has(s.el))return;var px=visiblePx(s.el);if(px>bp){best=s;bp=px;}});if(best)spent[best.label]+=dt;}lastTick=now;}
function payload(kind){var secs={},seen=0;Object.keys(spent).forEach(function(k){if(spent[k]>=1){secs[k]=Math.round(spent[k]);seen++;}});
 return {v:'wwe1',kind:kind,visit_id:vid,email:viewer.email,name:viewer.name,company:viewer.company,returning:returning,opened_at:openedAt,sent_at:new Date().toISOString(),
  active_seconds:Math.round(totalActive),sections:secs,pages_seen:seen,pages_total:sections.length,user_agent:navigator.userAgent.slice(0,160),referrer:(document.referrer||'').slice(0,120),screen:screen.width+'x'+screen.height,lang:navigator.language||'',deck:DECK,tag:tag,r:tag};}
function send(kind,force){if(!viewer||locked)return;tick();var a=Math.round(totalActive);if(!force&&a===lastSentActive)return;lastSentActive=a;
 var p=payload(kind);cryptoReady.then(function(){return seal(p);}).then(function(b){post(ENDPOINT,b);}).catch(function(){});}
function refreshSnapshot(){if(!viewer||locked||!enc)return;tick();seal(payload('close')).then(function(b){sealed={body:b,active:Math.round(totalActive)};}).catch(function(){});}
var lastHide=0;function onHide(){if(!viewer||locked)return;var n=Date.now();if(n-lastHide<1500)return;lastHide=n;tick();if(sealed&&sealed.active!==lastSentActive){post(ENDPOINT,sealed.body);lastSentActive=sealed.active;}send('hidden');}
function valid(e){return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(e);}
function decrypt(){return crypto.subtle.importKey('raw',unb64(CK),{name:'AES-GCM'},false,['decrypt']).then(function(k){var d=unb64(window.__WWE_PAYLOAD);return crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},k,d.slice(12));}).then(function(buf){return new TextDecoder().decode(buf);});}
function unlock(v){viewer=v;ls(KEY,JSON.stringify(v));var err=gate.querySelector('.g-err');
 decrypt().then(function(html){app.innerHTML=html;gate.hidden=true;app.hidden=false;root.classList.remove('gated');locked=false;
  var s=document.createElement('script');s.src='app.js';s.onload=function(){setupSections();onScrollReset();};document.body.appendChild(s);
  openedAt=new Date().toISOString();lastTick=performance.now();
  cryptoReady.then(function(){send('open',true);});
  if(!started){started=true;setInterval(tick,1000);setInterval(refreshSnapshot,5000);setInterval(function(){if(document.visibilityState==='visible')send('heartbeat');},HEARTBEAT_MS);
   document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')onHide();else lastTick=performance.now();});window.addEventListener('pagehide',onHide);}
 }).catch(function(){if(err)err.textContent='This browser cannot open the proposal. Please try a current version of Chrome, Safari, Edge or Firefox.';});}
function onScrollReset(){window.scrollTo(0,0);}
function init(){var form=document.getElementById('gate-form'),err=gate.querySelector('.g-err');
 form.addEventListener('submit',function(ev){ev.preventDefault();var em=form.email.value.trim().toLowerCase(),nm=form.nm.value.trim().slice(0,80);
  if(!nm){err.textContent='Please enter your name.';form.nm.focus();return;}
  if(!valid(em)){err.textContent='Please enter a valid email address.';form.email.focus();return;}
  if(!form.consent.checked){err.textContent='Please tick the box to agree before entering.';return;}
  err.textContent='';unlock({email:em,name:nm,company:''});});
 if(viewer&&viewer.email&&valid(viewer.email)){unlock(viewer);}else{gate.hidden=false;setTimeout(function(){form.nm.focus();},50);}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
