// ── Olaylar: kenara gelen çocuklar, annelerin çağırması, izin isteme ──
const SURE=300,yedek=[],gidenler=[],isler=[];let gelisT=R(28,45),anneT=R(38,55),gelis=null;
const sonra=(t,f)=>isler.push({t,f}),bos=()=>state=='play'&&$('panel').hidden,say2=t=>kids.filter(k=>k.team==t).length;
const uzat=n=>{const s=n.toLocaleUpperCase('tr'),i=[...s].map((c,j)=>/[AEIİOÖUÜ]/.test(c)?j:-1).filter(j=>j>=0).pop();return i==null?s:s.slice(0,i+1)+s[i].repeat(3)+s.slice(i+1)};
const hazir=()=>yedek.filter(k=>k.yerinde),oyuncuAlinir=()=>{const h=hazir().length,a=say2(0),b=say2(1);return h&&(a<b||a==b&&h>1&&a<6)};
const enIyiCocuk=l=>[...l].sort((a,b)=>deger(b.o)-deger(a.o))[0];
// takımlar eşitse ikisi birden girer, bir takım eksikse önce onun eksiği kapanır
function girsin(k,t){yedek.splice(yedek.indexOf(k),1);duzelt(k);takimaKat(k,t);k.cd=.5;say(k,t?'Ben de geldim!':'Sağ ol kaptan!',true)}
function kararVer(elle){const h=hazir(),a=say2(0),b=say2(1),rakip=kaptan[1].name;if(!h.length||a>=6&&b>=6)return;
if(b<a){const k=enIyiCocuk(h);girsin(k,1);note(`${rakip} eksiğini kapattı: ${k.name} onlara geçti.`,4);return}
const bekle=[['Şimdi olmasın, beklesinler',()=>{note('Kenarda bekliyorlar. İstersen 👥 düğmesinden oyuna alırsın.',5);say(h[0],'Tamam, biz bekleriz.')}]];
if(a<b)return kartSec(`<h3>Eksiğini kapat</h3><p>Takımın ${a} kişi, rakip ${b} kişi. Kimi oyuna alalım?</p>`,h.map(k=>k.name),nm=>{girsin(h.find(k=>k.name==nm),0);note(nm+' takımına katıldı.',4)},bekle);
if(h.length>1)kartSec(`<h3>${elle?'Kimi alalım?':'“Biz de oynayabilir miyiz?”'}</h3><p>Birini kendi takımına seç, diğeri ${AD(1)} takımına geçecek. Sayılar eşit kalır.</p>`,h.map(k=>k.name),nm=>{const k=h.find(q=>q.name==nm),r=enIyiCocuk(h.filter(q=>q!=k));girsin(k,0);girsin(r,1);note(`${k.name} sana, ${r.name} rakibe katıldı. Takımlar ${say2(0)} - ${say2(1)} oldu.`,5)},bekle)}
function cocuklarGel(){const L=digerleri.splice(0,2);if(!L.length)return;L.forEach((nm,i)=>{const k=cocukYap(nm,(i?-1:1)*22,-8.7);k.yer=new V(yedek.length*1.3-3.2,0,-7.75);yedek.push(k)});gelis=L;anlat('cocuk');note(`${L.join(' ile ')} sahanın kenarına geliyor.`,4)}
function cikar(k){if(owner==k)owner=null;if(recv==k)recv=null;kids.splice(kids.indexOf(k),1);const t=k.team;k.gk=false;gidenler.push(k);roller(t)}
function gider(k,yerine){const t=k.team;anlat('eve');if(k==topSahibi)setTimeout(sahipSec);say(k,'Görüşürüz arkadaşlar!',true);cikar(k);if(yerine){girsin(yerine,t);note(`${k.name} eve gitti, yerine ${yerine.name} girdi.`,5)}else note(`${k.name} eve gitti. ${AD(t)} ${say2(t)} kişi kaldı.`,5)}
function izinIste(k){if(!kids.includes(k))return;if(!bos()||k.down>0)return sonra(1,()=>izinIste(k));const h=hazir();
if(k.team){say(k,kaptan[1].name+', annem çağırdı!',true);return sonra(1.5,()=>{if(!kids.includes(k))return;if(Math.random()<.65)gider(k,enIyiCocuk(hazir()));else{say(kaptan[1],'Biraz daha oyna, sonra gidersin.',true);sonra(1.5,()=>say(k,'Peki, son beş dakika.',true))}})}
say(k,'Kaptan, annem çağırdı!',true);ask(`<h3>${k.name} izin istiyor</h3><p>“Kaptan, annem çağırdı. Eve gidebilir miyim?”</p><p>${h.length?'Kenarda bekleyen var, yerine birini alabilirsin.':'Gönderirsen takımın eksik kalır.'}</p>`,[...h.map(y=>[`Gitsin, yerine ${y.name} girsin`,()=>gider(k,y)]),['Tamam, gidebilirsin',()=>gider(k)],['Biraz daha kal',()=>{say(k,'Peki kaptan, biraz daha oynarım.',true);note(k.name+' oyunda kaldı.')}]])}
function anneCagir(){const L=kids.filter(k=>!(k.down>0)&&!(hurt&&hurt.k==k));if(!L.length)return;const k=pick(L),anne=balc[pick([1,3])],n=uzat(k.name);if(window.speechSynthesis)speechSynthesis.cancel();say(anne,pick([`${n}! Hadi, akşam oldu, eve gel!`,`${n}! Akşam oldu, hadi eve gel yavrum!`,`${n}! Yemek soğuyor, hadi eve!`]),true);{const b=bubs[bubs.length-1];b.t=4;b.d.classList.add('anne')}note(`${k.name} adlı oyuncunun annesi sesleniyor.`);
sonra(2.7,()=>kids.includes(k)&&say(k,'Tamam anneee!',true));
// kaptanlar gitmez; takım iki kişinin altına düşmez
if(k!=me&&k!=kaptan[1]&&say2(k.team)>2&&say2(k.team)>=say2(1-k.team)&&Math.random()<.5)sonra(R(5,8),()=>izinIste(k))}
function olaylar(dt){if(abiMac)return;for(let i=isler.length;i--;){const s=isler[i];if((s.t-=dt)<=0){isler.splice(i,1);s.f()}if(!bos())return}
gelisT-=dt;if(gelisT<0&&!gelis&&clock<SURE-50){gelisT=R(75,110);if(digerleri.length&&yedek.length<3&&Math.random()<.85)cocuklarGel()}
anneT-=dt;if(anneT<0){anneT=R(24,40);anneCagir()}
if(gelis&&gelis.every(nm=>yedek.some(k=>k.name==nm&&k.yerinde))){const L=gelis;gelis=null;say(yedek.find(k=>k.name==L[0]),'Abi, biz de oynayabilir miyiz?',true);sonra(1.4,()=>kararVer())}}
function kenar(dt){for(const k of yedek)if(k.yer){k.yerinde=walk(k,k.yer.x,k.yer.z,3.6,dt);if(k.yerinde){dur(k);k.g.rotation.y=Math.atan2(ball.position.x-k.g.position.x,ball.position.z-k.g.position.z)}}
for(let i=gidenler.length;i--;){const k=gidenler[i],h=k.g.position.x<0?-24:24;if(k.g.position.z>-8.4?walk(k,k.g.position.x,-8.7,3.6,dt):walk(k,h,-8.8,3.6,dt)){if(Math.abs(k.g.position.x)>23.5){k.g.visible=false;scene.remove(k.g);gidenler.splice(i,1)}else k.g.position.z=-8.7}}}
