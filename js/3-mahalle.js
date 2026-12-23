// binalar, dükkânlar, balkonlar, cami, lambalar
const n0=scene.children.length,balc=[],wins=[],cols=[0xd9a066,0xc97b63,0x9bb8a5,0xe6d3a3,0xa9a3c4];
for(let i=0;i<5;i++){const x=i==2?-27:-18+i*9,h=R(7,8.6);box(8.6,h,4,cols[i],x,h/2,-13);box(9,.35,4.5,0xa4452f,x,h+.1,-13);box(.6,.9,.6,0x8a3b2a,x+2.5,h+.6,-13);for(const dx of[-2.2,2.2])box(1.7,.15,.3,0xf1ead8,x+dx,4.05,-10.95);box(1,2,.12,0x6b4226,x+1.4,1,-10.9);box(2,1.2,.12,0xaed4e6,x-1,1.4,-10.9);
for(let y=4.3;y<h-.8;y+=3)for(const dx of[-2.2,2.2]){wins.push(box(1.4,1.5,.1,0x34495e,x+dx,y+.5,-10.95));box(.08,1.5,.12,0xf1ead8,x+dx,y+.5,-10.93);box(1.7,.12,.35,0xf1ead8,x+dx,y-.3,-10.9);for(const e of[-.9,.9])box(.3,1.55,.1,0x2f6b55,x+dx+e,y+.5,-10.92)}
box(3,.15,1.2,0x777777,x,3.8,-10.4);box(3,.6,.08,0x333333,x,4.2,-9.85);balc.push(person(pick([0xb5566b,0x6f8f7a,0x8a6fa8,0xc98a3f]),0x4b4460,x,-10.35,.9,{y:3.85,kadin:true,atki:i%2?pick(['#c9483f','#3f6f9f','#d9b25f']):0}));
box(5,2.3,.1,0x2d2a26,x,1.15,-10.95);box(5.4,.15,1.2,i%2?0xb83227:0x2e7d4f,x,2.5,-10.5);sign(['BAKKAL','KAHVEHANE','BERBER','MANAV','ECZANE'][i],x,3,-9.88,0)}
const north=scene.children.slice(n0);
const bakkal=person(0xeeeeee,0x3a3a3a,-19,-9.6);
for(const x of[-10.3,-7.7]){person(pick([0x6b705c,0x7f5539]),0x333333,x,-9,.95).g.rotation.y=x<-9?1.57:-1.57}
box(1.2,.1,.8,0x8a5a2b,-9,1,-9);box(.15,1,.15,0x553311,-9,.5,-9);box(.8,.05,.55,0x3b1f0e,-9,1.08,-9);const dice=box(.1,.1,.1,0xffffff,-9,1.16,-9);
for(const x of[-5.6,4.2,9,16])person(pick(cols),0x333344,x,-9.2);
const cust=[0,1].map(i=>person(pick(cols),0x22334a,-18+i*27,-9.8));
box(3,5,3,0xdcd6c8,25.4,2.5,-7.8);ball3(1.9,0x6c8a9a,25.4,5,-7.8);box(.8,15,.8,0xe8e2d4,23,7.5,-7.4);const tip=new THREE.Mesh(new THREE.ConeGeometry(.6,2,8),M(0x55707f));tip.position.set(23,16,-7.4);scene.add(tip);
const rings=[9,12].map(y=>box(1.6,.3,1.6,0xbbb5a5,23,y,-7.4)),lamps=[];
for(const x of[-15,-4.6,15]){box(.15,5,.15,0x2f3b35,x,2.5,-8);const b=ball3(.3,0x888877,x,5.1,-8),l=new THREE.PointLight(0xffc870,0,16);l.position.set(x,4.8,-7.5);scene.add(l);lamps.push({b,l})}

// karşı sıra evler, dükkânlar, direkler
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new THREE.CanvasTexture(c)}
const hex=c=>'#'+c.toString(16).padStart(6,'0');
function facade(m,col,peel,wood){m.material.color.set(0xffffff);m.material.map=tex(256,256,g=>{g.fillStyle=hex(col);g.fillRect(0,0,256,256);
for(let j=0;j<700;j++){g.fillStyle=`rgba(${Math.random()<.5?'255,250,235':'70,45,25'},${R(.02,.08)})`;g.fillRect(R(0,256),R(0,256),R(3,26),R(2,10))}{const q=g.createLinearGradient(0,170,0,256);q.addColorStop(0,'rgba(60,40,25,0)');q.addColorStop(1,'rgba(60,40,25,.3)');g.fillStyle=q;g.fillRect(0,0,256,256)}
if(wood)for(let x=0;x<256;x+=13){g.fillStyle=`rgba(30,15,5,${R(.05,.3)})`;g.fillRect(x,0,11,256);g.fillStyle='#2a1a0e';g.fillRect(x,0,2,256)}
if(peel)for(let i=0;i<11;i++){const x=R(0,256),y=i<6?R(170,256):R(0,256),r=R(10,30);g.save();g.beginPath();for(let a=0;a<6.2;a+=.5){const q=r*R(.4,1.2);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fillStyle='#b9b0a0';g.fill();g.clip();if(i%2){g.fillStyle='#9a4a35';for(let j=-4;j<4;j++)for(let k=-3;k<3;k++)g.fillRect(x+k*18+(j&1)*9,y+j*9,16,7)}g.restore()}})}
north.filter(m=>m.geometry&&m.geometry.parameters.width==8.6).forEach((m,i)=>{facade(m,cols[i],i%2,false)});
const south=new THREE.Group();scene.add(south);
['FIRIN','TERZİ','KASETÇİ','NALBUR','TUHAFİYE','KIRTASİYE'].forEach((n,i)=>{const x=-22.5+i*9,old=i==1||i==4,h=old?6.6:R(7,8.8),c=old?0x7a5436:[0xc9d6a3,0,0xe0a7a0,0x9fb8cc,0,0xe8cf8a][i],b=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,south);
facade(b(8.4,h,4,c,x,h/2,15.5),c,old||i==2||i==5,old);
const roof=b(9,.35,4.6,old?0x7d3b28:0xa4452f,x,h+.1,15.5);if(old)roof.rotation.z=.025;
b(4.6,2.2,.1,0x2d2a26,x-1,1.15,13.45);b(4.2,1.6,.1,0xaed4e6,x-1,1.3,13.42);b(1.2,2.1,.14,0x5a3820,x+2.7,1.05,13.45);
for(let j=0;j<5;j++)b(.3,R(.3,.8),.2,pick(cols),x-2.6+j*.8,.8,13.35);
b(6,.12,1.2,[0xb83227,0x2e7d4f,0x1f4e79][i%3],x-.3,2.5,13).rotation.x=-.15;
sign(n,x,3.05,13.38,Math.PI);south.add(scene.children[scene.children.length-1]);
if(old){facade(b(4.4,2.6,1,c,x,4.8,13.1),0x8a6240,true,true);b(4.8,.2,1.3,0x3f2614,x,3.45,13.05);b(4.8,.2,1.3,0x7d3b28,x,6.2,13.05)}
for(let y=4.2;y<h-1.2;y+=2.4)for(const dx of[-2,0,2]){if(old&&Math.abs(dx)>1)continue;const z=old?12.56:13.46;wins.push(b(1.2,1.4,.08,0x34495e,x+dx,y+.6,z));b(.08,1.4,.1,0xf1ead8,x+dx,y+.6,z-.02);b(1.45,.12,.3,old?0x3f2614:0xf1ead8,x+dx,y-.15,z)}});
const posters=[['SÜNNET DÜĞÜNÜ','Cumartesi','#f6d443'],['YAZLIK SİNEMA','Bu akşam','#e8584a'],['BÜYÜK KONSER','Gazino Bahçesi','#f2efe6'],['KİRALIK ODA','Bakkala sorun','#9fd6b0']].map(([a,b,c])=>tex(128,160,g=>{g.fillStyle=c;g.fillRect(0,0,128,160);g.fillStyle='#222';g.textAlign='center';g.font='bold 24px sans-serif';a.split(' ').forEach((w,i)=>g.fillText(w,64,38+i*30,118));g.font='16px sans-serif';g.fillText(b,64,125,118);g.strokeStyle='#222';g.lineWidth=4;g.strokeRect(6,6,116,148)}));
for(const z of[-8.8,10.3]){const top=[];for(const x of[-18,-6,6,18]){const G0=z>0?south:scene;cyl(.14,.2,8,0x6e4a2a,x,4,z,G0);box(.14,.14,1.6,0x5a3b20,x,7.6,z,G0);for(const d of[-.65,.65])ball3(.09,0xdfeee8,x,7.76,z+d,G0);top.push(x)
for(let j=0;j<4;j++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.21,.21,.75,12,1,true,(j%2?Math.PI:0)-1.3+R(-.4,.4),2.5),new THREE.MeshStandardMaterial({map:pick(posters),roughness:1}));p.position.set(x,j<2?1.15+j*.02:1.95+j*.02,z);p.rotation.z=R(-.08,.08);G0.add(p)}}
for(const d of[-.65,.65]){const pts=[];for(let i=0;i<=36;i++){const u=i/36;pts.push(new V(top[0]+36*u,7.75-.45*Math.sin(Math.PI*(u*3%1)),z+d))}(z>0?south:scene).add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x222222})))}}
// kiremit çatılar, bacalar, kaldırım, ağaçlar
const kiremit=tex(64,64,g=>{g.fillStyle='#b4502f';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=0;x<72;x+=12){g.fillStyle=`hsl(14,58%,${R(34,52)}%)`;g.beginPath();g.arc(x-(y%32?6:0),y+7,6.5,0,Math.PI);g.fill();g.fillRect(x-(y%32?6:0)-6,y,12,7)}});
kiremit.wrapS=kiremit.wrapT=THREE.RepeatWrapping;
function cati(r,list,p){const sh=new THREE.Shape();sh.moveTo(-2.4,0);sh.lineTo(2.4,0);sh.lineTo(0,1.35);const geo=new THREE.ExtrudeGeometry(sh,{depth:8.8,bevelEnabled:false});geo.rotateY(Math.PI/2);geo.translate(-4.4,.17,0);
const m=new THREE.Mesh(geo,[M(0xd8c7a4),new THREE.MeshStandardMaterial({map:kiremit,roughness:.8})]);const t=kiremit.clone();t.needsUpdate=true;t.repeat.set(.7,.7);m.material[1].map=t;m.position.copy(r.position);m.castShadow=m.receiveShadow=true;p.add(m);if(list)list.push(m);
for(const x of[-2.5,2.8]){const b=box(.5,1.1,.5,0x9a4a35,r.position.x+x,r.position.y+1.1,r.position.z-.4,p);if(list)list.push(b)}}
const isRoof=m=>m.geometry&&m.geometry.parameters&&m.geometry.parameters.width==9;
north.filter(isRoof).forEach(r=>cati(r,north,scene));south.children.filter(isRoof).forEach(r=>cati(r,null,south));
box(120,.04,2.8,0xc2b8a8,0,.02,-9.6);const eskiKaldirim=box(120,.14,.22,0xddd6c8,0,.07,-8.15);box(120,.04,1,0xc2b8a8,0,.02,13.4);
function yaprak(r){const g=new THREE.SphereGeometry(r,18,14),p=g.attributes.position,v=new V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+.16*Math.sin(v.x*9/r+v.y*5/r)*Math.sin(v.z*8/r+v.y*7/r)+.09*Math.sin(v.x*21/r)*Math.sin(v.y*19/r+v.z*17/r);v.multiplyScalar(k);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
for(const[x,z]of[[-22.6,-8.8],[29.5,-7.6],[-27.5,7.4],[24.6,7.6],[-36,7.4],[-28.5,-7.4],[-16,6.9],[16,6.9],[38,7.4],[-40,-7.4],[41,-7.4]]){cyl(.18,.28,2.8,0x5f4630,x,1.4,z);for(let i=0;i<13;i++){const m=new THREE.Mesh(yaprak(R(.55,1.05)),new THREE.MeshStandardMaterial({color:linr(pick([0x5a8f3c,0x6fa046,0x4a7f38])),roughness:.95}));m.position.set(x+R(-1.1,1.1),R(2.8,4.7),z+R(-1.1,1.1));m.castShadow=true;m.yap=true;scene.add(m)}}
ren.setPixelRatio(Math.min(2,devicePixelRatio));ren.shadowMap.type=THREE.PCFSoftShadowMap;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.02;
