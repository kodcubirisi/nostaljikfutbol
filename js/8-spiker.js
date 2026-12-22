// ── Mahalle spikeri: erkek ses hazır kayıttır (spiker-erkek.js); Ahenk Cep Türkçe TTS cihazda çalışır, üretilen cümleler saklanır ──
const SPK={basla:['Mahalle maçı başladı! Haydi bakalım çocuklar.','Top ortada, maç başlıyor!'],
gol:['Goool! Golü atan {ad}!','{ad} vurdu ve gol!'],gol0:['Goool! Mahalle ayağa kalktı!'],skor:['Skor {a}, {b}.'],
kurtar:['{ad} kurtardı! Harika kaleci!'],kacti:['Az farkla dışarı!','Şut dışarı çıktı.'],faul:['Faul var mı, yok mu? Yine tartışıyorlar.'],
korner:['Korner! Herkes ceza sahasına koşuyor.'],penalti:['Penaltı! Mahalle nefesini tuttu.'],pengol:['Penaltı gol oldu!'],penkac:['Penaltı kaçtı!'],seri:['Maç berabere bitti. Şimdi penaltılara geçiyoruz!'],
cam:['Eyvah, cam kırıldı!'],deniz:['Top denize kaçtı! Kim alacak şimdi?'],bahce:['Top huysuz komşunun bahçesine kaçtı!'],kus:['Topun sahibi küstü! Topunu alıp gidiyor.'],baris:['Barıştılar, maç devam ediyor.'],
kedi:['Sahaya bir kedi girdi!'],kopek:['Köpek topu kaptı, kaçıyor!'],simit:['Simitçi sahanın ortasından geçiyor.'],eve:['Annesi çağırdı, bir oyuncu eve gidiyor.'],cocuk:['Sahanın kenarına iki çocuk daha geldi.'],
devre:['Beşte devre! Biraz dinlenelim.'],sondk:['Ezana otuz saniye kaldı!'],son:['Ve maç bitti! Haydi herkes evine.'],topla:['{ad} topla ilerliyor.','{ad} kaleye gidiyor!'],calim:['{ad} çalımı attı, geçti gitti!'],kayma:['{ad} kayarak topu aldı!'],kafa:['{ad} kafayı vurdu!'],
yetenek:['{ad} özel yeteneğini kullandı! {y}!'],
yaklas:['{ad} kaleye yaklaşıyor, dikkat!','{ad} geliyor! Vuracak mı, vuracak mı?'],yaklas0:['Tehlikeli geliyorlar!','Kale önü karıştı, kale önü!','İşte fırsat, işte fırsat!'],vurus:['{ad} vurdu!'],ucus:['{ad} uçtu ve kurtardı! İnanılmaz!'],
golvar:['Hakem golü verdi!'],golyok:['Hakem golü saymadı!'],hakemf:['Hakem düdüğünü çaldı, faul!'],hakemy:['Hakem devam dedi, faul yok!'],karis:['Hakem yanlış gördü, ortalık karıştı!','Eyvah, herkes hakemin başında!'],tatli:['Tatlıya bağladılar, maç devam ediyor!'],
seyirci:['Seyirciler çoğalıyor, mahalle maça akın ediyor!'],tenha:['Seyircilerin bir kısmı evine dönüyor.'],cay:['Eyvah, esnafın çayı devrildi!'],kovala:['Esnaf çocukları kovalıyor, kaçın çocuklar!'],agir:['Ne kayma ama! Tertemiz aldı topu!'],
mola:['Gazoz molası! Bakkal amcaya teşekkürler.']};
const SAYI=['sıfır','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz','on'],sayi=n=>n<=10?SAYI[n]:n<20?'on '+SAYI[n-10]:String(n);
const spiker={mod:'erkek',durum:'kapali',yuzde:0,klip:new Map(),bekle:[],suan:null,calan:null,onem:0,sonKonus:0,db:null,hata:''};
try{const m=localStorage.getItem('mm95-spiker');if(['erkek','ahenk','cihaz','kapali'].includes(m))spiker.mod=m}catch(e){}
const spBant=document.createElement('div');spBant.id='spiker';spBant.hidden=true;document.body.append(spBant);let spBantT=0;
function spDurum(){const s=spiker,e=$('spdurum');if(e)e.textContent=s.mod=='kapali'?'Spiker kapalı.':s.mod=='erkek'?'Hazır kayıt: indirme yok, internetsiz çalışır.':s.mod=='cihaz'?'Telefonun ya da bilgisayarın kendi Türkçe sesi kullanılır.':s.durum=='hazir'?'Ahenk hazır.':s.durum=='hata'?'Ahenk açılamadı ('+s.hata+'). Şimdilik cihazın sesi konuşuyor.':s.durum=='iniyor'?`Ahenk hazırlanıyor, %${s.yuzde}`:'İlk kullanımda yaklaşık 21 MB iner, sonra cihazında çalışır.'}
// üretilen klipler IndexedDB'de tutulur: ikinci maçta beklemeden çalar
function spDepo(){return spiker.db||(spiker.db=new Promise(r=>{try{const q=indexedDB.open('mm95-ses',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}}))}
async function spOku(t){const d=await spDepo();if(!d)return null;return new Promise(r=>{const q=d.transaction('k').objectStore('k').get(t);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)})}
async function spYaz(t,v){const d=await spDepo();if(d)try{d.transaction('k','readwrite').objectStore('k').put(v,t)}catch(e){}}
function spTampon(v){const b=ac.createBuffer(1,v.ses.length,v.hiz),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=v.ses[i]/32768;return b}
function spHata(m){const s=spiker;s.durum='hata';s.hata=m;s.bekle.forEach(b=>b.soyle&&b.soyle());s.bekle=[];s.suan=null;if(s.isci){s.isci.terminate();s.isci=null}clearTimeout(s.saat);spDurum();if(state!='wait')note('Ahenk sesi açılamadı, cihazın sesi kullanılacak.',4)}
function spNobet(){clearTimeout(spiker.saat);spiker.saat=setTimeout(()=>spHata('yanıt vermedi'),120000)}
function spAc(){const s=spiker;if(s.mod!='ahenk'||s.isci||s.durum=='hata')return;s.durum='iniyor';s.yuzde=0;spDurum();
try{const mob=/Android|iPhone|iPad|Mobi/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&matchMedia('(pointer:coarse)').matches,ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
s.isci=new Worker(URL.createObjectURL(new Blob([AHENK_ISCI],{type:'text/javascript'})),{type:'classic'});
s.isci.onerror=e=>{e.preventDefault&&e.preventDefault();spHata('işçi başlamadı')};
s.isci.onmessage=({data:m})=>{if(m.type=='error'){if(m.stage=='init'||m.broken)return spHata(m.kind=='network'?'indirilemedi':m.kind=='memory'?'bellek yetmedi':'çalışmadı');clearTimeout(s.saat);const b=s.suan;s.suan=null;b&&b.soyle&&b.soyle();return spSira()}
if(m.type=='ready'){clearTimeout(s.saat);s.durum='hazir';spDurum();return spSira()}
if(m.type=='audio'){clearTimeout(s.saat);const b=s.suan;s.suan=null;if(b){const oran=m.sampleRate>=40000?2:1,ses=new Int16Array(m.audio.length/oran|0);for(let i=0;i<ses.length;i++){const x=oran==2?(m.audio[2*i]+m.audio[2*i+1])/2:m.audio[i];ses[i]=Math.max(-32768,Math.min(32767,x*32767))}const v={ses,hiz:m.sampleRate/oran};spYaz(b.t,v);s.klip.set(b.t,spTampon(v));b.soyle&&b.soyle()}return spSira()}
spNobet();if(m.type=='status'&&m.stage=='download'&&m.total){s.yuzde=Math.round(m.loaded/m.total*100);spDurum()}};
spNobet();s.isci.postMessage({type:'init',modelBase:window.AHENK_MODEL||'https://huggingface.co/ozgurguler/ahenk-cep-tr/resolve/main/onnx/',pyBase:'https://ozguradmin.github.io/ahenk-turkish-tts/py/',variant:'f16',ep:'wasm',device:{ios,mobile:mob,webkit:ios},maxThreads:0,front:'js'})}catch(e){spHata('desteklenmiyor')}}
// sırada bekleyeni üretir; canlı istenen cümle öne geçer
async function spSira(){const s=spiker;if(s.suan||!s.bekle.length)return;const b=s.suan=s.bekle.shift();if(!s.klip.has(b.t)){const v=await spOku(b.t).catch(()=>null);if(v&&v.ses){try{s.klip.set(b.t,spTampon(v))}catch(e){}}}
if(s.klip.has(b.t)){s.suan=null;b.soyle&&b.soyle();return spSira()}
if(s.durum!='hazir'){s.suan=null;s.bekle.unshift(b);return}
spNobet();s.isci.postMessage({type:'say',id:1,text:b.t,style:'neutral',steps:8,speed:1.08,seed:3})}
function spIste(t,soyle){const s=spiker;if(s.mod!='ahenk'||s.durum=='hata')return soyle&&soyle();if(s.klip.has(t))return soyle&&soyle();const i=s.bekle.findIndex(b=>b.t==t);if(i>=0&&!soyle)return;if(i>=0)s.bekle.splice(i,1);if(s.suan&&s.suan.t==t){if(soyle)s.suan.soyle=soyle;return}s.bekle[soyle?'unshift':'push']({t,soyle});spSira()}
// eski mahalle hoparlörü gibi duyulsun
function spCal(t){const s=spiker,b=s.klip.get(t);if(!b||mute)return;if(s.calan)try{s.calan.stop()}catch(e){}const q=ac.createBufferSource(),f=ac.createBiquadFilter(),p=ac.createBiquadFilter(),g=ac.createGain();q.buffer=b;q.playbackRate.value=s.onem>=3?1.09:s.onem>2?1.06:1;f.type='highpass';f.frequency.value=260;p.type='peaking';p.frequency.value=1900;p.gain.value=5;g.gain.value=1.15;q.connect(f).connect(p).connect(g).connect(ac.destination);if(window.speechSynthesis)speechSynthesis.cancel();q.start();s.calan=q;q.onended=()=>{if(s.calan==q){s.calan=null;s.onem=0}}}
function spCihaz(t){if(mute||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),v=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang));if(v)u.voice=v;u.lang='tr-TR';u.rate=1.1;u.onend=u.onerror=()=>{spiker.onem=0};speechSynthesis.speak(u)}
async function erkekCal(t,z){const s=spiker,b64=ERKEK[t],k='E|'+t;if(!b64)return;if(!s.klip.has(k)){try{const h=atob(b64),u=new Uint8Array(h.length);for(let i=0;i<u.length;i++)u[i]=h.charCodeAt(i);s.klip.set(k,await new Promise((r,x)=>{const p=ac.decodeAudioData(u.buffer,r,x);p&&p.catch&&p.catch(x)}))}catch(e){return spCihaz(t)}}if(s.mod=='erkek'&&s.sonKonus==z)spCal(k)}
const doldur=(t,o)=>t.replace(/\{(\w+)\}/g,(_,k)=>o[k]);
// onem: 1 sohbet, 2 olay, 3 gol. Düşük önemli söz yükseğini kesmez.
function anlat(tur,o={},onem=2){const s=spiker;if(s.mod=='kapali'||!ac)return;const simdi=performance.now();if(s.onem&&simdi-s.sonKonus>6000)s.onem=0;if(s.onem>=onem&&(s.calan||simdi-s.sonKonus<2600)&&!(tur=='skor'))return;
const L=SPK[tur].map(t=>doldur(t,o)),t=L.find(x=>s.klip.has(x)&&Math.random()<.6)||pick(L);if(onem==1&&s.mod=='ahenk'&&s.durum!='hata'&&!s.klip.has(t))return spIste(t);
if(s.mod=='erkek'){const Y=SPK[tur].map(q=>[doldur(q,o),doldur(q,{...o,ad:'Kaptan'})]),tam=Y.filter(y=>ERKEK[y[0]]),[yaz,yedekSes]=pick(tam.length?tam:Y);s.onem=onem;s.sonKonus=simdi;spBant.textContent='📢 '+yaz;spBant.hidden=false;spBantT=3.4;return erkekCal(ERKEK[yaz]?yaz:yedekSes,simdi)}
s.onem=onem;s.sonKonus=simdi;spBant.textContent='📢 '+t;spBant.hidden=false;spBantT=3.4;
if(s.mod=='cihaz'||s.durum=='hata')return spCihaz(t);spIste(t,()=>{if(performance.now()-simdi<4500){if(s.klip.has(t))spCal(t);else if(s.durum=='hata')spCihaz(t)}})}
function spHazirla(){const s=spiker;if(s.mod!='ahenk')return;spAc();const genel=['basla','korner','penalti','pengol','penkac','cam','deniz','bahce','kus','kopek','kedi','simit','cocuk','eve','mola','kacti','faul','baris','seri','sondk','son','devre','gol0','yaklas0','golvar','golyok','hakemf','hakemy','karis','tatli','seyirci','tenha','cay','kovala','agir'];
SPK.basla.forEach(t=>spIste(t));for(const k of kids){(k.gk?[...SPK.kurtar,...SPK.ucus]:SPK.gol).forEach(t=>spIste(doldur(t,{ad:k.name})))}for(const g of genel)SPK[g].forEach(t=>spIste(t));for(const k of kids)if(!k.gk)for(const g of['yaklas','vurus','topla','calim','kayma','kafa'])SPK[g].forEach(t=>spIste(doldur(t,{ad:k.name})));
for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a+b)spIste(doldur(SPK.skor[0],{a:sayi(a),b:sayi(b)}))}
function spMod(m){spiker.mod=m;try{localStorage.setItem('mm95-spiker',m)}catch(e){}if(spiker.calan)try{spiker.calan.stop()}catch(e){}spiker.bekle=[];if(m=='ahenk'&&spiker.durum=='hata')spiker.durum='kapali';if(m=='ahenk'&&state!='wait')spHazirla();spDurum();document.querySelectorAll('[data-sp]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sp==m))}
const spSecici=()=>{const d=document.createElement('div');d.className='secici';for(const[m,ad]of[['erkek','Erkek'],['ahenk','Kadın (Ahenk)'],['cihaz','Cihaz'],['kapali','Kapalı']]){const b=document.createElement('button');b.type='button';b.textContent=ad;b.dataset.sp=m;b.setAttribute('aria-pressed',spiker.mod==m);b.onclick=()=>spMod(m);d.append(b)}return d};
