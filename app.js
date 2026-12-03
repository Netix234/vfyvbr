const CFG=window.CFG||{},fb=!!CFG.projectId;
const D={brand:'Dizzy Nails',tag:'Маникюр, который хочется показывать',hero:'Ногти, от которых кружится голова',about:'Мы — студия маникюра, где аккуратность встречается с фантазией. Работаем только со стерильными инструментами и качественными материалами, а каждому дизайну уделяем столько времени, сколько он заслуживает.',master:'Оксана',phone:'093 564 36 39',address:'ул. Южная, 40',hours:'Звоните в любое время',insta:'https://instagram.com/',photos:'images/1.svg\nimages/2.svg\nimages/3.svg\nimages/4.svg\nimages/5.svg\nimages/6.svg',heroImg:'',colors:'#F2A7BC,#E8C4A0,#B97AA6,#7A1F3D,#F9DCE3,#C79A3E',
services:[{name:'Классический маникюр',desc:'Обработка кутикулы и придание формы',price:'600 ₴',time:'60 мин'},{name:'Аппаратный маникюр',desc:'Бережная обработка без травм кожи',price:'700 ₴',time:'70 мин'},{name:'Покрытие гель-лаком',desc:'Стойкий цвет и блеск до 4 недель',price:'900 ₴',time:'90 мин'},{name:'Наращивание',desc:'Идеальная длина и форма',price:'1500 ₴',time:'150 мин'},{name:'Дизайн',desc:'Стразы, втирка, рисунок, френч',price:'от 50 ₴',time:'за ноготь'},{name:'Педикюр',desc:'Комплексный уход за стопами',price:'1100 ₴',time:'90 мин'}]};
const tel=p=>{const d=String(p).replace(/\D/g,'');return d[0]==='0'?'+38'+d:'+'+d};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const base=`https://firestore.googleapis.com/v1/projects/${CFG.projectId}/databases/(default)/documents`;
let tok=sessionStorage.getItem('tok');
const H=()=>({'Content-Type':'application/json',...(tok?{Authorization:'Bearer '+tok}:{})});
const enc=o=>JSON.stringify({fields:{json:{stringValue:JSON.stringify(o)}}});
const dec=d=>({...JSON.parse(d.fields.json.stringValue),id:d.name.split('/').pop()});
const LS=(k,v)=>v===undefined?JSON.parse(localStorage.getItem(k)||'null'):localStorage.setItem(k,JSON.stringify(v));
const DB={
async site(){try{if(fb){const r=await fetch(base+'/settings/site');if(r.ok){const s=dec(await r.json());delete s.id;return{...D,...s}}}else{const s=LS('site');if(s)return{...D,...s}}}catch(e){}return D},
async saveSite(o){if(fb){const r=await fetch(base+'/settings/site',{method:'PATCH',headers:H(),body:enc(o)});if(!r.ok)throw 0}else LS('site',o)},
async add(b){b.status='new';b.created=Date.now();if(fb){const r=await fetch(base+'/bookings',{method:'POST',headers:H(),body:enc(b)});if(!r.ok)throw 0}else{b.id=''+b.created;LS('bk',[...(LS('bk')||[]),b])}},
async list(){let l;if(fb){const r=await fetch(base+'/bookings?pageSize=300',{headers:H()});if(!r.ok)throw 0;l=((await r.json()).documents||[]).map(dec)}else l=LS('bk')||[];return l.sort((a,b)=>b.created-a.created)},
async upd(b){if(fb){const{id,...o}=b;await fetch(base+'/bookings/'+id,{method:'PATCH',headers:H(),body:enc(o)})}else LS('bk',(LS('bk')||[]).map(x=>x.id===b.id?b:x))},
async del(id){if(fb)await fetch(base+'/bookings/'+id,{method:'DELETE',headers:H()});else LS('bk',(LS('bk')||[]).filter(x=>x.id!==id))},
async photos(){let l;if(fb){const r=await fetch(base+'/photos?pageSize=100');if(!r.ok)return[];l=((await r.json()).documents||[]).map(dec)}else l=LS('ph')||[];return l.sort((x,y)=>y.created-x.created)},
async addPhoto(src){const o={src,created:Date.now()};if(fb){const r=await fetch(base+'/photos',{method:'POST',headers:H(),body:enc(o)});if(!r.ok)throw 0}else{o.id=''+o.created;LS('ph',[...(LS('ph')||[]),o])}},
async delPhoto(id){if(fb)await fetch(base+'/photos/'+id,{method:'DELETE',headers:H()});else LS('ph',(LS('ph')||[]).filter(x=>x.id!==id))},
async login(e,p){if(!fb){if(p!==(CFG.demoPass||'admin'))throw 0;tok='demo';return}
const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+CFG.apiKey,{method:'POST',body:JSON.stringify({email:e,password:p,returnSecureToken:true})});
if(!r.ok)throw 0;tok=(await r.json()).idToken;sessionStorage.setItem('tok',tok)}};
const shrink=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,1000/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);let q=.8,d=c.toDataURL('image/jpeg',q);while(d.length>850000&&q>.3){q-=.1;d=c.toDataURL('image/jpeg',q)}res(d)};i.onerror=rej;i.src=r.result};r.onerror=rej;r.readAsDataURL(f)});
async function renderGal(s){const els=document.querySelectorAll('.gal');if(!els.length||document.getElementById('adm'))return;let up=[];try{up=await DB.photos()}catch(e){}
const cl=s.colors.split(','),urls=[...up.map(p=>p.src),...s.photos.split('\n').map(x=>x.trim()).filter(Boolean)];
els.forEach(el=>el.innerHTML=urls.length?urls.map((u,i)=>`<figure class="ph rv" style="transition-delay:${(i%3)*.12}s"><img src="${esc(u)}" alt="Маникюр, работа ${i+1}" loading="lazy" decoding="async" onload="this.classList.add('ld')" onerror="this.closest('figure').classList.add('nf');this.remove()"><span class="nl" style="--c:${esc(cl[i%cl.length].trim())}"></span></figure>`).join(''):'<p class="empty">Фото работ скоро появятся.</p>')}
const svcHTML=(s,n)=>s.services.slice(0,n||99).map(x=>`<div class="svc rv"><div><h3>${esc(x.name)}</h3><p>${esc(x.desc)}</p></div><div class="pr"><b>${esc(x.price)}</b><small>${esc(x.time)}</small></div></div>`).join('');
const pages=[['index.html','Главная'],['services.html','Услуги и цены'],['experience.html','3D-процесс'],['booking.html','Запись']];
const cur=location.pathname.split('/').pop()||'index.html';
function reveal(){const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el))}
async function init(){
const s=await DB.site();window.SITE=s;
document.title=s.brand+' — студия маникюра';
if(!document.getElementById('adm')){
document.body.insertAdjacentHTML('afterbegin',`<header id="hd"><div class="wrap"><a class="logo" href="index.html">${esc(s.brand)}</a><button class="burger" aria-label="Меню">☰</button><nav>${pages.map(p=>`<a href="${p[0]}" class="${p[0]===cur?'on':''}">${p[1]}</a>`).join('')}<a class="btn sm" href="booking.html">Записаться</a></nav></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap"><div class="logo">${esc(s.brand)}</div><p>${esc(s.tag)}</p><p>${esc(s.address)}<br>${esc(s.hours)}</p><p>${esc(s.master)} · <a href="tel:${tel(s.phone)}">${esc(s.phone)}</a> · <a href="${esc(s.insta)}" target="_blank" rel="noopener">Instagram</a></p><small>© ${new Date().getFullYear()} ${esc(s.brand)} · <a href="admin.html">Вход для администратора</a></small></div></footer>`);
document.body.insertAdjacentHTML('beforeend',`<a class="call" href="tel:${tel(s.phone)}" aria-label="Позвонить">📞 Позвонить ${esc(s.master)}</a>`);
document.querySelector('.burger').onclick=()=>document.querySelector('nav').classList.toggle('open');
addEventListener('scroll',()=>document.getElementById('hd').classList.toggle('sc',scrollY>20),{passive:true})}
document.querySelectorAll('[data-k]').forEach(el=>el.textContent=s[el.dataset.k]);
document.querySelectorAll('[data-tel]').forEach(el=>el.href='tel:'+tel(s.phone));
document.querySelectorAll('[data-svc]').forEach(el=>el.innerHTML=svcHTML(s,+el.dataset.svc||0));
document.querySelectorAll('.swatches').forEach(el=>el.innerHTML=s.colors.split(',').map((c,i)=>`<div class="sw rv" style="--c:${esc(c.trim())};transition-delay:${i*.08}s"><span class="nl"></span><small>${esc(c.trim())}</small></div>`).join(''));
await renderGal(s);
if(s.heroImg)document.querySelectorAll('.hero').forEach(h=>h.style.setProperty('--hi','url("'+s.heroImg.replace(/["()\s]/g,'')+'")'));
const sel=document.getElementById('service');if(sel)sel.innerHTML=s.services.map(x=>`<option>${esc(x.name)} — ${esc(x.price)}</option>`).join('');
reveal()}
init();
