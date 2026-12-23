// ── Manzara: deniz, Kız Kulesi, Galata yakası, köprü, vapur, martılar ve yeni evler ──
const isikli=[];let deniz,vapur,sandal,fener;const martilar=[];
function cepheTex(col,i){const W=256,H=384,c=document.createElement('canvas'),e=document.createElement('canvas');c.width=e.width=W;c.height=e.height=H;const g=c.getContext('2d'),q=e.getContext('2d');q.fillStyle='#000';q.fillRect(0,0,W,H);
g.fillStyle=col;g.fillRect(0,0,W,H);const ah=i%4==1;
if(ah)for(let y=0;y<H;y+=9){g.fillStyle=`rgba(30,15,5,${R(.05,.2)})`;g.fillRect(0,y,W,8);g.fillStyle='rgba(20,10,5,.35)';g.fillRect(0,y+8,W,1)}
for(let j=0;j<900;j++){g.fillStyle=`rgba(${Math.random()<.5?'255,250,235':'60,40,25'},${R(.02,.08)})`;g.fillRect(R(0,W),R(0,H),R(2,22),R(2,12))}
let gr=g.createLinearGradient(0,H*.72,0,H);gr.addColorStop(0,'rgba(60,45,30,0)');gr.addColorStop(1,'rgba(60,45,30,.38)');g.fillStyle=gr;g.fillRect(0,0,W,H);
g.fillStyle='rgba(255,250,238,.85)';for(const y of[0,128,256])g.fillRect(0,y,W,7);g.fillStyle='rgba(0,0,0,.2)';for(const y of[7,135,263])g.fillRect(0,y,W,3);
const kep=['#2f6b55','#7a3b2a','#2f5578','#6b4a2a'][i%4];
for(let k=0;k<3;k++)for(let x=0;x<3;x++){const X=22+x*76,Y=24+k*128;if(k==2&&x==1){g.fillStyle='#f0e8d6';g.fillRect(X-6,Y-4,72,104);g.fillStyle='#5a3820';g.fillRect(X,Y+2,60,98);g.fillStyle='#754b2c';g.fillRect(X+6,Y+10,20,38);g.fillRect(X+34,Y+10,20,38);g.fillRect(X+6,Y+54,20,38);g.fillRect(X+34,Y+54,20,38);continue}
g.fillStyle='#f3ecdc';g.fillRect(X-1,Y-5,62,84);const cam=g.createLinearGradient(X,Y,X+50,Y+70);cam.addColorStop(0,'#8fb3c6');cam.addColorStop(.5,'#3c5468');cam.addColorStop(1,'#25323f');g.fillStyle=cam;g.fillRect(X+5,Y,50,72);
if(Math.random()<.6){g.fillStyle=pick(['rgba(255,252,240,.75)','rgba(240,200,190,.7)']);g.fillRect(X+5,Y,14,72);g.fillRect(X+41,Y,14,72)}g.fillStyle='#f3ecdc';g.fillRect(X+28,Y,4,72);g.fillRect(X+5,Y+26,50,4);
if(!ah||x!=1){g.fillStyle=kep;g.fillRect(X-13,Y-2,12,76);g.fillRect(X+61,Y-2,12,76);g.fillStyle='rgba(0,0,0,.25)';for(let s=0;s<9;s++){g.fillRect(X-12,Y+3+s*8,10,2);g.fillRect(X+62,Y+3+s*8,10,2)}}
g.fillStyle='rgba(0,0,0,.28)';g.fillRect(X-3,Y+82,66,4);g.fillStyle='#ece3cf';g.fillRect(X-5,Y+76,70,6);
if(Math.random()<.45)for(let f=0;f<7;f++){g.fillStyle='#3f7a3a';g.fillRect(X+4+f*7,Y+68,6,9);g.fillStyle=pick(['#d8362f','#e86aa0','#f3c33c']);g.beginPath();g.arc(X+7+f*7,Y+67,3.4,0,7);g.fill()}
if(Math.random()<.7){q.fillStyle=pick(['#ffcf7a','#ffb85c','#ffe0a0']);q.fillRect(X+5,Y,23,72);q.fillRect(X+32,Y,23,72)}}
const a=new THREE.CanvasTexture(c),b=new THREE.CanvasTexture(e);a.encoding=b.encoding=THREE.sRGBEncoding;return[a,b]}
const CEPHE=['#e6c08a','#8a5f3e','#d98d74','#a9c3b0','#f0dfb8','#7d4f3a','#b4b8d0','#e2a55e'].map(cepheTex);
const catiGeo=(()=>{const s=new THREE.Shape();s.moveTo(-.58,0);s.lineTo(.58,0);s.lineTo(0,.42);s.lineTo(-.58,0);const g=new THREE.ExtrudeGeometry(s,{depth:1.08,bevelEnabled:false});g.translate(0,0,-.54);g.rotateY(Math.PI/2);return g})();
const evGeo=new THREE.BoxGeometry(1,1,1);evGeo.translate(0,.5,0);
let evSayisi=0;
// ev listesi: [x, y, z, en, boy, derinlik, dönüş]
function evler(grup,L){evSayisi+=L.length;const m=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=new V(0,1,0),kt=kiremit.clone();kt.needsUpdate=true;kt.repeat.set(3,3);
const seri=(geo,mat,ler,renk)=>{if(!ler.length)return;const n=new THREE.InstancedMesh(geo,mat,ler.length);n.castShadow=n.receiveShadow=true;n.frustumCulled=false;ler.forEach((a,i)=>{m.compose(new V(a[0],a[1],a[2]),q.setFromAxisAngle(Y,a[6]||0),new V(a[3],a[4],a[5]));n.setMatrixAt(i,m);if(renk)n.setColorAt(i,linr(renk()))});grup.add(n)};
CEPHE.forEach(([a,b],i)=>{const mat=new THREE.MeshStandardMaterial({map:a,emissiveMap:b,emissive:0x000000,roughness:.88});isikli.push(mat);seri(evGeo,mat,L.filter((_,j)=>j%8==i))});
seri(catiGeo,new THREE.MeshStandardMaterial({map:kt,roughness:.85}),L.map(e=>[e[0],e[1]+e[4]-.02,e[2],e[3],e[5]*.72,e[5],e[6]]),()=>pick(['#ffffff','#e8c8b8','#ffd9c0','#d9b0a0']));
const bac=[],ant=[];for(const e of L){const c=Math.cos(e[6]||0),s=Math.sin(e[6]||0),k=e[3]*.27;bac.push([e[0]+c*k,e[1]+e[4],e[2]-s*k,e[3]*.07,e[5]*.42,e[3]*.07,e[6]]);ant.push([e[0]-c*k,e[1]+e[4],e[2]+s*k,.05,e[5]*.6,.05],[e[0]-c*k,e[1]+e[4]+e[5]*.55,e[2]+s*k,e[3]*.13,.05,.05,.6],[e[0]-c*k,e[1]+e[4]+e[5]*.48,e[2]+s*k,e[3]*.09,.05,.05,.6])}
seri(evGeo,M(0x9a4a35),bac);seri(evGeo,M(0x70757a),ant)}
const G_bati=new THREE.Group(),G_dogu=new THREE.Group(),G_guney=new THREE.Group(),G_kuzey=new THREE.Group(),G_uzak=new THREE.Group();scene.add(G_bati,G_dogu,G_guney,G_kuzey,G_uzak);
{const by=()=>R(6.4,9.2);
for(const s of[-1,1]){const L=[],g=s<0?G_bati:G_dogu;for(const x of[31.4,41,51])for(const z of[14.2,21.8,30.3])L.push(z<15?[s*x,0,z,8.6,by(),6.6,Math.PI]:[s*x,0,z+(x==41?.6:0),7.6,by(),6.6,-s*Math.PI/2]);for(const z of[-4.6,4.6])L.push([s*69,0,z,9,by(),6.6,-s*Math.PI/2]);evler(g,L)
const K=[];for(const x of(s<0?[36,45,54]:[27.2,36,45,54]))K.push([s*x,0,-13.2,8.5,by(),4.4,0]);evler(G_kuzey,K)}
const L=[];for(let r=0;r<3;r++)for(let x=-45;x<=45;x+=9)L.push([x+(r%2)*4.5,r*2.2,27+r*9.5,8.2,by(),6,Math.PI]);evler(G_guney,L);
for(let r=0;r<3;r++)box(120,2.2*r+.1,9.5,0x8f8371,0,1.1*r,27+r*9.5+1,G_guney)}
// geniş zemin, rıhtım ve iskele
{const z=new THREE.Mesh(new THREE.PlaneGeometry(220,80),M(0x8d8271));z.rotation.x=-Math.PI/2;z.position.set(0,-.12,56);z.receiveShadow=true;scene.add(z);
box(130,1.4,1.2,0xa89f90,0,-.75,-15.8);for(const x of[-4,-3.45,-1.2,.3,1.8,3,4])box(.18,.9,.18,0x3b4a4a,x,.4,-15.9);for(const y of[.82,.5]){box(5.4,.07,.07,0x3b4a4a,1.45,y,-15.9);box(.8,.07,.07,0x3b4a4a,-3.8,y,-15.9)}
box(9,.06,5,0xb8ae9c,0,.02,-13);box(2.2,.25,7,0x7a5a3a,-2.4,-.05,-19);for(const x of[-3.4,-1.4])for(const z2 of[-17,-19.5,-22.3])cyl(.12,.14,1.6,0x4f3a26,x,-.1,z2);
for(const x of[-3.4,3.4]){box(1.5,.1,.5,0x7d4b28,x,.5,-12.6);box(1.5,.5,.08,0x7d4b28,x,.8,-12.85);for(const d of[-.6,.6])box(.08,.5,.45,0x2f3b35,x+d,.25,-12.6)}}
// deniz
deniz=new THREE.Mesh(new THREE.PlaneGeometry(360,170),new THREE.ShaderMaterial({uniforms:{t:{value:0},gok:{value:scene.background},isik:{value:1}},
vertexShader:'varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
fragmentShader:`uniform float t,isik;uniform vec3 gok;varying vec3 p;
float h(vec2 a){return fract(sin(dot(a,vec2(12.9,78.2)))*43758.5);}
float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float dalga(vec2 a){return n(a*vec2(.5,1.3)+vec2(t*.35,t*.5))*.5+n(a*vec2(1.3,3.1)-vec2(t*.5,-t*.7))*.32+n(a*vec2(3.,7.)+t*1.1)*.18;}
void main(){vec2 a=p.xz;float d=dalga(a),e=dalga(a+vec2(.0,.18));vec3 g=normalize(cameraPosition-p);vec3 nr=normalize(vec3((d-dalga(a+vec2(.18,0.)))*1.6,1.,(d-e)*1.6));
float f=pow(1.-max(dot(g,nr),0.),3.);vec3 derin=mix(vec3(.03,.27,.42),vec3(.07,.47,.56),d)*(.25+.75*isik);
vec3 c=mix(derin,gok*1.02,clamp(f*.85+.06,0.,1.));c+=vec3(1.,.93,.75)*smoothstep(.69,.8,d)*.5*isik;
float kum=smoothstep(9.,5.,length((a-vec2(1.5,-31.))*vec2(.9,1.2)));c=mix(c,vec3(.32,.68,.68)*(.3+.7*isik),kum*.45);
c=mix(c,gok,smoothstep(60.,150.,length(cameraPosition-p)));gl_FragColor=vec4(c,1.);}`}));deniz.rotation.x=-Math.PI/2;deniz.position.set(0,-.6,-100.4);scene.add(deniz);
// Kız Kulesi
const kiz=new THREE.Group();kiz.position.set(1.5,-.6,-31);scene.add(kiz);
{const b=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,kiz),cl=(a,bb,h,c,x,y,z)=>cyl(a,bb,h,c,x,y,z,kiz),K=0xf3ead6,T=0xcbb995;
for(let i=0;i<34;i++){const a=i/34*6.28,r=R(3.5,4.3),m=new THREE.Mesh(new THREE.DodecahedronGeometry(R(.4,.8)),M(pick([0x8b8476,0x9d9585,0x77705f])));m.position.set(Math.cos(a)*r,R(0,.35),Math.sin(a)*r*.82);m.rotation.set(R(0,3),R(0,3),0);m.castShadow=m.receiveShadow=true;kiz.add(m)}
const pl=cl(3.9,4.1,.9,0xb5a98f,0,.35,0);pl.scale.z=.82;const pl2=cl(3.75,3.75,.12,0xd8ccb2,0,.85,0);pl2.scale.z=.82;
b(4.6,1.9,3.2,K,-.6,1.85,0);b(4.9,.16,3.5,T,-.6,2.85,0);for(let i=0;i<9;i++)b(.3,.3,.3,K,-2.85+i*.56,3.05,1.55);for(let i=0;i<9;i++)b(.3,.3,.3,K,-2.85+i*.56,3.05,-1.55);
for(let i=0;i<4;i++){b(.42,.8,.1,0x3a4a55,-2.4+i*1.0,1.95,1.6);cl(.21,.21,.1,0x3a4a55,-2.4+i*1.0,2.35,1.6).rotation.x=Math.PI/2;b(.6,.1,.16,T,-2.4+i,1.5,1.62)}
b(.7,1.25,.12,0x5a3820,1.35,1.5,1.62);
b(2.1,5,2.1,K,.6,4.9,0);b(2.3,.16,2.3,T,.6,4.4,0);b(2.3,.16,2.3,T,.6,6.1,0);for(const y of[3.75,5.3,6.75])for(const[dx,dz]of[[0,1.06],[1.06,0],[-1.06,0],[0,-1.06]])b(dx?.08:.42,.75,dz?.08:.42,0x34434e,.6+dx,y,dz);
b(2.9,.2,2.9,T,.6,7.45,0);for(let i=0;i<7;i++)for(const s of[-1,1]){b(.06,.45,.06,0x4a5550,.6-1.35+i*.45,7.75,s*1.35);b(.06,.45,.06,0x4a5550,.6+s*1.35,7.75,-1.35+i*.45)}for(const s of[-1,1]){b(2.8,.06,.06,0x4a5550,.6,7.98,s*1.35);b(.06,.06,2.8,0x4a5550,.6+s*1.35,7.98,0)}
cl(.85,.9,1.35,K,.6,8.2,0);for(let a=0;a<6.28;a+=.785){fener=fener||new THREE.MeshStandardMaterial({color:0x4b5a62,emissive:0,roughness:.3});const w=b(.3,.75,.06,0,.6+Math.sin(a)*.88,8.25,Math.cos(a)*.88);w.rotation.y=a;w.material=fener}
cl(1.08,1.08,.12,T,.6,8.92,0);const kb=ball3(.98,0x6d8a94,.6,8.95,0,kiz);kb.scale.y=.85;cl(.3,.42,.35,0x5f7a84,.6,9.85,0);cl(0,.32,.75,0x5f7a84,.6,10.35,0);cl(.035,.05,2.2,0xd8dde2,.6,11.6,0);
const by=new THREE.Mesh(new THREE.PlaneGeometry(1.25,.8,8,1),new THREE.MeshStandardMaterial({side:THREE.DoubleSide,roughness:.9,map:tex(192,128,g=>{g.fillStyle='#e30a17';g.fillRect(0,0,192,128);g.fillStyle='#fff';g.beginPath();g.arc(70,64,32,0,7);g.fill();g.fillStyle='#e30a17';g.beginPath();g.arc(78,64,25.6,0,7);g.fill();g.fillStyle='#fff';g.beginPath();for(let i=0;i<10;i++){const a=Math.PI+i*Math.PI/5,r=i%2?6.2:16;g.lineTo(112+Math.cos(a)*r,64+Math.sin(a)*r)}g.fill()})}));by.position.set(1.25,12.2,0);kiz.add(by);kiz.userData.bayrak=by;
b(1.4,.18,3,0x7a5a3a,-2.2,.7,4)}
// Galata yakası
{const tep=(x,z,r,h)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,12,0,6.3,0,1.57),M(0x7c8f62));m.scale.set(r,h,r*.55);m.position.set(x,-.7,z);m.receiveShadow=true;G_uzak.add(m)};tep(-24,-42,19,4.5);tep(-46,-44,20,5);tep(44,-46,24,5);
const yuk=(x,z)=>{let y=0;for(const[a,b,r,h]of[[-24,-42,19,4.5],[-46,-44,20,5],[44,-46,24,5]]){const q=1-((x-a)/r)**2-((z-b)/(r*.55))**2;if(q>0)y=Math.max(y,h*Math.sqrt(q))}return y-.9};
const L=[];for(const[a,b,r]of[[-24,-42,19],[-46,-44,20],[44,-46,24]])for(let i=0;i<34;i++){const an=R(0,6.28),q=Math.sqrt(R(.02,.86)),x=a+Math.cos(an)*r*q,z=b+Math.sin(an)*r*.55*q;if(Math.hypot(x+18,z+39)<3.4||L.some(e=>Math.hypot(e[0]-x,e[2]-z)<2.5))continue;L.push([x,yuk(x,z)-.3,z,R(2.2,3),R(2.8,4.6),R(2,2.6),R(-.3,.3)])}evler(G_uzak,L);
const U=[];for(let i=0;i<60;i++)U.push([R(-70,80),R(.6,3),R(-78,-68),R(2.4,3.6),R(2.4,4.6),R(2,3),R(-.2,.2)]);evler(G_uzak,U);const u=new THREE.Mesh(new THREE.SphereGeometry(1,40,12,0,6.3,0,1.57),M(0x6d8a63));u.scale.set(110,6,14);u.position.set(0,-.7,-80);G_uzak.add(u);
// kule
const gx=-18,gz=-39,y0=3;const c=(a,b,h,cl2,y)=>cyl(a,b,h,cl2,gx,y0+y,gz,G_uzak);c(2.2,2.5,9.5,0xc9b79a,4.5);for(const y of[3,6.4])c(2.42,2.45,.2,0xb09c7c,y);c(2.7,2.4,.5,0x9d8a6b,9.3);c(2,2,1.9,0xd6c6a8,10.4);c(2.35,2.35,.18,0x8d7b62,11.4);c(0,2.3,4,0x48606c,13.4);c(.04,.04,1.4,0xd9c070,15.9);
for(let a=0;a<6.28;a+=.52)box(.4,.95,.3,0x2f3438,gx+Math.sin(a)*2,y0+10.4,gz+Math.cos(a)*2,G_uzak).rotation.y=a;for(const y of[2,5,7.8])box(.45,.8,.2,0x2f3438,gx,y0+y,gz+2.36,G_uzak);
// tepedeki cami
const cx=16,cz=-79,cy=5;box(9,4,7,0xd9d2c2,cx,cy+2,cz,G_uzak);ball3(3.6,0x7d929c,cx,cy+4.4,cz,G_uzak);for(const d of[-3.6,3.6])ball3(1.5,0x7d929c,cx+d,cy+4,cz+2,G_uzak);for(const x of[-6,6]){cyl(.35,.42,12,0xe6dfd0,cx+x,cy+6,cz,G_uzak);cyl(0,.45,2.2,0x55707f,cx+x,cy+13,cz,G_uzak)}}
// Boğaz Köprüsü
{const z0=-60,k=0xd3dae0;box(64,.6,2.4,0xaab3ba,24,7,z0,G_uzak);for(const x of[6,42]){for(const d of[-1.3,1.3])box(.9,19,.6,k,x,9,z0+d,G_uzak);for(const y of[17.5,12.5])box(.9,.8,3,k,x,y,z0,G_uzak)}
const pt=[];for(let i=0;i<=40;i++){const x=6+36*i/40;pt.push(new V(x,8+10*((x-24)/18)**2,z0+1.2))}for(const l of[pt,[new V(-9,7,z0+1.2),new V(6,18,z0+1.2)],[new V(42,18,z0+1.2),new V(57,7,z0+1.2)]]){const c=new THREE.CatmullRomCurve3(l);G_uzak.add(new THREE.Mesh(new THREE.TubeGeometry(c,40,.13,5),M(k)))}
for(let x=7.5;x<41;x+=1.5)box(.07,.1+10*((x-24)/18)**2+.9,.07,k,x,7.4+5*((x-24)/18)**2,z0+1.2,G_uzak)}
// vapur ve sandal
{vapur=new THREE.Group();scene.add(vapur);const b=(w,h,d,c,x,y,z=0)=>box(w,h,d,c,x,y,z,vapur);const s=new THREE.Shape();s.moveTo(-4.4,1);s.lineTo(4.9,1);s.lineTo(4,0);s.lineTo(-3.9,0);const gv=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:2.2,bevelEnabled:false}),M(0x1d2a33));gv.position.z=-1.1;vapur.add(gv);b(9,.12,2.3,0xc33a2c,.1,1.05);b(7.4,1,1.9,0xf6f1e4,-.1,1.6);b(6,.9,1.7,0xf6f1e4,-.2,2.6);b(7.6,.1,2.2,0xd9cdb2,-.1,2.12);b(6.3,.1,2,0xd9cdb2,-.2,3.1);b(1.3,.8,1.4,0xf6f1e4,2,3.5);
for(let i=0;i<8;i++){b(.5,.45,1.95,0x3a5163,-3+i*.82,1.65);if(i<7)b(.45,.4,1.75,0x3a5163,-2.7+i*.82,2.65)}cyl(.42,.48,1.7,0xe0b23a,-.6,3.9,0,vapur);cyl(.44,.44,.4,0x1b1b1b,-.6,4.75,0,vapur);vapur.position.set(-40,-.75,-24);
sandal=new THREE.Group();scene.add(sandal);const ss=kure(1,1.3,.42,.5,0,0,0,18,10),p=ss.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>.08)p.setY(i,.08);ss.computeVertexNormals();const sm=new THREE.Mesh(ss,M(0x2f7fb0));sandal.add(sm);box(1.9,.04,.7,0x9a6b3d,0,.1,0,sandal);box(.25,.08,.8,0xf4efe0,.3,.17,0,sandal);sandal.position.set(-5,-.5,-20.5);sandal.rotation.y=.5}
// martılar
for(let i=0;i<9;i++){const g=new THREE.Group(),w=[];const gv=new THREE.Mesh(kure(.09,.8,.8,2.6,0,0,0,8,6),M(0xf7f7f4));g.add(gv);for(const k of[-1,1]){const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute([0,0,-.12,0,0,.14,k*.42,.05,.06,0,0,-.12,k*.42,.05,.06,k*.4,.05,-.1,k*.4,.05,-.1,k*.42,.05,.06,k*.85,0,-.14],3));h.computeVertexNormals();const m=new THREE.Mesh(h,new THREE.MeshStandardMaterial({color:0xf2f4f4,side:THREE.DoubleSide}));g.add(m);w.push(m)}g.scale.setScalar(1.25);scene.add(g);martilar.push({g,w,r:R(4,11),a:R(0,6),h:R(9,13),v:R(.25,.5),x:R(-5,6),z:R(-34,-24)})}
function manzara(t,gece){deniz.material.uniforms.t.value=t;deniz.material.uniforms.isik.value=Math.max(.12,(1-gece)*(rain.visible?.65:1));
for(const m of isikli)m.emissive.setScalar(gece>.35?.95*Math.min(1,(gece-.35)*3):0);fener.emissive.set(gece>.3?0xffc060:0);
vapur.position.x=(t*1.5+34)%110-55;vapur.position.y=-.75+Math.sin(t*1.1)*.06;vapur.rotation.x=Math.sin(t*.9)*.02;sandal.position.y=-.5+Math.sin(t*1.6)*.08;sandal.rotation.z=Math.sin(t*1.3)*.06;
const b=kiz.userData.bayrak.geometry.attributes.position;for(let i=0;i<b.count;i++)b.setZ(i,Math.sin(t*5-(b.getX(i)+.6)*5)*.1*(b.getX(i)+.62));b.needsUpdate=true;
for(const m of martilar){const a=m.a+t*m.v;m.g.position.set(m.x+Math.cos(a)*m.r,m.h+Math.sin(t*.7+m.a)*.6,m.z+Math.sin(a)*m.r*.5);m.g.rotation.y=-a+(m.v>0?0:Math.PI);const k=Math.sin(t*7+m.a*5)*.55*(Math.sin(t*.6+m.a)>-.2?1:.15);m.w[0].rotation.z=-k;m.w[1].rotation.z=k}}
function gorunum(){const c=cam.position;const s=ayar.saha=='sahil';G_bati.visible=!s&&c.x>-19;G_dogu.visible=!s&&c.x<19;G_guney.visible=!s&&c.z<13;G_kuzey.visible=!s&&c.z>-10.5;if(G_okul.visible!==(sahaSu=='okul'&&c.z>-10.5))G_okul.visible=sahaSu=='okul'&&c.z>-10.5}
