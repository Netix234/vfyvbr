(()=>{if(document.getElementById('adm'))return;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
document.body.insertAdjacentHTML('afterbegin','<div class="aurora"><i></i><i></i><i></i></div><div class="prog"></div>');
const pg=document.querySelector('.prog');
addEventListener('scroll',()=>pg.style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%',{passive:true});
// lightbox
let li=0;const lbx=()=>document.querySelector('.lb'),imgs=()=>[...document.querySelectorAll('.ph:not(.nf) img')];
function show(n){const s=imgs();if(!s.length)return;li=(n+s.length)%s.length;let l=lbx(),tx=0;
if(!l){l=document.createElement('div');l.className='lb';l.innerHTML='<img alt=""><button class="lx" aria-label="Закрыть">✕</button><button class="lp" aria-label="Назад">‹</button><button class="ln" aria-label="Вперёд">›</button><span class="lc"></span>';document.body.appendChild(l);
l.onclick=e=>{const c=e.target.className;if(c==='lp')show(li-1);else if(c==='ln')show(li+1);else l.remove()};
l.ontouchstart=e=>tx=e.touches[0].clientX;l.ontouchend=e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(li+(d<0?1:-1))}}
l.querySelector('img').src=s[li].src;l.querySelector('.lc').textContent=(li+1)+' / '+s.length}
document.addEventListener('click',e=>{const im=e.target.closest&&e.target.closest('.ph img');if(im)show(imgs().indexOf(im))});
addEventListener('keydown',e=>{if(!lbx())return;if(e.key==='Escape')lbx().remove();if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)});
if(RM)return;
// glitter + cursor sparkles
const cv=document.createElement('canvas');cv.id='gl';document.body.appendChild(cv);const c=cv.getContext('2d');let W,Hh;
const rs=()=>{W=cv.width=innerWidth;Hh=cv.height=innerHeight};rs();addEventListener('resize',rs);
const cols=['#fff','#FFD3E0','#F2C66B','#F6A8C0'],P=[];
const star=(x,y,r,a,col)=>{c.globalAlpha=a;c.fillStyle=col;c.beginPath();for(let i=0;i<8;i++){const rr=i%2?r*.28:r,t=i*Math.PI/4;c.lineTo(x+Math.cos(t)*rr,y+Math.sin(t)*rr)}c.fill()};
for(let i=0;i<(innerWidth<700?18:42);i++)P.push({x:Math.random()*W,y:Math.random()*Hh,r:2+Math.random()*5,s:Math.random()*6.28,v:.2+Math.random()*.4,c:cols[i%4],amb:1});
let mx=-99,my=-99,lx=0,ly=0;
if(fine)addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;if(Math.hypot(mx-lx,my-ly)>14){lx=mx;ly=my;for(let k=0;k<2;k++)P.push({x:mx,y:my,r:3+Math.random()*5,vx:(Math.random()-.5)*1.6,vy:Math.random()*1.4,life:1,c:cols[Math.random()*4|0]})}});
(function loop(t){c.clearRect(0,0,W,Hh);
for(let i=P.length-1;i>=0;i--){const p=P[i];
if(p.amb){p.y-=p.v;p.x+=Math.sin(t/1500+p.s)*.3;if(p.y<-10){p.y=Hh+10;p.x=Math.random()*W}star(p.x,p.y,p.r,.25+.55*Math.abs(Math.sin(t/700+p.s)),p.c)}
else{p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.life-=.02;if(p.life<=0){P.splice(i,1);continue}star(p.x,p.y,p.r*p.life,p.life,p.c)}}
requestAnimationFrame(loop)})(0);
// parallax hero
const hero=document.querySelector('.hero');
if(hero&&fine)hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(2));hero.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(2))});
// magnetic buttons
if(fine)document.addEventListener('mousemove',e=>{const b=e.target.closest&&e.target.closest('.btn');if(b){const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3-3}px)`}});
document.addEventListener('mouseout',e=>{const b=e.target.closest&&e.target.closest('.btn');if(b)b.style.transform=''});
})();
