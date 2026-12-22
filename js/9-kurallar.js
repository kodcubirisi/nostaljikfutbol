// ── Mahalle kuralları, sahneler (korner, penaltı, cam, kaçan top, küsme), yeni hareketler, hayvanlar ──
const KURAL={korner:['Üç korner bir penaltı','Üçüncü kornerini kazanan takım penaltı atar.'],atan:['Atan kaleye geçer','Golü atan kendi kalesine geçer. Kaptanlar hariç.'],on:['Beşte devre, onda biter','5 golde mola verilir, 10 golü bulan kazanır.'],pen:['Berabere biterse penaltı','Beşer atış, eşitlik sürerse seri penaltı.'],olay:['Mahalle olayları','Cam kırılır, top kaçar, sahibi küser, kedi köpek girer.']};
let kural={korner:true,atan:false,on:false,pen:true,olay:true};try{const k=JSON.parse(localStorage.getItem('mm95-kural'));for(const z in kural)if(k&&typeof k[z]=='boolean')kural[z]=k[z]}catch(e){}
function kuralSec(devam){ask('<h3>Mahalle kuralları</h3>',[['Tamam, takımı kuralım',()=>{try{localStorage.setItem('mm95-kural',JSON.stringify(kural))}catch(e){}if(spiker.mod=='ahenk')spAc();devam()}]]);const p=$('panel'),d=document.createElement('div');d.className='kurallar';
for(const z in KURAL){const l=document.createElement('label');l.innerHTML=`<input type="checkbox"><span><b>${KURAL[z][0]}</b><small>${KURAL[z][1]}</small></span>`;const i=l.firstChild;i.checked=kural[z];i.onchange=()=>kural[z]=i.checked;d.append(l)}
const s=document.createElement('div');s.className='sp-kutu';s.innerHTML='<b>📢 Mahalle spikeri</b>';s.append(spSecici());const m=document.createElement('small');m.id='spdurum';s.append(m);p.insertBefore(d,p.lastChild);p.insertBefore(s,p.lastChild);spDurum()}

// ── sahne yürütücü: adım adım anlatılan olaylar. yield sayı = bekle, yield işlev = true dönene dek ──
let sahne=null,ozelKam=null,tutan=null,kapan=null,topRenk=0xf2f2f2,basildi=false,tutSec=null,penSonuc='',penGalip=0,devreOldu=false,topSahibi=null,olayCd=22,kornerCd=0,kusT=R(75,130),gezenT=R(28,50),gezen=null;const korn=[0,0],mesgul=new Set();
function sahneBaslat(f){if(state!='play')return false;state='sahne';owner=recv=null;if(kapan&&kapan.elde)kapan=null;pasIz=asist=null;guc=-1;bv.set(0,0,0);mark.visible=false;tgt=null;mesgul.clear();for(const k of kids){k.kay=k.cal=k.sersem=k.dalis=k.ucT=0;if(k.down>0&&!(hurt&&hurt.k==k&&!hurt.done))stand(k);k.g.position.y=0;k.g.rotation.x=k.g.rotation.z=0}if(gezen)gezenBitir();sahne={g:f(),b:0};return true}
function sahneAdim(dt){const s=sahne;if(!s)return;owner=null;for(const k of kids)if(!mesgul.has(k)&&!(k.down>0)){dur(k);k.g.rotation.y=Math.atan2(ball.position.x-k.g.position.x,ball.position.z-k.g.position.z)}
if(typeof s.b=='function'){if(!s.b(dt))return}else if((s.b-=dt)>0)return;const r=s.g.next();if(r.done){if(sahne!==s)return;sahne=null;tutan=null;ozelKam=null;ball.visible=true;$('pen').hidden=true;nisan.visible=false;if(state=='sahne'){state='play';for(const k of kids)k.cd=Math.max(k.cd,.3)}}else s.b=r.value;
if(tutan){const r=tutan.g.rotation.y,P=tutan.g.position;ball.position.set(P.x+Math.sin(r)*.42,1.15,P.z+Math.cos(r)*.42);tutan.arms.forEach((a,i)=>{a.rotation.x=-.75;a.rotation.z=i?-.25:.25});tutan.on.forEach(a=>a.rotation.x=-.9)}}
function*sor(html,b){let c=-1;ask(html,b.map((t,i)=>[t,()=>{c=i}]));yield()=>c>=0;return c}
const topUc=(x,y,z,sure,h)=>{const a=ball.position.clone();let t=0;return dt=>{t+=dt;const u=Math.min(1,t/sure);ball.position.set(a.x+(x-a.x)*u,a.y+(y-a.y)*u+Math.sin(u*Math.PI)*h,a.z+(z-a.z)*u);ball.rotation.x+=dt*9;return u>=1}};
// [çocuk, x, z] listesindeki herkes yerine koşar
const yuru=(L,hiz,enCok=6)=>{let t=0;L.forEach(l=>mesgul.add(l[0]));return dt=>{t+=dt;let hepsi=true;for(const[k,x,z]of L)if(!walk(k,x,z,hiz,dt))hepsi=false;if(hepsi||t>enCok){L.forEach(l=>mesgul.delete(l[0]));return true}return false}};
const yurur=(p,x,z,hiz)=>dt=>walk(p,x,z,hiz,dt);
const enYakin=(x,z,f)=>kids.filter(k=>!k.gk&&!(k.down>0)&&(!f||f(k))).sort((a,b)=>Math.hypot(a.g.position.x-x,a.g.position.z-z)-Math.hypot(b.g.position.x-x,b.g.position.z-z))[0];
function topuVer(k){const r=k.g.rotation.y;ball.position.set(k.g.position.x+Math.sin(r)*.5,.3,k.g.position.z+Math.cos(r)*.5);kids.forEach(o=>o.cd=o.team==k.team?0:1.4);owner=k;lastTeam=k.team;k.tutma=0}

// ── gol sonrası, devre, maç sonu ──
function golSonrasi(t,atan){costurma(1);seyDegis(true);const F=kareler.splice(0),G2=sonGol.yeni?{...sonGol}:null;sonGol.yeni=false;const kutla=atan||kids.find(k=>k.team==t&&!k.gk);if(!G2||state!='play')return golSonu(t,atan);if(atan)anlat('gol',{ad:atan.name},3);else anlat('gol0',{},3);basildi=false;const B=ball.position,d=t?-1:1;bv.set(0,0,0);
sahneBaslat(function*(){B.x=d*13.8;B.y=.3;yield*sevinc(kutla,t);if(ayar.tekrar=='hep'||ayar.tekrar=='bazen'&&Math.random()<(G2.kafa||G2.yet||G2.g>.75?.6:.28))yield*tekrar(F,t,G2);ozelKam=null;mesgul.clear();state='play';golSonu(t,atan,true)})}
function golSonu(t,atan,soylendi){if(!soylendi){if(atan)anlat('gol',{ad:atan.name},3);else anlat('gol0',{},3)}const a=score[0],b=score[1];setTimeout(()=>{if(state!='end')anlat('skor',{a:sayi(a),b:sayi(b)},3)},3300);
if(kural.on&&score[t]>=10){kickoff();note('10 gol oldu, maç bitti!',4);return bitir()}
if(kural.atan&&atan&&!kaptan.includes(atan)&&!atan.gk){const e=kids.find(k=>k.team==t&&k.gk);if(e)e.gk=false;atan.gk=true;roller(t);note(`Atan kaleye! ${atan.name} kaleye geçti.`,4)}
kickoff();if(kural.on&&!devreOldu&&score[t]>=5){devreOldu=true;gazoz();note(`Beşte devre! Skor ${a} - ${b}`,6);anlat('devre',{},3)}else if(Math.random()<.2)gazoz()}
function bitir(){if(score[0]==score[1]&&kural.pen){ball.position.set(0,.3,0);sahneBaslat(seriPenalti)}else end()}

// ── penaltı ──
const nisan=new THREE.Group();{const m=new THREE.MeshBasicMaterial({color:0xffe14d,side:THREE.DoubleSide,transparent:true,opacity:.95,depthTest:false});for(const[a,b]of[[.3,.4],[0,.08]]){const r=new THREE.Mesh(new THREE.RingGeometry(a,b,28),m);r.rotation.y=Math.PI/2;r.renderOrder=5;nisan.add(r)}nisan.visible=false;scene.add(nisan)}
$('pen').querySelectorAll('button').forEach(b=>b.onclick=()=>tutSec=+b.dataset.y);
function*penaltiAt(k,kal,d){ozelKam=dikMi?{p:new V(-d*1.5,4.2,.6),l:new V(d*10.5,.2,0)}:{p:new V(d*1.6,3,1.9),l:new V(d*12.2,.7,0)};basildi=false;tutSec=null;for(const q of kids){stand(q);mesgul.add(q)}
kids.filter(q=>q!=k&&q!=kal).forEach((q,i)=>{q.g.position.set(d*(-1-(i%2)),0,(i-kids.length/2)*1.3);q.g.rotation.y=d*Math.PI/2});
ball.position.set(d*6.6,.3,0);k.g.position.set(d*5,0,-.45);k.g.rotation.y=d*Math.PI/2;kal.g.position.set(d*12.5,0,0);kal.g.rotation.y=-d*Math.PI/2;let t=0,hz,gz;const bekle=dt=>{dur(k);dur(kal);kal.arms.forEach((m,i)=>{m.rotation.x=-.8;m.rotation.z=i?.8:-.8});t+=dt};
if(k.team==0){note(`${k.name} atıyor. Nişan istediğin yere gelince Şut’a bas!`,9);nisan.visible=true;let z=0;yield dt=>{bekle(dt);z=Math.sin(t*2.3)*2.15;nisan.position.set(d*12.9,.75,z);return basildi&&t>.4||t>9};nisan.visible=false;const h=(1-k.o.sut/100)*.9;hz=z+R(-h,h);gz=Math.random()<.45?Math.sign(hz)*1.25:pick([-1.25,0,1.25])}
else{note(`${k.name} atıyor. Kalecin ${kal.name} nereye atlasın?`,7);$('pen').hidden=false;yield dt=>{bekle(dt);return tutSec!==null||t>6};$('pen').hidden=true;const yon=tutSec===null?pick([-1,0,1]):tutSec;gz=yon*d*1.25;const h=(1-k.o.sut/100)*1.5;hz=pick([-1.35,0,1.35])+R(-h,h)}
yield yurur(k,d*6.1,-.2,4.5);k.vur=.32;yield .12;tone(150,.14,'sine',.3,45);burst(1800,.07,.25);const tuttu=Math.abs(hz-gz)<.8&&Math.random()<.42+kal.o.kal/200,gol=!tuttu&&Math.abs(hz)<1.8;
if(gz){kaleciUc(kal,Math.sign(gz),-d,1)}const uc=topUc(tuttu?d*12.1:d*14,Math.abs(hz)<1.8?R(.4,1):.9,hz,.42,.25);yield dt=>{kal.g.position.z+=(gz*.42-kal.g.position.z)*Math.min(1,dt*9);return uc(dt)};
ist.sut[k.team]++;if(Math.abs(hz)<1.8)ist.isabet[k.team]++;if(tuttu)kurtarisYaz(kal);if(gol){k.gol++;if(!seride)golYaz(k.team,k,null,true);yuk(k,'sut',2);yuk(kal,'kal',-1);say(k,'Gooool!',true);burst(1200,1.8,.3,'bandpass',.4);anlat('pengol',{},3)}else{yuk(k,'sut',-1);if(tuttu){yuk(kal,'kal',2);say(kal,'Tuttum!',true)}else say(k,'Ah be, kaçtı!',true);anlat('penkac',{},3)}
note(gol?'GOL!':tuttu?`${kal.name} kurtardı!`:'Dışarı!',2.5);yield tuttu?topUc(d*9,.3,hz*1.8,.5,.4):.3;yield 1.3;return gol}
function penalti(t,neden){sahneBaslat(function*(){note(neden,3);anlat('penalti',{},3);yield 1.6;const d=t?-1:1,k=t?enYakin(0,0,q=>q.team==1)||kaptan[1]:me,kal=kids.find(q=>q.gk&&q.team!=t),gol=yield*penaltiAt(k,kal,d);ozelKam=null;mesgul.clear();if(gol){score[t]++;state='play';sutIz=null;golSonrasi(t,null)}else{kickoff();state='sahne';topuVer(kids.find(q=>q.team!=t&&!q.gk))}})}
let seride=false;
function*seriPenalti(){seride=true;note('Berabere! Penaltılara geçiyoruz.',3);anlat('seri',{},3);yield 3;const L=[0,1].map(t=>[kaptan[t],...kids.filter(k=>k.team==t&&k!=kaptan[t]&&!k.gk),...kids.filter(k=>k.team==t&&k.gk)]),s=[0,0],iz=[[],[]],pano=()=>{$('pendurum').hidden=false;$('pendurum').innerHTML=[0,1].map(t=>`<div><b>${AD(t)}</b> ${iz[t].map(g=>g?'🟢':'🔴').join('')||'–'} <b>${s[t]}</b></div>`).join('')};
bitis:for(let i=0;i<20;i++)for(const t of[0,1]){pano();const kal=kids.find(q=>q.gk&&q.team!=t),g=yield*penaltiAt(L[t][i%L[t].length],kal,1);iz[t].push(g);if(g)s[t]++;pano();const k0=Math.max(0,5-iz[0].length),k1=Math.max(0,5-iz[1].length);if(i<5?s[0]>s[1]+k1||s[1]>s[0]+k0:t==1&&s[0]!=s[1])break bitis;if(i==4&&t==1&&s[0]!=s[1])break bitis}
const g=s[0]==s[1]?pick([0,1]):s[0]>s[1]?0:1;if(s[0]==s[1])s[g]++;penGalip=g;penSonuc=` Penaltılarda ${AD(g)} ${s[g]} - ${s[1-g]} kazandı.`;yield 1;$('pendurum').hidden=true;ozelKam=null;mesgul.clear();end()}

// ── korner ──
function korner(t){if(state!='play')return;kornerCd=9;korn[t]++;ist.korner[t]++;const d=t?-1:1,n=korn[t];if(kural.korner&&n>=3){korn[t]=0;return penalti(t,`Üç korner bir penaltı! ${AD(t)} atacak.`)}
const yz=ball.position.z>=0?1:-1;sahneBaslat(function*(){anlat('korner');note(`Korner: ${AD(t)}`+(kural.korner?` (${n}/3)`:'')+(t==0?' • Top gelirken Şut’a bas, kafayı vur!':''),5);ball.position.set(d*12.8,.3,yz*6.7);
const hu=kids.filter(k=>k.team==t&&!k.gk&&!(k.down>0)),sa=kids.filter(k=>k.team!=t&&!k.gk&&!(k.down>0)),atan=hu.find(k=>k!=me)||hu[0]||kids.find(k=>k.team==t),h=(t==0&&hu.includes(me)&&atan!=me)?me:pick(hu.filter(k=>k!=atan))||atan;
const Y=[[atan,d*13.5,yz*7.2]];let i=0;for(const k of hu)if(k!=atan)Y.push(k==h?[k,d*10,-yz*.4]:[k,d*(8.4-i),yz*(2.6-i++*1.9)]);i=0;for(const k of sa)Y.push([k,d*(10.9-i*.9),yz*(1.2-i++*1.7)]);for(const k of kids)if(k.gk)Y.push([k,(k.team?1:-1)*12.3,k.team!=t?yz*.4:0]);
yield yuru(Y,5.2,3.6);atan.g.rotation.y=Math.atan2(-d,-yz);mesgul.add(atan);basildi=false;atan.vur=.32;tone(150,.12,'sine',.25,50);yield .1;const H=h.g.position;lastTeam=t;yield topUc(H.x+d*.25,1.95,H.z,1.25,2.2);mesgul.clear();
state='play';const vur=h==me?basildi:Math.random()<.6;if(h!=atan&&vur)kafa(h,true);else{bv.set(-d*1.5,0,0);h.cd=0;for(const k of sa)k.cd=.5}})}

// ── dışarı çıkan top: korner mi, olay mı ──
function disari(){const B=ball.position,sav=B.x>0?1:0,v=bv.length();if(disOlay(v))return true;if(lastTeam==sav&&kornerCd<=0){korner(1-sav);return true}return false}
const olaySirasi=karistir(['cay','cam','kac']);
function disOlay(v){if(!kural.olay||olayCd>0||state!='play'||Math.random()>.55)return false;for(let i=0;i<3;i++){const o=olaySirasi.shift();olaySirasi.push(o);if(o=='cam'&&v<=7)continue;if(o=='cam'?camKir():o=='cay'?cayDevir():topKac())return true}return false}
const camlar=()=>wins.filter(w=>(w.okul?sahaSu=='okul':w.parent===scene&&w.visible)&&!w.kirik&&w.position.y<5.4&&w.position.z>-11.2&&Math.abs(w.position.x)<22),kiriklar=[];
function camKir(){const w=camlar().sort((a,b)=>Math.abs(a.position.x-ball.position.x)-Math.abs(b.position.x-ball.position.x))[0];if(!w)return false;olayCd=R(40,65);const suclu=sutIz?sutIz.k:kids.find(k=>k.team==lastTeam&&!k.gk)||me,W=w.position;
return sahneBaslat(function*(){sutIz=null;yield topUc(W.x,W.y,W.z+.1,.6,1.2);w.kirik=true;w.material=new THREE.MeshStandardMaterial({color:0x07090c,roughness:1});ball.visible=false;burst(5200,.5,.55,'highpass');burst(2600,.3,.4,'bandpass');for(let i=0;i<9;i++)setTimeout(()=>tone(R(2200,5200),.09,'triangle',.05),i*45);
const cg=new THREE.MeshStandardMaterial({color:0xbfe2ee,side:THREE.DoubleSide,roughness:.1,transparent:true,opacity:.85});for(let i=0;i<26;i++){const g=new THREE.BufferGeometry(),q=()=>R(-.17,.17);g.setAttribute('position',new THREE.Float32BufferAttribute([q(),q(),0,q(),q(),0,q(),q(),q()],3));g.computeVertexNormals();const m=new THREE.Mesh(g,cg);m.position.set(W.x+R(-.6,.6),W.y+R(-.6,.6),W.z+.15);m.v=new V(R(-1.4,1.4),R(0,2.6),R(1,3.4));scene.add(m);kiriklar.push(m)}
for(const[x,y,r]of[[-.45,.5,.5],[.5,-.45,2.4],[.45,.55,1.2],[-.5,-.5,4]]){const c=new THREE.Mesh(new THREE.CircleGeometry(.24,3),cg);c.position.set(W.x+x,W.y+y,W.z+.07);c.rotation.z=r;scene.add(c)}
anlat('cam',{},3);const ev=balc.slice().sort((a,b)=>Math.abs(a.g.position.x-W.x)-Math.abs(b.g.position.x-W.x))[0];yield 1;say(ev,'Kim kırdı o camı?!',true);for(const k of kids)k.arms.forEach((a,i)=>a.rotation.x=-2.4);yield 1.8;
const c=yield*sor(`<h3>Cam kırıldı!</h3><p>Top ${suclu.name} adlı oyuncudan çıktı. Ev sahibi balkonda sizi bekliyor.</p>`,['Özür dile, harçlıklardan öderiz','Kaçııın!','“Cem yaptı!” de']);let bize=true;
if(c==0){say(me,'Özür dileriz teyze, camı biz öderiz!',true);yield 1.8;say(ev,'Aferin, dürüst çocuksunuz. Alın topunuzu.',true);yield 1}
else if(c==1){say(me,'Kaçııın!',true);yield yuru(kids.map((k,i)=>[k,(i%2?1:-1)*R(12,15),R(3,7.5)]),6.4,3.2);say(ev,'Hepinizi tanıyorum! Annelerinize söyleyeceğim!',true);yield 1.8;bize=false}
else if(Math.random()<.5){say(ev,'Vay '+kaptan[1].name+' vay! Annenle konuşacağım!',true);yield 1.8;say(kaptan[1],'Ben yapmadım ki!',true);yield 1}
else{say(ev,'Yalan söyleme, gördüm seni!',true);yield 1.8;say(me,'Özür dilerim teyze…',true);yield 1;bize=false}
ball.position.set(W.x,W.y,W.z+.4);ball.visible=true;const k=enYakin(W.x,0,q=>q.team==(bize?0:1));yield topUc(k.g.position.x,.3,k.g.position.z+.3,.8,1.5);note(bize?'Top sizde, devam!':'Top rakipte, devam!',2.5);state='play';topuVer(k)})}

// ── topun denize ya da huysuz komşunun bahçesine kaçması ──
const pharm0=person(0xffffff,0x33475b,17,-9.6,1,{kadin:true});
const huysuz=person(0x7a6a55,0x3a3a3a,-19.3,-2.4,1,{sac:'#c9c6bf',sacTip:'asker',biyik:true});huysuz.g.rotation.y=1.2;
{const F=0x8a5f38;for(let x=-21.6;x<=-16.6;x+=.5){for(const z of[-4.9,-.4])box(.14,.8,.06,F,x,.4,z)}for(let z=-4.9;z<=-.4;z+=.5)for(const x of[-21.6,-16.6])if(!(x>-17&&Math.abs(z+2.6)<.6))box(.06,.8,.14,F,x,.4,z);for(const z of[-4.9,-.4])box(5,.07,.05,F,-19.1,.6,z);box(.05,.07,4.5,F,-21.6,.6,-2.65);
box(4.9,.06,4.4,0x6b8f45,-19.1,.03,-2.65);for(const z of[-4.1,-3.4,-1.2])box(4,.1,.4,0x5a3d26,-19.1,.06,z);for(let i=0;i<8;i++){ball3(.16,0x7fb55a,-20.8+i*.48,.2,-4.1).scale.y=.75;ball3(.1,pick([0xd8362f,0xf3c33c,0xe86aa0,0xffffff]),-20.8+i*.48,.36,-3.4);box(.03,.3,.03,0x3f7a3a,-20.8+i*.48,.2,-3.4);ball3(.09,0xd8362f,-20.8+i*.48,.3,-1.2);ball3(.15,0x4f8a3c,-20.8+i*.48,.2,-1.2)}}
function topKac(){olayCd=R(40,65);return Math.random()<(sahaSu=='sahil'?.85:.5)?denizeKac():bahceyeKac()}
function denizeKac(){return sahneBaslat(function*(){sutIz=null;yield topUc(0,.6,-9,.5,1.6);yield topUc(R(-.8,.8),-.42,-20.5,.8,2.6);burst(900,.6,.35,'lowpass',.02);anlat('deniz',{},3);note('Top denize kaçtı!',4);const k=enYakin(0,-7,q=>q!=me)||me;let t=0;const yuz=f=>dt=>{t+=dt;ball.position.y=-.42+Math.sin(t*3)*.07;return f(dt)};yield yuz(yuru([],1,.8));say(k,'Ben alırım, bekleyin!',true);
mesgul.add(k);yield yuz(yurur(k,-.4,-8.4,6));yield yuz(yurur(k,-2.4,-15,6));yield yuz(yurur(k,-2.3,-21,6));k.g.rotation.y=Math.atan2(ball.position.x-k.g.position.x,ball.position.z-k.g.position.z);k.ust.rotation.x=1;k.arms.forEach(a=>a.rotation.x=-1.4);yield yuz((()=>{let s=.9;return dt=>(s-=dt)<0})());tutan=k;say(k,'Aldım! Buz gibi olmuş.',true);yield yurur(k,-2.4,-15,5.4);yield yurur(k,-.4,-8,5.4);yield yurur(k,0,-6,5.4);tutan=null;mesgul.clear();state='play';topuVer(k)})}
function bahceyeKac(){return sahneBaslat(function*(){sutIz=null;yield topUc(-18.6,.35,-2.6,1,4);anlat('bahce',{},3);say(huysuz,'Yine mi siz?! Lahanalarımı ezdiniz!',true);yield 2.2;mesgul.add(me);yield yurur(me,-15.6,-2.6,6);say(huysuz,'Keserim bu topu, keserim!',true);yield 1.6;
const c=yield*sor('<h3>Huysuz komşu topu aldı</h3><p>“Bu top bir daha bahçeme düşerse keserim!”</p>',['Özür dile, topu iste','Çiçekleri sulamayı teklif et','Topu kapıp kaç']);let kesti=false;
if(c==0){say(me,'Özür dileriz amca, bir daha olmaz.',true);yield 1.8;if(Math.random()<.65){say(huysuz,'Bu seferlik affettim. Al bakalım.',true);yield 1.2}else kesti=true}
else if(c==1){say(me,'Amca, çiçeklerini sulayalım mı?',true);yield 1.8;say(huysuz,'Hah, işte buna olur derim!',true);const su=[];for(let i=0;i<14;i++)su.push(ball3(.05,0x8fd0ff,-18.6+R(-.9,.9),R(.4,1.4),-3.4+R(-.3,.3)));yield dt=>{let y=false;for(const s of su){s.position.y-=dt*1.6;if(s.position.y<.1){s.position.y=1.4;y=true}}me.arms[1].rotation.x=-1.2;return(su.t=(su.t||0)+dt)>3};su.forEach(s=>scene.remove(s))}
else if(Math.random()<.2+me.o.hiz/140){say(me,'Kaptım, kaçıyorum!',true);yield yurur(me,-18.2,-2.6,7);say(huysuz,'Gel buraya!',true);yuk(me,'hiz',1)}else{say(huysuz,'Yakaladım! Şimdi görürsünüz!',true);yield 1.6;kesti=true}
if(kesti){say(huysuz,'Kestim gitti!',true);burst(500,.6,.4,'highpass');ball.visible=false;yield 1.6;say(bakkal,'Üzülmeyin çocuklar, bu plastik top benden!',true);note('Top patladı. Bakkal yeni top verdi!',4);yield 1.6;topRenk=pick([0xffb347,0xff8f8f,0x9fe07a,0x8fc7ff]);ball.position.set(-18,1.2,-9);ball.visible=true;yield topUc(-9,.3,-3,1,3)}else{tutan=me;yield yurur(me,-11,-2.4,5.5);tutan=null}
mesgul.clear();state='play';topuVer(kesti?enYakin(-9,-3):me)})}

// ── topun sahibi küser ──
function sahipSec(){topSahibi=pick(kids.filter(k=>!kaptan.includes(k)))||null}
function kusme(){if(!topSahibi||!kids.includes(topSahibi)||topSahibi.down>0){sahipSec();return false}const k=topSahibi;return sahneBaslat(function*(){sutIz=null;mesgul.add(k);say(k,pick(['Bana hiç pas atmıyorsunuz!','Hep siz oynuyorsunuz!']),true);yield yurur(k,ball.position.x+.3,ball.position.z,5.4);tutan=k;say(k,'Top benim, oynamıyorum!',true);anlat('kus',{},3);yield yurur(k,k.g.position.x>0?7:-7,-7.6,2.6);yield .5;
const c=yield*sor(`<h3>${k.name} küstü</h3><p>“Top benim. Alıp eve gidiyorum!” Top olmadan maç da olmaz.</p>`,['“Haklısın, ilk pas sana”','“Gel, gazoz ısmarlayayım”','“Git o zaman!”']);
if(c==0){say(me,'Haklısın, ilk pas sana. Söz!',true);yield 1.8;say(k,'İyi, hadi oynayalım.',true)}else if(c==1){say(me,'Gel, gazozlar benden!',true);yield 1.8;say(k,'Gazoz mu? Tamam barıştık!',true)}
else{say(me,'Git o zaman!',true);yield 1.2;yield yurur(k,k.g.position.x>0?16:-15,-8.6,3);note('Topsuz kaldınız. Herkes birbirine bakıyor…',3);yield 2;say(kaptan[1],'Yapma ya, gel hadi!',true);yield 1.8;say(k,'Şaka yaptım, geldim!',true);yuk(me,'pas',-1)}
yield yurur(k,c==2?0:k.g.position.x*.6,-3,5);tutan=null;mesgul.clear();anlat('baris');state='play';topuVer(k);if(c==1)gazoz()})}

// ── kedi, köpek, simitçi ──
function hayvan(renk,kop){const g=new THREE.Group(),m=M(renk),k2=M(kop?0x2a2320:0xf4efe6),E=(geo,mt,p=g,x=0,y=0,z=0)=>{const q=new THREE.Mesh(geo,mt);q.castShadow=true;q.position.set(x,y,z);p.add(q);return q},bac=[];
E(kure(.17,.9,.9,2,0,.42,0),m);E(kure(.15,.95,1,1,0,.45,.22),m);const b=new THREE.Group();b.position.set(0,.62,.42);g.add(b);E(kure(.135,1,.95,1,0,0,0),m,b);E(kure(.07,.9,.7,kop?1.7:1,0,-.04,.12),kop?m:k2,b);E(kure(.024,1.2,.8,1,0,-.015,kop?.235:.185),M(0x1a1210),b);for(const s of[-1,1]){E(kure(.022,1,1,1,s*.055,.035,.115),M(kop?0x1a1210:0x6fae3c),b);if(kop)E(kure(.06,.5,1.2,.8,s*.12,.02,-.02),k2,b);else{const c=new THREE.ConeGeometry(.045,.1,8);E(c,m,b,s*.075,.135,-.01)}}
for(const x of[-.09,.09])for(const z of[-.22,.22]){const l=new THREE.Group();l.position.set(x,.36,z);g.add(l);E(torna([[.028,-.36],[.03,-.2],[.045,0]],8),m,l);E(kure(.04,1,.6,1.3,0,-.34,.015,8,6),k2,l);bac.push(l)}
const ku=new THREE.Group();ku.position.set(0,.5,-.32);g.add(ku);const kt=E(torna([[.015,0],[.03,.05],[.028,.3],[.012,.42]],8),m,ku);kt.rotation.x=-.7;g.scale.setScalar(kop?1.35:.95);g.visible=false;scene.add(g);return{g,bac,ku,t:0}}
const kedi=hayvan(0xd98a3d,false),kopek=hayvan(0xb98a58,true),simitci=person(0xf2efe6,0x4a4f58,-30,0,1,{biyik:true,sacTip:'kisa'});simitci.g.visible=false;
{const t=new THREE.Group();t.position.y=.3;simitci.bas.add(t);const s=new THREE.Mesh(new THREE.CylinderGeometry(.52,.52,.05,24),M(0x8a5a30));s.castShadow=true;t.add(s);for(let j=0;j<3;j++)for(let i=0;i<7;i++){const a=i/7*6.28+j*.4,m=new THREE.Mesh(new THREE.TorusGeometry(.105,.036,8,16),M(0xc47a2c));m.rotation.x=Math.PI/2;m.position.set(Math.cos(a)*.34,.06+j*.07,Math.sin(a)*.34);t.add(m)}}
function kos(h,x,z,sp,dt){const P=h.g.position,dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz);h.t+=dt*sp*3.2;h.bac.forEach((l,i)=>l.rotation.x=Math.sin(h.t+(i==0||i==3?0:3.14))*Math.min(.8,.25+sp*.1));h.ku.rotation.z=Math.sin(h.t*.8)*.5;if(d<.2)return true;P.x+=dx/d*Math.min(d,sp*dt);P.z+=dz/d*Math.min(d,sp*dt);let f=Math.atan2(dx,dz)-h.g.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f));h.g.rotation.y+=f*Math.min(1,dt*9);return false}
function gezenGel(tur){const y=Math.random()<.5?-1:1;gezen={tur,y,t:0,z:R(-4,4),kapti:false,cd:0};const o=tur=='kedi'?kedi:tur=='kopek'?kopek:simitci;gezen.o=o;o.g.position.set(y*17,0,gezen.z);o.g.visible=true;
if(tur=='simit'){say(simitci,'Taze simiiit! Çıtır simiiit!',true);anlat('simit');note('Simitçi geçiyor. Yanına gidersen enerjin dolar.',4)}else if(tur=='kedi'){anlat('kedi');say({g:kedi.g},'Miyav!')}else say({g:kopek.g},'Hav hav!')}
function gezenBitir(){gezen.o.g.visible=false;if(kapan===gezen)kapan=null;gezen=null}
function gezenAdim(dt){if(!gezen){if(kural.olay&&(gezenT-=dt)<0){gezenT=R(32,55);gezenGel(pick(['kedi','kopek','simit']))}return}
const g=gezen,B=ball.position,P=g.o.g.position,L=Math.hypot(B.x-P.x,B.z-P.z);g.t+=dt;g.cd-=dt;
if(g.tur=='simit'){if(walk(simitci,-g.y*17,g.z,1.9,dt))return gezenBitir();if(L<.75&&B.y<1.8&&g.cd<0){g.cd=1.5;if(owner){owner.cd=.8;owner=null}recv=null;bv.set((B.x-P.x)/L*5,1.5,(B.z-P.z)/L*5);say(simitci,'Yavaş evladım, simitler düşecek!',true)}if(!g.aldi&&me.g.position.distanceTo(P)<1.3){g.aldi=true;stam=1;say(me,'Bir simit alayım abi!',true);note('Simit yedin, enerjin doldu!',3)}}
else if(g.tur=='kedi'){const dur2=g.t%4>3;if(!dur2&&kos(kedi,-g.y*17,g.z+Math.sin(g.t)*2,2.4,dt)||P.x*-g.y>16.5)return gezenBitir();if(L<.8&&B.y<1&&g.cd<0){g.cd=2.5;if(owner){owner.cd=.9;owner=null}recv=pasIz=null;const a=R(0,6.28);bv.set(Math.cos(a)*6,1.5,Math.sin(a)*6);say({g:kedi.g},pick(['Mırr!','Miyav!']));note('Kedi topa pati attı!',2)}}
else if(!g.kapti){if(g.t>9)g.kapti=g.birak=true;kos(kopek,B.x,B.z,6.6,dt);if(L<.75&&B.y<1&&!g.birak&&!kapan){g.kapti=true;g.s=4;kapan=g;owner=recv=pasIz=sutIz=null;anlat('kopek');say({g:kopek.g},'Hırr!');note('Köpek topu kaptı, yakalayın!',3);g.h=new V(R(-9,9),0,R(-5,5))}}
else if(!g.birak){if(kos(kopek,g.h.x,g.h.z,5.4,dt))g.h.set(R(-10,10),0,R(-5.5,5.5));const r=kopek.g.rotation.y;B.set(P.x+Math.sin(r)*.85,.62,P.z+Math.cos(r)*.85);bv.set(0,0,0);g.s-=dt;if(g.s<0||g.s<2.8&&kids.some(k=>!k.gk&&k.g.position.distanceTo(P)<.9)){g.birak=true;kapan=null;B.y=.4;say({g:kopek.g},'Hav!')}}
else if(kos(kopek,g.y*17,g.z,6,dt))gezenBitir()}
function olayAdim(dt){olayCd-=dt;kornerCd-=dt;gezenAdim(dt);if(kural.olay&&!kapan&&(kusT-=dt)<0){kusT=R(110,170);kusme()}if(!olayAdim.son&&clock>SURE-30){olayAdim.son=true;anlat('sondk',{},3)}
if((olayAdim.t=(olayAdim.t||9)-dt)<0){olayAdim.t=R(9,15);if(owner)anlat('topla',{ad:owner.name},1)}
for(let i=kiriklar.length;i--;){const m=kiriklar[i];if(m.position.y<=.04){if((m.son=(m.son||6)-dt)<0){scene.remove(m);kiriklar.splice(i,1)}}}}
function parcalar(dt){for(const m of kiriklar)if(m.position.y>.04){m.v.y-=9*dt;m.position.addScaledVector(m.v,dt);m.rotation.x+=dt*7;m.rotation.y+=dt*5;if(m.position.y<.04)m.position.y=.04}}

// ── yeni hareketler: güçlü şut, çalım, kayma, kafa ──
let guc=-1,sutIstek=null,sutT=0,sutZ=0;
// yön tuşu ya da kumanda basılıysa o yön, değilse oyuncunun baktığı yön
function aktifYon(){const x=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+jx,y=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+jy;if(Math.hypot(x,y)>.15){const c=Math.cos(yaw),s=Math.sin(yaw);return Math.atan2(x*c+y*s,y*c-x*s)}return me.g.rotation.y}
function sutCek(g){sutIstek=null;let a=aktifYon();const B=ball.position,dz=z=>Math.atan2(13-B.x,z-B.z),fark=(p,q)=>Math.atan2(Math.sin(p-q),Math.cos(p-q));
// yön kaleye yakınsa şutu kale ağzına toplar, başka yöne vuruyorsan karışmaz
const e1=dz(-1.35),e2=dz(1.35),f1=fark(a,e1),f2=fark(a,e2);if(f1*f2>0&&Math.abs(fark(a,dz(0)))<1.2&&Math.min(Math.abs(f1),Math.abs(f2))<.24)a=Math.abs(f1)<Math.abs(f2)?e1:e2;
const h=(1-me.o.sut/100)*(.1+g*.14);a+=R(-h,h);me.g.rotation.y=a;B.y=Math.max(B.y,.3);shoot(me,B.x+Math.sin(a)*20,B.z+Math.cos(a)*20,12.5+g*12+ek().sut*.35,g);if(g>.55){burst(420,.22,.5);if(state=='play'&&Math.random()<.4)say(me,pick(['Al sana!','Füze gibi!']))}}
const sutOlur=()=>{if(owner==me)return true;if(kapan||me.vur>.05||ball.position.y>1.3)return false;return Math.hypot(ball.position.x-me.g.position.x,ball.position.z-me.g.position.z)<(owner&&owner.team?1.2:1.8)};
const ok3=(()=>{const s=new THREE.Shape();s.moveTo(-.09,0);s.lineTo(.09,0);s.lineTo(.09,.55);s.lineTo(.24,.55);s.lineTo(0,.95);s.lineTo(-.24,.55);s.lineTo(-.09,.55);const g=new THREE.ShapeGeometry(s);g.rotateX(Math.PI/2);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffe14d,side:THREE.DoubleSide,transparent:true,opacity:.9}));m.visible=false;scene.add(m);return m})();
function sutAdim(dt){if(!me)return;const v=state=='play'&&!(me.down>0);if(!v){guc=-1;sutIstek=null}ok3.visible=v&&(owner==me||guc>=0);if(ok3.visible){const a=aktifYon();ok3.rotation.y=a;ok3.position.set(me.g.position.x+Math.sin(a)*.95,.07,me.g.position.z+Math.cos(a)*.95);const g=Math.max(0,guc);ok3.scale.set(1+g*.5,1,1+g*1.7);ok3.material.color.setRGB(1,.85-g*.75,.2-g*.15)}
if(guc>=0&&performance.now()-sutT>1000)sutBirak();
if(sutIstek){if(sutOlur()){const q=sutIstek;q.tur=='pas'?pasCek():sutCek(q.g)}else if((sutIstek.t-=dt)<0)sutIstek=null}}
function sutBas(z){if(state=='sahne'){basildi=true;return}if(state!='play'||!me||me.down>0)return;if(!owner&&!kapan&&ball.position.y>.95&&ball.position.y<2.5&&Math.hypot(ball.position.x-me.g.position.x,ball.position.z-me.g.position.z)<1.5)return kafa(me,true);if(guc<0){guc=0;sutT=performance.now();sutZ=z||0}}
function sutBirak(z){if(guc<0)return;const ms=z&&sutZ?z-sutZ:performance.now()-sutT,g=Math.max(0,Math.min(1,(ms-110)/640));guc=-1;istek('sut',g)}
// düğme her basışta karşılık verir: top yakındaysa hemen vurur, arkadaştaysa pas ister, yoldaysa gelince vurur
function istek(tur,g=0){if(state!='play'||!me||me.down>0)return;if(sutOlur())return tur=='sut'?sutCek(g):pasCek();
if(owner&&owner.team==0){const k=owner;say(me,pick(['Buraya at!','Bana at!','Boştayım!']),true);if(k.cd<=.6)pas(k,me);sutIstek=tur=='sut'?{tur,g,t:2.6}:null;return}
me.vur=.32;const L=Math.hypot(ball.position.x-me.g.position.x,ball.position.z-me.g.position.z);sutIstek={tur,g,t:owner?.6:1.3};if(L>4)note(owner?'Top rakipte. Yaklaşıp Kay düğmesiyle kapabilirsin.':'Top uzakta, önce topa koş.',1.6)}
function pasCek(){sutIstek=null;owner=me;pas(me,hedef(me))}
function kafa(k,sut){const d=k.team?-1:1,B=ball.position;owner=recv=pasIz=null;k.kafa=.5;k.cd=.6;lastTeam=k.team;B.y=Math.max(B.y,1.55);const m=sut?null:hedef(k),h=(1-k.o.sut/100)*2.4,x=m?m.g.position.x:d*13,z=m?m.g.position.z:R(-1.2,1.2)+R(-h,h),L=Math.hypot(x-B.x,z-B.z)||1,v=m?Math.min(8,L*1.1+2):11.5;bv.set((x-B.x)/L*v,sut?R(-.5,1.6):2,(z-B.z)/L*v);if(sut){sutIz={k,t:clock,kafa:true};ist.sut[k.team]++;anlat('kafa',{ad:k.name})}else pasIz={k,t:clock};tone(210,.1,'sine',.3,90)}
function calim(k){if(k.cal>0||k.calCd>0||owner!=k)return;const P=k.g.position,d=k.team?-1:1,r=kids.filter(o=>o.team!=k.team&&!o.gk&&!(o.down>0)).sort((a,b)=>a.g.position.distanceTo(P)-b.g.position.distanceTo(P))[0];const yakin2=r&&r.g.position.distanceTo(P)<2.4;let s=yakin2?Math.sign(P.z-r.g.position.z)||1:pick([-1,1]);if(Math.abs(P.z)>5)s=-Math.sign(P.z);
k.cal=.34;k.calCd=yetVar(k,'calim')?.5:1.5;k.yonX=d*.75;k.yonZ=s*.75;calma=Math.max(calma,.9);if(k==me)stam=Math.max(0,stam-.1);if(yakin2){if(yetVar(k,'calim')||Math.random()<.45+(k.o.tek-r.o.sav)/120){if(k==me&&++macta.calim==3)gorevBitti('calim');r.sersem=.9;r.cd=1.3;yuk(k,'tek',1);yuk(r,'sav',-1);say(r,'Nereye gitti?!');anlat('calim',{ad:k.name})}else calma=0}}
function kay(k){if(k.kay>0||k.kayCd>0||k.down>0||owner==k)return;const B=ball.position,P=k.g.position,L=Math.hypot(B.x-P.x,B.z-P.z);let a=k.g.rotation.y;if(L<4.5)a=Math.atan2(B.x-P.x,B.z-P.z);k.kay=.55;k.kayCd=2.4;k.kayDegdi=false;k.yonX=Math.sin(a);k.yonZ=Math.cos(a);k.g.rotation.y=a;toz(P.x,P.z,16,1.2,k.yonX,k.yonZ,true);if(k==me)stam=Math.max(0,stam-.12);burst(700,.4,.22,'highpass',.03)}
// true dönerse oyuncu o an özel hareket yapıyordur
function ozelHareket(k,dt){k.calCd-=dt;k.kayCd-=dt;const P=k.g.position;if(k.sersem>0){k.sersem-=dt;dur(k);k.ust.rotation.x=.35;k.arms.forEach((a,i)=>a.rotation.z=i?1:-1);return true}
if(k.cal>0){k.cal-=dt;P.x+=k.yonX*7*dt;P.z+=k.yonZ*7*dt;k.g.rotation.y=Math.atan2(k.yonX,k.yonZ);k.t+=dt*16;yuruyus(k,6);k.ust.rotation.z=k.yonZ*.35;if(k.cal<=0)k.ust.rotation.z=0}
else if(k.kay>0){k.kay-=dt;const h=k.kay>.12?8.2:3;P.x+=k.yonX*h*dt;P.z+=k.yonZ*h*dt;k.g.rotation.x=-1.05;P.y=.1;k.legs[1].rotation.x=-.45;k.diz[1].rotation.x=.05;k.legs[0].rotation.x=-.9;k.diz[0].rotation.x=1.5;k.arms.forEach((a,i)=>{a.rotation.x=.5;a.rotation.z=i?.9:-.9});
const B=ball.position,L=Math.hypot(B.x-P.x,B.z-P.z);if(!k.kayDegdi&&L<1.15&&B.y<.9&&!kapan){k.kayDegdi=true;const o=owner;if(!o||o.team==k.team){if(!o){bv.set(k.yonX*4,0,k.yonZ*4);lastTeam=k.team}}else if(!yetVar(o,'calim')&&Math.random()<.42+(k.o.sav-o.o.tek)/140+(yetVar(k,'kilit')?.5:0)+(k.team?(ZR().kap-1)*.15:0)){if(k==me&&++macta.kayma==3)gorevBitti('kayma');yuk(k,'sav',1);yuk(o,'tek',-1);o.cd=1.2;o.sersem=.5;owner=null;asist=pasIz=null;topuAl(k);anlat('kayma',{ad:k.name});if(k==me||Math.random()<.4)agirBasla(k)}else if(Math.random()<.5){k.kay=0;duzelt(k);P.y=0;fall(o);if(state=='play'){dispute('faul',o.team,Math.random()<.8,P)}return true}}
if(k.kay<=0){duzelt(k);P.y=0;k.cd=Math.max(k.cd,.25)}}
else return false;P.x=Math.max(-14,Math.min(14,P.x));P.z=Math.max(-8,Math.min(8,P.z));return true}
function topuAl(k){owner=k;lastTeam=k.team;k.tutma=0;baski=0;calma=1.3;k.cd=.2}
function hareketTusu(){if(state!='play'||!me||me.down>0)return;owner==me?calim(me):kay(me)}
