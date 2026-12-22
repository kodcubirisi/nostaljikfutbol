// ── Hakem, kaleci uçuşu, maç istatistiği ──
const ist={sut:[0,0],isabet:[0,0],pas:[0,0],tam:[0,0],kur:[0,0],top:[0,0],korner:[0,0],faul:[0,0],gol:[],kurtaran:{}};
const dakika=()=>Math.min(90,1+Math.floor(clock/SURE*90));
function golYaz(t,k,as,pen){ist.gol.push({t,ad:k?k.name:'Kendi kalesine',as:as?as.name:'',dk:dakika(),pen})}
function kurtarisYaz(k){ist.kur[k.team]++;ist.kurtaran[k.name]=(ist.kurtaran[k.name]||0)+1}
function istTablo(){const top=ist.top[0]+ist.top[1]||1,p0=Math.round(ist.top[0]/top*100),yz=t=>ist.pas[t]?Math.round(ist.tam[t]/ist.pas[t]*100):0,S=[['Şut',...ist.sut],['İsabetli şut',...ist.isabet],['Pas',...ist.pas],['İsabetli pas','%'+yz(0),'%'+yz(1)],['Kurtarış',...ist.kur],['Topa sahip olma','%'+p0,'%'+(100-p0)],['Korner',...ist.korner],['Faul',...ist.faul]];
const goller=t=>{const m=new Map();for(const g of ist.gol)if(g.t==t){if(!m.has(g.ad))m.set(g.ad,[]);m.get(g.ad).push(g.dk+'’'+(g.pen?' (P)':''))}return m.size?[...m].map(([a,d])=>`<li>⚽ <b>${isim(a)}</b>${d.length>1?` <em>${d.length} gol</em>`:''}<small>${d.join(', ')}</small></li>`).join(''):'<li class="yok">Gol yok</li>'},kr=Object.entries(ist.kurtaran).sort((a,b)=>b[1]-a[1]),as=ist.gol.filter(g=>g.as).reduce((o,g)=>(o[g.as]=(o[g.as]||0)+1,o),{});
return `<div class="istat"><table><thead><tr><th>${AD(0)}</th><th></th><th>${AD(1)}</th></tr></thead><tbody>${S.map(([a,x,y])=>`<tr><td>${x}</td><th scope="row">${a}</th><td>${y}</td></tr>`).join('')}</tbody></table><div class="goller"><ul>${goller(0)}</ul><ul>${goller(1)}</ul></div>${Object.keys(as).length?`<p><b>Gol pası:</b> ${Object.entries(as).map(([a,n])=>isim(a)+(n>1?' '+n:'')).join(', ')}</p>`:''}${kr.length?`<p><b>Kurtarış:</b> ${kr.map(([a,n])=>isim(a)+' '+n).join(', ')}</p>`:''}</div>`}

// ── kaleci: şutun kaleye varacağı yeri görür, sağa ya da sola uçar ──
function kaleciUc(k,yon,d,sure=.95){k.dalis=k.dalT=sure;k.g.rotation.y=d*Math.PI/2;k.yon=yon*Math.sign(Math.sin(k.g.rotation.y))}
function kaleciGor(k,d,dt){const B=ball.position,P=k.g.position,s=sutIz;if(k.ucT>0){k.ucT-=dt;P.z=Math.max(-2.4,Math.min(2.4,P.z+k.ucHiz*dt))}
if(!s||s.k.team==k.team||s.karar!=null||kapan||k.down>0)return;const v=bv.x*-d;if(v<6)return;const t=Math.abs(-d*12.3-B.x)/v;if(t>.5)return;const zh=B.z+bv.z*t*.86;if(Math.abs(zh)>2.05){s.karar=false;return}
ist.isabet[s.k.team]++;const duvar=yetVar(k,'duvar'),p=.2+k.o.kal*.0068-(s.k.o.sut-60)/300-(s.g||0)*.13-(s.fuze?.25:0)+(k.team?ZR().kal*.8:ZR().bizkal*.8)+(duvar?.4:0);s.karar=Math.random()<Math.max(.08,Math.min(.95,p));if(duvar)yetBitir(k);
const f=zh-P.z;if(Math.abs(f)>.4||Math.random()<.35){let yon=Math.sign(f)||1,hedefZ=zh-yon*1.15;if(!s.karar){if(Math.random()<.3){yon=-yon;hedefZ=P.z+yon*.7}else hedefZ=zh-yon*2.25}kaleciUc(k,yon,d);k.ucT=Math.max(.16,t+.06);k.ucHiz=Math.max(-7,Math.min(7,(hedefZ-P.z)/k.ucT))}}
// yakaladığı topu bir an elinde tutar, sonra oyuna sokar
function eldeTut(k){kapan={elde:k};k.eldeT=1.25;owner=recv=null;bv.set(0,0,0)}
const elV=new V();function eldeAdim(k,dt){k.on[0].updateWorldMatrix(true,false);elV.set(0,-.3,.05);k.on[0].localToWorld(elV);const e2=new V(0,-.3,.05);k.on[1].updateWorldMatrix(true,false);k.on[1].localToWorld(e2);elV.add(e2).multiplyScalar(.5);ball.position.copy(elV);ball.position.y=Math.max(.3,elV.y);bv.set(0,0,0);if(!(k.dalis>0)){k.arms.forEach((a,i)=>{a.rotation.x=-1.05;a.rotation.z=i?-.22:.22});k.on.forEach(a=>a.rotation.x=-.75)}
return(k.eldeT-=dt)<0}

// ── hakem: mahalle esnafından biri ──
const HAKEMLER=[['Manav Hüseyin',0x2f7d4f],['Berber Cemal',0x2f6fa8],['Kasap Rıza',0xb83227],['Kahveci Nuri',0x7a4b28]],hakemKim=pick(HAKEMLER);
const hakem=person(0x1c1f22,0x3a3f45,0,-5,1,{biyik:true,sacTip:pick(['kisa','asker'])});hakem.name=hakemKim[0]+' Usta';hakem.hakem=true;
{const on=M(hakemKim[1]),b=new THREE.Mesh(new THREE.BoxGeometry(.36,.62,.03),on);b.position.set(0,.02,.2);hakem.ust.add(b);const e=new THREE.Mesh(new THREE.BoxGeometry(.4,.4,.03),on);e.position.set(0,-.38,.19);hakem.ust.add(e);for(const s of[-.13,.13]){const a=new THREE.Mesh(new THREE.BoxGeometry(.035,.34,.02),on);a.position.set(s,.47,.17);a.rotation.x=-.25;hakem.ust.add(a)}
const d=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.06,10),M(0xe8c23a));d.rotation.z=Math.PI/2;d.position.set(0,-.1,.235);hakem.bas.add(d);hakem.duduk=d}
const duduk=(n=1)=>{for(let i=0;i<n;i++)setTimeout(()=>{tone(2350,.32,'square',.045,2280);tone(2480,.32,'square',.03,2400)},i*380)};
let hakemMesgul=false;
// hakem maçta yalnızca 1 ya da 2 kez yanılır: bu saniyelerden sonraki ilk tartışmalı pozisyonda
const hataZamani=Math.random()<.5?[R(50,170)]:[R(35,110),R(150,225)];
function hakemAdim(dt){if(state=='play'&&hataZamani.length&&clock>hataZamani[0]+12)foulT=Math.min(foulT,0);if(hakemMesgul)return;const P=hakem.g.position,B=ball.position;if(state!='play'){dur(hakem);return}const x=Math.max(-11,Math.min(11,B.x*.82)),z=B.z>1.2?Math.max(-6.4,B.z-5):B.z<-1.2?Math.min(6.4,B.z+5):P.z>0?4.6:-4.6,L=Math.hypot(x-P.x,z-P.z);if(L>1.1)walk(hakem,x,z,Math.min(4.6,1.6+L*.7),dt);else{dur(hakem);hakem.g.rotation.y=Math.atan2(B.x-P.x,B.z-P.z)}}
const bak=(p,q)=>p.g.rotation.y=Math.atan2(q.x-p.g.position.x,q.z-p.g.position.z);
// kind: 'gol' ya da 'faul'; t: hakkı isteyen takım; gercek: aslında ne oldu; yer: olay yeri
function dispute(kind,t,gercek,yer){if(state!='play')return;if(gercek==null)gercek=Math.random()<.5;const goal=kind=='gol',O=(yer||ball.position).clone(),d=t?-1:1,sut0=sutIz,as0=asist;
const itirazci=kids.filter(k=>!k.gk),A=pick(itirazci.filter(k=>k.team==t)),C=pick(itirazci.filter(k=>k.team!=t));const yanlis=hataZamani.length>0&&clock>=hataZamani[0];if(yanlis)hataZamani.shift();let karar=yanlis?!gercek:gercek;
sahneBaslat(function*(){hakemMesgul=true;const H=hakem.g.position;if(goal){ball.position.set(d*13.6,.3,O.z)}duduk(goal?2:1);say(A,goal?'Goool!':'Faul var hakem amca!',true);say(C,goal?'Gol değil, taşın üstünden geçti!':'Ne faulü, topa girdim!',true);
let s=0;yield dt=>{s+=dt;return walk(hakem,Math.max(-11.5,Math.min(11.5,O.x-d*1.6)),Math.max(-6,Math.min(6,O.z+(O.z>0?-1.8:1.8))),5.4,dt)||s>2.6};bak(hakem,O);
const ilan=function*(evet){duduk();const m=goal?(evet?'Gol! Ortadan başlayın!':'Gol yok, devam!'):(evet?'Faul! Top '+AD(t)+' takımında!':'Faul yok, kalk ayağa!');say(hakem,m,true);note(`Hakem ${hakem.name}: ${m}`,3);anlat(goal?(evet?'golvar':'golyok'):(evet?'hakemf':'hakemy'),{},3);let u=0;yield dt=>{u+=dt;dur(hakem);hakem.arms[1].rotation.x=evet?-1.55:-.5;hakem.arms[1].rotation.z=evet?.1:.9+Math.sin(u*9)*.35;hakem.arms[0].rotation.x=evet?-.1:-.5;hakem.arms[0].rotation.z=evet?-.1:-.9-Math.sin(u*9)*.35;hakem.on.forEach(a=>a.rotation.x=-.1);return u>1.7}};
yield*ilan(karar);
if(yanlis){const magdur=karar?1-t:t,K=kids.filter(k=>k.team==magdur&&!k.gk),S2=kids.filter(k=>k.team!=magdur&&!k.gk);anlat('karis',{},3);note('Hakem yanlış gördü, ortalık karıştı!',3);say(pick(K),pick(['Hakem amca, gözlüğünü tak!','Olur mu öyle şey!','Haksızlık bu ya!']),true);
yield yuru([...K,...S2].map((k,i,L)=>{const a=i/L.length*6.283;return[k,H.x+Math.cos(a)*1.55,H.z+Math.sin(a)*1.35]}),5.4,2.6);let u=0,l=0;const SOZ=['Vallahi gördüm!','Sen de gördün, söylesene!','Ya bırak, çizgiyi geçmedi!','Hep bize hep bize!','Tamam da biz ne yapalım?','Bağırmayın çocuklar!'];
yield dt=>{u+=dt;l-=dt;[...K,...S2].forEach((k,i)=>{mesgul.add(k);dur(k);bak(k,H);k.arms.forEach((a,j)=>{a.rotation.x=-1.1-Math.sin(u*7+i*1.7+j)*.7;a.rotation.z=(j?1:-1)*(.35+Math.sin(u*5+i)*.2)});k.ust.rotation.x=.16+Math.sin(u*6+i)*.09});dur(hakem);hakem.g.rotation.y+=dt*1.6;hakem.arms.forEach((a,j)=>{a.rotation.x=-1.9;a.rotation.z=j?.7:-.7});if(l<0&&u<3.4){l=.95;say(u%2<1?pick(K):pick([...S2,hakem]),pick(SOZ),true)}return u>4};mesgul.clear();
const eski=karar;let c;if(magdur==0){c=yield*sor(`<h3>Hakem yanlış mı gördü?</h3><p>${hakem.name} “${goal?(karar?'gol':'gol değil'):(karar?'faul':'faul yok')}” dedi. Takımın itiraz ediyor. Kaptan sensin, ne yapalım?</p>`,['Saygıyla itiraz et','Olsun, karar hakemin','Hava atışı yapalım'])}else c=Math.random()<.45?0:Math.random()<.5?1:2;const kap=kaptan[magdur];
if(c==0){say(kap,'Hakem amca, bir daha düşünür müsün?',true);yield 1.8;if(Math.random()<.6){karar=!karar;say(hakem,'Haklısın evlat, yanlış görmüşüm. Kararı değiştirdim!',true)}else say(hakem,'Kararım karar. Ama maçtan sonra karpuz benden!',true)}
else if(c==1){say(kap,'Olsun, hakem ne derse o. Devam!',true);yield 1.6;say(hakem,'Aferin size, işte mahalle çocuğu böyle olur!',true);yuk(kap,'pas',1)}
else{say(kap,'Hava atışı yapalım, bitsin bu iş.',true);yield 1.6;say(hakem,'Hah, akıllı çocuk! Gelin ortaya.',true);karar=null}yield 2;
const k0=kaptan[0],k1=kaptan[1];[k0,k1].forEach(k=>mesgul.add(k));let w=0;yield dt=>{w+=dt;const a=walk(k0,H.x-.42,H.z+1.5,5,dt),b=walk(k1,H.x+.42,H.z+1.5,5,dt);return a&&b||w>1.8};say(k1,'Barıştık mı?',true);say(k0,'Barıştık!',true);anlat('tatli',{},3);let q=0;yield dt=>{q+=dt;dur(k0);dur(k1);bak(k0,k1.g.position);bak(k1,k0.g.position);for(const k of[k0,k1]){k.arms[1].rotation.x=-1.25+Math.sin(q*9)*.12;k.on[1].rotation.x=-.2}return q>1.7};mesgul.clear()}
else if(Math.random()<.35){say(karar?C:A,'Tamam hakem amca, sen ne dersen o.',true);yield 1.1}
hakemMesgul=false;state='play';
if(karar==null){sutIz=null;kareler.length=0;const a=enYakin(0,0,k=>k.team==0),b=enYakin(0,0,k=>k.team==1);a.g.position.set(-.8,0,0);b.g.position.set(.8,0,0);ball.position.set(0,3.4,0);bv.set(0,0,0);kids.forEach(k=>k.cd=.55);hakem.g.position.set(0,0,-3);note('Hava atışı! Topu kapan alır.',2);return}
if(goal){if(karar){score[t]++;sutIz=sut0;asist=as0;const atan=golOdul(t);golSonrasi(t,atan)}else{sutIz=null;kareler.length=0;const g=kids.find(k=>k.gk&&k.team!=t);ball.position.set(d*11.5,.3,0);bv.set(0,0,0);if(g){g.g.position.set(d*12.2,0,0);eldeTut(g)}}return}
sutIz=null;if(!karar){bv.set(0,0,0);ball.position.set(O.x,.3,O.z);return}ist.faul[1-t]++;if(O.x*d>9&&Math.abs(O.z)<4)return penalti(t,'Ceza sahasında faul! Hakem penaltı noktasını gösterdi.');const k=t==0?me:enYakin(O.x,O.z,q=>q.team==1);k.g.position.set(O.x-d*.5,0,O.z);kids.forEach(q=>{if(q.team!=t&&!q.gk&&q.g.position.distanceTo(O)<2.6)q.g.position.x=Math.max(-13,Math.min(13,O.x+d*3))});topuVer(k);kids.forEach(o=>o.cd=o.team==t?0:1.4)})}
// ── kale önü heyecanı ──
let heyT=0,heyS=0;function heyecan(dt){heyT-=dt;heyS-=dt;if(owner)ist.top[owner.team]+=dt;const o=owner;if(!o)return;const d=o.team?-1:1,x=o.g.position.x*d;if(x>7&&Math.abs(o.g.position.z)<5.5){if(heyT<0){heyT=6;anlat(Math.random()<.55?'yaklas':'yaklas0',{ad:o.name},2.4)}if(heyS<0){heyS=1.5;costurma(.3);burst(900,1.7,.1+Math.max(0,x-7)*.018,'bandpass',.7)}}}
