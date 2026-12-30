/* Düstere Stimmung: je später die Nacht, desto weniger Farbe und Licht. Und ein eigener, tiefer Klang, der nicht zur Musik gehört. */
const DUSTER_=[0,0,.14,.26,.36,.46,.5,.56,.62,.7,.78,.56,.6,.66,.7,.74,.78,.82,.86,.9,.95,.9,.96,.94,.98,1],DUSTER=n=>DUSTER_[n]??1;
const TEILE=[]; // Bausteine, die spiel.js am Ende startet. Jeder bekommt R, den Zugang zum Spiel.
const KORN=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="r"><feTurbulence type="fractalNoise" baseFrequency=".82" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.7 -.55"/></filter><rect width="220" height="220" filter="url(#r)"/></svg>')}")`;
// ort: buero, heim (abends) oder tag (morgens)
const dusterEbene=(n,ort)=>{const d=DUSTER(n);return d?`<div class="duster ${ort}" aria-hidden="true" style="--d:${d}"><i class="grau_"></i><i class="blau_"></i><i class="rand_"></i><i class="korn_" style="background-image:${KORN.replace(/"/g,'&quot;')}"></i></div>`:''};
/* Tiefer Klang. staerke 0 bis 1. Zwei leicht verstimmte Töne, Wind durch eine Ritze und ab und zu etwas, das man nicht zuordnen kann. */
const DUNKELTON=(()=>{let k=null,soll=0,an=true,uhr=0,pause=false;
 const bauen=()=>{const z=AC.createGain(),t=AC.createBiquadFilter();z.gain.value=0;t.type='lowpass';t.frequency.value=240;t.connect(z).connect(AC.destination);
  for(const[f,v,typ]of[[41.2,.5,'sine'],[43.1,.4,'sine'],[61.9,.16,'triangle'],[82.9,.05,'sawtooth']]){const o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type=typ;o.frequency.value=f;g.gain.value=v;l.frequency.value=.03+Math.random()*.06;lg.gain.value=v*.5;l.connect(lg).connect(g.gain);o.connect(g).connect(t);o.start();l.start()}
  const n=AC.sampleRate*4,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let x=0;for(let i=0;i<n;i++){x+=(Math.random()*2-1-x)*.12;d[i]=x}for(let i=0;i<4000;i++)d[i]=d[i]*i/4000+d[n-4000+i]*(1-i/4000);
  const s=AC.createBufferSource(),bp=AC.createBiquadFilter(),wg=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();s.buffer=b;s.loop=true;s.loopEnd=(n-4000)/AC.sampleRate;bp.type='bandpass';bp.frequency.value=420;bp.Q.value=2.2;wg.gain.value=.5;l.frequency.value=.07;lg.gain.value=190;l.connect(lg).connect(bp.frequency);s.connect(bp).connect(wg).connect(z);s.start();l.start();k=z};
 // Einzelne Geräusche weit weg: Holz arbeitet, etwas Metallenes, eine Spieluhr, der eine Zahn fehlt
 const fern=()=>{if(!k||!an||!soll||document.hidden)return;const t=AC.currentTime+.05,pan=AC.createStereoPanner(),h=AC.createGain(),f=AC.createBiquadFilter();pan.pan.value=Math.random()*1.8-.9;f.type='lowpass';f.frequency.value=900;h.gain.value=.05+soll*.07;f.connect(h).connect(pan).connect(AC.destination);
  const ton=(f0,f1,d,v,typ,w)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=typ;o.frequency.setValueAtTime(f0,t+w);o.frequency.exponentialRampToValueAtTime(f1,t+w+d);g.gain.setValueAtTime(.0001,t+w);g.gain.exponentialRampToValueAtTime(v,t+w+Math.min(.4,d*.3));g.gain.exponentialRampToValueAtTime(.0001,t+w+d);o.connect(g).connect(f);o.start(t+w);o.stop(t+w+d+.05)};
  const w=Math.random();if(w<.34){let p=0;for(let i=0;i<9;i++){p+=.05+Math.random()*.14;ton(150+Math.random()*60,110,.09,.5,'sawtooth',p)}}else if(w<.6){ton(212,205,3.4,.5,'sine',0);ton(337,331,2.6,.22,'sine',.02);ton(571,560,1.7,.1,'sine',.04)}else if(w<.8){ton(64,38,.5,.9,'sine',0);ton(60,36,.5,.7,'sine',.62)}else[659,587,494,523,0,415].forEach((n,i)=>n&&ton(n*.94,n*.925,1.1,.16,'sine',i*.52+Math.random()*.06))};
 const planen=()=>{clearTimeout(uhr);if(soll)uhr=setTimeout(()=>{fern();planen()},(26-soll*13)*1000*(.6+Math.random()))};
 const laut=(s=4)=>{if(k)k.gain.setTargetAtTime(an&&!pause?soll*.15:0,AC.currentTime,s/3)};
 return{an(x){an=x;if(k)laut(1)},stufe(v,s=5){soll=v;if(v&&!k&&typeof AC!='undefined'&&AC)bauen();laut(s);planen()},fern,get wert(){return soll}}
})();
// Der Klang braucht den ersten Klick. Danach holt er nach, was gewünscht war.
for(const e of['pointerup','keydown'])addEventListener(e,()=>{if(DUNKELTON.wert)DUNKELTON.stufe(DUNKELTON.wert)});
