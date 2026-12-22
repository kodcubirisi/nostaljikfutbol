// kamerayla saha arasında kalan evler saydamlaşır
function fade(list,on){if(list.on===on)return;list.on=on;for(const o of list)o.traverse(m=>{if(m.material)for(const a of[].concat(m.material)){a.transparent=on;a.opacity=on?.07:1;a.depthWrite=!on;a.needsUpdate=true}})}
const southL=[south];
// arabesk (hicaz havasında özgün ezgi + darbuka)
const hicaz=[440,466,554,587,659,698,784,880],ezgi=[4,4,5,4,3,2,3,-1,3,4,3,2,1,2,1,0,4,6,5,4,5,4,3,-1,2,3,2,1,0,-1,0,-1];
let mStep=0,mT=0;
function arabesk(dt){if((mT-=dt)>0||!ac)return;mT=.23;const v=Math.max(.15,1-Math.abs(car.g.position.x)/35),n=ezgi[mStep%ezgi.length],t=ac.currentTime;
if(n>=0){const o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.value=hicaz[n];l.frequency.value=6.5;lg.gain.value=hicaz[n]*.018;l.connect(lg).connect(o.frequency);f.type='lowpass';f.frequency.value=1700;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.09*v,t+.04);g.gain.exponentialRampToValueAtTime(.001,t+.42);o.connect(f).connect(g).connect(ac.destination);o.start(t);l.start(t);o.stop(t+.45);l.stop(t+.45)}
const k=mStep%8;if(k==0||k==4)burst(140,.2,.35*v);else if(k!=1&&k!=5)burst(2500,.05,.07*v,'highpass');mStep++}

// ses
let ac,rainGain;
function tone(f,d,type='square',v=.05,to=f){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function noise(freq,v){const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R(-1,1);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=freq;g.gain.value=v;s.connect(f).connect(g).connect(ac.destination);s.start();return g}
const horn=()=>{tone(390,.5,'sawtooth',.08);tone(490,.5,'sawtooth',.06)};
const bubs=[];
let mute=false,forceRain=false,chantT=4,hurt=null;
function say(p,t,voice){const d=document.createElement('div');d.className='bub';d.textContent=t;if(p.name){const n=document.createElement('b');const sp=document.createElement('span');sp.textContent=p.name;n.append(sp);n.style.color=p.team?'#1e5fbf':'#b83227';d.prepend(n)}document.body.append(d);bubs.push({d,p,t:2.6});
if(voice&&!mute&&!spiker.calan&&!spiker.onem&&window.speechSynthesis&&!speechSynthesis.speaking){const u=new SpeechSynthesisUtterance(t.replace(/[A-ZÇĞİÖŞÜ]{3,}/g,m=>m.toLocaleLowerCase('tr').replace(/(.)\1{2,}/g,'$1$1')));u.lang='tr-TR';u.pitch=R(1.3,1.9);u.rate=1.15;u.volume=.6;speechSynthesis.speak(u)}else tone(R(500,900),.15,'triangle',.06,R(600,1100))}
let msgT=0;function note(t,s=3){$('msg').textContent=t;$('msg').hidden=false;msgT=s}
function ask(html,btns){const p=$('panel');p.innerHTML=html+'<div></div>';for(const[t,f]of btns){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{p.hidden=true;f()};p.lastChild.append(b)}p.hidden=false}
