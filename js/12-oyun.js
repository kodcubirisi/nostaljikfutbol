const ball=ball3(.3,0xf2f2f2,0,.3,0);{const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,128);g.fillStyle='#1b1b1b';for(let y=0;y<3;y++)for(let x=0;x<5;x++){g.beginPath();g.arc(x*52+(y%2)*26+10,y*44+20,12,0,7,false);g.fill()}ball.material.map=new THREE.CanvasTexture(c)}
function burst(f,d,v,type='lowpass',att=.005){if(!ac)return;const b=ac.createBuffer(1,ac.sampleRate*d|0,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=R(-1,1);const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;q.type=type;q.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(q).connect(g).connect(ac.destination);s.start()}
let stepT=0,tgt=null,fast=false,moving=false,stam=1,lastTap=0;
const mark=new THREE.Mesh(new THREE.RingGeometry(.3,.45,24),new THREE.MeshBasicMaterial({color:0xffffff}));mark.rotation.x=-Math.PI/2;mark.position.y=.05;mark.visible=false;scene.add(mark);
const lampsCar=[];
const bv=new V(),car={g:new THREE.Group(),on:false,t:14,h:0};
car.g=makeCar(0xb3221f);scene.add(car.g);car.g.position.set(-40,0,5);
let score=[0,0],state='wait',clock=0,pause=0,lastTeam=0,wet=0,dusk=0,event=18,foulT=8;
const mom=person(0x8e5572,0x5d4a66,-14,-9.6,1,{kadin:true,atki:'#e2c07a'});mom.g.visible=false;let visit=null;

function start(){
teams.forEach((tm,t)=>{tm.forEach((nm,i)=>{const k=cocukYap(nm,0,0);if(!i)kaptan[t]=k;k.gk=nm==kaleciAd[t];if(k.gk)k.no=1;takimaKat(k,t)})});
me=kaptan[0];const ring=new THREE.Mesh(new THREE.RingGeometry(.6,.85,24),new THREE.MeshBasicMaterial({color:0xffdd00}));ring.rotation.x=-Math.PI/2;ring.position.y=.06;me.g.add(ring);tag.textContent=names[0];tag.hidden=false;$('bc').hidden=$('bi').hidden=false;kids.forEach(yetHazirla);const mark=new THREE.Mesh(new THREE.ConeGeometry(.2,.4,4),M(0xffdd00,0x776600));mark.rotation.x=Math.PI;mark.position.y=2.6;me.g.add(mark);me.isaret=[ring,mark];
for(const e of['hud','joy','act','kisi','kilit'])$(e).hidden=false;sahipSec();seyKur();takvimKur();macTuru();seySes();kickoff();duduk();setTimeout(()=>say(hakem,'Kavga yok, güzel oynayın. Hadi bakalım!',true),1500);spHazirla();anlat('basla',{},2);note('Maç başladı! Kaleciler: '+kids.filter(k=>k.gk).map(k=>k.name).join(' ve ')+'.'+(topSahibi?' Top '+topSahibi.name+' adlı çocuğun.':''),5)}
const tag=document.createElement('div');tag.className='bub';tag.style.background='#ffdd00';tag.hidden=true;document.body.append(tag);
const stand=k=>{k.down=0;k.g.rotation.x=0;k.g.position.y=0;duzelt(k)};
const pharm=pharm0;0&&person(0xffffff,0x33475b,17,-9.6,1,{kadin:true});
function makeCar(col){const g=new THREE.Group(),wheels=[];
const mat=(c,m=0,r=.6,e=0)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,emissive:e});
const add=(geo,m,x,y,z,p=g)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const B=(w,h,d,m,x,y,z)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z),C=(r,d,m,x,y,z,p)=>{const o=add(new THREE.CylinderGeometry(r,r,d,20),m,x,y,z,p);o.rotation.x=Math.PI/2;return o};
const paint=mat(col,.35,.28),glass=mat(0x1d2f3c,.6,.08),chrome=mat(0xd8dde0,.8,.25),black=mat(0x151515,0,.9);
const ext=(sh,d,m)=>add(new THREE.ExtrudeGeometry(sh,{depth:d,bevelThickness:.07,bevelSize:.05,bevelSegments:3,curveSegments:16}),m,0,0,-d/2);
const sh=new THREE.Shape();sh.moveTo(-1.85,.42);sh.lineTo(-1.58,.42);sh.absarc(-1.15,.4,.43,Math.PI,0,true);sh.lineTo(.72,.42);sh.absarc(1.15,.4,.43,Math.PI,0,true);for(const[x,y]of[[1.86,.42],[1.88,.8],[1.74,.92],[.82,1.02],[-1.15,1.02],[-1.84,.97]])sh.lineTo(x,y);ext(sh,1.6,paint);
const cab=new THREE.Shape();cab.moveTo(-1.12,1.02);cab.lineTo(.84,1.02);cab.lineTo(.36,1.55);cab.lineTo(-.72,1.55);ext(cab,1.4,glass);
B(1.18,.09,1.54,paint,-.18,1.62,0);
for(const z of[-.75,.75]){for(const[x1,x2,w]of[[.84,.36,.07],[-1.12,-.72,.18],[-.18,-.18,.08]]){const p=B(w,Math.hypot(x2-x1,.55),.06,paint,(x1+x2)/2,1.3,z);p.rotation.z=Math.atan2(x1-x2,.55)}
B(3.3,.05,.03,chrome,0,.78,z*1.17);B(.16,.04,.04,chrome,-.45,.92,z*1.17);B(.16,.04,.04,chrome,.35,.92,z*1.17);B(.12,.14,.22,black,.8,1.1,z*1.19)}
for(const x of[-1.15,1.15])for(const z of[-.8,.8]){const w=new THREE.Group();w.position.set(x,.36,z);g.add(w);C(.36,.26,black,0,0,0,w);C(.21,.29,chrome,0,0,0,w);for(let i=0;i<3;i++){const k=add(new THREE.BoxGeometry(.34,.05,.31),black,0,0,0,w);k.rotation.z=i*1.047}C(.06,.33,chrome,0,0,0,w);wheels.push(w)}
for(const x of[-1.93,1.95]){B(.14,.16,1.78,chrome,x,.52,0);const c=document.createElement('canvas');c.width=128;c.height=32;const t=c.getContext('2d');t.fillStyle='#fff';t.fillRect(0,0,128,32);t.fillStyle='#000';t.font='bold 22px sans-serif';t.textAlign='center';t.fillText('34 MM 095',64,24);
const p=add(new THREE.PlaneGeometry(.55,.14),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}),x+Math.sign(x)*.08,.52,0);p.rotation.y=Math.sign(x)*Math.PI/2}
B(.06,.24,.8,black,1.94,.75,0);for(const y of[.69,.75,.81])B(.03,.02,.76,chrome,1.98,y,0);
const head=mat(0xfff6d0,.2,.2),tail=mat(0xc01818,.2,.3);lampsCar.push({head,tail});
for(const z of[-.6,.6]){B(.08,.2,.3,head,1.93,.75,z);B(.08,.2,.36,tail,-1.9,.76,z);B(.08,.08,.14,mat(0xff9a20),-1.9,.62,z*1.15)}
B(.02,.8,.02,chrome,-1.5,1.4,.6).rotation.z=.25;
g.userData.wheels=wheels;return g}
const parked=[-9,8].map((x,i)=>{const g=makeCar(i?0x1f5f99:0xe2c14a);g.position.set(x,0,12.3);scene.add(g);return g});
function wound(k,big){const s=big?.11:.06,add=(p,y)=>{const w=ball3(s,0xa81818,0,y,.1,p);w.scale.z=.3;(k.wounds=k.wounds||[]).push(w)};add(pick(k.legs),-.45);if(big)add(pick(k.arms),-.35)}
function fall(k){if(kids.some(o=>o.down>0))return;k.down=2.5;k.g.rotation.x=-1.45;k.g.position.y=.16;k.legs[0].rotation.x=-.5;k.diz[0].rotation.x=1;k.arms.forEach((a,i)=>a.rotation.z=i?1.1:-1.1);yuk(k,'tek',-1);tone(90,.25,'sine',.2,40);const r=Math.random();if(r<.3){say(k,'Ah! Bir şey yok, devam!',true)}else if(r<.75){wound(k,false);say(k,'Dizim sıyrıldı!',true)}else if(!hurt){wound(k,true);hurt={k,done:false};say(k,'Ayy, dizim kanıyor!',true)}}
function chant(k){const n=k.name,long=n+n.slice(-1).repeat(5)+'!';say(k,pick([long,long,'Mbappeeeee!','Messiiiiii!','Arda Güleeeeer!']),true)}
function kickoff(){kareler.length=0;parked.forEach(p=>p.visible=Math.random()<.6);tgt=null;for(const k of kids){stand(k);const d=k.team?1:-1;k.g.position.set(d*(k.gk?12.3:k.i?3+k.i*1.6:2),0,k.gk||!k.i?0:Math.max(-6.3,Math.min(6.3,(k.i-k.n/2)*3.4)))}sutIz=pasIz=asist=null;ball.position.set(0,.3,0);bv.set(0,0,0);owner=recv=null;state='play'}
function shoot(k,tx,tz,p,g){owner=recv=pasIz=null;k.vur=.32;if(k.gk)sutIz=null;else{const h=k==me?0:(1-k.o.sut/100)*2.6;const fz=yetVar(k,'fuze');tz+=R(-h,h)*(fz?.25:1)*(k.team?ZR().sut:1);p*=.74+k.o.sut/260;if(fz){p*=1.3;yetBitir(k);burst(300,.4,.6);say(k,'FÜZEEE!',true)}sutIz={k,t:clock,g:g||0,fuze:fz};if(Math.abs(tz)<9&&(k.team?-1:1)*ball.position.x>-4){if(clock-(ist.son||-9)>.8)ist.sut[k.team]++;ist.son=clock;if((k.team?-1:1)*ball.position.x>2)anlat('vurus',{ad:k.name},2.5)}}const d=new V(tx-ball.position.x,0,tz-ball.position.z).normalize();bv.copy(d.multiplyScalar(p*(1-wet*.45)));bv.y=(g!=null?1.4+g*3.4:p>10?R(2,4):0)*(1-wet);k.cd=.6;lastTeam=k.team;tone(150,.14,'sine',.3,45);burst(1800,.07,.25);sutTozu(p);if(p>19&&!k.gk)costurma(.35);
if(Math.random()<.02&&!k.torn&&state=='play'){k.torn=true;const sh=k.shoes[1];sh.material=sh.material.clone();sh.material.color.set(0x3a2a1a);sh.children[0].rotation.x=.35;sh.children[0].position.y=-.17;beginShoeBreak(k)}}
function kick(pass,g=.3){istek(pass?'pas':'sut',g)}

let breakScene=null;
function saveBreakPositions(){return kids.map(k=>k.g.position.clone())}
function beginShoeBreak(k){
 if(state!=='play')return;
 state='shoeBreak';bv.set(0,0,0);breakScene={kind:'shoe',k,t:0,duration:8,positions:saveBreakPositions(),said:false};
 say(k,'Eyvah! Ayakkabım yırtıldı!',true);note('MAÇ DURDU • Çocuklar arkadaşlarının yanına koşuyor…',8);
 k.g.rotation.x=.16;k.ust.rotation.x=.5;k.arms.forEach(a=>a.rotation.x=-.7);
}
function makeSodaBottle(arm){
 const g=new THREE.Group();const glass=new THREE.MeshStandardMaterial({color:linr(0x2f8f55),roughness:.2,metalness:.08});
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.065,.075,.25,12),glass);body.position.y=-.43;g.add(body);
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,.09,10),glass);neck.position.y=-.27;g.add(neck);
 const cap=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.035,10),new THREE.MeshStandardMaterial({color:0xe6c34f,metalness:.25,roughness:.35}));cap.position.y=-.205;g.add(cap);
 g.position.set(0,.1,.05);arm.add(g);return g;
}
function gazoz(){
 if(state!=='play')return;
 state='sodaBreak';anlat('mola',{},1);bv.set(0,0,0);breakScene={kind:'soda',t:0,duration:9,positions:saveBreakPositions(),bottles:[],said:false};
 say(bakkal,'Maçın aslanlarına buz gibi gazoz! Molaaa!',true);note('GAZOZ MOLASI • Herkes bakkalın önüne!',9);
 kids.forEach((k,i)=>{k.cd=99;const bottle=makeSodaBottle(k.on[1]);breakScene.bottles.push(bottle)});
}
function finishBreak(){
 if(!breakScene)return;
 const b=breakScene;
 if(b.kind==='soda')b.bottles.forEach(o=>o.parent&&o.parent.remove(o));
 kids.forEach((k,i)=>{duzelt(k);k.g.position.copy(b.positions[i]);k.cd=.7});
 if(b.kind==='shoe'){b.k.arms.forEach(a=>a.rotation.set(0,0,0));say(b.k,'Sağ olun arkadaşlar, idare ederim. Hadi maça!',true);note('Arkadaşlık tamam! Maç kaldığı yerden devam ediyor.',4)}
 else{say(bakkal,'Hadi bakalım, gazozlar benden! Maça devam!',true);note('Gazozlar bitti! Maç yeniden başlıyor.',4)}
 breakScene=null;state='play';
}
function end(){state='end';hakemMesgul=false;duduk(3);const sg=sonGolKazanan>=0,gb=tatil?false:sg?sonGolKazanan==0:penSonuc?penGalip==0:score[0]>score[1],brb=tatil||!sg&&!penSonuc&&score[0]==score[1],kazanc=macKariyer(gb,brb),gzz=gazozHesap(gb,brb);if(sg)penSonuc=` Son golü ${AD(sonGolKazanan)} attı ve maçı kazandı!`;if(tatil)penSonuc=' Maç kar yüzünden tatil edildi, kazanan yok.';$('gazete').hidden=true;if(kardes)kardes.ic=false;kids.forEach(yetBitir);ozelKam=null;kapan=null;if(gezen)gezenBitir();$('pen').hidden=$('pendurum').hidden=true;anlat('son',{},3);if(penSonuc){ball.position.set(0,.3,0)}yedek.forEach(k=>gidenler.push(k));yedek.length=isler.length=0;$('kisi').hidden=true;kids.forEach((k,i)=>{stand(k);const a=i/kids.length*6.28;k.g.position.set(Math.cos(a)*1.1,0,Math.sin(a)*1.1);k.g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));k.arms.forEach((m,j)=>m.rotation.set(-1.3,0,j?-.5:.5));k.on.forEach(m=>m.rotation.x=-.5)});mom.g.visible=true;say(mom,'Hadi eve, yemek hazır!',true);
setTimeout(()=>{say(me,'Yarın yine oynarız!');kids.forEach((k,i)=>k.home=new V(i%2?-22:22,0,-9))},4000);
setTimeout(function son(){const net=k=>Object.values(k.fark).reduce((a,b)=>a+b,0)+k.gol*3,L=[...kids].sort((a,b)=>net(b)-net(a));ask(`<h2>Maç bitti</h2><p>${AD(0)} ${score[0]}, ${AD(1)} ${score[1]}. ${penSonuc} Çocuklar sarılıp evlerine dağıldı.</p><p class="cuzdan">Harçlık: <b>+${kazanc} bin lira</b> (toplam ${kasa.para})</p>${gzz}${istTablo()}<p><b>Maçın yıldızı: ${L[0].name}</b></p><div class="kartlar">${[...new Set([L[0],me])].map(k=>`<div class="kart">${kart(k.name,k.o,k.fark,k.gol+' gol')}</div>`).join('')}</div>`,[['Mahalle gazetesi',()=>gazeteAc(true,null,son)],['Ana menü',()=>location.reload()]]);$('panel').scrollTop=0},8000)}

// kontroller ve kamera
let dikMi,sonHud;const t3=new V(),kose=[];for(const x of[-13.6,13.6])for(const z of[-7.4,7.4])for(const y of[0,1.6])kose.push(new V(x,y,z));
const keys={};let yaw=0,pit=.56,dist=24,jx=0,jy=0;const ptr=new Map();
onkeydown=e=>{if(e.target.tagName=='INPUT')return;if(e.target.tagName=='BUTTON'&&e.code=='Space'&&!$('panel').hidden)return;keys[e.code]=1;if(e.code=='Space'){e.preventDefault();if(!e.repeat)sutBas(e.timeStamp)}if(e.repeat)return;const hf=(e.key||'').toLocaleLowerCase('tr');if(e.code=='KeyX'||hf=='x')kick(true);else if(e.code=='KeyC'||hf=='c')hareketTusu();else if(e.code=='KeyV'||hf=='v')yetTus();else if(e.code=='KeyE'||hf=='e')pasIste();if(!$('pen').hidden)tutSec=e.code=='ArrowLeft'||e.code=='KeyA'?-1:e.code=='ArrowRight'||e.code=='KeyD'?1:e.code=='ArrowUp'||e.code=='KeyW'||e.code=='ArrowDown'||e.code=='KeyS'?0:tutSec};onkeyup=e=>{keys[e.code]=0;if(e.code=='Space')sutBirak(e.timeStamp)};addEventListener('blur',()=>{guc=-1;for(const k in keys)keys[k]=0});
{const b=$('bs');b.onpointerdown=e=>{e.preventDefault();sutBas(e.timeStamp);try{b.setPointerCapture(e.pointerId)}catch(h){}};b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>sutBirak(e.timeStamp);b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(!e.detail&&!keys.Space){sutBas();sutBirak()}}}for(const[id,f]of[['bp',()=>kick(true)],['bc',hareketTusu],['by',yetTus],['bi',pasIste]]){const b=$(id);b.onpointerdown=e=>{e.preventDefault();f()};b.onclick=e=>{if(!e.detail)f()};b.oncontextmenu=e=>e.preventDefault()}
const cv=ren.domElement;let press=null;
cv.onpointerdown=e=>{window.focus();if(state=='sahne')basildi=true;try{cv.setPointerCapture(e.pointerId)}catch(h){}ptr.set(e.pointerId,[e.clientX,e.clientY]);press=ptr.size==1?{x:e.clientX,y:e.clientY,t:performance.now()}:null};
cv.onpointercancel=e=>ptr.delete(e.pointerId);
cv.onpointerup=e=>{ptr.delete(e.pointerId);const n=performance.now();if(!me||state!='play'||!press||n-press.t>450||Math.hypot(e.clientX-press.x,e.clientY-press.y)>14)return;const ray=new THREE.Raycaster(),hit=new V();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);if(!ray.ray.intersectPlane(new THREE.Plane(new V(0,1,0),0),hit))return;hit.x=Math.max(-14,Math.min(14,hit.x));hit.z=Math.max(-8,Math.min(8,hit.z));fast=n-lastTap<350;lastTap=n;tgt=hit;mark.position.set(hit.x,.05,hit.z);mark.material.color.set(fast?0xff7a00:0xffffff)};
cv.onpointermove=e=>{const o=ptr.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];if(kilit.acik){ptr.set(e.pointerId,n);return}if(ptr.size==2){const q=[...ptr].find(a=>a[0]!=e.pointerId)[1];dist*=Math.hypot(o[0]-q[0],o[1]-q[1])/(Math.hypot(n[0]-q[0],n[1]-q[1])||1)}else{yaw-=(n[0]-o[0])*.006;pit+=(n[1]-o[1])*.005}ptr.set(e.pointerId,n);clamp()};
// kamera kilidi: açıkken sürükleme, iki parmak, tekerlek ve menü düğmeleri açıyı değiştirmez; yatay ve dikey ekran ayrı saklanır
const kilit=depoOku('mm95-kilit',{acik:false,yat:null,dik:null}),kilitAd=()=>dikMi?'dik':'yat';
function kilitYaz(){const b=$('kilit');b.setAttribute('aria-pressed',kilit.acik);b.title=b.ariaLabel=kilit.acik?'Kamera açısı kilitli, açmak için bas':'Kamera açısını kilitle';b.innerHTML='<svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="'+(kilit.acik?'M8 10.5V7a4 4 0 0 1 8 0v3.5':'M8 10.5V7a4 4 0 0 1 7.6-1.8')+'"/><path d="M12 14.4v2.4"/></svg>'}
function kilitDegis(){kilit.acik=!kilit.acik;if(kilit.acik)kilit[kilitAd()]=[yaw,pit,dist];kilitYaz();depoYaz('mm95-kilit',kilit);note(kilit.acik?'Kamera açısı kilitlendi.':'Kilit açıldı, kamerayı çevirebilirsin.',2)}
const kilitli=()=>{if(kilit.acik)note('Kamera kilitli. Değiştirmek için kilide bas.',2);return kilit.acik};
$('kilit').onclick=kilitDegis;kilitYaz();
const clamp=()=>{pit=Math.min(1.45,Math.max(.15,pit));dist=Math.min(45,Math.max(7,dist))};
cv.onwheel=e=>{if(kilit.acik)return;dist*=e.deltaY>0?1.1:.9;clamp()};
const joy=$('joy'),jm=e=>{const r=joy.getBoundingClientRect();jx=(e.clientX-r.left-r.width/2)/(r.width*.4);jy=(e.clientY-r.top-r.height/2)/(r.height*.4)};
joy.onpointerdown=e=>{e.preventDefault();window.focus();try{joy.setPointerCapture(e.pointerId)}catch(h){}jm(e)};joy.onpointermove=e=>{if(joy.hasPointerCapture(e.pointerId))jm(e)};joy.onpointerup=joy.onpointercancel=()=>jx=jy=0;

const drops=new THREE.BufferGeometry(),dp=new Float32Array(1800);for(let i=0;i<600;i++)dp.set([R(-25,25),R(0,18),R(-12,12)],i*3);drops.setAttribute('position',new THREE.BufferAttribute(dp,3));
const rain=new THREE.Points(drops,new THREE.PointsMaterial({color:0xcfe6ff,size:.12}));scene.add(rain);rain.visible=false;

function walk(p,x,z,sp,dt){const P=p.g.position,dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz);if(d<.15||!sp){dur(p);return true}const s=Math.min(d,sp*dt);P.x+=dx/d*s;P.z+=dz/d*s;let f=Math.atan2(dx,dz)-p.g.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f));p.g.rotation.y+=f*Math.min(1,dt*13);p.t+=dt*(3.2+sp*1.75);yuruyus(p,sp);return false}
// vuruş, kurtarış ve topa bakış, yürüyüşün üstüne eklenir
function hareket(dt){for(const k of kids){if(k.down>0)continue;const B=ball.position,P=k.g.position;let a=Math.atan2(B.x-P.x,B.z-P.z)-k.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));const hedefBas=Math.abs(a)<2?Math.max(-1,Math.min(1,a)):0;k.bas.rotation.y+=(hedefBas-k.bas.rotation.y)*Math.min(1,dt*7);k.bas.rotation.x=Math.hypot(B.x-P.x,B.z-P.z)<2.5?.28:.03;
if(k.vur>0){k.vur-=dt;const u=1-Math.max(0,k.vur)/.32,g=Math.sin(u*Math.PI);k.legs[1].rotation.x=u<.3?.9*u/.3:.9-2.2*Math.sin((u-.3)/.7*Math.PI*.6);k.diz[1].rotation.x=u<.3?1.5*u/.3:Math.max(0,1.5-(u-.3)*4.5);k.arms[0].rotation.x=-.9*g;k.arms[1].rotation.x=.8*g;k.arms[0].rotation.z=-.7*g;k.arms[1].rotation.z=.5*g}
if(k.kafa>0){k.kafa-=dt;const u=1-Math.max(0,k.kafa)/.5;P.y=Math.sin(u*Math.PI)*.45;k.ust.rotation.x=u<.45?-.35:.45*Math.sin((u-.45)/.55*Math.PI);k.bas.rotation.x=u<.45?-.3:.3;k.arms.forEach((m,i)=>{m.rotation.x=-.5;m.rotation.z=i?.8:-.8});k.diz.forEach(m=>m.rotation.x=.9*Math.sin(u*Math.PI));if(k.kafa<=0)P.y=0}
if(k.dalis>0){k.dalis-=dt;const T=k.dalT||.7,u=1-Math.max(0,k.dalis)/T,g=u<.2?u/.2:u<.72?1:Math.max(0,(1-u)/.28);k.g.rotation.z=(k.yon||1)*1.4*g;P.y=u<.6?.62*Math.sin(u/.6*Math.PI):0;P.y+=.12*g;k.ust.rotation.x=0;k.arms.forEach((m,i)=>{m.rotation.x=-2.95*g;m.rotation.z=(i?-.12:.12)*g});k.on.forEach(m=>m.rotation.x=-.12);k.legs.forEach((m,i)=>m.rotation.x=(i?-.55:.25)*g);k.diz.forEach((m,i)=>m.rotation.x=(i?.9:.2)*g);k.bas.rotation.y=0;if(k.dalis<=0){k.g.rotation.z=0;P.y=0;k.ucT=0}}
else if(k.gk&&k!=owner&&state!='sahne'&&Math.abs(B.x-P.x)<7){k.arms.forEach((m,i)=>{m.rotation.x=-.75;m.rotation.z=i?.55:-.55});k.on.forEach(m=>m.rotation.x=-.7);k.ust.rotation.x=.22}}}

// zor seviyede ikinci bir rakip de topa basar
function ikinci(k,ilk,dt){if(k==ilk||k.gk)return false;const L=kids.filter(q=>q.team==1&&!q.gk&&q!=ilk&&!(q.down>0)).sort((a,b)=>a.g.position.distanceTo(ball.position)-b.g.position.distanceTo(ball.position));return L[0]==k&&k.g.position.distanceTo(ball.position)<(ZR().cik>2?9:4)}
let baski=0,kosu=0,yorgun=false;
function update(dt){
if(state!=='shoeBreak'&&state!=='sodaBreak'&&state!='sahne')clock+=dt;if(guc>=0)guc=Math.min(1,guc+dt/.75);sutAdim(dt);if(clock>SURE&&state=='play'&&!kapan){bitir();if(geceMac){note('Işıklar yandı, yakalandınız!',6);say(pick(balc),'Kim var orada? Bu saatte ne işiniz var!',true);setTimeout(()=>say(me,'Kaçııın!',true),1300)}else note(state=='end'?'Akşam ezanı okunuyor…':'Akşam ezanı okunuyor…',7);if(!geceMac)[392,440,466,440,392,440].forEach((f,i)=>setTimeout(()=>tone(f,1.3,'sine',.09,f*1.03),i*1100))}
const kar=sahaSu=='kar',raining=!kar&&(forceRain||!geceMac&&clock>90&&clock<150);rain.visible=raining||kar;rain.material.size=kar?.17+Math.min(.17,clock/1500):.12;rain.material.color.set(kar?0xffffff:0xcfe6ff);if(kar){for(let i=1;i<1800;i+=3){dp[i]-=dt*2.2;dp[i-1]+=Math.sin(clock+i)*dt*.5;if(dp[i]<0)dp[i]=18}drops.attributes.position.needsUpdate=true}if(rainGain)rainGain.gain.value=raining?.09:0;
wet=Math.min(1,Math.max(0,wet+dt*(raining?1/45:-1/120)));
if(raining){for(let i=1;i<1800;i+=3){dp[i]-=dt*14;if(dp[i]<0)dp[i]=18}drops.attributes.position.needsUpdate=true}
dusk=geceMac?1:Math.min(1,Math.max(0,(clock-SURE+60)/60));
scene.background.set(raining?0x7d8b96:kar?0xbfcfdd:0x9fd0ee).lerp(new THREE.Color(0x141c3a),dusk);scene.fog.color.copy(scene.background);hemi.intensity=.78-.45*dusk;sun.intensity=(raining?.5:kar?1.05:1.55)*(1-dusk);
lamps.forEach(l=>{l.l.intensity=dusk>.3?1.3:0;l.b.material.emissive.set(dusk>.3?0xffc870:0)});
lampsCar.forEach(c=>{c.head.emissive.set(dusk>.3?0xffeeaa:0);c.tail.emissive.set(dusk>.3?0x880000:0)});
rings.forEach(r=>r.material.emissive.set(dusk>.3?0xffe9a0:0));wins.forEach(w=>w.material.emissive.set(dusk>.4?0x886622:0));geceIsik();
if(state==='shoeBreak'&&breakScene){
 const b=breakScene;b.t+=dt;const k=b.k;
 kids.forEach((friend,i)=>{if(friend===k)return;const slot=i-(kids.indexOf(k));const a=(i*2.399);const tx=k.g.position.x+Math.cos(a)*1.25,tz=k.g.position.z+Math.sin(a)*1.05;
  if(walk(friend,tx,tz,3.5,dt)){friend.g.rotation.y=Math.atan2(k.g.position.x-friend.g.position.x,k.g.position.z-friend.g.position.z);friend.ust.rotation.x=.25;friend.arms[1].rotation.x=-.9;friend.on[1].rotation.x=-.4}
 });
 if(!b.said&&b.t>2.1){b.said=true;const others=kids.filter(o=>o!==k);if(others[0])say(others[0],'Üzülme, biraz bantlarız.');if(others[1])setTimeout(()=>say(others[1],'Benim yedek ayakkabım var, istersen al!'),500)}
 if(b.t>=b.duration)finishBreak();
}
if(state==='sodaBreak'&&breakScene){
 const b=breakScene;b.t+=dt;
 kids.forEach((k,i)=>{const a=i*2.399,tx=-16+Math.cos(a)*1.65,tz=-6.7+Math.sin(a)*1.25;
  if(b.t<3.1){if(walk(k,tx,tz,4,dt)){dur(k);k.g.rotation.y=Math.atan2(-16-k.g.position.x,-6.7-k.g.position.z)}}
  else{ dur(k);k.g.rotation.y=Math.atan2(-16-k.g.position.x,-6.7-k.g.position.z);const ic=Math.max(0,Math.sin(b.t*1.7+i*.9));k.arms[1].rotation.x=-.75-.55*ic;k.on[1].rotation.x=-1.1-.95*ic;k.arms[1].rotation.z=-.1;k.bas.rotation.x=-.3*ic; }
 });
 if(!b.said&&b.t>3.2){b.said=true;say(kids[0],'Oh be, buz gibi gazoz!');if(kids[1])setTimeout(()=>say(kids[1],'Bir tane daha içsek mi?'),650);if(kids[2])setTimeout(()=>say(kids[2],'Hadi, maç bizi bekler!'),1250)}
 if(b.t>=b.duration)finishBreak();
}
if(state=='play'){
let x=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+jx,y=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+jy;
const l=Math.hypot(x,y),sp=k=>(k.torn?3.5:4.2)*(.7+k.o.hiz/227)*(1-wet*.2)*hizK(k);
if(l>.15)tgt=null;const running=(fast||keys.ShiftLeft)&&stam>.08,spd=sp(me)*(running?1.8:1.2)*(stam<.25?.7:1),P=me.g.position;moving=false;
if(!(me.down>0)&&!(me.kay>0||me.cal>0||me.sersem>0)){if(l>.15){const c=Math.cos(yaw),s=Math.sin(yaw);walk(me,P.x+(x*c+y*s)/l,P.z+(y*c-x*s)/l,spd,dt);moving=true}else if(tgt){moving=!walk(me,tgt.x,tgt.z,spd,dt);if(!moving){tgt=null;fast=false}}else dur(me)}
stam=Math.max(0,Math.min(1,stam+dt*(moving?(running?-.16:.03):.12)));mark.visible=!!tgt;if(moving){kosu+=spd*dt;if(kosu>140){kosu=0;yuk(me,'hiz',1)}}if(stam<.02&&!yorgun){yorgun=true;yuk(me,'hiz',-1);note('Nefesin kesildi, biraz dinlen!',2)}else if(stam>.5)yorgun=false;
if(moving&&(stepT-=dt)<0){stepT=running?.22:.34;burst(600,.08,.12)}
if(!raining&&dusk<.5&&Math.random()<dt*.25){const f=R(2500,4200);tone(f,.09,'sine',.02,f*1.3);setTimeout(()=>tone(f*1.1,.12,'sine',.02,f*.8),130)}
const near=t=>kids.filter(k=>k.team==t&&!k.gk&&!(k.down>0)).sort((a,b)=>a.g.position.distanceTo(ball.position)-b.g.position.distanceTo(ball.position))[0],chase=[near(0),near(1)];
if(chase[0]&&chase[1]&&chase[0].g.position.distanceTo(chase[1].g.position)<1&&Math.random()<dt*.35)fall(pick(chase));
chantT-=dt;const at=chase.find(k=>k&&k.g.position.distanceTo(ball.position)<1.5&&ball.position.x*(k.team?-1:1)>7);if(at&&chantT<0){chantT=9;if(Math.random()<.55)chant(at)}
for(const k of kids){k.cd-=dt;const d=k.team?-1:1;if(k.down>0){k.down-=dt;if(hurt&&hurt.k==k&&!hurt.done)k.down=1;if(k.down<=0)stand(k);continue}
if(ozelHareket(k,dt)){if(state!='play')break;continue}
if(car.on&&!kapan&&Math.abs(car.g.position.x-k.g.position.x)<5&&k.g.position.z>3&&car.h>1.5&&k!=me){walk(k,k.g.position.x,2,4,dt);continue}
if(k!=me&&!k.gk&&owner&&owner.team!=k.team&&!(k.kayCd>0)&&!kapan){const L=owner.g.position.distanceTo(k.g.position);if(L>1&&L<2.2&&Math.random()<dt*.16*(k.o.sav/60)){kay(k);continue}}
if(k!=me&&owner==k&&!(k.calCd>0)&&yakin(k,k.team)<1.5&&Math.random()<dt*.9*(k.o.tek/70)){calim(k);continue}
if(k!=me&&!k.gk&&!owner&&!kapan&&k.cd<=0&&ball.position.y>1.15&&ball.position.y<2.3&&Math.hypot(ball.position.x-k.g.position.x,ball.position.z-k.g.position.z)<.9&&Math.random()<dt*9){kafa(k,k.g.position.x*d>5);continue}
if(k.gk){const B=ball.position,gx=-d*12.3,danger=Math.abs(B.x-gx)<6;kaleciGor(k,d,dt);
if(kapan&&kapan.elde==k){if(!eldeAdim(k,dt))continue;kapan=null;B.set(k.g.position.x+d*.7,.5,k.g.position.z);k.cd=.7;if(k.team==0&&!(me.down>0)&&yakin(me,0)>2&&yolAcik(k,me)&&Math.random()<.65)pas(k,me);else shoot(k,d*4,R(-6,6),R(9,13));continue}
if(!(k.dalis>0))walk(k,gx,Math.max(-1.8,Math.min(1.8,B.z)),sp(k)*(danger?.95:.55),dt);if(!(k.dalis>0))k.g.rotation.y=Math.atan2(B.x-k.g.position.x,B.z-k.g.position.z);
if((k.cd<=0||sutIz&&sutIz.karar&&sutIz.k.team!=k.team)&&!kapan&&!(owner&&owner.team==k.team)&&B.y<2.1&&(sutIz&&sutIz.k.team!=k.team&&sutIz.karar!=null?sutIz.karar&&Math.abs(B.x-k.g.position.x)<.95:Math.hypot(B.x-k.g.position.x,B.z-k.g.position.z)<1.2)){const sut=sutIz&&sutIz.k.team!=k.team?sutIz.k:null,karar=sut?sutIz.karar:null;if(karar||Math.random()<.5+k.o.kal/210+(k.team?ZR().kal:ZR().bizkal)){if(sut){yuk(k,'kal',2);yuk(sut,'sut',-1);kurtarisYaz(k)}topAlindi(k);sutIz=null;if(sut){anlat(k.dalis>0?'ucus':'kurtar',{ad:k.name},3);say(k,pick(['Tuttum!','Bende!','Geçit yok!']),true);if(kornerCd<=0&&Math.random()<.25){say(k,'Çeldim!',true);k.cd=.6;korner(1-k.team);break}}
eldeTut(k)}else k.cd=.8}}
else if(k!=me){const B=ball.position,P=k.g.position;
if(owner==k){k.tutma=(k.tutma||0)+dt;walk(k,d*11,P.z*.6,sp(k)*.95,dt);if(k.cd<=0){const m=hedef(k),ileri=m&&(m.g.position.x-P.x)*d>2;const bana=k.team==0&&!(me.down>0)&&yakin(me,0)>1.4&&me.g.position.x>P.x-6&&yolAcik(k,me);if(P.x*d>7&&!(bana&&me.g.position.x>5&&Math.random()<.45))shoot(k,d*13,R(-1.2,1.2),R(12,14.5));else if(bana&&k.tutma>.45&&Math.random()<dt*3.4)pas(k,me);else if(m&&(yakin(k,k.team)<2.2||ileri&&Math.random()<dt*2.5))pas(k,m)}}
else if(owner&&owner.team==k.team)walk(k,Math.max(-11,Math.min(11,B.x+d*(k.i%2?5:8))),(k.i-k.n/2)*3.6,sp(k),dt);
else if(recv==k||k.team&&owner&&!owner.team&&ZR().cik>1&&ikinci(k,chase[1],dt)||chase[k.team]==k&&!(recv&&recv.team==k.team))walk(k,B.x,B.z,sp(k)*(recv==k?1.05:.9),dt);
else walk(k,B.x*.6+d*(k.i%2?4:-5),(k.i-k.n/2)*3.5+1,sp(k)*.7,dt)}
k.g.position.x=Math.max(-14,Math.min(14,k.g.position.x));k.g.position.z=Math.max(-8,Math.min(8,k.g.position.z))}
calma-=dt;if(owner&&owner.down>0)owner=null;
for(const k of kids){if(k.gk||k.down>0||k.cd>0||kapan||k==owner||k.sersem>0||k.kay>0)continue;const kes=!owner&&pasIz&&pasIz.kesin&&clock-pasIz.t<2.2;if(kes&&k!=me)continue;if(kes?Math.hypot(k.g.position.x-ball.position.x,k.g.position.z-ball.position.z)>1.7||ball.position.y>2:k.g.position.distanceTo(ball.position)>.95||ball.position.y>1.2)continue;
if(!owner){if(bv.length()>11&&k.team!=lastTeam&&Math.random()<.9)continue;topAlindi(k);owner=k;k.tutma=0;baski=0;recv=null;lastTeam=k.team}
else if(k.team!=owner.team&&calma<=0&&Math.random()<dt*(owner==me?.8:1.4)*(.45+k.o.sav/115)*(1.6-owner.o.tek/110)*(k.team?ZR().kap:1)*(yetVar(k,'kilit')?3:1)*(yetVar(owner,'calim')?0:1)){yuk(k,'sav',1);yuk(owner,'tek',-1);asist=null;owner.cd=.9;owner=k;k.tutma=0;baski=0;lastTeam=k.team;calma=1.2;burst(900,.05,.1)}}
if(state=='play'){if(owner)sonDokunan=owner;const B=ball.position;if(owner&&yakin(owner,owner.team)<1.5){baski+=dt;if(baski>2.2){baski=0;yuk(owner,'tek',1)}}
if(owner){const r=owner.g.rotation.y;bv.set(0,0,0);B.set(owner.g.position.x+Math.sin(r)*.55,.3+Math.abs(Math.sin(owner.t*2))*.08,owner.g.position.z+Math.cos(r)*.55);ball.rotation.x=owner.t*2}
else if(!kapan){bv.y-=14*dt;B.addScaledVector(bv,dt)}
if(B.y<.3){B.y=.3;bv.y=Math.abs(bv.y)>1.5?-bv.y*.65*(1-wet):0}
bv.x*=1-dt*(SH().sur+wet);bv.z*=1-dt*(SH().sur+wet);ball.rotation.x+=bv.z*dt*3;ball.rotation.z-=bv.x*dt*3;
if(Math.abs(B.z)>7&&!kapan&&!(!owner&&disOlay(bv.length()))){B.z=Math.sign(B.z)*7;bv.z*=-.8}
if(Math.abs(B.x)>13&&state=='play'&&!kapan){if(Math.abs(B.z)<2){const t=B.x>0?0:1;if(Math.abs(B.z)>1.5||B.y>1.5||Math.random()<.07)dispute('gol',t,Math.abs(B.z)<1.75&&B.y<1.65,B);else{score[t]++;const atan=golOdul(t);say(atan||chase[t]||kaptan[t],'Gooool!',true);if(atan)note(`Gol! ${atan.name} (${AD(t)})`,3);burst(1200,2.2,.3,'bandpass',.4);golSonrasi(t,atan)}}else{if(sutIz&&clock-sutIz.t<2.5&&(B.x>0?0:1)==sutIz.k.team){yuk(sutIz.k,'sut',-1);anlat('kacti',{},1)}const d2=!owner&&disari();sutIz=null;if(!d2){const hu=B.x>0?0:1,g=kids.find(k=>k.gk&&k.team!=hu);if(!owner&&lastTeam==hu&&g&&!(g.down>0)){note('Aut! Kaleci başlatacak.',1.6);eldeTut(g)}else{B.x=Math.sign(B.x)*13;bv.x*=-.8}}}}}
foulT-=dt;if(foulT<0&&state=='play'&&chase[0]&&chase[1]&&chase[0].g.position.distanceTo(chase[1].g.position)<.9){foulT=R(35,55);anlat('faul');dispute('faul',Math.random()<.5?0:1,null,ball.position)}
if(Math.random()<dt*.22){const k=pick(kids);say(k,pick(['Pas ver!','Bana at!','Kaleci sensin!','Hadi oğlum!','Buradayım!']),true);if(Math.random()<.35)setTimeout(()=>say(pick(balc),pick(['Bağırmayın, hasta var!','Camı kırarsanız karışmam!','Başımız şişti evladım!'])),1200)}
event-=dt;if(event<0&&!visit){event=R(40,65);visit={t:0,s:Math.random()<.5};mom.g.visible=true;mom.g.position.set(-14,0,-9.6)}
if(state=='play'){doksanAdim(dt);if(!abiMac){donusAdim(dt);gazeteAdim(dt)}kirAdim(dt);isteAdim(dt);heyecan(dt);olayAdim(dt);yetAdim(dt);kareAl(dt)}if(state=='play'&&$('panel').hidden&&!kapan)olaylar(dt)}
hakemAdim(dt);arkaAdim(dt);kardesAdim(dt);denizSesi(dt);seyAdim(dt);tozAdim(dt);ayakTozu(dt);if(state=='sahne')sahneAdim(dt);parcalar(dt);if(state=='play'||state=='stop'||state=='sahne')hareket(dt);kenar(dt);$('bs').style.setProperty('--g',Math.max(0,guc));$('bi').classList.toggle('hazir',isteT>0||!!owner&&owner.team==0&&owner!=me);{const y=owner==me?'Çalım':'Kay';if($('bc').firstChild.data!=y)$('bc').firstChild.data=y}
if(hurt&&state=='play'){const P=hurt.k.g.position;if(!hurt.done){if(walk(pharm,P.x+1,P.z,6,dt)){hurt.done=true;say(pharm,'Dur, krem sürüp yara bandı yapıştırayım.',true);for(const w of hurt.k.wounds)box(.2,.09,.04,0xe8c39a,0,w.position.y,.14,w.parent)}}else if(walk(pharm,17,-9.6,4,dt))hurt=null}
car.t-=dt;if(!car.on&&car.t<0&&state!='end'){car.on=true;car.h=0;car.g.position.set(-35,0,5);horn();car.music=Math.random()<.6;mStep=0;if(car.music)say({g:car.g},'♫ Arabesk son ses ♫')}
if(abiMac&&!car.on)car.t=Math.max(car.t,4);if(car.on){if(car.music)arabesk(dt);const C=car.g.position,block=kids.some(k=>Math.abs(k.g.position.z-C.z)<1.6&&k.g.position.x-C.x>0&&k.g.position.x-C.x<4);
if(block){car.h-=dt;if(car.h<=0){horn();car.h=1.6;say({g:car.g},'Çekilin yoldan yahu!',true)}}else{C.x+=dt*7;for(const w of car.g.userData.wheels)w.rotation.z-=dt*19;car.h=Math.max(car.h,0)}
if(C.x<-12&&!block)car.h=2;if(C.x>35){car.on=false;car.t=R(20,35)}}
if(visit){if(!visit.got){if(walk(mom,-6,-7.5,3,dt)){visit.got=true;say(mom,visit.s?'Salçalı ekmek yaptım, gelin!':'Su getirdim, terlemişsiniz!',true);if(visit.s)box(.5,.12,.3,0xc0392b,0,1.2,.5,mom.g).name='f';else box(.2,.45,.2,0x99ccff,0,1.2,.5,mom.g).name='f';kids.forEach(k=>k.cd=Math.max(k.cd,2.5))}}else if((visit.t+=dt)>4&&walk(mom,-14,-9.6,3,dt)){const f=mom.g.getObjectByName('f');if(f)mom.g.remove(f);mom.g.visible=false;visit=null}}
cust.forEach((c,i)=>{const s=Math.sin(clock*.25+i*3);walk(c,-18+i*27,s>0?-11.3:-9.3,1,dt);c.g.visible=c.g.position.z>-11});
dice.position.y=1.16+Math.max(0,Math.sin(clock*3))*.3;dice.rotation.x=clock*4;
if(state=='end')for(const k of kids)if(k.home){walk(k,k.home.x,k.home.z,2.5,dt)}
kids.forEach(k=>k.body.material.color.copy(k.base).multiplyScalar(1-wet*.45));ball.material.color.set(topRenk).multiplyScalar(1-wet*.5);
{const s=`<div class="skor"><span class="t" style="background:linear-gradient(90deg,${FORMA[kit[0]].a} 50%,${FORMA[kit[0]].b} 50%)">${AD(0)}</span><b>${score[0]} - ${score[1]}</b><span class="t" style="background:linear-gradient(90deg,${FORMA[kit[1]].a} 50%,${FORMA[kit[1]].b} 50%)">${AD(1)}</span></div><div class="alt"><span>${abiMac?'Abilerle '+Math.max(0,abiMac.t|0)+' sn':(geceMac?'Eve dönüş ':'Ezana ')+Math.max(0,SURE-clock|0)+' sn'}</span><span class="guc"><i style="width:${Math.max(0,Math.min(1,stam))*100}%"></i></span></div><div class="ozet">${OZ.map(([z,,k])=>{const f=me.fark[z]||0;return `<span class="${f>0?'iyi':f<0?'kotu':''}">${k}<b>${me.o[z]}${f>0?'▲':f<0?'▼':''}</b></span>`}).join('')}</div>${sonGolMac?'<div class="alt"><b>SON GOLÜ ATAN KAZANIR</b></div>':''}<div class="alt">👥 ${seyN} seyirci${gazozuna?' • 🥤 Gazozuna':''}</div>${say2(0)!=say2(1)?`<div class="alt">${say2(0)} kişiye karşı ${say2(1)} kişi</div>`:''}${raining||wet>.6?`<div class="alt">${[raining?'Yağmur':'',wet>.6?'Top ağırlaştı':''].filter(Boolean).join(', ')}</div>`:''}`;if(s!==sonHud)$('hud').innerHTML=sonHud=s}}

let last=0,bakis=0;
ren.setAnimationLoop(t=>{const dt=Math.min(.05,(t-last)/1000);last=t;
if(state!='wait'&&$('panel').hidden||state=='end')update(agirT>0?dt*.26:dt);
const W=ren.domElement.clientWidth,H=ren.domElement.clientHeight,dik=H>W;
if(dik!==dikMi){dikMi=dik;yaw=dik?-Math.PI/2:0;pit=dik?.98:.5;dist=24;const q=kilit[kilitAd()];if(kilit.acik&&Array.isArray(q)&&q.every(Number.isFinite)){[yaw,pit,dist]=q;clamp()}}
const k=Math.max(0,1-dist/24),fx=me?me.g.position.x*(.12+.88*k):0,fz=me?me.g.position.z*(.08+.8*k):0;
const koy=(d,x,z)=>{cam.position.set(x+Math.sin(yaw)*Math.cos(pit)*d,Math.sin(pit)*d+.5,z+Math.cos(yaw)*Math.cos(pit)*d);cam.lookAt(x,.5,z);cam.updateMatrixWorld()};
const ust=dik?.72:H<500?.74:.8;let lo=10,hi=140;
for(let i=0;i<12;i++){const d=(lo+hi)/2;koy(d,0,0);const sigar=kose.every(c=>{t3.copy(c).project(cam);return Math.abs(t3.x)<.96&&Math.abs(t3.y)<ust});if(sigar)hi=d;else lo=d}
manzara(t/1000,dusk);if((state=='wait'||bakis>0)&&!ozelKam){bakis-=dt;const a=t/9000;cam.position.set(-7+Math.sin(a)*5,10.5+Math.sin(a*.7)*1.2,1.5);cam.lookAt(1.5+Math.sin(a)*1.5,2.6,-31);cam.updateMatrixWorld()}else if(agirKamera(dt)){}else if(ozelKam){cam.position.copy(ozelKam.p);cam.lookAt(ozelKam.l);cam.updateMatrixWorld()}else koy(hi*dist/24,fx,fz);gorunum();fade(north,cam.position.z<-10.5&&state!='wait');south.visible=cam.position.z<13;cam.updateMatrixWorld();
if(me){const gz=!!ozelKam||agirT>0||state=='end';tag.hidden=gz;if(me.isaret)me.isaret.forEach(q=>q.visible=!gz);const v=me.g.position.clone();v.y+=2.7;v.project(cam);tag.style.left=(v.x+1)/2*innerWidth+'px';tag.style.top=(1-v.y)/2*innerHeight+'px'}
if((msgT-=dt)<0)$('msg').hidden=true;if((spBantT-=dt)<0)spBant.hidden=true;odulAdim(dt);if(adimF)adimF(dt);if(onKisi){onKisi.g.rotation.y=Math.sin(t/1300)*.75+.1;dur(onKisi)}
for(let i=bubs.length;i--;){const b=bubs[i],v=b.p.g.position.clone();v.y+=(b.p.yas||1)*(b.yuk?b.yuk+(1.6-b.t)*.5:2.3);v.project(cam);b.en=b.en||b.d.offsetWidth/2+8;b.d.style.left=Math.max(b.en,Math.min(innerWidth-b.en,(v.x+1)/2*innerWidth))+'px';b.d.style.top=Math.max(44,(1-v.y)/2*innerHeight)+'px';if((b.t-=dt)<0){b.d.remove();bubs.splice(i,1)}}
ren.render(scene,cam);fotoCek()});
$('kisi').onclick=liste;$('gear').onclick=()=>$('set').hidden=!$('set').hidden;
for(const[t,f]of[['Tam ekran aç/kapat',()=>{const d=document,e=d.documentElement,no=()=>note('Bu cihazda veya pencerede tam ekran açılamıyor.');if(d.fullscreenElement)d.exitFullscreen();else if(e.requestFullscreen)e.requestFullscreen().catch(no);else no()}],['Ses aç/kapat',()=>{mute=!mute;if(ac)mute?ac.suspend():ac.resume();if(mute&&window.speechSynthesis)speechSynthesis.cancel()}],['Yakınlaştır',()=>{if(kilitli())return;dist*=.85;clamp()}],['Uzaklaştır',()=>{if(kilitli())return;dist*=1.18;clamp()}],['Kamerayı sıfırla',()=>{if(kilitli())return;yaw=dikMi?-Math.PI/2:0;pit=dikMi?.98:.5;dist=24}],['Boğaz manzarası',()=>{bakis=bakis>0?0:9;$('set').hidden=true}],['Oyuncu gelişimini sıfırla',()=>{try{localStorage.removeItem(KAYIT)}catch(e){}location.reload()}],['Yağmur aç/otomatik',()=>forceRain=!forceRain],['Yeni maç / isim değiştir',()=>location.reload()]]){const b=document.createElement('button');b.textContent=t;b.onclick=f;$('set').append(b)}
{const d=document.createElement('div');d.className='kalite';d.innerHTML='Gol tekrarı<div></div>';for(const[k,ad]of[['kapali','Kapalı'],['bazen','Bazen'],['hep','Her gol']]){const b=document.createElement('button');b.textContent=ad;b.dataset.tk=k;b.setAttribute('aria-pressed',ayar.tekrar==k);b.onclick=()=>{ayar.tekrar=k;depoYaz('mm95-ayar',ayar);d.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b))};d.lastChild.append(b)}$('set').append(d)}
{const d=document.createElement('div');d.className='kalite';d.innerHTML='Güzel kaymada ağır çekim<div></div>';for(const[k,ad]of[['acik','Açık'],['kapali','Kapalı']]){const b=document.createElement('button');b.textContent=ad;b.setAttribute('aria-pressed',ayar.agir==k);b.onclick=()=>{ayar.agir=k;depoYaz('mm95-ayar',ayar);d.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b))};d.lastChild.append(b)}$('set').append(d)}
{const d=document.createElement('div');d.className='kalite';d.innerHTML='Spiker';d.append(spSecici());$('set').append(d);const a=document.createElement('small');a.className='atif';a.innerHTML='Spiker sesleri yapay zekâ ile üretilir. Erkek: Piper, Fahrettin sesi (<a href="https://github.com/rhasspy/piper" target="_blank" rel="noopener">github.com/rhasspy/piper</a>). Kadın: Ahenk (<a href="https://github.com/ozguradmin/ahenk-turkish-tts" target="_blank" rel="noopener">github.com/ozguradmin/ahenk-turkish-tts</a>), CC BY 4.0';$('set').append(a)}
{const l=document.createElement('label');l.innerHTML='Menü saydamlığı <b></b><br><input type="range" min="0" max="90" step="5" style="width:100%;padding:0;border:0">';const r=l.querySelector('input'),set=v=>{r.value=v;l.querySelector('b').textContent='%'+v;document.documentElement.style.setProperty('--op',1-v/100);try{localStorage.setItem('saydam',v)}catch(e){}};let v=40;try{v=+(localStorage.getItem('saydam')??40)}catch(e){}set(v);r.oninput=()=>set(r.value);$('set').append(l)}

if(matchMedia('(pointer:coarse)').matches){$('bp').textContent='Pas';$('bs').textContent='Şut';$('bc').querySelector('small').hidden=$('by').querySelector('small').hidden=$('bi').querySelector('small').hidden=true}
// ── Görsel katman: gökyüzü, ışık, uzak mahalle, bayraklar ──
{
const sky=new THREE.Mesh(new THREE.SphereGeometry(200,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
uniforms:{bot:{value:scene.background}},
vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`uniform vec3 bot;varying vec3 d;
void main(){float y=max(d.y,0.);float l=clamp(dot(bot,vec3(.6)),0.,1.);
vec3 c=mix(bot,bot*vec3(.42,.62,.95),smoothstep(0.,.55,y));
c+=vec3(.32,.14,0.)*(1.-smoothstep(0.,.22,y))*l;
float n=sin(d.x*9.+sin(d.z*7.))*sin(d.z*11.+d.y*23.)+.5*sin(d.x*23.+d.y*31.)*sin(d.z*19.);
c=mix(c,vec3(1.,.95,.88)*l,smoothstep(.35,1.2,n)*smoothstep(.04,.2,y)*.75);
float s=max(dot(d,normalize(vec3(.35,.22,-.9))),0.);c+=vec3(1.,.7,.35)*(pow(s,600.)+pow(s,12.)*.22)*l;
gl_FragColor=vec4(c,1.);}`}));
sky.renderOrder=-1;scene.add(sky);
sun.color.set(0xffd29a);sun.position.set(15,18,12);hemi.color.set(0xcfe0ff);hemi.groundColor.set(0x8a6248);
sun.shadow.bias=-.0003;sun.shadow.normalBias=.03;ren.toneMappingExposure=1.08;
// ipte bayraklar
const ucgen=new THREE.BufferGeometry();ucgen.setAttribute('position',new THREE.Float32BufferAttribute([-.22,0,0,.22,0,0,0,-.5,0],3));ucgen.computeVertexNormals();
const bm=[0xd64545,0xf4efe0,0xf2c14e,0x3d7ec2,0x3f8f5a].map(c=>{const m=M(c);m.side=THREE.DoubleSide;return m});
for(let i=0;i<84;i++){const b=new THREE.Mesh(ucgen,bm[i%5]);b.position.set(-21+i*.5,6.7-.6*Math.sin(Math.PI*((i%21)/20)),-9.7);scene.add(b)}
// doku renklerini doğru göster
scene.traverse(o=>{for(const m of[].concat(o.material||[]))if(m.map){m.map.encoding=THREE.sRGBEncoding;m.map.anisotropy=8;m.map.needsUpdate=true;m.needsUpdate=true}});
}

// ── Grafik kalitesi ve tam ekran düğmesi ──
{
const ac4=ren.capabilities.getMaxAnisotropy(),dpr=devicePixelRatio||1;
const AYAR={dusuk:{ad:'Düşük',pr:Math.min(dpr,1)*.7,golge:0},orta:{ad:'Orta',pr:Math.min(dpr,1.25),golge:1024},yuksek:{ad:'Yüksek',pr:Math.min(dpr,2.5),golge:Math.min(4096,ren.capabilities.maxTextureSize)}};
const kutu=document.createElement('div');kutu.className='kalite';kutu.innerHTML='Grafik kalitesi<div></div>';const dugme={};
const sec=k=>{const a=AYAR[k];ren.setPixelRatio(a.pr);fit();sun.castShadow=a.golge>0;
if(a.golge){sun.shadow.mapSize.set(a.golge,a.golge);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
lamps.forEach(o=>o.l.visible=k!='dusuk');
scene.traverse(o=>{for(const m of[].concat(o.material||[]))if(m.map){m.map.anisotropy=k=='yuksek'?ac4:k=='orta'?4:1;m.map.needsUpdate=true}});
for(const n in dugme)dugme[n].setAttribute('aria-pressed',n==k);try{localStorage.setItem('mm95-grafik',k)}catch(e){}};
for(const k in AYAR){const b=document.createElement('button');b.textContent=AYAR[k].ad;b.onclick=()=>sec(k);kutu.lastChild.append(b);dugme[k]=b}
$('set').prepend(kutu);
let ilk='orta';try{const s=localStorage.getItem('mm95-grafik');if(AYAR[s])ilk=s}catch(e){}sec(ilk);

const d=document,el=d.documentElement,t=$('tam'),acik=()=>d.fullscreenElement||d.webkitFullscreenElement;
const ikon=()=>t.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(acik()?'M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6':'M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6')+'"/></svg>';
const yok=()=>note('Bu cihazda veya pencerede tam ekran açılamıyor.');
t.onclick=()=>{const f=acik()?d.exitFullscreen||d.webkitExitFullscreen:el.requestFullscreen||el.webkitRequestFullscreen;if(!f)return yok();const r=f.call(acik()?d:el);if(r)r.catch(yok)};
const degisti=()=>{ikon();setTimeout(fit,100)};d.addEventListener('fullscreenchange',degisti);d.addEventListener('webkitfullscreenchange',degisti);ikon();
}

// ── açılış ──
for(const m of[ground.material,sahaZemin.material])m.map.encoding=THREE.sRGBEncoding;{const k=ayar.saha;sahaSu='mahalle';sahaKur(k)}anaMenu();
