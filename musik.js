/* Musik mit Grusel-Regler.
   MUSIK.grusel(staerke, sekunden)  -> wird stufenlos langsamer, tiefer, dumpfer und halliger (0 = fröhlich, 1 = voll)
   MUSIK.normal(sekunden)           -> weich zurück; MUSIK.normal(0) = sofort (30 ms, damit es nicht knackt)
   MUSIK.grund                      -> wie schräg es in Ruhe klingt (z. B. in Nacht 5 immer ein bisschen) */
let AC;
const STUECK={datei:'ton/lied.mp3',schleife:[.4,91.3746],tempo:.86}; // Nahtlose Schleife, eine Spur langsamer als aufgenommen
const GRUSEL={tempo:.66,hoehen:[20000,900],hall:.38,trocken:.8,leiern:.007}; // Werte bei voller Stärke

// Baut die Kette Quelle -> Tiefpass -> trocken + Hall -> Lautstärke. ctx kann auch ein OfflineAudioContext sein (zum Testen).
function musikKette(ctx,puffer){
 const q=ctx.createBufferSource(),tief=ctx.createBiquadFilter(),trocken=ctx.createGain(),nass=ctx.createGain(),raum=ctx.createConvolver(),q2=ctx.createBufferSource(),g2=ctx.createGain(),laut=ctx.createGain(),lfo=ctx.createOscillator(),leiern=ctx.createGain();
 q.buffer=puffer;q.loop=true;[q.loopStart,q.loopEnd]=STUECK.schleife;
 tief.type='lowpass';tief.Q.value=.5;lfo.frequency.value=.45;
 // Dasselbe Lied noch einmal, rückwärts und halb so schnell. Man hört es erst in den späten Nächten.
 const r_=ctx.createBuffer(1,puffer.length,puffer.sampleRate),R0=puffer.getChannelData(0),R1=r_.getChannelData(0);for(let i=0,n=R0.length;i<n;i++)R1[i]=R0[n-1-i];q2.buffer=r_;q2.loop=true;g2.gain.value=0;q2.connect(g2).connect(tief);
 // Hallraum aus abklingendem Rauschen
 const n=Math.floor(ctx.sampleRate*3),ir=ctx.createBuffer(2,n,ctx.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);let g=0;for(let i=0;i<n;i++){g+=(Math.random()*2-1-g)*.35;d[i]=g*(1-i/n)**3}}raum.buffer=ir;
 q.connect(tief);tief.connect(trocken).connect(laut);tief.connect(raum).connect(nass).connect(laut);laut.connect(ctx.destination);lfo.connect(leiern).connect(q.playbackRate);
 const hoch=Math.min(GRUSEL.hoehen[0],ctx.sampleRate*.45);
 const regler=[[q.playbackRate,p=>STUECK.tempo*GRUSEL.tempo**p],[tief.frequency,p=>Math.max(620,hoch*(GRUSEL.hoehen[1]/hoch)**p)],[nass.gain,p=>Math.min(.62,GRUSEL.hall*p)],[trocken.gain,p=>1-(1-GRUSEL.trocken)*p],[leiern.gain,p=>GRUSEL.leiern*p*Math.max(1,p)],[g2.gain,p=>Math.max(0,p-.8)*.5],[q2.playbackRate,p=>.5*STUECK.tempo*GRUSEL.tempo**Math.max(0,p-1)]];
 const weich=x=>x*x*(3-2*x);
 // Fährt ab Zeitpunkt t in s Sekunden von Stärke a nach b. Viele kleine Rampen ergeben eine glatte Kurve.
 const fahre=(a,b,t,s)=>{s=Math.max(.03,s);const m=Math.ceil(Math.min(60,4+s*10));for(const[P,f]of regler){P.cancelScheduledValues(t);P.setValueAtTime(f(a),t);for(let i=1;i<=m;i++)P.linearRampToValueAtTime(f(a+(b-a)*weich(i/m)),t+s*i/m)}};
 return{q,q2,lfo,laut,fahre,weich}
}

const MUSIK=(()=>{
 let k=null,von=0,bis=0,t0=0,sek=0,an=true,pegel=.3,platz=1,ruhepause=1;
 // Nach gut zwei Minuten verschwindet die Musik für eine Weile fast ganz. So nutzt sie sich nicht ab, und die Stille gehört auch dazu.
 const atmen=()=>setTimeout(()=>{ruhepause=.1;lautstaerke(5);setTimeout(()=>{ruhepause=1;lautstaerke(6);atmen()},24e3+Math.random()*16e3)},11e4+Math.random()*5e4);atmen();
 const daten=async()=>{if(document.readyState=='loading')await new Promise(r=>addEventListener('DOMContentLoaded',r));try{const e=document.getElementById('ton-tag');if(e){const s=atob(e.textContent),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);e.remove();return u.buffer}const r=await fetch(STUECK.datei);if(!r.ok)throw r.status;return r.arrayBuffer()}catch{return null}};
 const jetzt=()=>!k?bis:von+(bis-von)*k.weich(sek?Math.min(1,(AC.currentTime-t0)/sek):1);
 const ziel=(p,s)=>{p=Math.max(0,Math.min(1.75,p));if(p==bis&&k)return;if(!k){bis=p;sek=s;return}const a=jetzt();von=a;bis=p;t0=AC.currentTime;sek=Math.max(.03,s);k.fahre(a,p,t0,s)};
 const lautstaerke=lang=>k&&k.laut.gain.setTargetAtTime(an?pegel*platz*ruhepause:0,AC.currentTime,lang||(platz<1?.12:.35));
 async function start(){const b=await daten();if(!b)return;let puffer;try{puffer=await AC.decodeAudioData(b)}catch{return}
  const K=musikKette(AC,puffer);K.laut.gain.value=0;K.fahre(0,0,AC.currentTime,0);K.q.start();K.q2.start();K.lfo.start();const soll=bis,s=sek||5;k=K;von=bis=0;sek=0;lautstaerke();ziel(soll,s)}
 // iPad und iPhone: Im Stumm-Modus schweigen Browserspiele, Videos aber nicht. Also meldet sich das Spiel als Wiedergabe an.
 // Neuere Geräte haben dafür einen Schalter, ältere brauchen ein lautloses Musikstück, das nebenher läuft.
 let lautlos=null;const alsWiedergabe=()=>{if(navigator.audioSession){try{navigator.audioSession.type='playback'}catch{}return}
  if(!(/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1))return;
  if(!lautlos){lautlos=new Audio('data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==');lautlos.loop=true;lautlos.setAttribute('playsinline','')}if(lautlos.paused&&!document.hidden)lautlos.play().catch(()=>{})};
 alsWiedergabe();
 const wecken=()=>{alsWiedergabe();if(!AC){try{AC=new AudioContext()}catch{return}start()}else if(AC.state!='running'&&!document.hidden)AC.resume().catch(()=>{})};
 // Safari auf iPad und iPhone gibt den Ton erst frei, wenn der Finger wieder hochgeht.
 for(const e of['pointerdown','pointerup','touchend','click','keydown'])addEventListener(e,wecken,true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)lautlos?.pause();if(AC)(document.hidden?AC.suspend():AC.resume()).catch(()=>{})});
 /* Geräusche, alle im Browser erzeugt. g = ob Geräusche an sind. */
 let g=true,rausch=null,reg=null;
 const puffer=()=>rausch??=(()=>{const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return b})();
 const ton=(f0,f1,d,v,typ='sine',t=0)=>{if(!AC||!g)return;const o=AC.createOscillator(),h=AC.createGain(),s=AC.currentTime+t;o.type=typ;o.frequency.setValueAtTime(f0,s);o.frequency.exponentialRampToValueAtTime(f1,s+d);h.gain.setValueAtTime(.0001,s);h.gain.exponentialRampToValueAtTime(v,s+Math.min(.02,d/4));h.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(h).connect(AC.destination);o.start(s);o.stop(s+d+.02)};
 const zisch=(d,v,f,typ='bandpass',q=.7,t=0)=>{if(!AC||!g)return;const s=AC.createBufferSource(),b=AC.createBiquadFilter(),h=AC.createGain(),z=AC.currentTime+t;s.buffer=puffer();s.loop=true;b.type=typ;b.frequency.value=f;b.Q.value=q;h.gain.setValueAtTime(.0001,z);h.gain.exponentialRampToValueAtTime(v,z+.03);h.gain.exponentialRampToValueAtTime(.0001,z+d);s.connect(b).connect(h).connect(AC.destination);s.start(z,Math.random());s.stop(z+d+.05)};
 const laerm={klick(){zisch(.03,.05,2600,'bandpass',1.2)},roehre(an){if(an){ton(70,38,.3,.16);zisch(.5,.025,5200,'highpass',.5,.04);ton(180,7800,.5,.012,'sine',.05)}else{ton(5200,90,.32,.03);ton(64,34,.22,.12,'sine',.05)}},platte(s=1){for(let t=0;t<s;t+=.03+Math.random()*.09)zisch(.022,.018+Math.random()*.022,900+Math.random()*900,'bandpass',3,t)},rollo(){for(let i=0;i<13;i++){zisch(.045,.07,700+i*30,'bandpass',1.4,i*.048);ton(140,90,.04,.03,'triangle',i*.048)}ton(90,46,.18,.16,'sine',.64)},tuer(){ton(240,150,.09,.06,'triangle');zisch(.16,.05,480,'lowpass',.7,.1);ton(82,44,.2,.16,'sine',.34)},kasse(){ton(1318,1318,.09,.05,'square');ton(1760,1760,.28,.05,'sine',.08);zisch(.08,.06,3200,'bandpass',1,.02)},schreck(){zisch(.55,.42,1500,'bandpass',.35);zisch(.9,.2,3800,'bandpass',.5,.03);ton(980,210,.6,.24,'sawtooth');ton(1390,260,.5,.16,'square');ton(76,34,1.1,.42)},atem(p=0,v=.12){if(!AC||!g)return;const t=AC.currentTime+.05,pan=AC.createStereoPanner();pan.pan.value=p;pan.connect(AC.destination);for(const[z,d,f,k]of[[0,1.25,900,.8],[1.55,1.7,520,1],[3.7,1.2,900,.8],[5.2,1.8,480,1]]){const s=AC.createBufferSource(),b=AC.createBiquadFilter(),h=AC.createGain();s.buffer=puffer();s.loop=true;b.type='bandpass';b.Q.value=1.1;b.frequency.setValueAtTime(f*.7,t+z);b.frequency.linearRampToValueAtTime(f*1.25,t+z+d*.5);b.frequency.linearRampToValueAtTime(f*.6,t+z+d);h.gain.setValueAtTime(.0001,t+z);h.gain.linearRampToValueAtTime(v*k,t+z+d*.45);h.gain.linearRampToValueAtTime(.0001,t+z+d);s.connect(b).connect(h).connect(pan);s.start(t+z,Math.random());s.stop(t+z+d+.05)}},feuer(){for(let i=0;i<26;i++)zisch(.12+Math.random()*.2,.05+Math.random()*.09,500+Math.random()*2600,'bandpass',.8,i*.12+Math.random()*.08);zisch(3.2,.12,420,'lowpass',.4);ton(180,60,3,.05,'sawtooth')},puff(){zisch(.7,.3,500,'lowpass',.5);zisch(.25,.18,2600);ton(120,38,.6,.3)},klopf(v=.2){ton(150,70,.13,Math.min(.5,v*1.4));zisch(.05,v*.5,900)},
  stempel(){ton(170,46,.16,.42,'triangle');zisch(.07,.34,700,'lowpass',.8);zisch(.05,.12,2600,'bandpass',1,.015);ton(620,300,.05,.05,'square',.01)},
  tropf(v=.03){ton(1500,520,.09,v);ton(900,1500,.05,v*.5,'sine',.1)},herz(n=6,v=.16){for(let i=0;i<n;i++){ton(62,38,.16,v,'sine',i*1.05);ton(54,34,.2,v*.75,'sine',i*1.05+.27)}},
  fluester(v=.03,d=3){for(let t=0;t<d;t+=.11+Math.random()*.16)zisch(.07+Math.random()*.12,v*(.4+Math.random()*.6),1700+Math.random()*2600,'bandpass',2.2,t)},
  spieluhr(v=.022){[659,784,988,880,784,659,622].forEach((f,i)=>{ton(f*.97,f*.96,1.5,v,'sine',i*.62*(1+i*.07));ton(f*3.01,f*3,.5,v*.25,'sine',i*.62*(1+i*.07))})},
  knarz(v=.05){for(let i=0;i<9;i++)ton(90+i*7+Math.random()*20,60+i*5,.05,v*(.4+i*.07),'sawtooth',i*.07+Math.random()*.03)},glocke(){ton(2093,2080,1.1,.028);ton(1568,1560,1.3,.022,'sine',.11)},fauchen(){zisch(.9,.13,4200,'bandpass',.6);ton(420,180,.5,.025,'sawtooth')},
  schnurren(){for(let i=0;i<22;i++){ton(52,46,.045,.09,'triangle',i*.052)}},miau(){ton(620,980,.18,.05,'triangle');ton(980,520,.42,.05,'triangle',.17)},
  regen(v){if(!AC)return void(laerm.offen=v);if(!reg){if(!v)return;const s=AC.createBufferSource(),b=AC.createBiquadFilter(),h=AC.createGain();s.buffer=puffer();s.loop=true;b.type='lowpass';b.frequency.value=1500;h.gain.value=0;s.connect(b).connect(h).connect(AC.destination);s.start();reg=h}laerm.offen=v;reg.gain.setTargetAtTime(g?v:0,AC.currentTime,.8)},
  geraeusche(x){g=x;if(reg)reg.gain.setTargetAtTime(g?laerm.offen||0:0,AC.currentTime,.2)}};
 return{...laerm,grund:0,grusel(staerke=1,s=5){ziel(Math.max(staerke,this.grund+staerke*.2),s)},normal(s=5){ziel(this.grund,s)},ruhe(g,s=5){this.grund=g;ziel(g,s)},leiser(x){platz=x?.55:1;lautstaerke()},an(x){an=x;lautstaerke()},pegel(x){pegel=x;lautstaerke()},get staerke(){return jetzt()},get laeuft(){return!!k}}
})();
