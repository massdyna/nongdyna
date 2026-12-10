(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* floating call + back to top */
const f=document.createElement('div');f.className='fab';f.innerHTML='<button aria-label="กลับขึ้นด้านบน">↑</button><a href="tel:021361950" aria-label="โทร 02-136-1950">☎</a>';document.body.appendChild(f);
const up=f.firstChild;up.onclick=()=>scrollTo({top:0,behavior:rm?'auto':'smooth'});addEventListener('scroll',()=>up.classList.toggle('on',scrollY>700),{passive:true});
/* stagger */
$$('.grid,.activity-grid,.knowledge-grid').forEach(g=>[...g.children].forEach((c,i)=>{c.style.transitionDelay=Math.min(i%4,3)*60+'ms'}));
/* mega menu */
$$('.has-mega').forEach(h=>{const t=$('.mega-trigger',h);
 t.addEventListener('click',e=>{e.stopPropagation();const o=h.classList.toggle('open');t.setAttribute('aria-expanded',o)});
 h.addEventListener('keydown',e=>{if(e.key==='Escape'){h.classList.remove('open');t.setAttribute('aria-expanded','false');t.focus()}});
 document.addEventListener('click',e=>{if(!h.contains(e.target)){h.classList.remove('open');t.setAttribute('aria-expanded','false')}})});
/* product showcase tabs */
$$('[data-showcase]').forEach(sc=>{const tabs=$$('.sc-tab',sc),pans=$$('.sc-panel',sc);let cur=0,timer;const DUR=8000,auto=!rm;
 const set=i=>{cur=(i+tabs.length)%tabs.length;tabs.forEach((t,j)=>{t.classList.toggle('on',j===cur);t.setAttribute('aria-selected',j===cur)});pans.forEach((p,j)=>p.classList.toggle('on',j===cur));
  const b=$('.sc-bar',tabs[cur]);b.style.animation='none';b.offsetHeight;b.style.animation='';if(auto)start()};
 const start=()=>{clearTimeout(timer);timer=setTimeout(()=>set(cur+1),DUR)};sc.style.setProperty('--dur',DUR/1000+'s');
 tabs.forEach((t,i)=>{t.onclick=()=>set(i);t.onkeydown=e=>{if(/Arrow(Down|Right)/.test(e.key)){set(cur+1);tabs[cur].focus()}if(/Arrow(Up|Left)/.test(e.key)){set(cur-1);tabs[cur].focus()}}});
 sc.addEventListener('mouseenter',()=>{sc.classList.add('paused');clearTimeout(timer)});sc.addEventListener('mouseleave',()=>{sc.classList.remove('paused');if(auto)start()});
 if(auto)start();else tabs.forEach(t=>$('.sc-bar',t).style.display='none')});
/* activities: filter tabs + load more */
const list=$('#alist');
if(list){const cs=[...list.children],more=$('#more'),tb=$$('.ft-inner button'),STEP=12;let flt='all',shown=STEP;
 const apply=()=>{const m=cs.filter(c=>flt==='all'||c.dataset.cat===flt);cs.forEach(c=>c.hidden=true);m.forEach((c,i)=>{c.hidden=i>=shown;c.classList.add('in-view')});more.hidden=m.length<=shown;tb.forEach(b=>b.classList.toggle('on',b.dataset.f===flt))};
 tb.forEach(b=>b.onclick=()=>{flt=b.dataset.f;shown=STEP;history.replaceState(null,'',flt==='all'?location.pathname:'#'+flt);apply()});
 more.onclick=()=>{shown+=STEP;apply()};
 const h=location.hash.slice(1);if(['award','expo','learn','partner'].includes(h))flt=h;apply()}
/* awards carousel */
$$('[data-awards]').forEach(a=>{const tr=$('.aw-track',a),sl=$$('.award-slide',a);let t;
 const step=()=>sl[0].getBoundingClientRect().width+22,go=d=>{const max=tr.scrollWidth-tr.clientWidth;if(d>0&&tr.scrollLeft>=max-4)tr.scrollTo({left:0});else if(d<0&&tr.scrollLeft<=4)tr.scrollTo({left:max});else tr.scrollBy({left:d*step()})};
 $('.prev',a).onclick=()=>go(-1);$('.next',a).onclick=()=>go(1);
 const run=()=>{clearInterval(t);if(!rm&&tr.scrollWidth>tr.clientWidth+10)t=setInterval(()=>go(1),4200)};a.addEventListener('mouseenter',()=>clearInterval(t));a.addEventListener('mouseleave',run);run()});
/* article: lightbox, copy, facebook */
const imgs=$$('.art-cover img,.gallery a');
if(imgs.length){const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<button class="x" aria-label="ปิด">×</button><button class="p" aria-label="ก่อนหน้า">‹</button><img alt=""><button class="n" aria-label="ถัดไป">›</button>';document.body.appendChild(lb);
 const src=e=>e.tagName==='A'?e.href:e.src,im=$('img',lb);let k=0;const show=i=>{k=(i+imgs.length)%imgs.length;im.src=src(imgs[k]);lb.classList.add('on')};
 imgs.forEach((e,i)=>e.addEventListener('click',ev=>{ev.preventDefault();show(i)}));
 $('.x',lb).onclick=()=>lb.classList.remove('on');$('.p',lb).onclick=()=>show(k-1);$('.n',lb).onclick=()=>show(k+1);lb.onclick=e=>{if(e.target===lb)lb.classList.remove('on')};
 addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1)})}
const cp=$('[data-copy]');if(cp)cp.onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText(location.href):Promise.reject()).then(()=>{cp.textContent='คัดลอกแล้ว ✓'}).catch(()=>{cp.textContent='คัดลอกไม่ได้'});setTimeout(()=>cp.textContent='คัดลอกลิงก์',2000)};
const fb=$('[data-fb]');if(fb)fb.href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(location.href);
})();
