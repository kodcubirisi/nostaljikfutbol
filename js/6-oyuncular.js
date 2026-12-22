// ── Oyuncular: özellikler, forma, kartlı takım seçimi ──
const OZ=[['hiz','Hız','HIZ'],['sut','Şut','ŞUT'],['pas','Pas','PAS'],['tek','Çalım','ÇLM'],['sav','Savunma','SAV'],['kal','Kaleci','KAL']],OZAD=Object.fromEntries(OZ.map(o=>[o[0],o[1]]));
// ad: [hız, şut, pas, çalım, savunma, kaleci, boy, saç biçimi, saç, ten, lakap]
const KADRO={Cem:[72,74,68,71,62,45,1.03,'kisa',1,1,'Rakip kaptan'],Emre:[84,66,64,76,48,35,.95,'percem',3,0,'Rüzgâr gibi'],Murat:[58,84,57,60,63,42,1.05,'asker',0,2,'Topa çok sert vurur'],Serkan:[63,56,83,68,60,46,.98,'dalgali',2,1,'Oyunu kurar'],Okan:[52,48,58,42,72,84,1.06,'kisa',1,1,'Kalede duvar'],Tolga:[60,52,62,50,85,54,1.04,'percem',2,2,'Adam geçirmez'],Burak:[74,79,54,72,40,33,1,'kivircik',0,2,'Golcü'],Hakan:[66,62,71,64,68,55,1.01,'kisa',4,0,'Her mevkide oynar'],Volkan:[55,58,50,45,66,80,1.05,'asker',1,3,'Uçan kaleci'],Ufuk:[80,55,70,81,45,38,.92,'percem',0,1,'Çalım ustası'],Levent:[57,70,74,58,70,48,1.02,'dalgali',1,0,'Sakin ve akıllı'],Kerem:[77,68,60,66,57,40,.97,'kivircik',2,1,'Hiç yorulmaz'],Sinan:[62,60,66,55,76,60,1.03,'kisa',0,3,'Takımın abisi'],Barış:[69,73,72,70,50,37,.96,'dalgali',3,0,'Sol ayağı sihirli'],Onur:[70,50,59,57,71,70,.99,'percem',4,1,'Kaleye de geçer']};
const BEN='*ben',KAYIT='mm95-ozellik',SINIR=v=>Math.max(35,Math.min(99,v));let havuz={},masa;
{const d=(()=>{try{return JSON.parse(localStorage.getItem(KAYIT))||{}}catch(e){return{}}})();const al=(k,v)=>{const o={};OZ.forEach(([z],i)=>{const s=d[k]&&d[k][z];o[z]=Number.isFinite(s)?SINIR(s):v[i]});havuz[k]=o};for(const k in KADRO)al(k,KADRO[k]);al(BEN,[68,68,68,68,60,48])}
const kaydet=()=>{try{localStorage.setItem(KAYIT,JSON.stringify(havuz))}catch(e){}};
const ozellik=nm=>havuz[nm==names[0]?BEN:nm],genel=o=>Math.round((o.hiz+o.sut+o.pas+o.tek+o.sav)/5),deger=o=>Math.max(genel(o),Math.round(o.kal*.75+(o.hiz+o.pas+o.sav)/12));
// iyi oynadıkça artar, kötü oynadıkça düşer
function yuk(k,z,n){if(!k||!k.o||Math.abs(n)==1&&z!='sut'&&z!='hiz'&&Math.random()<(z=='sav'&&n>0?.72:.5))return;const f0=k.fark[z]||0;if(Math.abs(f0+n)>12)return;const v=k.o[z];if(n>0&&v>=88&&Math.random()<.5)return;const y=SINIR(v+n);if(y==v)return;k.o[z]=y;k.fark[z]=(k.fark[z]||0)+y-v;kaydet();
const d=document.createElement('div');d.className='art '+(n>0?'iyi':'kotu');d.textContent=(n>0?'▲ +':'▼ −')+Math.abs(y-v)+' '+OZAD[z];document.body.append(d);bubs.push({d,p:k,t:1.6,yuk:2.75+.35*bubs.filter(b=>b.p==k&&b.yuk).length})}
const isim=nm=>String(nm).replace(/[<>&"]/g,'');
function kart(nm,o,fark,alt){const L=KADRO[nm]||[];return `<div class="kart-ust"><b class="puan">${deger(o)}</b><span><strong>${isim(nm)}</strong><small>${alt||L[10]||'Kaptan'}</small></span></div>`+OZ.map(([z,ad])=>{const f=fark&&fark[z]||0;return `<div class="oz"><span>${ad}</span><i><u style="width:${o[z]}%;background:${o[z]>=75?'#2f9e5b':o[z]>=58?'#d99a22':'#c9503f'}"></u></i><b>${o[z]}${f?`<em class="${f>0?'iyi':'kotu'}">${f>0?'+':'−'}${Math.abs(f)}</em>`:''}</b></div>`}).join('')}
// kartlardan oyuncu seçtirir
function kartSec(html,adlar,sec,ek=[],iyi){const p=$('panel');ask(html,ek);p.classList.add('genis');const d=document.createElement('div');d.className='kartlar';for(const nm of adlar){const b=document.createElement('button');b.className='kart';b.innerHTML=kart(nm,ozellik(nm))+(iyi==nm?'<span class="oneri">En iyisi</span>':'');b.onclick=()=>{p.hidden=true;p.classList.remove('genis');sec(nm)};d.append(b)}p.insertBefore(d,p.lastChild);p.scrollTop=0}

const karistir=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const names=['Sen'];let kids=[],teams,pool,size,me,digerleri=[],kaleciAd=[];
ask('<h2>Mahalle Maçı<br>’95</h2><p style="color:#a36a36;font-weight:900;letter-spacing:2px;font-size:10px">SOKAKLAR BİZİMDİ • TOP BİZİMDİ</p><p><input id="nm" maxlength="14" placeholder="Sahadaki adın ne?"></p><p style="background:#fff9e9;border:1px solid #e8d8b7;border-radius:14px;padding:13px 15px;text-align:left"><b style="color:#a9362a">⚽ Nasıl oynanır?</b><br>Gitmek istediğin yere dokun, çift dokununca depar atarsın. WASD, ok tuşları veya sol alttaki kumanda da olur. <b>X</b> pas, <b>Boşluk</b> şut: top baktığın yöne gider, basılı tutarsan sertleşir, havadaki topa kafa vurur. <b>C</b> top sendeyken çalım, değilken kayarak top kapma.<br><b style="color:#a9362a">📈 Özellikler</b><br>Gol, isabetli pas, top kapma ve kurtarış özelliği artırır. Kaçan şut ve top kaybı düşürür. Gelişim sonraki maça taşınır.</p><p style="font-weight:900;color:#354b40">Takımlar kaçar kişi olsun?</p>',[3,4,5].map(n=>[`${n}’e ${n}`,()=>draft(n)]));{const v=document.createElement('p');v.className='surum';v.textContent='Sürüm 4';$('panel').append(v)}
const teams0=()=>isim($('nm').value).trim()||'Kaptan';
function draft(n){names[0]=teams0();const AC=window.AudioContext||window.webkitAudioContext;ac=new AC();noise(300,.04);rainGain=noise(2500,0);size=n;const cem=names[0]=='Cem'?'Hakan':'Cem';teams=[[names[0]],[cem]];
const tum=karistir(Object.keys(KADRO).filter(k=>k!=names[0]&&k!=cem)),m=2*n;pool=tum.slice(0,m);if(!pool.some(k=>KADRO[k][5]>=70))pool[0]=tum.find(k=>KADRO[k][5]>=70);digerleri=tum.filter(k=>!pool.includes(k));
ask('<h3>Formanı seç</h3><p>Rakip takım farklı bir forma giyecek.</p>',FORMA.map((f,i)=>[f.ad,()=>{kit=[i,pick([0,1,2,3].filter(j=>j!=i))];kuralSec(choose)}]))}
const FORMA=[{ad:'Siyah Beyaz',a:'#151515',b:'#f4f4f4',s:'#151515'},{ad:'Sarı Kırmızı',a:'#f7b500',b:'#b3121f',s:'#f4f4f4'},{ad:'Sarı Lacivert',a:'#ffd800',b:'#0b1f5c',s:'#0b1f5c'},{ad:'Kırmızı Beyaz',a:'#d3121f',b:'#f4f4f4',s:'#f4f4f4'}];
let kit=[3,0],owner=null,recv=null,calma=0;
const AD=t=>FORMA[kit[t]].ad,lin=linr,ort=t=>Math.round(t.reduce((s,n)=>s+deger(ozellik(n)),0)/t.length);
const enIyi=l=>[...l].sort((a,b)=>deger(ozellik(b))-deger(ozellik(a)))[0];
function choose(){if(teams[0].length>=size&&teams[1].length>=size)return kaleciSec();
kartSec(`<h3>Kaptan sensin, oyuncunu seç</h3><p class="kadro"><b>${AD(0)}</b> (${teams[0].length}/${size}, güç ${ort(teams[0])}): ${teams[0].map(isim).join(', ')}<br><b>${AD(1)}</b> (${teams[1].length}/${size}, güç ${ort(teams[1])}): ${teams[1].join(', ')}</p>`,pool,nm=>{pool.splice(pool.indexOf(nm),1);teams[0].push(nm);
const kalan=[...pool].sort((a,b)=>deger(ozellik(b))-deger(ozellik(a))),c=kalan[Math.random()<.65?0:Math.min(kalan.length-1,1+(Math.random()*2|0))];pool.splice(pool.indexOf(c),1);teams[1].push(c);note(`${teams[1][0]} de ${c} adlı oyuncuyu aldı.`);choose()})}
function kaleciSec(){const ad=t=>teams[t].slice(1).sort((a,b)=>ozellik(b).kal-ozellik(a).kal);kaleciAd[1]=ad(1)[0];digerleri=karistir([...pool,...digerleri]);
kartSec('<h3>Kaleye kim geçsin?</h3><p>Kaleci özelliği yüksek olan daha çok kurtarır.</p>',ad(0),nm=>{kaleciAd[0]=nm;start()},[],ad(0)[0])}

// forma, numara ve saç tuvale çizilir
function giydir(k){const f=FORMA[kit[k.team]],c1=k.gk?(k.team?'#8e5bd1':'#2fbf71'):f.a,c2=k.gk?'#1f2a30':f.b;
const t=tex(1024,512,g=>{if(k.gk){g.fillStyle=c1;g.fillRect(0,0,1024,512);g.fillStyle=c2;g.fillRect(0,150,1024,34);g.fillStyle='#fff';g.fillRect(0,184,1024,8)}else for(let i=0;i<16;i++){g.fillStyle=(i+1>>1)%2?f.b:f.a;g.fillRect(i*64,0,65,512)}
for(let i=0;i<26;i++){const x=R(0,1024),q=g.createLinearGradient(x-22,0,x+22,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.5,'rgba(0,0,0,.13)');q.addColorStop(1,'rgba(255,255,255,.08)');g.fillStyle=q;g.fillRect(x-22,R(60,280),44,R(120,300))}
if(k.old)for(let i=0;i<5;i++){const x=R(0,1024),y=R(240,450),q=g.createRadialGradient(x,y,0,x,y,46);q.addColorStop(0,'rgba(96,74,48,.5)');q.addColorStop(1,'rgba(96,74,48,0)');g.fillStyle=q;g.fillRect(x-46,y-46,92,92)}
g.textAlign='center';g.lineJoin='round';g.strokeStyle='#111';g.fillStyle='#fff';g.font='900 210px "Trebuchet MS",sans-serif';g.lineWidth=24;g.strokeText(k.no,512,350);g.fillText(k.no,512,350);g.font='900 40px "Trebuchet MS",sans-serif';g.lineWidth=9;const ad=k.name.toLocaleUpperCase('tr');g.strokeText(ad,512,140,210);g.fillText(ad,512,140,210);
g.font='900 76px "Trebuchet MS",sans-serif';g.lineWidth=11;g.strokeText(k.no,62,220);g.fillText(k.no,62,220)});
t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(k.mats.govde.map)k.mats.govde.map.dispose();k.mats.govde.map=t;k.mats.govde.color.set(0xffffff);k.mats.govde.needsUpdate=true;k.base=k.mats.govde.color.clone();
k.mats.kol.color.copy(lin(k.gk?c1:f.b));k.mats.sort.color.copy(lin(k.gk?'#1f2a30':f.s));k.mats.corap.color.copy(lin(c1));k.eldiven.forEach(e=>e.visible=k.gk)}
let formaNo=2;
function cocukYap(nm,x,z){const L=KADRO[nm]||[0,0,0,0,0,0,1,'kisa',1,1],old=Math.random()<.4;const k=person(pick(['#c9563f','#4f7fae','#d9a63c','#6f9a5c','#8a6fa8']),pick(['#34465c','#5a4632','#2c3a33']),x,z,1.12,{cocuk:true,old,boy:L[6],sacTip:L[7],sac:SAC[L[8]],ten:TEN[L[9]],cil:L[8]>=3});
return Object.assign(k,{name:nm,o:ozellik(nm),fark:{},gol:0,cd:0,old,torn:false,gk:false,no:nm==names[0]?10:0})}
function takimaKat(k,t){k.team=t;if(!k.no){do formaNo++;while(formaNo==10);k.no=formaNo}kids.push(k);roller(t)}
// kaleci 1 numara; kadro değişince mevkiler yeniden dağıtılır
function roller(t){const L=kids.filter(k=>k.team==t);if(!L.length)return;let kal=L.find(k=>k.gk);if(!kal&&L.length>1&&state!='wait'){kal=L.filter(k=>k!=me&&k!=kaptan[t]).sort((a,b)=>b.o.kal-a.o.kal)[0]||L.find(k=>k!=me);kal.gk=true;note(`${kal.name} kaleye geçti.`)}
const s=[...L.filter(k=>k==kaptan[t]),...L.filter(k=>k!=kaptan[t]&&!k.gk),...L.filter(k=>k.gk&&k!=kaptan[t])];s.forEach((k,i)=>{k.i=i;k.n=s.length;giydir(k)})}
const kaptan=[];
// pas yolunda rakip var mı
const yolAcik=(k,m)=>{const A=k.g.position,B=m.g.position,x=B.x-A.x,z=B.z-A.z,L=x*x+z*z||1;return !kids.some(o=>{if(o.team==k.team||o.down>0)return false;const u=((o.g.position.x-A.x)*x+(o.g.position.z-A.z)*z)/L;return u>.08&&u<1.05&&Math.hypot(A.x+x*u-o.g.position.x,A.z+z*u-o.g.position.z)<1.1})};
const yakin=(k,t)=>Math.min(99,...kids.filter(o=>o.team!=t&&!(o.down>0)).map(o=>o.g.position.distanceTo(k.g.position)));
function hedef(k){const d=k.team?-1:1,r=k.g.rotation.y;let en,puan=-1e9;for(const m of kids){if(m==k||m.team!=k.team||m.down>0)continue;const P=m.g.position,dx=P.x-k.g.position.x,dz=P.z-k.g.position.z,L=Math.hypot(dx,dz)||1;
let s=dx*d*.7+Math.min(4,yakin(m,k.team))-L*.1-(m.gk?8:0)+(k==me?(dx*Math.sin(r)+dz*Math.cos(r))/L*5:m==me?6:0)-(yolAcik(k,m)?0:5);if(s>puan){puan=s;en=m}}return en}
let pasIz=null,asist=null,sutIz=null;
function pas(k,m){if(!m)return;const P=m.g.position,B=ball.position,on=m==me&&!moving?0:1.4,hata=(1-k.o.pas/100)*(m==me?1.6:2.6),tx=Math.max(-12.5,Math.min(12.5,P.x+Math.sin(m.g.rotation.y)*on+R(-hata,hata))),tz=Math.max(-6.5,Math.min(6.5,P.z+Math.cos(m.g.rotation.y)*on+R(-hata,hata)));
const dx=tx-B.x,dz=tz-B.z,L=Math.hypot(dx,dz)||1,uzun=L>7,vy=uzun?Math.min(6.5,3+L*.2):0,v=uzun?L*.8/(1-Math.exp(-.8*2*vy/14)):L*.8+2.5;
bv.set(dx/L*v,vy,dz/L*v);owner=null;recv=m;k.cd=.7;k.vur=.32;lastTeam=k.team;pasIz={k,t:clock};sutIz=null;tone(150,.12,'sine',.25,50);burst(1800,.06,.2);if(m==me&&Math.random()<.4)say(k,pick(['Al kaptan!','Sende!',names[0]+', al!']),true);else if(uzun)say(k,'Uzun top!',true)}
// topu alan oyuncuya göre pasın sonucu
function topAlindi(k){if(pasIz){if(k.team==pasIz.k.team){if(k!=pasIz.k){yuk(pasIz.k,'pas',1);asist=pasIz.k}}else{yuk(pasIz.k,'pas',-1);if(!k.gk)yuk(k,'sav',1);asist=null}}else if(asist&&asist.team!=k.team)asist=null;pasIz=null;if(sutIz&&!k.gk)sutIz=null}
function golOdul(t){const s=sutIz&&sutIz.k.team==t?sutIz.k:null;if(s){s.gol++;yuk(s,'sut',3);yuk(s,'tek',1);if(asist&&asist!=s&&asist.team==t)yuk(asist,'pas',2)}const kal=kids.find(k=>k.gk&&k.team!=t);if(kal)yuk(kal,'kal',-2);kids.filter(k=>k.team!=t&&!k.gk).forEach(k=>yuk(k,'sav',-1));sutIz=pasIz=asist=null;return s}
// maç içi oyuncu listesi
function liste(){if(state!='play'||!$('panel').hidden)return;const p=$('panel'),ek=[['Devam',()=>p.classList.remove('genis')]];if(oyuncuAlinir())ek.push(['Kenardan oyuncu al',()=>{p.classList.remove('genis');kararVer(true)}]);ask('<h3>Oyuncular</h3>',ek);p.classList.add('genis');
const h=document.createElement('div');h.innerHTML=[0,1].map(t=>`<h4>${AD(t)} (${kids.filter(k=>k.team==t).length} kişi)</h4><div class="kartlar">${kids.filter(k=>k.team==t).map(k=>`<div class="kart">${kart(k.name,k.o,k.fark,(k.gk?'Kaleci':'No '+k.no)+(k.gol?', '+k.gol+' gol':''))}</div>`).join('')}</div>`).join('')+(yedek.length?`<h4>Kenarda bekleyen: ${yedek.map(k=>k.name).join(', ')}</h4>`:'');p.insertBefore(h,p.lastChild);p.scrollTop=0}
