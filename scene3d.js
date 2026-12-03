(async()=>{
const $=id=>document.getElementById(id),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lin=(a,b,x)=>clamp((x-a)/(b-a)),ss=(a,b,x)=>{x=lin(a,b,x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
if(!window.THREE){$('fb').hidden=false;return}
let R;try{R=new THREE.WebGLRenderer({canvas:$('c3'),antialias:true,alpha:true})}catch(e){$('fb').hidden=false;return}
const S=await DB.site(),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
try{await Promise.all([document.fonts.load('italic 600 50px "Cormorant Garamond"'),document.fonts.load('600 50px "Cormorant Garamond"'),document.fonts.load('400 26px Jost'),document.fonts.load('500 26px Jost')])}catch(e){}
R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.5:2));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const sc=new THREE.Scene();sc.fog=new THREE.Fog(0x1c0a1a,22,48);
const cam=new THREE.PerspectiveCamera(36,1,.1,100);
sc.add(new THREE.HemisphereLight(0xffe3ec,0x3a1230,.8));
const key=new THREE.DirectionalLight(0xffffff,1.7);key.position.set(5,9,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-8,right:8,top:8,bottom:-8});key.shadow.camera.updateProjectionMatrix();key.shadow.bias=-.0004;sc.add(key);
const rim=new THREE.PointLight(0xff6fa0,1.4,40);rim.position.set(-7,4,-5);sc.add(rim);
const uv=new THREE.PointLight(0xa56bff,0,22);uv.position.set(0,2.6,-.9);sc.add(uv);
const table=new THREE.Mesh(new THREE.CylinderGeometry(16,16,.3,64),new THREE.MeshStandardMaterial({color:0xf8dfe5,roughness:.8}));table.position.y=-.15;table.receiveShadow=true;sc.add(table);
// ---- рука ----
const nude=new THREE.Color(0xf2c5b8),polish=new THREE.Color(0xe0457b);
const skin=new THREE.MeshStandardMaterial({color:0xf0bfad,roughness:.55});
const hand=new THREE.Group();sc.add(hand);
const part=(g,m,p,s)=>{const o=new THREE.Mesh(g,m);o.position.set(...p);if(s)o.scale.set(...s);hand.add(o);return o};
part(new THREE.SphereGeometry(1,32,24),skin,[0,.36,.4],[1.5,.36,1.35]);
part(new THREE.CylinderGeometry(.8,.95,3.2,24),skin,[0,.34,2.6],[1,1,.42]).rotation.x=Math.PI/2;
const F=[[-1.4,.2,1.15,.9,.26],[-.85,-.5,1.55,0,.22],[-.28,-.6,1.8,0,.23],[.29,-.5,1.6,0,.22],[.84,-.35,1.2,-.05,.19]],nails=[];
F.forEach(([fx,fz,len,rot,r])=>{const g=new THREE.Group();g.position.set(fx,.36,fz);g.rotation.y=rot;hand.add(g);
const geo=new THREE.CylinderGeometry(r*.9,r,len,20);geo.translate(0,len/2,0);const f=new THREE.Mesh(geo,skin);f.rotation.x=-Math.PI/2;g.add(f);
[0,-len].forEach(z=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r*(z?.9:1),20,14),skin);s.position.z=z;g.add(s)});
const mat=new THREE.MeshPhysicalMaterial({color:nude.clone(),roughness:.5,clearcoat:0,clearcoatRoughness:.05});
const n=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),mat);n.position.set(0,r*.93,-(len-.1));n.rotation.x=.08;n.scale.set(r*.78,.05,.22);g.add(n);
nails.push({n,mat,c:new THREE.Vector3(fx-Math.sin(rot)*(len-.1),.36+r*.93,fz-Math.cos(rot)*(len-.1))})});
hand.traverse(o=>{if(o.isMesh)o.castShadow=true});
const tipAt=f=>{f=clamp(f,0,4);const i=Math.min(3,Math.floor(f));return nails[i].c.clone().lerp(nails[i+1].c,f-i)};
// ---- инструменты ----
const dark=new THREE.MeshStandardMaterial({color:0x23101e,roughness:.4}),steel=new THREE.MeshStandardMaterial({color:0xcfc6cf,metalness:.8,roughness:.3});
const file=new THREE.Group();const fa=new THREE.Mesh(new THREE.BoxGeometry(.36,.05,1.6),new THREE.MeshStandardMaterial({color:0xdcd3dd,roughness:.95}));fa.position.z=.8;const fh=new THREE.Mesh(new THREE.BoxGeometry(.36,.1,1),dark);fh.position.z=2.1;file.add(fa,fh);file.rotation.x=-.28;sc.add(file);
const bm=new THREE.MeshPhysicalMaterial({color:polish,roughness:.08,clearcoat:1,metalness:.05}),bottle=new THREE.Group();
const bb=new THREE.Mesh(new THREE.CylinderGeometry(.45,.5,.9,28),bm);bb.position.y=.45;const bn=new THREE.Mesh(new THREE.CylinderGeometry(.2,.3,.2,20),bm);bn.position.y=1;
const bc=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.9,20),new THREE.MeshStandardMaterial({color:0x23101e,metalness:.6,roughness:.35}));bc.position.y=1.55;
bottle.add(bb,bn,bc);bottle.position.set(3.6,0,.2);sc.add(bottle);
const brush=new THREE.Group(),bris=new THREE.MeshStandardMaterial({color:polish,roughness:.4});
const cone=new THREE.Mesh(new THREE.ConeGeometry(.11,.45,14),bris);cone.rotation.x=Math.PI;cone.position.y=.22;
const fer=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.35,14),steel);fer.position.y=.62;
const hd=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,1.6,14),dark);hd.position.y=1.6;
brush.add(cone,fer,hd);brush.rotation.x=.55;sc.add(brush);
const lamp=new THREE.Mesh(new THREE.SphereGeometry(3.6,40,20,0,Math.PI*2,0,Math.PI/2),new THREE.MeshPhysicalMaterial({color:0xe9dcff,transparent:true,opacity:.3,roughness:.15,side:THREE.DoubleSide,depthWrite:false,emissive:0x6b3bd1,emissiveIntensity:0}));
lamp.scale.set(1,.6,1.1);lamp.position.set(0,9,-.9);sc.add(lamp);
// ---- блёстки ----
const NP=240,pp=new Float32Array(NP*3);for(let i=0;i<NP;i++){pp[i*3]=(Math.random()-.5)*8;pp[i*3+1]=Math.random()*5;pp[i*3+2]=(Math.random()-.5)*8-1}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pp,3));
const spc=document.createElement('canvas');spc.width=spc.height=64;{const g=spc.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.25,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}
const pts=new THREE.Points(sg,new THREE.PointsMaterial({size:.2,map:new THREE.CanvasTexture(spc),transparent:true,opacity:.25,depthWrite:false,blending:THREE.AdditiveBlending,color:0xffe0b0}));sc.add(pts);
// ---- каталог ----
const P=[['#FDE6EC','#F2A7BC'],['#FFE9DD','#F6C09A'],['#F3E6FF','#D9B8F0'],['#FFF1CF','#E8C26A']];
function wrap(g,t,x,y,w,lh){let l='';for(const wd of String(t).split(' ')){const tt=l+wd+' ';if(g.measureText(tt).width>w&&l){g.fillText(l.trim(),x,y);y+=lh;l=wd+' '}else l=tt}g.fillText(l.trim(),x,y);return y}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function cardTex(s,i){const c=document.createElement('canvas');c.width=512;c.height=680;const g=c.getContext('2d'),[a,b]=P[i%4];
const gr=g.createLinearGradient(0,0,512,680);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;rr(g,0,0,512,680,48);g.fill();
g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(410,110,62,100,.4,0,7);g.fill();
g.fillStyle='#3A1230';g.font='italic 600 54px "Cormorant Garamond",Georgia,serif';const y=wrap(g,s.name,40,200,340,56);
g.font='400 26px Jost,system-ui,sans-serif';g.globalAlpha=.8;wrap(g,s.desc,40,y+50,430,34);g.globalAlpha=1;
g.font='600 80px "Cormorant Garamond",Georgia,serif';g.fillText(s.price,40,545);
g.font='400 26px Jost,system-ui,sans-serif';g.fillText(s.time,40,590);
g.fillStyle='#3A1230';rr(g,300,556,172,60,30);g.fill();g.fillStyle='#FFF5F1';g.font='500 26px Jost,sans-serif';g.textAlign='center';g.fillText('Выбрать',386,594);
const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
const n=S.services.length,RR=Math.max(5.6,n*.95),ring=new THREE.Group(),cards=[];ring.position.y=1.7;sc.add(ring);
S.services.forEach((s,i)=>{const mat=new THREE.MeshBasicMaterial({map:cardTex(s,i),transparent:true,opacity:0}),m=new THREE.Mesh(new THREE.PlaneGeometry(3,3.99),mat),th=i/n*Math.PI*2;
m.position.set(Math.sin(th)*RR,0,Math.cos(th)*RR);m.rotation.y=th;ring.add(m);cards.push({m,mat})});
let sel=-1,hov=-1;
const rc=new THREE.Raycaster(),mp=new THREE.Vector2(),cv=$('c3');
const pick=e=>{if(!ring.visible)return -1;mp.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);rc.setFromCamera(mp,cam);const h=rc.intersectObjects(cards.map(c=>c.m));return h.length?cards.findIndex(c=>c.m===h[0].object):-1};
const maxS=()=>Math.max(1,$('scroll').offsetHeight-innerHeight);
cv.addEventListener('pointermove',e=>{hov=pick(e);cv.style.cursor=hov>=0?'pointer':''});
cv.addEventListener('click',e=>{const i=pick(e);if(i>=0){sel=i;$('bsel').value=i;scrollTo({top:maxS()*.98,behavior:'smooth'})}});
// ---- интерфейс ----
const caps=[[0,.09,'Dizzy Nails','Крутите колесо мыши: покажем, как рождается маникюр',1],[.1,.26,'Подготовка','Придаём форму и бережно обрабатываем кутикулу.'],[.27,.46,'Цвет','Наносим гель-лак тонкими слоями: ровно и без пятен.'],[.47,.62,'Сушка','Запекаем в UV-лампе: покрытие держится до четырёх недель.'],[.63,.74,'Блеск','Финишное покрытие и сияние. Выберите цвет лака справа.'],[.77,.92,'Выберите услугу','Листайте колесом, нажмите на нужную карточку.']];
const hud=$('hud');caps.forEach(c=>{const d=document.createElement('div');d.className='cap'+(c[4]?' big':'');d.innerHTML='<h2>'+esc(c[2])+'</h2><p>'+esc(c[3])+'</p>';hud.appendChild(d);c.el=d});
const dl=[['Старт',0],['Подготовка',.1],['Цвет',.27],['Сушка',.47],['Блеск',.63],['Каталог',.8],['Запись',.97]];
$('dots').innerHTML=dl.map((d,i)=>'<button data-i="'+i+'" aria-label="'+d[0]+'"><i></i><span>'+d[0]+'</span></button>').join('');
$('dots').onclick=e=>{const b=e.target.closest('button');if(b)scrollTo({top:maxS()*dl[b.dataset.i][1],behavior:'smooth'})};
const dots=[...$('dots').children];
$('sw').innerHTML=S.colors.split(',').map(c=>'<button style="background:'+esc(c.trim())+'" aria-label="Цвет '+esc(c.trim())+'" data-c="'+esc(c.trim())+'"></button>').join('');
$('sw').onclick=e=>{if(e.target.dataset.c)polish.set(e.target.dataset.c)};
$('bsel').innerHTML=S.services.map((x,i)=>'<option value="'+i+'">'+esc(x.name)+' — '+esc(x.price)+'</option>').join('');
$('bdate').min=new Date().toISOString().slice(0,10);
$('bk').onsubmit=async e=>{e.preventDefault();$('bok').classList.remove('show');$('ber').classList.remove('show');const f=Object.fromEntries(new FormData(e.target)),x=S.services[+f.service];if(x)f.service=x.name+' — '+x.price;
try{await DB.add(f);e.target.reset();$('bok').classList.add('show')}catch(z){$('ber').classList.add('show')}};
// ---- камера ----
const K=[[0,[0,9,16],[0,0,0]],[.08,[0,6.5,8.5],[0,.4,-.6]],[.26,[.9,3.3,3.3],[0,.3,-1.8]],[.46,[3.6,3.5,2.9],[0,.3,-1.7]],[.62,[-4.6,3.7,3.4],[0,.8,-1]],[.74,[0,5.2,11.5],[0,1.2,-1]],[.93,[0,3.4,14.5],[0,1.7,0]],[1,[0,3,12.5],[0,1.7,0]]];
const camAt=p=>{let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const a=K[i],b=K[i+1],t=ss(a[0],b[0],p);return[a[1].map((v,j)=>mix(v,b[1][j],t)),a[2].map((v,j)=>mix(v,b[2][j],t))]};
function size(){R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.8?62:36;cam.updateProjectionMatrix()}
size();addEventListener('resize',size);
let cur=0,smx=0,smy=0,mx=0,my=0;const t0=performance.now();
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function frame(now){const t=(now-t0)/1000;cur+=(clamp(scrollY/maxS())-cur)*.075;const p=cur;
smx+=(mx-smx)*.05;smy+=(my-smy)*.05;
const [cp,cl]=camAt(p);cam.position.set(cp[0]+smx*.8,cp[1]-smy*.5,cp[2]);cam.lookAt(cl[0],cl[1],cl[2]);
hand.position.y=-3.2*(1-ss(0,.1,p))+(p>.74&&!RM?Math.sin(t*1.4)*.06:0);
hand.rotation.y=-.7*(1-ss(0,.1,p))+ss(.62,.74,p)*Math.PI*2;
hand.scale.setScalar(1-.4*ss(.74,.82,p));
// 1: пилка
const a=lin(.1,.26,p),v1=ss(.08,.11,p)*(1-ss(.25,.28,p)),tp=tipAt(a*4);
file.position.set(tp.x,.62+(1-v1)*5,tp.z+.15+(RM?0:Math.sin(a*60)*.28));file.visible=v1>.01;
// 2: цвет
const b=lin(.26,.46,p),v2=ss(.26,.29,p)*(1-ss(.45,.48,p)),k=Math.min(4,Math.floor(b*5)),fr=b*5-k,tb=nails[k].c;
brush.position.set(tb.x,tb.y+.08+(1-Math.sin(fr*Math.PI))*.45+(1-v2)*5,tb.z+.3-fr*.55);brush.visible=v2>.01;
bottle.scale.setScalar(v2+.001);bottle.visible=v2>.01;bm.color.copy(polish);bris.color.copy(polish);
// 3: лампа
const d=ss(.46,.5,p)-ss(.58,.62,p),cu=lin(.49,.58,p);
lamp.position.y=9*(1-d);lamp.material.emissiveIntensity=d*.8;uv.intensity=d*(RM?2.5:2.2+Math.sin(t*25)*.3);
nails.forEach((o,i)=>{const pi=ss(0,1,clamp(b*5-i)),g=ss(0,1,clamp(a*5-i));
o.n.scale.z=.22+.08*g;o.mat.color.copy(nude).lerp(polish,pi);o.mat.roughness=mix(mix(.5,.28,pi),.1,cu);o.mat.clearcoat=cu;o.mat.emissive.setRGB(.06*d,.035*d,.12*d)});
// блёстки
const pa=sg.attributes.position.array;for(let i=0;i<NP;i++){pa[i*3+1]+=.004+(i%5)*.0012;if(pa[i*3+1]>5)pa[i*3+1]=0}sg.attributes.position.needsUpdate=true;
pts.material.opacity=.25+.6*ss(.62,.68,p)*(1-.6*ss(.9,.97,p));
// каталог
const ca=ss(.72,.8,p);ring.visible=ca>.01;ring.scale.setScalar(.4+.6*ca);ring.rotation.y=-lin(.76,.93,p)*(n-1)/n*Math.PI*2;
cards.forEach((c,i)=>{c.mat.opacity=ca;c.mat.color.setScalar(i===sel||i===hov?1:.84);c.m.position.y=RM?0:Math.sin(t+i)*.1;const s=(i===sel?1.1:1)*(i===hov?1.05:1);c.m.scale.setScalar(mix(c.m.scale.x,s,.12))});
// интерфейс
caps.forEach(c=>{const o=ss(c[0],c[0]+.015,p)*(1-ss(c[1]-.015,c[1],p));c.el.style.opacity=o;c.el.style.transform=(c.el.classList.contains('big')?'':'translateX(-50%) ')+'translateY('+(1-o)*20+'px)'});
const si=dl.filter(x=>p>=x[1]-.01).length-1;dots.forEach((x,i)=>x.classList.toggle('on',i===si));
const so=ss(.6,.64,p)*(1-ss(.91,.94,p));$('sw').style.opacity=so;$('sw').style.pointerEvents=so>.5?'auto':'none';
$('bk').classList.toggle('on',p>.94);$('hint').style.opacity=p>.02?0:.7;
R.render(sc,cam);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
