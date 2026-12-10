(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* cursor glow */
if(!rm&&matchMedia('(hover:hover)').matches){const g=document.createElement('div');g.className='cursor-glow';document.body.appendChild(g);
addEventListener('mousemove',e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'},{passive:true});}
/* back to top */
const tt=document.createElement('button');tt.className='to-top';tt.innerHTML='↑';tt.setAttribute('aria-label','กลับขึ้นบน');document.body.appendChild(tt);
tt.onclick=()=>scrollTo({top:0,behavior:'smooth'});addEventListener('scroll',()=>tt.classList.toggle('show',scrollY>700),{passive:true});
/* spotlight + tilt */
$$('.bt').forEach(b=>b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px')}));
const card=$('.h-card');if(card&&!rm){const v=card.parentElement;v.addEventListener('mousemove',e=>{const r=v.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`rotateY(${x*14}deg) rotateX(${-y*14}deg)`});v.addEventListener('mouseleave',()=>card.style.transform='')}
/* hero slideshow */
const sl=$$('.h-card .slide'),dots=$$('.h-dots i');if(sl.length){let k=0;const go=i=>{k=(i+sl.length)%sl.length;sl.forEach((s,j)=>s.classList.toggle('on',j===k));dots.forEach((d,j)=>d.classList.toggle('on',j===k))};dots.forEach((d,i)=>d.onclick=()=>go(i));go(0);setInterval(()=>go(k+1),4200)}
/* rotating words */
const rot=$('.rot');if(rot){const w=JSON.parse(rot.dataset.words);let i=0,c=0,del=false;(function t(){const s=w[i];rot.textContent=s.slice(0,c);if(!del&&c===s.length){del=true;return setTimeout(t,1600)}if(del&&c===0){del=false;i=(i+1)%w.length}c+=del?-1:1;setTimeout(t,del?45:95)})()}
/* parallax blobs */
const bl=$$('.blob');addEventListener('scroll',()=>{if(rm)return;bl.forEach((b,i)=>b.style.translate=`0 ${scrollY*(.12+i*.06)}px`)},{passive:true});
/* particles */
const cv=$('.particles');if(cv&&!rm){const x=cv.getContext('2d');let W,H,P=[];const rs=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(70,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))};rs();addEventListener('resize',rs);
(function f(){x.clearRect(0,0,W,H);P.forEach((p,i)=>{p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H;x.fillStyle='rgba(126,240,196,.7)';x.beginPath();x.arc(p.x,p.y,1.6,0,7);x.fill();for(let j=i+1;j<P.length;j++){const d=Math.hypot(p.x-P[j].x,p.y-P[j].y);if(d<120){x.strokeStyle=`rgba(126,240,196,${.18*(1-d/120)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(P[j].x,P[j].y);x.stroke()}}});requestAnimationFrame(f)})()}
/* process line */
const pr=$('.h-proc');if(pr)new IntersectionObserver((e,o)=>e[0].isIntersecting&&(pr.classList.add('in'),o.disconnect()),{threshold:.3}).observe(pr);
/* magnetic buttons */
if(!rm)$$('.btn-primary,.nav-cta').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
})();
