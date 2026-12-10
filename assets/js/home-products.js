/* สลับสินค้าในช่องใหญ่หน้าแรกอัตโนมัติ (ทุก 5 วินาที) + กดรายการด้านข้างเพื่อสลับเอง */
(()=>{
const box=document.getElementById('prodRot'),feat=document.getElementById('prodFeat');
if(!box||!feat)return;
const rows=[...box.querySelectorAll('.card.row')];
if(rows.length<2)return;
const img=feat.querySelector('.im img'),pill=feat.querySelector('.pill'),h3=feat.querySelector('h3'),p=feat.querySelector('.tx p');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ms=+box.dataset.interval||5000;
let cur=Math.max(0,rows.findIndex(r=>r.classList.contains('is-active'))),timer=null,paused=false;
feat.style.setProperty('--ms',ms+'ms');

function show(i,user){
  const r=rows[i];if(!r)return;
  cur=i;
  rows.forEach(x=>x.classList.toggle('is-active',x===r));
  feat.classList.add('swap');
  setTimeout(()=>{
    feat.href=r.getAttribute('href');
    feat.className=feat.className.replace(/\bp-[\w-]+/g,'').trim()+' p-'+r.dataset.k;
    feat.classList.add('swap');
    img.src=r.dataset.img;img.alt=r.dataset.alt;
    pill.textContent=r.dataset.pill;h3.textContent=r.dataset.title;p.textContent=r.dataset.desc;
    requestAnimationFrame(()=>requestAnimationFrame(()=>feat.classList.remove('swap')));
  },180);
  if(user){const b=feat.getBoundingClientRect();if(b.top<0||b.bottom>innerHeight)feat.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'})}
  restart();
}
function next(){show((cur+1)%rows.length,false)}
function restart(){
  clearTimeout(timer);
  feat.classList.remove('run');void feat.offsetWidth;
  if(reduce||paused||document.hidden)return;
  feat.classList.add('run');
  timer=setTimeout(next,ms);
}
function pause(v){paused=v;if(v){clearTimeout(timer);feat.classList.remove('run')}else restart()}

rows.forEach((r,i)=>r.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;
  e.preventDefault();show(i,true);
}));
box.addEventListener('mouseenter',()=>pause(true));
box.addEventListener('mouseleave',()=>pause(false));
box.addEventListener('focusin',()=>pause(true));
box.addEventListener('focusout',()=>pause(false));
document.addEventListener('visibilitychange',()=>document.hidden?pause(true):pause(false));
restart();
})();
