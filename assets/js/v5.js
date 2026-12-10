(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hd=$('#hd'),bg=$('#bg'),nav=$('#nav'),dd=$('.dd');

/* รูปที่โหลดไม่ได้: โลโก้พันธมิตรให้ซ่อน รูปอื่นแสดงโลโก้บริษัทแทน */
const fail=i=>{const li=i.closest('.logos li');if(li){li.hidden=true;return}
 if(i.dataset.fb)return;i.dataset.fb=1;i.removeAttribute('srcset');i.classList.add('img-missing');i.src='assets/images/massdyna-mark.svg'};
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')fail(e.target)},true);
$$('img').forEach(i=>{if(i.getAttribute('src')&&i.complete&&!i.naturalWidth&&i.loading!=='lazy')fail(i)});

/* เมนูมือถือ + dropdown */
const setMenu=o=>{if(!nav||!bg)return;nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'ปิดเมนู':'เปิดเมนู');bg.textContent=o?'✕':'☰'};
if(bg&&nav){bg.onclick=()=>setMenu(!nav.classList.contains('open'));nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)})}
document.addEventListener('click',e=>{if(dd&&!dd.contains(e.target))dd.open=false;if(hd&&!hd.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(dd)dd.open=false;setMenu(false)});

/* ไฮไลต์เมนูของหน้าปัจจุบัน */
let p=location.pathname.split('/').pop()||'index';p=p.replace(/\.html$/,'')+'.html';
if(/^activity-\d+\.html$/.test(p))p='activities.html';
$$('#nav>a[data-p]').forEach(a=>a.classList.toggle('on',a.dataset.p===p));
$$('.menu a').forEach(a=>{if(a.getAttribute('href')===p){a.classList.add('on');a.setAttribute('aria-current','page');dd.classList.add('on')}});
const tab=$('.product-tabs a.on');if(tab){const n=tab.parentElement;n.scrollLeft+=tab.getBoundingClientRect().left-n.getBoundingClientRect().left-16}

/* header ย่อเมื่อเลื่อน + ปุ่มกลับขึ้นบน */
const up=document.createElement('button');up.className='to-top';up.type='button';up.textContent='↑';up.setAttribute('aria-label','กลับขึ้นด้านบน');document.body.appendChild(up);
up.onclick=()=>scrollTo({top:0,behavior:rm?'auto':'smooth'});
const sc=()=>{if(hd)hd.classList.toggle('s',scrollY>10);up.classList.toggle('on',scrollY>700)};addEventListener('scroll',sc,{passive:true});sc();

/* ตัวเลขวิ่ง */
if(!rm)$$('[data-n]').forEach(el=>{const t=+el.dataset.n,c=new IntersectionObserver(([x])=>{if(!x.isIntersecting)return;c.disconnect();const s=performance.now();(function f(n){const q=Math.min(Math.max(n-s,0)/1200,1);el.textContent=Math.round(t*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(f)})(s)});c.observe(el)});

/* โลโก้พันธมิตร: เลื่อน 2 แถวสวนกัน กดดูแบบตารางได้ */
const sec=$('#partners'),grid=sec&&$('.logos',sec);
if(grid&&!rm){const items=[...grid.children],half=Math.ceil(items.length/2),rows=document.createElement('div');rows.className='rows';
 [items.slice(0,half),items.slice(half)].forEach(set=>{const r=document.createElement('div'),ul=document.createElement('ul');r.className='row-m';ul.className='logos';
  for(let copy=0;copy<2;copy++)set.forEach(li=>{const c=li.cloneNode(true);if(copy){c.setAttribute('aria-hidden','true');c.firstChild.alt=''}ul.appendChild(c)});r.appendChild(ul);rows.appendChild(r)});
 grid.before(rows);
 const b=document.createElement('button');b.type='button';b.className='btn btn-line logo-toggle';b.textContent='ดูโลโก้ทั้งหมด';b.setAttribute('aria-expanded','false');
 b.onclick=()=>{const o=sec.classList.toggle('all');b.setAttribute('aria-expanded',o);b.textContent=o?'แสดงแบบเลื่อน':'ดูโลโก้ทั้งหมด'};grid.after(b);
 new IntersectionObserver(([x],o)=>{if(!x.isIntersecting)return;o.disconnect();$$('img',sec).forEach(i=>i.loading='eager')},{rootMargin:'400px'}).observe(sec);
}

/* แกลเลอรีรูปสินค้า */
$$('.gal').forEach(g=>{const a=$('.gal-main',g),im=$('img',a),bs=$$('.gal-th button',g);
 bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.classList.toggle('on',x===b));a.href=im.src=b.dataset.src;im.removeAttribute('width');im.removeAttribute('height')})});

/* หน้าติดต่อ: ส่งข้อความผ่านแอปอีเมล + สลับแผนที่ */
const mf=$('#mailform');if(mf)mf.onsubmit=e=>{e.preventDefault();const d=new FormData(mf);
 location.href='mailto:civioteam@massdyna.com?subject='+encodeURIComponent('สอบถาม: '+d.get('topic'))+'&body='+encodeURIComponent('ชื่อ: '+d.get('name')+'\nเบอร์โทร: '+d.get('tel')+'\n\n'+d.get('msg'))};
const map=$('#map');if(map)$$('.loc button').forEach(b=>b.onclick=()=>{map.src=b.dataset.map;map.title=b.dataset.title;$$('.loc').forEach(l=>{const on=l.contains(b);l.classList.toggle('on',on);$('button',l).setAttribute('aria-pressed',on)})});
})();
