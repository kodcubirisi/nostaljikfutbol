// ── İnsanlar: diz ve dirsekleri bükülen, yüzü çizilmiş, saçı farklı karakterler ──
const people=[],linr=c=>new THREE.Color(c).convertSRGBToLinear();
const TEN=['#f1c7a3','#e3b088','#d09a6e','#b97f55'],SAC=['#17110d','#2c1b10','#4a2f1b','#6d4726','#9a6b35'];
// geometrileri tek parçada birleştirir (daha az çizim çağrısı)
function birles(list){const P=[],N=[],U=[];for(let g of list){if(g.index)g=g.toNonIndexed();P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);U.push(...g.attributes.uv.array)}
const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(P,3));b.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));b.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));return b}
const torna=(pts,seg=20)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg);
const kure=(r,sx,sy,sz,x,y,z,a=14,b=10)=>{const g=new THREE.SphereGeometry(r,a,b);g.scale(sx,sy,sz);g.translate(x,y,z);return g};
// kafa biçimi: elmacık, çene ve ense
function kafaSekli(v,k=1){const y=v.y;let x=v.x*.81,z=v.z*.93;if(y<0){const c=Math.pow(-y,1.4);x*=1-.34*c;z=z>0?z*(1-.1*c):z*(1-.42*c)}else if(z<0)z*=1.07;return v.set(x*k,y*k,z*k)}
const HR=.235;
function kafaGeo(){const g=new THREE.SphereGeometry(1,40,30),p=g.attributes.position,v=new V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);kafaSekli(v,HR);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
function sacGeo(tip){const g=new THREE.SphereGeometry(1,64,44),p=g.attributes.position,v=new V(),uzun=tip=='uzun';
for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const on=v.z,yan=Math.abs(v.x),a=Math.atan2(v.x,v.z);
let cizgi=on>.25?(tip=='percem'?.36+.12*Math.sin(v.x*7):tip=='asker'?.62:.52+.1*Math.sin(v.x*4+1)):on>-.25?.0+on*.9:-.42;if(uzun)cizgi=on>.35?.55:on>.1?-.1:-1.2;
const n=Math.sin(a*19+v.y*9)*.5+Math.sin(a*37-v.y*15)*.3,ust=Math.max(0,v.y-.2);
const kalin=tip=='asker'?.028:tip=='kivircik'?.17+.05*Math.sin(a*13)*Math.sin(v.y*17):tip=='dalgali'?.12+n*.04+ust*.06:.08+n*.022+ust*.07*(1+v.z*.6);
const t=THREE.MathUtils.smoothstep(v.y,cizgi-.05,cizgi+.09);kafaSekli(v,HR*(1+(t>0?kalin*t:0)-(1-t)*.09));if(uzun&&on<.1&&v.y<-.02)v.z-=.03;p.setXYZ(i,v.x,v.y,v.z)}
g.computeVertexNormals();return g}
const G={};
function geolar(){if(G.kafa)return;
G.kafa=kafaGeo();for(const t of['kisa','percem','asker','kivircik','dalgali','uzun'])G['sac_'+t]=sacGeo(t);
{const L=[kure(.026,.9,.8,.95,0,-.052,HR*.915),kure(.017,.8,2.3,.75,0,-.018,HR*.895),kure(.015,.9,.75,.8,-.019,-.056,HR*.89),kure(.015,.9,.75,.8,.019,-.056,HR*.89)];
for(const k of[-1,1]){L.push(kure(.052,.4,1,.72,k*HR*.86,-.012,-.012))}
L.push(torna([[.088,-.36],[.076,-.28],[.074,-.2],[.08,-.12]],14));G.tenBas=birles(L)}
G.govde=torna([[.17,-.05],[.186,0],[.19,.1],[.198,.24],[.217,.36],[.229,.45],[.222,.52],[.185,.575],[.13,.612],[.092,.635]],28);G.govde.scale(1.12,1,.7);
G.yaka=new THREE.TorusGeometry(.088,.016,8,20);G.yaka.rotateX(Math.PI/2);G.yaka.translate(0,.63,0);
G.kalca=birles([kure(.2,1.02,.5,.6,0,.01,0,20,12)]);
G.uyluk=torna([[.066,-.46],[.074,-.36],[.09,-.2],[.1,-.05],[.09,.03]],14);
G.sortBacak=torna([[.134,-.3],[.132,-.29],[.122,-.12],[.108,.03],[.06,.08]],18);
G.baldir=birles([kure(.068,1,.95,1,0,0,.004),torna([[.044,-.4],[.05,-.33],[.07,-.18],[.072,-.1],[.064,0]],14)]);G.baldir.translate(0,0,0);
G.corap=torna([[.05,-.41],[.054,-.34],[.076,-.18],[.077,-.12],[.079,-.115],[.079,-.085],[.068,-.08]],16);
G.pantUst=torna([[.09,-.47],[.095,-.3],[.112,-.1],[.105,.04],[.06,.09]],16);G.pantAlt=torna([[.088,-.41],[.082,-.3],[.09,-.05],[.088,.02]],16);
{const u=kure(.1,.62,.62,1.18,0,-.425,.055,18,12),p=u.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i);if(y<-.455)p.setY(i,-.455);if(p.getZ(i)>.09&&y>-.41)p.setY(i,-.41+(y+.41)*.35)}u.computeVertexNormals();G.ayakkabi=u;
const s=new THREE.CylinderGeometry(.1,.1,.03,20);s.scale(.66,1,1.22);s.translate(0,-.462,.055);const c=new THREE.BoxGeometry(.05,.012,.012),L=[s];for(let i=0;i<3;i++){const b=c.clone();b.translate(0,-.375-i*.012,.075+i*.028);L.push(b)}G.taban=birles(L)}
G.kol=torna([[.074,-.2],[.076,-.19],[.073,-.1],[.074,-.02],[.066,.03],[.046,.058],[.012,.07]],16);
G.uzunKol=torna([[.05,-.25],[.054,-.12],[.06,.01]],12);
G.pazu=torna([[.045,-.29],[.05,-.2],[.057,-.1],[.055,0]],12);
{const L=[kure(.047,1,1,1,0,0,0),torna([[.031,-.24],[.036,-.18],[.047,-.06],[.045,0]],12),kure(.042,.62,1.05,1,0,-.275,.004)];
for(let i=0;i<4;i++)L.push(kure(.0135,1,2.6,1,0,-.325+Math.abs(i-1.5)*.006,-.03+i*.02,6,6));const b=kure(.0145,1,2.2,1,0,0,0,6,6);b.rotateX(-.6);b.translate(0,-.275,.045);L.push(b);G.onKol=birles(L)}
G.eldiven=birles([kure(.058,.8,1.35,1.1,0,-.29,.004)]);
G.etek=torna([[.3,-.72],[.27,-.5],[.215,-.1],[.18,.06]],22);G.etek.scale(1,1,.85);
G.biyik=birles([kure(.03,1.5,.42,.5,-.026,-.088,HR*.9),kure(.03,1.5,.42,.5,.026,-.088,HR*.9)]);
G.atki=(()=>{const g=new THREE.SphereGeometry(1,36,26),p=g.attributes.position,v=new V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const yuz=v.z>.45&&v.y<.55&&Math.abs(v.x)<.66;kafaSekli(v,HR*(yuz?.88:1.13));p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return birles([g,torna([[.17,-.36],[.13,-.27],[.12,-.16]],18)])})()}
const yuzler={};
function yuzTex(ten,goz,kas,o,W){const key=[ten,goz,kas,o.cil,o.gozluk,o.yasli,W].join();if(yuzler[key])return yuzler[key];const c=document.createElement('canvas');c.width=W;c.height=W/2;const g=c.getContext('2d');g.scale(W/1024,W/1024);
g.fillStyle=ten;g.fillRect(0,0,1024,512);const cx=256,cy=262;
const leke=(x,y,r,col)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
for(const k of[-1,1]){leke(cx+k*66,cy+44,40,'rgba(214,84,60,.34)');leke(cx+k*50,cy+2,36,'rgba(110,55,30,.26)')}
leke(cx,cy+58,24,'rgba(110,50,30,.3)');leke(cx,cy+118,46,'rgba(90,45,25,.22)');leke(cx,cy-80,70,'rgba(255,240,220,.2)');
if(o.cil)for(let i=0;i<34;i++){g.fillStyle='rgba(140,72,35,.5)';g.beginPath();g.arc(cx+R(-78,78),cy+R(24,54),R(1.4,2.8),0,7);g.fill()}
for(const k of[-1,1]){const x=cx+k*51,y=cy+2;g.save();g.beginPath();g.moveTo(x-25,y+3);g.quadraticCurveTo(x-3,y-21,x+24,y+1);g.quadraticCurveTo(x,y+18,x-25,y+3);g.fillStyle='#fbf8f3';g.fill();g.clip();
g.fillStyle=goz;g.beginPath();g.arc(x,y,13,0,7);g.fill();g.fillStyle='#120b07';g.beginPath();g.arc(x,y,6.8,0,7);g.fill();g.fillStyle='rgba(40,20,10,.3)';g.fillRect(x-30,y-22,60,13);g.fillStyle='#fff';g.beginPath();g.arc(x+4.5,y-4.5,3.4,0,7);g.fill();g.restore();
g.strokeStyle='#22130b';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(x-25,y+3);g.quadraticCurveTo(x-3,y-21,x+24,y+1);g.stroke();g.strokeStyle='rgba(100,50,30,.5)';g.lineWidth=2;g.beginPath();g.moveTo(x-20,y+8);g.quadraticCurveTo(x,y+19,x+20,y+7);g.stroke();
g.strokeStyle=kas;g.lineWidth=9;g.beginPath();g.moveTo(x-k*21,y-28);g.quadraticCurveTo(x+k*6,y-41,x+k*30,y-26);g.stroke()}
const m=cy+80;g.fillStyle='#b4574a';g.beginPath();g.moveTo(cx-29,m-2);g.quadraticCurveTo(cx-10,m-10,cx,m-5);g.quadraticCurveTo(cx+10,m-10,cx+29,m-2);g.quadraticCurveTo(cx,m+20,cx-29,m-2);g.fill();
g.fillStyle='#f7efe6';g.beginPath();g.moveTo(cx-20,m-1);g.quadraticCurveTo(cx,m+9,cx+20,m-1);g.closePath();g.fill();g.strokeStyle='#6e2a20';g.lineWidth=2.5;g.beginPath();g.moveTo(cx-31,m-4);g.quadraticCurveTo(cx,m+3,cx+31,m-4);g.stroke();
if(o.yasli){g.strokeStyle='rgba(100,55,35,.45)';g.lineWidth=2.5;for(const k of[-1,1]){g.beginPath();g.moveTo(cx+k*30,cy+48);g.quadraticCurveTo(cx+k*46,cy+62,cx+k*42,cy+88);g.stroke()}for(let i=0;i<2;i++){g.beginPath();g.moveTo(cx-40,cy-58-i*14);g.quadraticCurveTo(cx,cy-64-i*14,cx+40,cy-58-i*14);g.stroke()}}
const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return yuzler[key]=t}
let sacTex;
function person(shirt,short,x,z,s=1,o={}){geolar();const g=new THREE.Group();g.rotation.order='YXZ';g.position.set(x,o.y||0,z);const buyuk=!o.cocuk;g.scale.setScalar(s*(o.boy||1)*(buyuk?1.14:1));scene.add(g);
const ten=o.ten||pick(TEN),sac=o.sac||pick(buyuk?[...SAC,'#8d8a86']:SAC),mat=(c,r=.8)=>new THREE.MeshStandardMaterial({color:linr(c),roughness:r});
const mTen=mat(ten,.62),mG=mat(shirt),mK=mat(shirt),mS=mat(short),mC=mat('#f1eee6'),mA=mat(o.ayak||(o.old?'#6b5a48':pick(['#20242b','#d9dde0','#8b2e2e','#23457c'])),.5),mT=mat('#efece4');
if(!sacTex){sacTex=tex(128,64,q=>{q.fillStyle='#ddd';q.fillRect(0,0,128,64);for(let i=0;i<260;i++){q.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},.28)`;q.fillRect(R(0,128),R(0,40),1,R(14,40))}});sacTex.wrapS=THREE.RepeatWrapping;sacTex.repeat.set(3,1)}
const mSac=new THREE.MeshStandardMaterial({color:linr(sac),roughness:.55,map:sacTex});
const E=(geo,m,p,x=0,y=0,z=0)=>{const q=new THREE.Mesh(geo,m);q.castShadow=q.receiveShadow=true;q.position.set(x,y,z);p.add(q);return q},Gr=(p,x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);p.add(q);return q};
const legs=[],diz=[],arms=[],on=[],shoes=[],socks=[],eldiven=[];
E(G.kalca,mS,g,0,.95,0);
for(const k of[-1,1]){const l=Gr(g,k*.105,.93,0),d=Gr(l,0,-.45,0);
if(o.kadin){E(G.uyluk,mTen,l);E(G.baldir,mTen,d)}else if(buyuk){E(G.pantUst,mS,l);E(G.pantAlt,mS,d)}else{E(G.sortBacak,mS,l);E(G.uyluk,mTen,l);E(G.baldir,mTen,d);socks.push(E(G.corap,mC,d))}
const sh=E(G.ayakkabi,mA,d);E(G.taban,mT,sh);shoes.push(sh);legs.push(l);diz.push(d)}
const ust=Gr(g,0,.95,0),body=E(G.govde,mG,ust);E(G.yaka,mK,ust).scale.set(1.12,1,.8);if(o.kadin)E(G.etek,mS,ust);
for(const k of[-1,1]){const a=Gr(ust,k*.232,.505,0),f=Gr(a,0,-.28,0);E(G.kol,mK,a);if(buyuk)E(G.uzunKol,mK,a,0,-.05,0);E(G.pazu,mTen,a);E(G.onKol,mTen,f);const e=E(G.eldiven,mT,f);e.visible=false;eldiven.push(e);arms.push(a);on.push(f)}
const bas=Gr(ust,0,.86,0);const mY=new THREE.MeshStandardMaterial({map:yuzTex(ten,o.goz||pick(['#4a2a15','#35200f','#3f5a3a','#5a3a1c']),sac,{cil:o.cil,yasli:buyuk},o.cocuk?1024:512),roughness:.6});
E(G.kafa,mY,bas);E(G.tenBas,mTen,bas);
if(o.kadin&&o.atki)E(G.atki,mat(o.atki),bas);else E(G['sac_'+(o.kadin?'uzun':o.sacTip||pick(['kisa','percem','asker','dalgali']))],mSac,bas);
if(buyuk&&!o.kadin&&(o.biyik||Math.random()<.6))E(G.biyik,mSac,bas);bas.scale.setScalar(buyuk?.88:.93);
const p={g,legs,diz,arms,on,shoes,socks,eldiven,ust,bas,body,mats:{ten:mTen,govde:mG,kol:mK,sort:mS,corap:mC},base:mG.color.clone(),t:R(0,9),hizi:0};people.push(p);return p}
// diz, dirsek, gövde ve baş: yürüyüş evresinden hesaplanır
function yuruyus(p,sp){const u=Math.min(1,sp/5.2),A=.32+.55*u;p.hizi=sp;for(let i=0;i<2;i++){const f=p.t+i*Math.PI,s=Math.sin(f),c=Math.cos(f);
p.legs[i].rotation.x=-A*s-.12*u;p.diz[i].rotation.x=.12+(.5+1.05*u)*Math.max(0,c)*(1-.3*Math.max(0,s))+.2*u*Math.max(0,-s);p.arms[i].rotation.x=A*.95*s;p.on[i].rotation.x=-.3-1.1*u-.25*s;p.arms[i].rotation.z=(i?1:-1)*(.13+.1*u)}
p.ust.rotation.x=.04+.17*u;p.ust.rotation.y=Math.sin(p.t)*.12*u;p.ust.position.y=.95+Math.abs(Math.cos(p.t))*.045*u}
function dur(p){const y=(r,v)=>{r.x+=(v-r.x)*.25};p.legs.forEach(l=>y(l.rotation,0));p.diz.forEach(l=>y(l.rotation,.04));p.on.forEach(l=>y(l.rotation,-.18));p.arms.forEach((a,i)=>{y(a.rotation,0);a.rotation.z+=((i?.14:-.14)-a.rotation.z)*.2});y(p.ust.rotation,.02);p.ust.rotation.y*=.8;p.ust.position.y=.95+Math.sin(performance.now()/600+p.t)*.004;p.hizi=0}
function duzelt(p){for(const q of[...p.legs,...p.diz,...p.arms,...p.on,p.ust,p.bas])q.rotation.set(0,0,0);p.on.forEach(q=>q.rotation.x=-.15);p.arms.forEach((a,i)=>a.rotation.z=i?.14:-.14);p.ust.position.y=.95;p.g.rotation.x=p.g.rotation.z=0}
