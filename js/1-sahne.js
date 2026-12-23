const $=id=>document.getElementById(id),R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],V=THREE.Vector3;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(47,1,.1,300),ren=new THREE.WebGLRenderer({antialias:true});
// Premium görüntüleme: daha dengeli ışık, sıcak tonlar ve yüksek renk derinliği.
ren.outputEncoding=THREE.sRGBEncoding;
ren.toneMapping=THREE.ACESFilmicToneMapping;
ren.toneMappingExposure=1.12;
ren.shadowMap.enabled=true;
ren.shadowMap.type=THREE.PCFSoftShadowMap;

document.body.prepend(ren.domElement);ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const fit=()=>{const v=window.visualViewport,w=Math.round(v&&v.scale==1?v.width:innerWidth),y=Math.round(v&&v.scale==1?v.height:innerHeight);ren.setSize(w,y);cam.aspect=w/y;cam.updateProjectionMatrix()};fit();addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,250));if(window.visualViewport)visualViewport.addEventListener('resize',fit);
scene.background=new THREE.Color(0x9fd0ee);
const hemi=new THREE.HemisphereLight(0xffffff,0x665544,1.05),sun=new THREE.DirectionalLight(0xfff0d0,1.05);sun.position.set(10,20,8);scene.add(hemi,sun);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,far:80});
const M=(c,e)=>new THREE.MeshStandardMaterial({color:new THREE.Color(c).convertSRGBToLinear(),emissive:e||0,roughness:.82});scene.fog=new THREE.Fog(0x9fd0ee,55,140);
function box(w,h,d,c,x,y,z,p=scene){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function ball3(r,c,x,y,z,p=scene){const m=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),M(c));m.castShadow=true;m.position.set(x,y,z);p.add(m);return m}
function sign(t,x,y,z,ry){const c=document.createElement('canvas');c.width=256;c.height=48;const g=c.getContext('2d');g.fillStyle='#1f4e79';g.fillRect(0,0,256,48);g.fillStyle='#fff';g.font='bold 28px Trebuchet MS';g.textAlign='center';g.fillText(t,128,34);const m=new THREE.Mesh(new THREE.PlaneGeometry(4,.75),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(x,y,z);m.rotation.y=ry;scene.add(m)}

// zemin, saha, tebeşir (yer yer silik)
let sahaZemin,EN=4.7;const kaleTas=[];
const ground=box(130,.2,34,0xffffff,0,-.1,1.6);{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#6f6a62';g.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=0;x<9;x++){g.fillStyle=`hsl(35,8%,${R(46,62)}%)`;g.fillRect(x*32-(y%2)*16+1,y*32+1,30,30)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(20,5.6);ground.material.map=t}
function cyl(a,b,h,c,x,y,z,p=scene){const m=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,16),M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function chalk(x1,z1,x2,z2,G0){const n=Math.ceil(Math.hypot(x2-x1,z2-z1)*2);for(let i=0;i<n;i++){if(Math.random()<.18)continue;const t=(i+.5)/n,s=box(.5,.025,.13,0xffffff,x1+(x2-x1)*t,.02,z1+(z2-z1)*t,G0);s.rotation.y=-Math.atan2(z2-z1,x2-x1);s.material.transparent=true;s.material.opacity=R(.72,1)}}
function tebesir(G0,E){chalk(-13,-E,13,-E,G0);chalk(-13,E,13,E,G0);chalk(-13,-E,-13,E,G0);chalk(13,-E,13,E,G0);chalk(0,-E,0,E,G0);
for(let a=0;a<6.28;a+=.52)chalk(Math.cos(a)*2,Math.sin(a)*2,Math.cos(a+.52)*2,Math.sin(a+.52)*2,G0);
for(const s of[-1,1]){chalk(s*13,-3.5,s*10,-3.5,G0);chalk(s*10,-3.5,s*10,3.5,G0);chalk(s*10,3.5,s*13,3.5,G0)}}
const sahaCizgi=new THREE.Group();scene.add(sahaCizgi);tebesir(sahaCizgi,7);
{const c=document.createElement('canvas');c.width=1024;c.height=576;const g=c.getContext('2d');g.fillStyle='#5d5b5a';g.fillRect(0,0,1024,576);for(let i=0;i<14000;i++){g.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,0'},${R(.04,.18)})`;g.fillRect(R(0,1024),R(0,576),R(1,4),R(1,4))}g.strokeStyle='#2225';g.lineWidth=2;for(let i=0;i<14;i++){let x=R(0,1024),y=R(0,576);g.beginPath();g.moveTo(x,y);for(let j=0;j<6;j++)g.lineTo(x+=R(-30,30),y+=R(-20,20));g.stroke()}const t=new THREE.CanvasTexture(c);t.anisotropy=8;const f=new THREE.Mesh(new THREE.PlaneGeometry(27.6,15.4),new THREE.MeshStandardMaterial({map:t,roughness:1}));f.rotation.x=-Math.PI/2;f.position.y=.008;f.receiveShadow=true;scene.add(f);sahaZemin=f}
box(5,.03,.03,0x333333,-13.5,6.3,-10.6);for(let i=0;i<6;i++)box(.55,R(.5,.9),.04,pick([0xffffff,0xd64545,0x4a78c2,0xf2c14e]),-15.5+i*.8,5.9,-10.6);
for(let i=0;i<5;i++)for(let j=0;j<7;j+=2)box(.6,.17,1.22,0xf4efe0,(i==2?-27:-18+i*9)-2.4+j*.8,2.5,-10.5);
for(const x of[-13,13])for(const z of[-2,2])for(let i=0;i<3;i++)kaleTas.push(ball3(.35-i*.07,0x6f6a63,x+R(-.1,.1),.2+i*.35,z));

