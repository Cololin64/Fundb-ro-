{
const $=s=>document.querySelector(s), haupt=$('#haupt');
const wuerfel=a=>a[Math.floor(Math.random()*a.length)], chance=x=>Math.random()<x;
const mische=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ruhig=RUHIG;
const warte=ms=>new Promise(r=>setTimeout(r,ms));
const NEU=()=>({n:1,verreist:[],gerettet:0,jagd:null,wecker:null,tickt:{},gehalten:0,hungrig:0,heim:null,weg:'',seiten:[],vermisstfrei:0,anom:[],ziel:0,griff:0,erloest:[],verbrannt:[],kreuz:null,phase:'abend',wasser:1,geld:0,perks:[],lampe:true,offen:[],z:null,sucher:null,dose:[],durch:0,wissen:false,privat:['foto','pflanze'],stapel:mische(Object.keys(DINGE).filter(k=>k!='schluessel'&&!DINGE[k].klein&&!DINGE[k].makaber&&!DINGE[k].pers)),ohne:{},persdran:[],geklaert:{},gemeldet:0,post:[],taeter:0,alt:[],kiste:[],rest:[],tote:[],verdacht:[],spuren:[],totseit:{},wegen:{},maske:{},verfall:{},metzgertot:false,tabu:0,groll:0,saege:'',gierig:0,bericht:[],fehler:0,gelesen:[],nr:1000,verkauft:[],aerger:[],spaeter:null,taten:0,kartei:{},ereignisse:{},katze:false,pfeife:false,zettel:false,nein:0,fensterauf:0,offeneNaechte:0});
let S=NEU(), K=null, N=null, lauf=0;
const KEY='fundbuero-v6';
const sichern=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const laden=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}};

// Ältere Spielstände kennen neue Fundstücke noch nicht.
const weiterspielen=alt=>{const s={...NEU(),...alt};for(const k of NEU().stapel)if(!s.stapel.includes(k)&&!s.alt.includes(k))s.stapel.push(k);if(alt.saege=='monster')s.metzgertot=true;return s};

/* ---------- Ton ---------- */
let tonAn=true; // die Musik selbst steckt in musik.js
const piep=(f,d=.08,v=.04,typ='triangle')=>{if(!AC||!tonAn)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=typ;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start();o.stop(t+d)};
let tonArt=0; // 0 alles, 1 nur Geräusche, 2 stumm
const tonWechsel=()=>{tonArt=(tonArt+1)%3;tonAn=tonArt<2;DUNKELTON.an(tonAn);if(!tonAn)stimmeAus();MUSIK.an(!tonArt);MUSIK.geraeusche(tonAn)};
const grummel=()=>{piep(55,1.6,.12,'sawtooth');piep(58,1.6,.12,'sawtooth')};

// Wie schräg die Musik klingt. Grund = dauerhaft in dieser Nacht, Kipp = bei einem unheimlichen Moment.
const musikGrund=()=>Math.min(1.65,([0,0,.06,.17,.29,.41,.49,.57,.64,.71,.79,.85,.91,.96,1.01,1.07,1.13,1.19,1.25,1.31,1.37,1.41,1.45,1.5,1.55,1.6][S.n]??1.6)+(N?.i||0)*(S.n<3?0:.025)+(S.lampe&&!N?.dunkel?0:.1)),laut_=()=>.27-.13*DUSTER(S.n),kipp=()=>[0,.35,.5,.65,.85,1][S.n]||1;
const wo=t=>$('#wo').textContent=t;
// Es wird von Nacht zu Nacht etwas kühler und dunkler.
const tint=()=>['','transparent','transparent','transparent','rgba(232,228,250,.7)','rgba(218,212,244,.8)','rgba(226,224,244,.8)','rgba(214,208,240,.85)','rgba(206,202,236,.85)','rgba(178,164,206,.9)','rgba(162,138,170,.93)','rgba(214,208,240,.85)','rgba(206,202,236,.85)','rgba(196,190,228,.87)','rgba(188,180,220,.88)','rgba(180,170,212,.89)','rgba(200,176,170,.9)','rgba(168,154,198,.91)','rgba(160,142,184,.92)','rgba(152,132,170,.93)','rgba(146,124,156,.94)'][S.n]||(S.n>20?'rgba(150,132,166,.94)':'transparent');
const aussen=()=>document.body.style.setProperty('--wand',['','#3b6b55','#3b6b55','#376350','#335b4c','#2f5248','#2f4f49','#2a4643','#263e3e','#223538','#1f2c33','#2a4643','#263e3e','#253a3c','#223538','#213237','#332c2e','#1f2c33','#1c272e','#1a2229','#171d24'][S.n]||(S.n>20?'#151a22':'#3b6b55'));

/* ---------- Kleine Helfer rund um die Leute ---------- */
// Die Stammkunden. Der Metzger kommt nur wegen seiner Säge.
// Gäste nach echten Leuten kommen erst, wenn ihre Bilder da sind.
const STAMM=Object.keys(PERSONEN).filter(w=>w!='metzger'&&(!PERSONEN[w].gast||FERTIG.has(w+'_steht'))),duzt=w=>w=='nico'||!!PERSONEN[w].du,lebt=w=>w=='metzger'?!S.metzgertot:!S.tote.includes(w)&&!S.verreist.includes(w),
// Diese Gesichter kann er tragen: die der Toten und die der Verreisten. An deren Tür war er schon.
 gesichter=()=>[...S.tote,...S.verreist];
const gefunden=w=>S.geklaert[w]!=null&&S.n>S.geklaert[w];
const spur=(id,text)=>{if(text&&!S.spuren.some(x=>x.id==id))S.spuren.push({id,t:text,n:S.n})};
// Wer stirbt, kommt nie wieder selbst. Ab da können Gestaltwandler sein Gesicht tragen. Ein paar Leute bleiben immer übrig.
// Ida bleibt am Leben, bis auch die falsche Ida eine Stimme hat. Sonst würde das Piepsen sie verraten.
const offenes=()=>[S.z?.wer,S.sucher?.wer,...S.aerger.map(a=>a.wer)],gefaehrdet=w=>lebt(w)&&w!='metzger'&&w!='anselm'&&(w!='harms'||S.pfeife||S.n>8)&&(w!='ida'||S.zettel&&(!STIMMLAGE.ida||!!schnipsel('ida',"Auf der Seite stand eine Zahl.")))&&STAMM.filter(lebt).length>6;
// Pater Anselm trägt sein Kreuz, an ihn kommt nichts heran. Hat Rosalbas Geist jemanden vorhergesagt, trifft es genau den.
function verschwinden(w,wegen='ohne'){if(!w&&S.prophezeit){const p=S.prophezeit;S.prophezeit='';if(gefaehrdet(p)&&!offenes().includes(p))w=p}if(!w){const ok=w=>gefaehrdet(w)&&!offenes().includes(w),l=STAMM.filter(w=>ok(w)&&S.kartei[w]?.besuche);w=wuerfel(l.length?l:STAMM.filter(w=>ok(w)&&!AB[w]))}if(!w||!lebt(w))return;
 S.tote.push(w);S.totseit[w]=S.n+1;S.wegen[w]=wegen;if(S.z?.wer==w)S.z=null;if(S.sucher?.wer==w)S.sucher=null;S.aerger=S.aerger.filter(a=>a.wer!=w)}
// „Herr Blum“ wird im Akkusativ und Dativ zu „Herrn Blum“.
const namn=w=>(PERSONEN[w]||w).name.replace(/^Herr /,'Herrn ');
const weibl=w=>!!PERSONEN[w].w,Er=w=>weibl(w)?'Sie':'Er',er=w=>weibl(w)?'sie':'er',ihm=w=>weibl(w)?'ihr':'ihm';
// Wer war wann da? Daraus entstehen Kundenkartei und Reihenfolge, damit niemand zu oft hintereinander kommt.
const gesehen=(w,was)=>{const k=S.kartei[w]??={besuche:0,doppel:0};if(was=='da'){k.besuche++;k.zuletzt=S.n}if(was=='doppel')k.doppel++;if(was=='luege')k.luege=(k.luege||0)+1;if(was=='froh')k.froh=1};
const kopfbild=w=>`<span class="kopfbild" style="--h:${(HALS[w]||.25)*100}%">${bild(w+'_steht')}</span>`;
const hell_=()=>S.lampe&&!N?.dunkel;

/* ---------- Himmel vor dem Fenster ---------- */
function himmel(n){const w=WETTER[n]||'klar',L=(n>20?n-15:n>10?20-n:n)/10,z=k=>{const x=Math.sin(k*127.1+n*31.7)*43758.5;return x-Math.floor(x)};
 const grad={klar:['#0f1840','#2a3f7d'],regen:['#141a30','#33405e'],schnee:['#1c2550','#46598f'],nebel:['#1d2438','#5b6680'],gewitter:['#0c0e1e','#2b2c4c']}[w];
 let s=`<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${grad[0]}"/><stop offset="1" stop-color="${grad[1]}"/></linearGradient></defs><rect width="400" height="430" fill="url(#hg)"/>`;
 if(w=='klar'||w=='schnee')for(let k=0;k<26;k++)s+=c(z(k)*400,z(k+50)*230,z(k+9)*1.6+.8,'#fff6d8','stroke="none" opacity="'+(.45+z(k+3)*.55).toFixed(2)+'"');
 if(w=='klar'||w=='nebel'){const r0=34,mx=110,my=88;s+=c(mx,my,r0+16,'#fff3c4','stroke="none" opacity=".14"')+c(mx,my,r0,'#fff0c0','stroke="none"')+(L<.95?`<clipPath id="mo"><circle cx="${mx}" cy="${my}" r="${r0+1}"/></clipPath><g clip-path="url(#mo)">${c(mx-r0*2.1*L-4,my-5,r0+3,grad[0],'stroke="none" opacity=".93"')}</g>`:'')+(L>.3?c(mx+9,my+8,5,'#e6d294','stroke="none"')+c(mx+17,my-9,3.5,'#e6d294','stroke="none"'):'')+(N?.mondauge?`<circle cx="${mx}" cy="${my}" r="22" fill="#b5822f"/><circle cx="${mx}" cy="${my}" r="15" fill="#8a5a1c"/><ellipse cx="${mx+3}" cy="${my+2}" rx="5" ry="16" fill="#0a0610"/>`:'')}
 // Häuserzeile: von Nacht zu Nacht brennt hinter weniger Fenstern Licht
 [['#171d3c',250,60,0],['#0e1128',300,46,20]].forEach(([f,y,b,o],r)=>{for(let k=-1;k<9;k++){const x=k*b*1.05+o,h=y+z(k+r*20)*60;s+=p(`M${x} 440V${h}L${x+b/2} ${h-22-z(k+7)*16}L${x+b} ${h}V440Z`,f,'stroke="none"');
  for(let i=0;i<2;i++)for(let j=0;j<4;j++)if(!N?.alleAus&&(N?.alleAn||z(k*7+i*3+j*11+r*40)<.5-Math.min(1,n/20)*.485))s+=`<rect x="${x+b*.2+i*b*.36}" y="${h+14+j*26}" width="${b*.2}" height="13" fill="#ffcf6b" opacity=".85" stroke="none"/>`}});
 if(w=='schnee')s+='<rect y="414" width="400" height="20" fill="#dfe8ff" stroke="none"/>';
 if(w=='nebel')s+='<rect y="210" width="400" height="220" fill="#a9b4c6" opacity=".34" stroke="none"/><ellipse cx="120" cy="300" rx="260" ry="46" fill="#c4cddb" opacity=".3" stroke="none"/><ellipse cx="320" cy="350" rx="240" ry="50" fill="#c4cddb" opacity=".32" stroke="none"/>';
 return`<svg viewBox="0 0 400 430" preserveAspectRatio="xMidYMax slice" class="himmel">${s}</svg>`+({regen:'<div class="fall regen"></div>',gewitter:'<div class="fall regen"></div><div class="blitz"></div>',schnee:'<div class="fall schnee"></div><div class="fall schnee zwei"></div>'}[w]||'')}
const LADENBLATT=()=>`<svg viewBox="0 0 100 215" preserveAspectRatio="none"><rect x="0" y="0" width="100" height="215" fill="#6b3f2a" stroke-width="4"/><rect x="11" y="10" width="78" height="195" fill="#38201b" stroke-width="2.5"/>${Array.from({length:12},(_,i)=>`<path d="M11 ${13+i*16}H89V${24+i*16}H11Z" fill="${i%2?'#7f4d33':'#8a5636'}" stroke-width="2"/>`).join('')}</svg>`;

/* ---------- Der Gast am Fenster (ab Nacht 6) ----------
   Er kommt mit jeder Frage einen Schritt näher. Laden zu, und er ist weg. Nach dem dritten Klopfen ist er drin. */
function klopfen(n){for(let i=0;i<n;i++)setTimeout(()=>MUSIK.klopf(.12+.1*n),i*230)}
function gastSchritt(){if(S.n<6||R.stromlos()==1||N.laden||K?.fertig)return false;
 if(!N.gast){const erst=S.n==6&&!N.gastmal&&K.nr>=1&&K.gestellt.length>=2;if((N.gastmal||0)>=(S.n>7&&!S.perks.includes('salz')?2:1)||!(erst||chance(.07+.03*Math.min(4,S.durch))))return false;N.gastmal=(N.gastmal||0)+1;N.gast=1}
 else N.gast++;
 fensterZeigen();if(S.katze)katze('schaut');
 if(N.gast>=4){if(S.pfeife){S.pfeife=false;N.gast=0;fensterZeigen();[0,140,280].forEach(t=>setTimeout(()=>piep(2300,.22,.09,'square'),t));MUSIK.normal(3);hinweis('Das Glas knackt. Sie pfeifen in die Pfeife vom Kapitän, so laut Sie können. Dann ist es still. Die Pfeife hat einen Riss.');return false}
  N.tot=true;return true}
 klopfen(N.gast);MUSIK.grusel([0,.3,.6,1][N.gast],2);hinweis(['','Es klopft am Fenster. Ganz leise.','Es klopft wieder. Näher.','Es klopft. Das Glas zittert.'][N.gast]);return false}
function ladenZu(){if(S.n<6||N.laden)return;const war=N.gast,lausch=K?.belauscht;N.laden=true;N.gast=0;if(lausch)K.belauscht=false;MUSIK.klopf(.3);setTimeout(()=>MUSIK.klopf(.22),160);MUSIK.normal(3);const f=$('#fenster');f?.classList.add('zu');if(S.katze)setTimeout(()=>katze('ruhig'),900);
 if(K&&K.phase=='verhoer'&&!K.fertig)hinweis(war?'Der Laden ist zu. Das Klopfen hört auf.':lausch?'Der Laden ist zu. Jetzt hört draußen keiner mehr mit.':'Der Laden ist zu.')}

/* ---------- Die Katze ---------- */
let katzeZeit=0;
function katze(z,ms){const k=$('#katze');if(!k)return;clearTimeout(katzeZeit);k.className='teil '+z;k.innerHTML=bild('katze_'+z);if(ms)katzeZeit=setTimeout(()=>katze('ruhig'),ms)}
function faucht(){MUSIK.fauchen();katze('buckel',2600);if(K&&K.phase=='verhoer')hinweis('Krümel macht einen Buckel und faucht.')}

/* ---------- Ereignisse: Leute, die nichts verloren haben ---------- */
const kommt=async(w,miene='')=>{$('#panel').innerHTML='<p>Jemand kommt.</p>';await rein(w);N.miene=miene;ruhe()};
const NEBEN={paolo:{name:'Pizza Paolo',stimme:220},vogt:{name:'Vogt',stimme:118}},wer_=w=>PERSONEN[w]||NEBEN[w];
const redet=(w,t,weiter='Weiter',h)=>sag(wer_(w).name,t,wer_(w).stimme,weiter,'',h);
const fragt=(w,t,opts,h)=>{const x=wahl(opts);sprich(wer_(w).name,t,wer_(w).stimme,h);return x};
const naechste=()=>N.cases.slice(N.i).filter(f=>!f.klein);
// Zählt alles, was heute noch kommt und nicht lebt: g = harmlos, m = nicht. Auch die festen Auftritte (falsche Heidi, der Unsichtbare, zwei Gleiche, Finale, Vogt) und Ereignisse, sonst lügen Rosalba und Vogt.
function nichtLebende(){const l=naechste(),z={g:l.filter(f=>f.geist).length,m:l.filter(f=>!f.geist&&(f.monster||f.echo)).length};
 if(N.i<=2&&N.cases.length>2){if(S.n==7||S.n==17)z.m++;if(S.n==9)z[N.unsichtbar]++}if(S.n==10)z.m++;if(S.n==20&&R.vogtErsetzt())z.m++;
 for(const[j,k]of Object.entries(N.ereignis))if(+j>N.i&&(!EREIGNIS[k].geht||EREIGNIS[k].geht())){if(k=='stueckwerk'||k=='vorgelesen')z.m++;if(k=='niemand')z.g++}
 return z}
const EREIGNIS={
 bus:{wer:'yildiz',ab:3,oft:2,async f(){await kommt('yildiz','froh');await redet('yildiz','Keine Sorge, ich habe nichts verloren. Ich wärme mir nur kurz die Hände.');
  const m=naechste().find(f=>f.monster&&f.wer!='metzger'),h=naechste().find(f=>!f.monster&&f.wer!='yildiz'&&f.wer!='metzger'),z=m||h,t=z?BUSFUNK[m?'weg':'da']:BUSFUNK.nix;await redet('yildiz',satz(zieh(t),z?{name:PERSONEN[z.wer].name,nn:namn(z.wer),er:er(z.wer),ihn:weibl(z.wer)?'sie':'ihn'}:{}),'Danke für die Info','redet');await redet('yildiz','So. Noch drei Minuten. Schöne Schicht!','Gute Fahrt')}},
 telefon:{ab:3,oft:3,async f(){for(let i=0;i<2;i++)[0,90,180,270].forEach(t=>setTimeout(()=>piep(i?1180:1180,.08,.05,'square'),i*900+t));const a=await wahl(['Abheben','Klingeln lassen'],'Das Telefon klingelt.');if(a)return;
  const m=naechste().find(f=>f.monster&&f.wer!='metzger'),t=m?ANRUF.weg:S.n>=7&&chance(.6)?ANRUF.spaet:ANRUF.nix;if(t==ANRUF.spaet)MUSIK.grusel(.6,2);await sag('Telefon',satz(zieh(t),m?{name:PERSONEN[m.wer].name,nn:namn(m.wer),er:er(m.wer)}:{}),280,'Auflegen');MUSIK.normal(4)}},
 kuchen:{wer:'kern',ab:3,geht:()=>S.kartei.kern?.froh||S.n>4,async f(){await kommt('kern','froh');await redet('kern','Ich habe gar nichts verloren! Ich habe gebacken. Marmorkuchen.','Oh!','redet');const a=await fragt('kern','Sie nehmen doch ein Stück? Sie sind ja ganz schmal.',['Sehr gern','Lieber nicht']);
  if(a){await redet('kern','Na, dann stelle ich ihn hier hin. Sie überlegen es sich noch.','Danke')}else{await redet('kern','So ist es brav. Mit vollem Magen denkt es sich besser.','Mmh')}N.bonus++;N.hinweis='Der Marmorkuchen hilft: heute eine Frage mehr pro Kunde.'}},
 arzt:{wer:'albrecht',ab:4,async f(){await kommt('albrecht');await redet('albrecht','Ich bin nicht wegen einer Fundsache hier. Ich habe durchs Fenster gesehen, wie Sie aussehen.');const a=await fragt('albrecht',S.n>=7?'Wie lange ist es her, dass Sie jemand anderes als Kunden gesehen haben?':'Schlafen Sie genug?',['Geht schon','Ich höre manchmal Schritte'],'verschraenkt');
  await redet('albrecht',a?'Schritte. Aha. Von Ihnen oder von jemand anderem? Nein, antworten Sie nicht. Hier, Traubenzucker.':'Das sagen sie alle. Hier, Traubenzucker. Kauen, nicht schlucken.','Danke');N.bonus++;N.hinweis='Traubenzucker von Dr. Albrecht: heute eine Frage mehr pro Kunde.'}},
 angebot:{wer:'pfeiffer',ab:3,async f(){await kommt('pfeiffer');const t=[...S.dose].filter(t=>WERT[t.art]>=4).sort((a,b)=>WERT[b.art]-WERT[a.art])[0];
  if(!t){await redet('pfeiffer','Ich habe keine Reklamation. Ich wollte nur kurz irgendwo stehen, wo kein Telefon klingelt.','Bleiben Sie ruhig');await redet('pfeiffer','Danke. Das war sehr angenehm. Behalten Sie das für sich.','Natürlich','verschraenkt');return}
  const g=Math.round(WERT[t.art]*1.6);const x=wahl([`Verkaufen (${g} Euro)`,'Das gehört jemandem'],`Er zeigt auf die Dose: ${nennen(t)}. Daneben legt er ${g} Euro.`);sprich('Herr Pfeiffer','Kurzes Geschäft. Sie haben da eine Blechdose. Ich habe da Bargeld.',PERSONEN.pfeiffer.stimme,'redet');const a=await x;
  if(a){N.miene='sauer';await redet('pfeiffer','Moral. Auch ein Geschäftsmodell. Kein gutes.','Guten Abend')}else{S.dose=S.dose.filter(x=>x!=t);S.verkauft.push({...t,preis:g,bar:true});S.geld+=g;piep(1046,.25);stand();N.miene='froh';await redet('pfeiffer','Angenehm. Wir haben uns nie gesehen.','Guten Abend')}}},
 pfeife:{wer:'harms',ab:6,async f(){await kommt('harms');await redet('harms','Moin. Ich hab nix verloren, ich bring was. Hab gehört, bei dir klopft’s.','Woher wissen Sie das?');await redet('harms','Bei uns an Bord hat’s auch geklopft. Von außen. Mitten auf See.','…','denkt');await redet('harms','Hier. Meine Bootsmannspfeife. Wenn’s am Fenster mal zu spät ist: ordentlich reinpusten. Hilft genau einmal.','Danke, Kapitän');S.pfeife=true;N.hinweis='Sie haben die Bootsmannspfeife. Sie rettet Sie einmal, wenn der Gast am Fenster zu nah kommt.'}},
 zettel:{wer:'ida',ab:3,async f(){await kommt('ida','nervoes');await redet('ida','Entschuldigung. Ich habe nichts verloren. Ich habe etwas gefunden. In einem Buch, das seit vierzig Jahren niemand ausgeliehen hat.');await redet('ida','Es ist nur ein Zettel. Aber auf dem Umschlag steht „Für die Nachtschicht“. Das sind doch Sie?','Zeigen Sie mal','redet');S.zettel=true;
  await wahl(['Einstecken'],'<b>Auf dem Zettel steht:</b><br>Sie wissen Dinge, die sie nicht wissen können.<br>Sie vergessen nichts, nicht mal den Milchzahn im Koffer.<br>Sie sehen aus wie immer. Aber sie <b>sind</b> nicht wie immer.<br>Frag sie nach etwas, das nichts mit der Sache zu tun hat.');await redet('ida','Ist das wichtig? Es klang wichtig. Entschuldigung. Gute Nacht.','Danke, Ida');N.hinweis='Idas Zettel liegt jetzt in der Kundenkartei am PC.'}},
 schach:{wer:'blum',ab:3,geht:()=>N.war.length>1,async f(){await kommt('blum','froh');await redet('blum','Guten Abend. Heute vermisse ich nichts. Ich wollte nur Ihr Gedächtnis prüfen. Es geht um fünf Euro.','Gern','redet');const l=mische([...new Set([N.war[0],...mische(STAMM).filter(w=>w!=N.war[0]&&(!AB[w]||S.kartei[w])).slice(0,2)])]);const a=await fragt('blum','Wer stand heute Nacht als Erstes vor Ihrem Tresen?',l.map(w=>PERSONEN[w].name),'denkt');
  if(l[a]==N.war[0]){S.geld+=5;stand();piep(1046,.25);await redet('blum','Vorzüglich. Fünf Euro, wie abgemacht. Wer genau hinsieht, verliert nichts.','Danke')}else{N.miene='';await redet('blum','Leider nein. Passen Sie auf sich auf. Hier merkt sich nicht jeder das Richtige.','Hm')}}},
 aufwaermen:{wer:'nico',ab:4,async f(){await kommt('nico','nervoes');const a=await fragt('nico','Hey. Kann ich kurz hier warten? Da draußen steht einer. Der steht da schon ganz schön lang.',['Klar, bleib ruhig','Wir sind ein Fundbüro']);
  if(a){N.miene='';await redet('nico','Schon gut. Ich renn dann halt.','Komm gut heim');return}await redet('nico','Danke. Er guckt nicht mal her. Er guckt zu dir.','…','zuckt');if(!S.lampe){S.lampe=true;lampeZeigen();await redet('nico','Boah, ist das duster hier. Warte, ich hab noch ’ne Schreibtischlampe im Rucksack. Schulprojekt. Behalt sie.','Ehrenmove')}else await redet('nico','Okay, er ist weg. Also, ich seh ihn nicht mehr. Ist das gut?','Bestimmt');if(S.n>=6)N.gastmal=0}},
 pizza:{wer:'paolo',ab:4,async f(){await kommt('paolo','froh');await redet('paolo','Buonasera! Einmal Margherita, einmal Funghi, zwei Gabeln. Wie immer!','Ich habe nichts bestellt');if(S.n>=7){MUSIK.grusel(.6,3);const a=await fragt('paolo','Nicht? Aber Ihr Kollege hat doch angerufen. Der hinter Ihnen.',['Umdrehen','Nicht umdrehen'],'');await sag('Sie',a?'Sie drehen sich nicht um. Hinter Ihnen knarrt eine Diele.':'Da ist niemand. Nur das Regal. Der Hut lag vorhin woanders.',170);N.miene='nervoes';await redet('paolo','Ist schon bezahlt. Ich, äh, ich muss weiter. Ciao!','Ciao');MUSIK.normal(4)}
  else await redet('paolo','Ist schon bezahlt! Von Ihrem Kollegen. Netter Mensch. Redet nur wenig. Ciao!','Welcher Kollege?');N.bonus++;N.hinweis='Pizza macht wach: heute eine Frage mehr pro Kunde.'}},
 katze:{ab:4,oft:4,geht:()=>!S.katze,async f(){[0,200,520].forEach(t=>setTimeout(()=>MUSIK.klopf(.07),t));const a=await wahl(['Tür aufmachen','Nicht aufmachen'],'Etwas kratzt unten an der Tür. Dann miaut es.');if(a){await sag('Sie','Das Kratzen hört auf. Irgendwann.',170);return}
  S.katze=true;const k=document.createElement('button');k.id='katze';k.setAttribute('aria-label','Krümel, die Katze');$('#tresen').after(k);k.onclick=katzeKlick;katze('schaut');MUSIK.miau();await sag('Sie','Eine Katze. Sie springt auf den Tresen, als hätte sie hier einen Vertrag. An ihrem Halsband steht „Krümel“.',170);katze('ruhig');N.hinweis='Krümel bleibt. Katzen merken manchmal, wenn mit jemandem etwas nicht stimmt.'}},
 niemand:{ab:6,nicht:9,async f(){MUSIK.glocke();MUSIK.grusel(.7,3);const a=await wahl(['Guten Abend?','Nichts sagen'],'Die Tür geht auf. Die Glocke klingelt. Niemand kommt herein.');if(S.katze)faucht();if(a){await sag('Sie','Schritte. Sie gehen einmal am Tresen entlang, bleiben stehen und gehen wieder hinaus. Die Tür schließt sich ganz leise.',170)}else{await warte(700);await sag('???','Guten Abend.',90,'…');await sag('Sie','Es war niemand da. Es stand nur sehr nah.',170)}MUSIK.normal(5)}},
 karten:{wer:'rosalba',ab:6,oft:2,async f(){await kommt('rosalba','froh');await redet('rosalba','Ich vermisse nichts, Herzchen. Ich lege dir die Karten. Umsonst. Heute.','Muss das sein?');await redet('rosalba','Nicht sprechen. Zieh.','Ich ziehe','denkt');const z=nichtLebende(),n=z.g+z.m;
  await sag('Sie',`Eine Karte für jeden, der heute noch kommt. ${n?`${['','Eine davon ist','Zwei davon sind','Drei davon sind','Vier davon sind'][n]||'Fast alle sind'} ganz schwarz.`:'Keine davon ist schwarz.'}`,170,n?'Was heißt schwarz?':'Ist das gut?');
  await redet('rosalba',n==1?'Einer deiner Gäste steht in meiner Kugel. Er steht dort mit dem Rücken zu mir und wird größer.':n?'Das habe ich befürchtet. Und vorhergesehen.':'Ah! Ich wusste es! Ungefähr!',n?'…':'Endlich mal was Gutes');if(n)await redet('rosalba','Merk dir das, Herzchen.','Danke. Glaube ich');
  N.hinweis=n?`Rosalbas Karten: ${n==1?'Einer, der heute noch kommt, lebt':n>4?'Fast alle, die heute noch kommen, leben':['','','Zwei','Drei','Vier'][n]+', die heute noch kommen, leben'} nicht.`:'Rosalbas Karten: Heute kommen nur noch Lebende.'}},
 scharnier:{wer:'kowalski',ab:6,oft:2,async f(){await kommt('kowalski');await redet('kowalski','Ich such nix. Ich hab bloß gesehen, dat dein Fensterladen klemmt. Hömma, dat geht so nicht.','Können Sie das richten?');await redet('kowalski','Schon passiert. Zwei Schrauben, ein Tropfen Öl. Von außen kommt da heute keiner mehr ran.','Danke, Kowalski','redet');await redet('kowalski','Waren übrigens Kratzer dran. Von Fingern. Ich sag’s ja nur.','…');N.gastmal=9;N.hinweis='Kowalski hat den Fensterladen repariert. Heute Nacht bleibt das Fenster ruhig.'}},
 lied:{wer:'mira',ab:5,oft:2,async f(){await kommt('mira','froh');await redet('mira','Ich hab nichts verloren. Ich wollte nur kurz irgendwo singen, wo es nicht so hallt.','Nur zu');MUSIK.normal(2);[392,440,523,587,523,440,392].forEach((f,i)=>setTimeout(()=>piep(f,.5,.05,'sine'),i*330));await redet('mira','Mhm-mhm-mhm. Das war für dich. Es handelt vom Wachbleiben.','Schön');await redet('mira','Komisch. Bei dir singt immer einer die zweite Stimme mit.','Hier ist sonst keiner','denkt');N.bonus++;N.hinweis='Miras Lied hält wach: heute eine Frage mehr pro Kunde.'}},
 trick:{wer:'fridolin',ab:5,oft:2,async f(){await kommt('fridolin','froh');await redet('fridolin','Verehrtes Publikum! Eine Gratisvorstellung! Hier sind drei Becher. Unter einem liegt eine Münze.','Aha');const a=await fragt('fridolin','Wo ist sie? Lassen Sie sich nicht von meinem Bart ablenken.',['Links','In der Mitte','Rechts']);
  if(chance(.45)){S.geld+=5;stand();piep(1046,.25);await redet('fridolin','Verblüffend! Richtig! Fünf Euro, und bitte sagen Sie es nicht weiter.','Danke')}else{N.miene='nervoes';const w=Math.min(3,Math.max(0,S.geld));S.geld-=w;stand();await redet('fridolin',w?'Leider nein! Das macht drei Euro. Ich habe sie schon.':'Leider nein! Aber bei Ihnen ist ja nichts zu holen. Wir verstehen uns.','Moment mal')}await redet('fridolin','Und nun: Ich verschwinde! Durch die Tür. Der andere Trick klemmt.','Bravo')}},
 anfrage:{ab:4,oft:4,geht:()=>N.kiste.length>1&&N.war.length,async f(){[0,90,180,270].forEach(t=>setTimeout(()=>piep(1180,.08,.05,'square'),t));if(await wahl(['Abheben','Klingeln lassen'],'Das Telefon klingelt.'))return;
  if(S.n>8&&chance(.35)){MUSIK.grusel(.7,2);const x=wahl(['Ja','Nein']);sprich('Telefon',ANFRAGE.selbst[0],170);const nein=await x;if(!nein)N.folgt=true;await sag('Telefon',ANFRAGE.selbst[nein?2:1],170,'Auflegen');MUSIK.normal(4);return}
  const da=[...new Set(N.kiste.map(s=>s.ding))],weg=Object.keys(DINGE).filter(k=>k!='schluessel'&&!DINGE[k].klein&&!DINGE[k].makaber&&!DINGE[k].pers&&!da.includes(k)),ja=chance(.5),k=wuerfel(ja?da.filter(k=>!DINGE[k].makaber):weg);if(!k)return;const x=wahl([ANFRAGE.ja,ANFRAGE.nein],'Nachsehen geht nicht, die Schnur ist zu kurz.');sprich('Telefon',satz(zieh(ANFRAGE.an),{ein:formen(k).den.replace(/^den /,'einen ').replace(/^die /,'eine ').replace(/^das /,'ein ')}),260);
  const gut=(await x==0)==ja;if(gut){S.geld+=5;stand();piep(1046,.25)}await sag('Telefon',zieh(gut?ANFRAGE.richtig:ANFRAGE.falsch),260,'Auflegen')}},
 vorgelesen:{ab:9,oft:2,geht:()=>(S.notiz||'').trim().length>4,async f(){MUSIK.grusel(.8,2);if(S.katze)faucht();const t=S.notiz.trim().split('\n').at(-1).trim().slice(0,90)||S.notiz.trim().slice(0,90);$('#panel').innerHTML='<p>Jemand kommt. Die Glocke klingelt nicht.</p>';N.stumm=true;await rein('besitzer');N.stumm=false;for(const x of VORGELESEN(t))await sag('???',x,64,'…');await raus();MUSIK.normal(5)}},
 keller:{ab:13,oft:2,geht:()=>S.lampe&&!N.dunkel,f:keller},
 kreuz:{wer:'anselm',ab:11,geht:()=>!S.kreuz,async f(){await kommt('anselm');await redet('anselm','Ich habe nichts verloren, mein Kind. Ich bringe Ihnen etwas. Es gehörte meinem Vorgänger. Er hat es am Ende nicht getragen.','Ein Kreuz?');await redet('anselm','Ein altes. Ich lege es zu Ihren Kleinigkeiten in die Dose. Dort hilft es allerdings niemandem.','Wie meinen Sie das?','denkt');await redet('anselm','Einen Schal lässt man bei Kälte ja auch nicht in der Schublade. Gute Nacht, mein Kind.','Gute Nacht, Pater');S.kreuz={n:3,an:false};N.hinweis='In der Blechdose liegt jetzt ein kleines Kreuz an einer Kette.'}},
 blumen:{wer:'nguyen',ab:11,async f(){await kommt('nguyen');await redet('nguyen','Ich vermisse nichts. Ich bringe weiße Blumen. Die sind für die, die noch nicht wissen, dass sie gehen dürfen.','Für wen?');await redet('nguyen','Meine Großmutter sagte: Wer noch hier ist, fragt nach dem Tag. Wer nicht mehr hier ist, fragt nach seinen Sachen. Seien Sie nett zu den Zweiten.','Das versuche ich');N.bonus++;N.hinweis='Die Blumen halten wach: heute eine Frage mehr pro Kunde.'}},
 vogtanruf:{ab:13,oft:3,async f(){[0,90,180,270].forEach(t=>setTimeout(()=>piep(1180,.08,.05,'square'),t));const a=await wahl(['Abheben','Klingeln lassen'],'Das Telefon klingelt.');if(a)return;const{g,m}=nichtLebende(),z=(n,e,v)=>n?n==1?e:`${['','','Zwei','Drei','Vier'][Math.min(n,4)]}, ${v}`:'';
  await sag('Vogt (am Telefon)','Vogt hier. Ich habe heute Nacht mitgezählt, wer in Ihre Straße gegangen ist.',118);await sag('Vogt (am Telefon)',g||m?[z(g,'Einer, der nur seine Sachen will.','die nur ihre Sachen wollen.'),z(m,'Und einer, der Ihre will.','die Ihre wollen.')].filter(Boolean).join(' '):'Nur noch Lebende. Ruhen Sie sich ein bisschen aus.',118,'Danke');}},
 fleck:{ab:13,oft:1,geht:()=>S.verbrannt.length,async f(){const w=S.verbrannt.at(-1);MUSIK.grusel(.5,3);await sag('Sie','Der Brandfleck auf dem Tresen ist warm. Sie legen Ihre Hand daneben. Er ist genau so groß.',170);await sag('Sie',`Für einen Moment riecht es nach ${namn(w)}. Dann ist es nur wieder Holz.`,170);MUSIK.normal(5)}},
 geruecht:{wer:'kern',ab:6,oft:2,geht:()=>S.tote.length,f:()=>geruecht('kern')},
 geruecht2:{wer:'yildiz',ab:6,oft:1,geht:()=>S.tote.length&&!lebt('kern'),f:()=>geruecht('yildiz')},
 stueckwerk:{ab:9,async f(){await flackern();MUSIK.grusel(.9,3);if(S.katze)faucht();$('#panel').innerHTML='<p>Jemand kommt. Er geht ungleichmäßig.</p>';N.stumm=true;await rein('besitzer');N.stumm=false;const X=EREIGNIS_TEXTE.stueckwerk,weg=async()=>{await raus();MUSIK.normal(6)};
  for(const x of X.da)await sag('???',x,64,'…');
  const T=[...S.dose.map(t=>[t]),...N.kiste.flatMap(s=>(s.drin||[]).map(t=>[t,s]))].filter(([t])=>X.raetsel[t.art]);
  if(!T.length){const a=await fragt_('Fehlt Ihnen etwas?',['Haben wir nicht']);await sag('???',X.leer,64,'…');return weg()}
  const ziel=wuerfel(T)[0];let fehler=0;await sag('???',X.raetsel[ziel.art],64,'Ich sehe nach');
  for(;;){const a=await fragt_(X.raetsel[ziel.art],[...T.map(([t])=>gross(nennen(t,'a'))),'Haben wir nicht']);
   if(a==T.length){for(const x of X.luege)await sag('???',x,64,'…');S.besuch=1;return weg()}
   const[t,s]=T[a];if(t==ziel){if(s)s.drin=s.drin.filter(x=>x!=t);else S.dose=S.dose.filter(x=>x!=t);for(const x of X.richtig)await sag('???',x,64,'…');if(S.durch){S.durch--;await sag('Sie','Beim Hinausgehen nimmt er noch jemanden mit, der draußen gewartet hat. Das ist einer weniger.',170)}return weg()}
   if(fehler++)return true;MUSIK.grusel(1,1);await sag('???',X.falsch1,64,'…')}}}
};
const fragt_=(t,opts)=>{const x=wahl(opts);sprich('???',t,64);return x};
async function geruecht(w){const X=EREIGNIS_TEXTE.geruecht,o=S.tote.at(-1);await kommt(w,'nervoes');for(const x of X.an)await redet(w,x);await redet(w,OPFER[o].geruecht,'Danke, dass Sie es sagen','redet');spur('geruecht_'+o,PERSONEN[w].name+' erzählt: '+OPFER[o].geruecht);await redet(w,X.aus[0]);await redet(w,X.aus[1],'Sie auch')}
function katzeKlick(){MUSIK.schnurren();const k=$('#katze');k.classList.add('gestreichelt');setTimeout(()=>k?.classList.remove('gestreichelt'),700);if(K&&K.phase=='verhoer'&&!K.fertig)hinweis(wuerfel(['Krümel schnurrt.','Krümel schnurrt und schiebt die Pfote auf Ihren Stift.','Krümel findet das angemessen.']))}
// Sucht für diese Nacht passende Ereignisse aus und merkt sich, wo sie hinkommen.
function ereignissePlanen(){N.ereignis={};if(S.n<3)return;const da=new Set(N.cases.map(f=>f.wer));if(S.aerger[0])da.add(S.aerger[0].wer);
 const frei=Object.entries(EREIGNIS).filter(([k,e])=>S.n>=e.ab&&e.nicht!=S.n&&(S.ereignisse[k]||0)<(e.oft||1)&&(!e.wer||!da.has(e.wer)&&lebt(e.wer))),z=mische(frei);
 const wichtig=z.filter(([k])=>k=='katze'&&S.n>=4||k=='pfeife'||k=='kreuz'||k=='keller'&&!S.ereignisse.keller||k=='vorgelesen'&&!S.ereignisse.vorgelesen||k=='zettel'&&S.n>=4||k=='stueckwerk'||/^geruecht/.test(k)&&S.n==6),l=[...new Set([...wichtig,...z])].slice(0,S.n==3?1:S.n>=11?3:S.n>=6?2+chance(.35):chance(.6)?2:1),pl=mische(N.cases.map((_,i)=>i).filter(i=>i>0||N.cases.length<3));
 l.forEach(([k],j)=>{if(pl[j]!=null)N.ereignis[pl[j]]=k})}
async function ereignis(k){const e=EREIGNIS[k];if(e.geht&&!e.geht())return;S.ereignisse[k]=(S.ereignisse[k]||0)+1;N.miene='';if(await e.f()===true)return true;if(e.wer)await raus();N.miene='';$('#blase').hidden=true}

/* ---------- Der echte Besitzer (ab Nacht 6) ---------- */
async function besitzerKommt(o){const F=formen(o.ding);await flackern();MUSIK.grusel(.9,3);if(S.katze)faucht();$('#panel').innerHTML='<p>Jemand kommt. Die Glocke klingelt nicht.</p>';N.stumm=true;await rein('besitzer');N.stumm=false;
 await sag('???',satz(zieh(BESITZER.da),F),70,'…');
 for(;;){const t=[...S.dose].filter(t=>WERT[t.art]).sort((a,b)=>WERT[b.art]-WERT[a.art])[0],O=[];
  if(t)O.push(['dose',`${gross(nennen(t,'a'))} aus der Blechdose`]);if(S.lampe)O.push(['lampe','Die Tischlampe']);if(S.privat.includes('foto'))O.push(['foto','Das Foto aus Ihrem Zimmer']);if(S.privat.includes('pflanze'))O.push(['pflanze','Die Pflanze aus Ihrem Zimmer']);
  const etwas=O.length>0;if(!N.geldnein&&S.geld>=20)O.push(['geld','20 Euro']);if(!etwas){await sag('???',BESITZER.leer,60,'…');return true}O.push(['nein','Nichts']);
  const p=wahl(O.map(x=>x[1]));sprich('???',BESITZER.frage,70);const w=O[await p][0];
  if(w=='geld'){N.geldnein=true;await sag('???',BESITZER.geld,70,'…');continue}
  if(w=='nein'){if(S.nein){await sag('???',BESITZER.nein[0],60,'…');return true}S.nein=1;await sag('???',BESITZER.nein[1],60,'…');const x=O[0][0];nimmWeg(x,t);await sag('Sie',{dose:`Aus der Blechdose fehlt etwas: ${nennen(t||{art:'knopf',farbe:{h:'rot',d:'blau'}})}. Ein zweites Nein wird er nicht hinnehmen.`,lampe:'Die Lampe ist weg. Ein zweites Nein wird er nicht hinnehmen.',foto:'Er weiß, wo das Foto hängt. Ein zweites Nein wird er nicht hinnehmen.',pflanze:'Er weiß, wo die Pflanze steht. Ein zweites Nein wird er nicht hinnehmen.'}[x],170)}
  else{nimmWeg(w,t);await sag('???',zieh(BESITZER.nimmt),70,'…')}
  await raus();MUSIK.normal(6);return false}}
function nimmWeg(w,t){if(w=='dose')S.dose=S.dose.filter(x=>x!=t);else if(w=='lampe'){S.lampe=false;lampeZeigen()}else S.privat=S.privat.filter(x=>x!=w)}

/* ---------- Nacht 7: Heidi, die an der Ostsee ist ---------- */
// Bis man sie auf die Ostsee anspricht, verrät sie nichts. Wer seine Mails gelesen hat, weiß Bescheid.
async function falscheHeidi(){$('#panel').innerHTML='<p>Jemand kommt.</p>';await rein('chefin');await chefin(FALSCHEHEIDI[0],'redet');await chefin(FALSCHEHEIDI[1]);
 const p=wahl(['Den Schlüssel geben','Sind Sie nicht an der Ostsee?']);sprich('Heidi Heller',FALSCHEHEIDI[2],340);if(await p==0)return true;
 const L=lauf;$('#blase').hidden=true;abbruch++;$('#panel').innerHTML='<p>…</p>';await grauen(1);if(L!=lauf)return false;
 await sag('Heidi Heller',HEIDI.ostsee[0],150,'…');await sag('Heidi Heller',HEIDI.ostsee[1],110,'…');if(L!=lauf)return false;
 await verpuffen();if(L!=lauf)return false;await sag('Sie','Weg. Einfach weg. Auf dem Boden liegt nasser Sand.',170);grauen(0);await warte(1400);return false}
// Alle Farbe verschwindet, das Licht geht herunter, die Augen werden schwarz. Danach kommt die Welt langsam zurück.
async function grauen(an){const w=$('#welt');if(!w)return;if(an){MUSIK.grusel(1,.8);grummel();if(S.katze)katze('buckel');w.classList.add('grau');await warte(ruhig?200:1100);N.leer=true;ruhe();MUSIK.klopf(.35);await warte(ruhig?200:900)}else{MUSIK.normal(6);w.classList.add('zurueck');w.classList.remove('grau');setTimeout(()=>w.classList.remove('zurueck'),6000);if(S.katze)setTimeout(()=>katze('ruhig'),2500)}}
async function verpuffen(){const k=$('#kunde');N.koerper='';N.lehnt=0;figur();abbruch++;$('#blase').hidden=true;$('#panel').innerHTML='<p>…</p>';k.insertAdjacentHTML('beforebegin',`<div class="teil" id="puff" aria-hidden="true">${Array.from({length:16},(_,i)=>`<i style="--a:${i*137%360}deg;--w:${46+i*23%38}%;--o:${(i%5)*.05}s;--y:${8+i*61%78}%"></i>`).join('')}</div>`);MUSIK.puff();k.className='teil puff';await warte(ruhig?100:220);k.className='teil';N.leer=false;N.fig=null;$('#haende')?.classList.remove('an');k.querySelector('i').innerHTML='';k.querySelector('i').dataset.w='';await warte(ruhig?200:1500);$('#puff')?.remove()}

/* ---------- Nacht 10: Wer hat seinen Schlüssel verloren? ---------- */
async function finale(){N.laden=true;fensterZeigen();MUSIK.grusel(1,6);await flackern();MUSIK.grusel(1,2);if(S.katze)faucht();$('#panel').innerHTML='<p>Jemand hat sich angemeldet.</p>';N.stumm=true;await rein('spiegel');N.stumm=false;
 for(const x of FINALE.auftritt)await sag(x==FINALE.auftritt[2]?'???':'???',x,120,'…');
 const offen=[...FINALE.fragen],log=[];let n=3;
 for(;;){const O=[...(n?offen.map(f=>f[0]):[]),'Den Schlüsselbund geben','Den bekommen Sie nicht'],p=wahl(O,n?`Noch ${n} ${n==1?'Frage':'Fragen'}. Ihr Schlüsselbund liegt in Ihrer Hand.`:'Keine Fragen mehr. Ihr Schlüsselbund liegt in Ihrer Hand.'),kn=[...document.querySelectorAll('#panel [data-i]')];kn.at(-2).className='geben';kn.at(-1).className='behalten';const i=await p;
  if(O[i]=='Den Schlüsselbund geben')return'schluessel';if(O[i]=='Den bekommen Sie nicht'){N.miene='froh';await sag('???','Sind Sie sicher, dass es Ihrer ist?',120,'Ja');return S.durch<=3?'feierabend':'verlaengert'}
  const[f]=offen.splice(i,1);n--;await sag('???',f[1],120,'…');if(f[0].includes('Beweis')){$('#buehne').insertAdjacentHTML('beforeend',`<div id="beweis" role="button" tabindex="0" aria-label="Foto schließen"><div class="quer">${bild('zimmer')}<span class="schlaf"></span></div></div>`);$('#beweis').onclick=()=>$('#beweis')?.remove();await wahl(['Das Foto weglegen'],'Es zeigt Ihr Zimmer. Heute Vormittag. Sie liegen im Bett. Jemand hat es vom Fußende aus gemacht.');$('#beweis')?.remove()}}}

/* ---------- Der Keller ---------- */
async function keller(){const L=lauf;await flackern();N.dunkel=true;lampeZeigen();if(await wahl(KELLER.opt,KELLER.an)){await sag('Sie',KELLER.bleibt,170);return}if(L!=lauf)return;
 MUSIK.pegel(.06);$('#blase').hidden=true;let fehler=0;const e=document.createElement('div');e.id='keller';haupt.append(e);const zu=()=>{e.remove();MUSIK.pegel(laut_())};
 for(let i=0;i<3;i++){const seite=chance(.5)?-1:1;let gehoert=0;
  e.innerHTML=`<div class="gang g${i}"><i class="tuer l"></i><i class="tuer r"></i><b class="atem ${seite<0?'l':'r'}"></b></div><p>${KELLER.gang[i]}</p><div class="kwahl"><button data-g="-1">Links</button><button data-h>Hinhören</button><button data-g="1">Rechts</button></div>`;
  const atem=()=>{MUSIK.atem(seite*.95,.1+.05*i);const a=e.querySelector('.atem');a.classList.remove('an');void a.offsetWidth;a.classList.add('an')},takt=setTimeout(atem,900);
  const g=await new Promise(ok=>{e.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>ok(+b.dataset.g));const h=e.querySelector('[data-h]');h.onclick=()=>{atem();if(++gehoert>2){h.disabled=true;h.textContent='Es hat aufgehört'}}});clearTimeout(takt);if(L!=lauf)return zu();MUSIK.klopf(.08);setTimeout(()=>MUSIK.klopf(.07),300);
  if(g==seite){fehler++;MUSIK.grusel(1,.2);MUSIK.schreck();e.innerHTML=`<div class="gang hand"><i class="naeher">${bild('fenstergestalt')}</i></div>`;await warte(ruhig?300:750);if(L!=lauf)return zu();if(fehler>1){zu();if(await gefahr('keller'))return true;break}
   e.innerHTML=`<div class="gang"></div><p>${KELLER.daneben}</p><div class="kwahl"><button data-w>Weiter</button></div>`;await new Promise(ok=>e.querySelector('[data-w]').onclick=ok);if(L!=lauf)return zu()}
  else{e.classList.add('schritt');await warte(ruhig?60:600);e.classList.remove('schritt')}}
 zu();if(L!=lauf||N.tot)return;N.dunkel=false;lampeZeigen();piep(900,.1);MUSIK.normal(4);if(fehler<2){S.geld+=15;stand();await sag('Sie',KELLER.geschafft,170)}}
/* ---------- Nacht 15: Diesmal wird man selbst befragt ---------- */
async function traum(){const L=lauf,T=TRAUM;$('#welt').classList.add('traum');MUSIK.grusel(.75,1);N.stumm=true;$('#panel').innerHTML='<p>…</p>';await rein('spiegel');N.stumm=false;if(L!=lauf)return;await sag('???',T.an[0],150,'…');if(L!=lauf)return;
 let x=wahl(T.was.map(w=>w[0]));sprich('???',T.an[1],150);const a=await x;if(L!=lauf)return;await sag('???',T.was[a][1],150,'…');if(L!=lauf)return;
 const A=[];for(const k of['wo','uhr']){const[q,o,r]=T[k];x=wahl(o);sprich('???',q,150);const i=await x;if(L!=lauf)return;A.push(o[i]);N.miene=k=='uhr'?'froh':'';await sag('???',r[i],150,'…');if(L!=lauf)return}
 await sag('???',T.aus,150,'…');if(L!=lauf)return;S.post.push({n:16,...T.mail(['Schlaf','der eigene Name','nichts, arbeitet hier'][a],A[1])});await schwarz('',900);if(L!=lauf)return;await weg_();$('#welt').classList.remove('traum');MUSIK.normal(4);await sag('Sie',T.wach,170);$('#blase').hidden=true}
/* ---------- Nacht 18: Es fängt noch einmal an ---------- */
async function schleife(){const L=lauf;wo('Nacht 1');await rein('chefin');let n=0;for(;;){N.seltsam=n>1;await chefin(HEIDI.anfang[0],n?'':'jubelt');if(L!=lauf)return;await chefin(HEIDI.anfang[1]);if(L!=lauf)return;const x=await wahl(SCHLEIFE.opt,n?'Heidi lächelt. Sie wartet.':'');if(L!=lauf)return;if(!x)break;if(++n>2)break;MUSIK.grusel(.3*n,2)}
 N.seltsam=true;N.leer=true;ruhe();MUSIK.grusel(1,1.5);await sag('Heidi Heller',HEIDI.ostsee[1],150,'…');if(L!=lauf)return;N.leer=false;N.seltsam=false;await raus();wo('Nacht 18');if(n>2)N.bonus--;await sag('Sie',n>2?SCHLEIFE.genickt:SCHLEIFE.danach,170);$('#blase').hidden=true;MUSIK.normal(5)}
// Weit daneben, und auch nicht dieselbe Stunde auf der anderen Tageshälfte (4 Uhr statt 16 Uhr).
const falscheStunde=std=>wuerfel([1,2,3,4,5,6,20,21,22,23].filter(h=>Math.abs(h-std)>4&&Math.abs(h+12-std)>1));
/* ---------- Nacht 9: Der Kunde, den man nicht sieht ---------- */
async function unsichtbar(){const L=lauf,U=UNSICHTBAR,d=wuerfel(['schirm','boerse','buch']),F=formen(d),mf=/^die /.test(F.den),nt=/^das /.test(F.den),k=N.unsichtbar??=chance(.5)?'g':'m',std=11+Math.floor(Math.random()*8),art=(a,b,c)=>F.den.replace(/^den /,a).replace(/^die /,b).replace(/^das /,c),W={Den:F.den[0].toUpperCase()+F.den.slice(1),ein:art('ein ','eine ','ein '),mein:art('mein ','meine ','mein '),er:mf?'sie':nt?'es':'er',o:wuerfel(ORTE),t:wuerfel(TAGE),s:std,f:falscheStunde(std)};
 MUSIK.glocke();MUSIK.grusel(.6,4);if(S.katze)katze('schaut');await sag('Sie',U.an,170);if(L!=lauf)return;
 for(const x of U.hallo){await sag('???',satz(x,W),150,'…');if(L!=lauf)return}
 const offen=[...U.fragen];let r=2;
 for(;;){const O=[...(r?offen.map(f=>satz(f[0],W)):[]),satz(U.legen,W),U.nein],p=wahl(O,satz(U.zettel,W)+(r?` Noch ${r} ${r==1?'Frage':'Fragen'}.`:'')),kn=[...document.querySelectorAll('#panel [data-i]')];kn.at(-2).className='geben';kn.at(-1).className='behalten';const i=await p;if(L!=lauf)return;
  if(i<O.length-2){const[f]=offen.splice(i,1);r--;await sag('???',satz(f[1][k],W),150,'…');if(L!=lauf)return;continue}
  if(i==O.length-2){$('#blase').hidden=true;$('#panel').className='';$('#panel').innerHTML='<p>…</p>';$('#tresen').insertAdjacentHTML('afterend',`<div class="teil hoch" id="liegt">${bild('ding_'+d)}</div>`);const l=$('#liegt');await warte(ruhig?100:1100);if(L!=lauf)return;l.classList.add(k=='g'?'verblasst':'gezogen');
   if(k=='g'){S.ziel=Math.max(0,S.ziel-1);$('#welt').classList.add('hell');[523,659,784,1047].forEach((f,i)=>setTimeout(()=>piep(f,1.6,.035,'sine'),i*260));await sag('???',U.gutG[0],150,'Machen Sie es gut');$('#welt')?.classList.remove('hell');if(L!=lauf)return;l.remove();await sag('Sie',U.gutG[1],170)}
   else{MUSIK.grusel(1,.5);if(S.katze)faucht();await sag('Sie',satz(U.legenM,W),170,'…');if(L!=lauf)return;l.remove();S.durch++;if(await zielSchritt())return true;if(L!=lauf)return}}
  else{const T=k=='g'?U.neinG:U.neinM;await sag('???',T[0],150,'…');if(L!=lauf)return;if(k=='g')N.bonus--;else MUSIK.glocke();await sag('Sie',T[1],170)}
  break}
 if(L!=lauf)return;$('#blase').hidden=true;if(S.katze)katze('ruhig');MUSIK.normal(5)}
/* ---------- Nacht 17: Dasselbe Gesicht, zweimal ---------- */
async function zweiGleiche(){const L=lauf,w=mische(S.tote.filter(w=>!S.erloest.includes(w)&&!S.verbrannt.includes(w)&&FERTIG.has(w+'_steht')&&!N.cases.some(f=>f.wer==w)))[0];if(!w)return;
 const d=wuerfel(['schirm','boerse','bund']),n=PERSONEN[w].name,gl=chance(.5),std=11+Math.floor(Math.random()*8),W={n,ein:formen(d).den.replace(/^den /,'ein ').replace(/^die /,'eine ').replace(/^das /,'ein '),o:wuerfel(ORTE),t:wuerfel(TAGE),s:std,f:falscheStunde(std)},hz=PERSONEN[w].stimme,typ=links=>links==gl?'g':'m';
 await sag('Sie',satz(ZWEI.an,W),170);if(L!=lauf)return;$('#blase').hidden=true;MUSIK.grusel(.6,4);$('#kunde').insertAdjacentHTML('afterend',`<div class="teil echt zweiter" id="zweiter"><i><span class="figur">${figurBauen(w,'')}</span></i></div>`);
 const z=$('#zweiter'),zeig=(q='steht')=>z.querySelectorAll('img').forEach(i=>i.classList.toggle('an',i.dataset.k?i.dataset.k==(q=='seltsam'?'seltsam':'steht'):q!='seltsam'&&i.dataset.h==(kann(w,q)?q:'steht')));z.style.setProperty('--gross',groesse(w));zeig();$('#buehne').classList.add('zu_zweit');$('#welt').classList.add('zu_zweit');N.stumm=true;setTimeout(()=>z.classList.add('da'),80);await rein(w);N.stumm=false;if(L!=lauf)return;
 const spr=async(links,t,wt='…')=>{if(links){await sag(n+' (links)',t,hz,wt)}else{zeig('redet');N.koerper='';await sag(n+' (rechts)',t,hz*(typ(false)=='m'?.93:1),wt);zeig()}},auf=()=>{z.remove();$('#buehne')?.classList.remove('zu_zweit');$('#welt')?.classList.remove('zu_zweit')};
 await spr(true,ZWEI.beide[0]);if(L!=lauf)return;await spr(false,ZWEI.beide[1]);if(L!=lauf)return;
 const offen=[...ZWEI.fragen];let r=3;for(;;){const O=[...(r?offen.map(f=>f[0]):[]),'Dem linken geben','Dem rechten geben','Keinem von beiden'],i=await wahl(O,satz(ZWEI.zettel,W)+(r?` Noch ${r} ${r==1?'Frage':'Fragen'}.`:''));if(L!=lauf)return;
  if(i<O.length-3){const[f]=offen.splice(i,1);r--;for(const l of[true,false]){await spr(l,satz(f[1][typ(l)],W));if(L!=lauf)return}continue}
  const wen=i-(O.length-3);if(wen==2){await raus();auf();await sag('Sie',ZWEI.keinem,170);break}
  const links=wen==0;if(typ(links)=='g'){S.erloest.push(w);S.ziel=Math.max(0,S.ziel-1);await spr(links,GEIST[w].d,'Machen Sie es gut');if(L!=lauf)return;if(!links){z.classList.add('aufloesen');$('#welt').classList.add('hell');[523,659,784,1047].forEach((f,i)=>setTimeout(()=>piep(f,1.6,.035,'sine'),i*260));await warte(ruhig?200:2600);$('#welt').classList.remove('hell');N.seltsam=true;ruhe();await warte(700);auf();N.seltsam=false;await raus()}else{await aufloesen();zeig('seltsam');await warte(700);auf()}await sag('Sie',ZWEI.gut,170)}
  else{S.verbrannt.push(w);if(links){N.seltsam=true;ruhe()}else zeig('seltsam');MUSIK.grusel(1,.4);MUSIK.feuer();$('#welt').classList.add('feuer');await warte(ruhig?200:2200);$('#welt').classList.remove('feuer');auf();S.durch++;if(await zielSchritt())return true;if(L!=lauf)return;await raus();await sag('Sie',ZWEI.schlecht,170);fleckZeigen()}break}
 $('#blase').hidden=true;aushangNeu();MUSIK.normal(6)}
/* ---------- Feierabend: Was war heute anders? ---------- */
async function protokoll(){const L=lauf,P=PROTOKOLL,war=[...new Set((N.anom||[]).filter(a=>a.an&&P.was[a.k]).map(a=>a.k))];if(S.n<5||!(N.anom||[]).length)return;const r=war.length&&chance(.85)?wuerfel(war):null;if(!r&&war.length)return;
 const O=mische([...mische(Object.keys(P.was).filter(k=>!war.includes(k)&&S.n>=(ANOMALIE[k]?.ab||0)-1)).slice(0,r?2:3),...(r?[r]:[])]),i=await wahl([...O.map(k=>P.was[k]),P.nichts],P.frage);if(L!=lauf)return;const gut=(O[i]||null)==r;
 if(gut){S.wach=1;S.geld+=8;stand();piep(1046,.25)}else S.post.push({n:S.n+1,...P.mail(r?P.was[r]:P.nichts.replace(/\.$/,''))});await sag('Sie',zieh(gut?P.gut:P.schlecht),170);$('#blase').hidden=true}

/* ---------- Enden ---------- */
const ENDKEY='fundbuero-enden',enden=()=>{try{return JSON.parse(localStorage.getItem(ENDKEY))||[]}catch{return[]}};
function ende(id){lauf++;abbruch++;MUSIK.ruhe(ENDEN[id].gut?0:.9,4);DUNKELTON.stufe(ENDEN[id].gut?0:.9,3);const E=ENDEN[id],n=S.n,alle=enden(),neu=!alle.includes(id);if(neu)alle.push(id);try{localStorage.setItem(ENDKEY,JSON.stringify(alle))}catch{}
 const nochmal=!E.gut&&laden(),f=S.fehler,d=S.durch;K=N=null;$('#buch')?.remove();document.body.classList.toggle('tot',!E.gut);haupt.className='';wo('Nacht '+n);stand();
 haupt.innerHTML=`<div id="panel" class="endkarte ${E.gut?'gut':'tod'}"><h2>${E.t}</h2>${[...E.x,...(E.fin?R.abspann():[])].map(x=>`<p>${x}</p>`).join('')}<p class="lehre">${E.k}</p><div class="zahlen"><span><b>${n}</b>Nächte</span><span><b>${f}</b>falsche Entscheidungen</span><span><b>${d}</b>Gestaltwandler durchgelassen</span></div><p class="klein">${neu?'Neues Ende entdeckt. ':''}${alle.length} von ${Object.keys(ENDEN).length} Enden gefunden.</p><div class="liste">${nochmal?`<button id="b-nochmal">Nacht ${n} noch einmal versuchen</button>`:''}<button id="b-ende">Zum Titel</button></div></div>`;
 if(!nochmal)try{localStorage.removeItem(KEY)}catch{}
 const weg=()=>document.body.classList.remove('tot');if(nochmal)$('#b-nochmal').onclick=()=>{const L=lauf;wechsel('iris',()=>{if(L!=lauf)return;weg();S=weiterspielen(laden());zimmer()})};$('#b-ende').onclick=()=>{weg();titel()}}
async function gefahr(id){const k=S.kreuz;if(!(k?.an&&k.n>0)){await sterben(id);return true}
 const L=lauf;k.n--;if(!k.n)k.an=false;N.tot=false;N.gast=0;N.seltsam=false;fensterZeigen();MUSIK.grusel(1,.3);MUSIK.puff();$('#welt').classList.add('rettung');setTimeout(()=>$('#welt')?.classList.remove('rettung'),1600);if(S.ziel>2)S.ziel=2;
 const t=zieh(KREUZTEXT.rettet)+' '+KREUZTEXT.rest[k.n],mitten=K&&K.phase=='verhoer'&&!K.fertig&&K.ok;if(mitten){hinweis(t);setTimeout(()=>MUSIK.normal(5),2500)}else{await sag('Sie',t,170);if(L==lauf)MUSIK.normal(5)}return false}
async function sterben(id){N.tot=true;if(K)K.fertig=true;$('#blase').hidden=true;$('#panel').innerHTML='<p>…</p>';MUSIK.grusel(1,.6);const d=$('#dunkel');d.textContent='';for(const v of[.7,.1,.9,.2,1]){d.style.opacity=v;await warte(150)}
 if(id=='fenster'){N.laden=false;N.gast=0;fensterZeigen();const k=$('#kunde');N.fig='fenstergestalt';N.miene='';k.className='teil da nah';figur();$('#buehne').classList.remove('nah');$('#nah').hidden=true;await warte(300);d.style.opacity=.25;await warte(1100);d.style.opacity=1}
 if(id=='totengast'){N.seltsam=true;const k=$('#kunde');k.className='teil da nah echt';figur();await warte(200);d.style.opacity=.2;await warte(1200);d.style.opacity=1}
 grummel();await warte(1300);ende(id)}

/* ---------- Kopfzeile, Menü, Tasten ---------- */
function stand(){const e=$('#stand');if(!e)return;const l=N?.cases?.length;e.innerHTML=l?`<i class="punkte" aria-label="Kunde ${Math.min(l,(N.i||0)+1)} von ${l}">${N.cases.map((_,i)=>`<u class="${i<N.i?'weg':i==N.i?'jetzt':''}"></u>`).join('')}</i><b>${S.geld} €</b>`+(S.kreuz?.an?`<i class="kreuz" aria-label="Kreuz um den Hals">${KREUZBILD}</i>`:''):S&&haupt.querySelector('.zuhause,#pc')?`<b>${S.geld} €</b>`:'';e.hidden=!e.innerHTML}
const OPT=(()=>{try{return{tempo:1,...JSON.parse(localStorage.getItem('fundbuero-opt'))}}catch{return{tempo:1}}})();
function menue(){if($('#menue'))return $('#menue').remove();const m=document.createElement('div');m.id='menue';m.innerHTML=`<div role="dialog" aria-label="Menü"><h2>Pause</h2><button data-x="ton">${['Musik an','Nur Geräusche','Stumm'][tonArt]}</button><button data-x="tempo">Text: ${['langsam','normal','schnell','sofort'][OPT.tempo]}</button>${Object.keys(STIMMLAGE).length?`<button data-x="stimme">Stimmen ${OPT.stumm?'aus':'an'}</button>`:''}<button data-x="titel">Zum Titel</button><p class="klein">Gespeichert wird immer zu Hause. Eine angefangene Nacht beginnt von vorn.</p><p class="klein nurpc"><b>Tasten:</b> S Fundsachen, D Stempel, A Fragen, N Notizen, F Fensterladen, 1 bis 9 wählt aus, Leertaste zeigt den Text sofort, Esc öffnet dieses Menü.</p><button data-x="zu" class="gelb">Weiter</button></div>`;document.body.append(m);
 m.onclick=e=>{if(e.target==m)return m.remove();const x=e.target.dataset?.x;if(!x)return;if(x=='ton'){tonWechsel();e.target.textContent=['Musik an','Nur Geräusche','Stumm'][tonArt]}if(x=='tempo'){OPT.tempo=(OPT.tempo+1)%4;try{localStorage.setItem('fundbuero-opt',JSON.stringify(OPT))}catch{}e.target.textContent='Text: '+['langsam','normal','schnell','sofort'][OPT.tempo]}if(x=='stimme'){OPT.stumm=!OPT.stumm;stimmeAus();try{localStorage.setItem('fundbuero-opt',JSON.stringify(OPT))}catch{}e.target.textContent='Stimmen '+(OPT.stumm?'aus':'an')}if(x=='titel'){m.remove();titel()}if(x=='zu')m.remove()};m.querySelector('.gelb').focus()}
addEventListener('keydown',e=>{if(e.key=='Escape'){e.preventDefault();return menue()}if($('#menue')||/INPUT|TEXTAREA/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==' '&&$('#blase')&&!$('#blase').hidden&&e.target.tagName!='BUTTON'){e.preventDefault();$('#blase').onclick?.()}
 if(e.key.toLowerCase()=='f'&&N&&!N.laden&&S.n>=6)ladenZu();
 const t=e.key.toLowerCase(),knopf={s:'#b-truhe',d:'#b-stempel',a:'#b-fragen',n:'#b-buch'}[t];if(knopf&&!e.repeat&&$('#panel.verhoer '+knopf)){e.preventDefault();return $(knopf).click()}
 if(/^[1-9]$/.test(e.key)){const b=[...document.querySelectorAll($('#scheinsicht')&&!$('#panel .p-fragen:not([hidden])')?'#stempelfach .stempel':'#panel .p-fragen:not([hidden]) button,#panel:not(.verhoer) .liste button:not(:disabled)')][e.key-1];if(b&&!b.disabled)b.click()}});

/* ---------- Titel & Zimmer ---------- */
function titel(){lauf++;abbruch++;DUNKELTON.stufe(0,2);MUSIK.ruhe(0,3);MUSIK.pegel(.3);MUSIK.regen(0);K=N=null;document.body.classList.remove('tot');document.body.style.removeProperty('--wand');wo('Fundbüro');haupt.className='';const alt=laden(),da=enden(),weiter=alt&&(alt.n>1||alt.phase=='tag')&&alt.n<=NAECHTE;
 haupt.innerHTML=`<div id="buehne" class="titelbild"><div id="welt"><div class="bg">${bild('buero')}</div><div class="teil" id="fenster">${himmel(1)}</div><div class="teil echt" id="kunde" style="transform:none"><i>${bild('kern_redet')}</i></div><div class="teil" id="tresen">${bild('tresen')}</div><div class="teil" id="tresenschein"><svg viewBox="0 0 100 130"><path d="M8 14H88V122H8Z" fill="#a9653f" stroke="#2b1d3a" stroke-width="3.5" stroke-linejoin="round"/><path d="M15 24H81V115H15Z" fill="#fffaf0" stroke="#2b1d3a" stroke-width="2"/><path d="M21 38H50M21 45H46M21 52H48M21 68H72M21 77H66M21 86H74" stroke="#7f93a8" stroke-width="2.2"/><path d="M34 8H62V22H34Z" fill="#c3cbd9" stroke="#2b1d3a" stroke-width="3"/><circle cx="48" cy="9" r="5" fill="#8d97aa" stroke="#2b1d3a" stroke-width="2.5"/></svg><i>${dingBild('teddy',{h:'braun',d:'rot'})}</i></div><div class="teil ruhig" id="katze">${bild('katze_schlaeft')}</div><div class="teil" id="lampe">${bild('lampe')}</div><div class="schein"></div></div>
 <div id="titel"><h1>Fundbüro<br>Sonnenschein</h1><div>${weiter?`<button id="b-weiter">Weiter: ${alt.phase=='tag'?'Morgen':'Nacht'} ${alt.n}</button>`:''}<button id="b-neu">Neues Spiel</button></div></div></div><div id="extras">
 ${GERAETRUHIG&&!BEWEGUNG?`<div id="bewegung"><p>Ihr Gerät hat „Bewegung reduzieren“ eingeschaltet. Darum fehlen Animationen und Übergänge.</p><button data-bew="voll">Animationen einschalten</button><button data-bew="wenig" class="klein_">So lassen</button></div>`:''}
 ${da.length?`<details class="sammlung"><summary>Enden: ${da.length} von ${Object.keys(ENDEN).length}</summary><div>${Object.entries(ENDEN).map(([k,E])=>`<span class="${da.includes(k)?E.gut?'gut':'tod':''}">${da.includes(k)?E.t:'???'}</span>`).join('')}</div></details>`:''}
 <details class="test"><summary>Testmodus</summary><b>Nacht wählen</b><div class="icons">${Array.from({length:NAECHTE},(_,i)=>`<button data-n="${i+1}">Nacht ${i+1}</button>`).join('')}</div><button id="b-weg" class="klein_">Ab Nacht 20: mit Vogt</button><p class="klein">Ab Nacht 3 startet der Test mit ein paar Fehlern, damit man die Folgen sieht. Mit dem Knopf wechseln Sie zwischen „mit Vogt“ und „allein“.</p><b>Musik ausprobieren</b><div class="icons"><button data-mu="1">Gruselig werden</button><button data-mu="2">Weich zurück</button><button data-mu="3">Sofort zurück</button></div><b>Animationen</b><div class="icons"><button data-bew="${RUHIG?'voll':'wenig'}">${RUHIG?'Aus. Einschalten':'An. Ausschalten'}</button></div></details></div>`;stand();
 haupt.querySelectorAll('[data-bew]').forEach(b=>b.onclick=()=>{OPT.bewegung=b.dataset.bew;try{localStorage.setItem('fundbuero-opt',JSON.stringify(OPT))}catch{}location.reload()});
 haupt.querySelectorAll('[data-mu]').forEach(b=>b.onclick=()=>[0,()=>MUSIK.grusel(1,5),()=>MUSIK.normal(5),()=>MUSIK.normal(0)][b.dataset.mu]());
 if($('#b-weiter'))$('#b-weiter').onclick=()=>{const L=lauf;wechsel('iris',()=>{if(L!=lauf)return;S=weiterspielen(alt);zimmer()},{y:60})};
 let sicher=!weiter;$('#b-neu').onclick=e=>{if(!sicher){sicher=true;e.target.textContent='Wirklich neu anfangen?';return}const L=lauf;wechsel('iris',()=>{if(L!=lauf)return;S=NEU();sichern();zimmer()},{y:60})};
 let ohneVogt=false;$('#b-weg').onclick=e=>{ohneVogt=!ohneVogt;e.target.textContent='Ab Nacht 20: '+(ohneVogt?'allein':'mit Vogt')};
 haupt.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{S=NEU();S.n=+b.dataset.n;if(S.n>20)S.weg=ohneVogt?'b':'a';if(S.n>21&&ohneVogt)S.seiten=[0,1];if(S.n>22)S.seiten=[0,1,2,3,4];S.geld=(S.n-1)*32;for(let i=1;i<S.n;i++)S.alt.push(...S.stapel.splice(0,3));if(S.n>2){S.offen=[{ding:S.alt[1]}];S.fehler=1;S.durch=S.n>3?2:1;S.wissen=true;S.kartei={blum:{besuche:2,doppel:1,zuletzt:1},kern:{besuche:2,doppel:0,zuletzt:2,froh:1},nico:{besuche:1,doppel:0,zuletzt:1}};if(S.n>4){for(const w of['yildiz','albrecht','pfeiffer','ida'])S.kartei[w]={besuche:1,doppel:0,zuletzt:3};S.zettel=S.n>5}const w0=wuerfel(['blum','kern','nico']),f=fall(w0,S.alt.find(k=>darf(w0,k))||'schirm',false,1);S.z={...f,belauscht:true,gehoert:{look:f.A.look,zeit:f.A.zeit}}}// Späte Nächte: Da fehlen schon einige, und man hat das eine oder andere erlebt.
  if(S.n>7){for(const w of STAMM)S.kartei[w]??={besuche:1,doppel:0,zuletzt:Math.max(1,S.n-2-Math.floor(Math.random()*4))};const z=S.z;S.z=null;const n=S.n>19?ohneVogt?9:5:Math.min(8,Math.round((S.n-5)*.6)+1);for(let i=0;i<n;i++)verschwinden();S.tote.forEach((w,i)=>{S.totseit[w]=Math.max(5,S.n-n+i);if(i<n-1)S.geklaert[w]=S.totseit[w]});S.z=z&&S.tote.includes(z.wer)?null:z;S.taeter=8;S.katze=true;S.pfeife=true;S.zettel=true;S.metzgertot=true;S.ziel=S.n>11?1:0;if(S.n>11)S.kreuz={n:3,an:false};if(S.n>12)S.erloest=S.tote.slice(0,S.n>19?3:1);S.durch=1}
  S.phase=S.n>1?'tag':'abend';zimmer()});
}
// Texte beim Antippen. s = nur wenn schon ein Monster durchgekommen ist.
const UMSEHEN={
 fenster:{abend:['Der Mond ist schon da. Gleich geht es los.','Gegenüber brennt noch Licht. Jemand schaut fern.','Eine ruhige Straße. Ein Fahrrad lehnt an der Laterne.'],tag:['Draußen ist richtig was los. Und Sie müssen ins Bett.','Die Sonne scheint. Typisch, wenn man nachts arbeitet.','Unten fährt der Bäckerwagen vorbei. Riecht gut.'],s:['Auf der Scheibe ist ein Handabdruck. Er lässt sich von außen nicht wegwischen.','Gegenüber steht jemand am Fenster. Er winkt, sobald Sie winken.','Der Fenstergriff steht auf offen. Sie lüften doch nie.']},
 foto:{abend:['Der Ausflug an den See. Das war ein guter Tag.','Sie beide am See. Das Foto hängt schon ewig hier.'],tag:['Der Ausflug an den See. Man müsste mal wieder hin.','Ein bisschen Staub auf dem Rahmen.'],s:['Es hängt schief. Sie rücken es gerade.','Auf dem Foto hat sich doch niemand umgedreht. Oder?']},
 bett:{abend:['Jetzt nicht. Gleich fängt die Schicht an.','Verlockend. Aber die Arbeit ruft.'],s:['Die Bettdecke ist noch warm. Sie sind seit Stunden wach.','Das Kopfkissen hat zwei Mulden.']},
 pc:{tag:['Der PC ist aus. Erst mal schlafen.','Nein. Bett. Jetzt.','Die Mails laufen nicht weg.'],s:['Der PC ist aus. Der Stuhl davor dreht sich noch ein bisschen.']}};
const TRAEUME=['Sie träumen von Regenschirmen. Hunderten.','Traumlos geschlafen. Herrlich.','Sie träumen, dass Heidi Ihnen eine Sonnenblume überreicht.','Im Traum suchen Sie etwas und wissen nicht, was.','Sie träumen vom Meer. Und von einem Koffer voller Socken.'],
 TRAEUME_S=['Sie träumen, dass jemand neben dem Bett steht und Ihren Atem mitzählt.','Im Traum klopft es. Sie wachen auf. Es klopft nicht mehr.','Sie träumen von Herrn Blum. Er blinzelt nicht.'];
function zimmer(satz1){lauf++;abbruch++;MUSIK.pegel(.2-.08*DUSTER(S.n));MUSIK.ruhe(S.n<4?0:Math.max(0,musikGrund()-(S.phase=='tag'?.3:.12)),4);DUNKELTON.stufe(S.n<4?0:DUSTER(S.n)*(S.phase=='tag'?.45:.75));aussen();MUSIK.regen(0);N=null;const tag=S.phase=='tag',zieht=tag&&S.fensterauf,spuk=S.wissen&&S.n>=3;wo(`${tag?'Zuhause, Morgen':'Zuhause, Abend'} ${S.n}`);haupt.className='';
 const durst=S.n-(S.wasser||1)>=3,hot=(id,x,y,w,h,t='')=>`<button class="hot" id="h-${id}" aria-label="${{pc:'PC',bett:'Bett',fenster:'Fenster'}[id]}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">${t?`<span>${t}</span>`:''}</button>`;
 haupt.innerHTML=`<div id="buehne" class="zuhause ${tag?'tag':''}"><div id="welt" class="${R.heimDunkel()?'stromlos':''}"><div class="bg">${bild(tag?'zimmer_tag':'zimmer')}</div>${verfallEbene(S.n,'heim')}
 ${hot('fenster',37,16,25,39)}${zieht?'<div id="offenfenster"><i></i><i></i></div>':''}<div class="licht ${tag?'tag':'abend'}"></div>${hot('bett',1,50,46,35,tag?'Schlafen gehen':'')}${hot('pc',73,37,15.5,23,tag?'':S.n==1?'PC einschalten':'An den PC')}
 ${S.privat.includes('foto')?`<button class="hot ding" id="h-foto" aria-label="Foto" style="left:12.5%;top:21%;width:11%;aspect-ratio:1;${spuk&&!S.gerade?'rotate:7deg':''}">${bild('foto')}</button>`:''}
 ${S.privat.includes('pflanze')?`<button class="hot ding" id="h-pflanze" aria-label="Pflanze" style="left:${spuk&&S.n%2?47.5:53}%;top:58%;width:11%;aspect-ratio:456/727;${durst?'filter:sepia(.7) saturate(.6)':''}">${bild('pflanze')}</button>`:''}
 ${S.dose.length?`<button class="hot ding" id="h-dose" aria-label="Blechdose" style="left:62.5%;top:76%;width:9.5%;aspect-ratio:1">${bild('dose')}</button>`:''}
 ${S.perks.includes('heinz')?`<button class="hot ding" id="h-heinz" aria-label="Heinz, der Goldfisch" style="left:44.6%;top:41.5%;width:8.6%;aspect-ratio:1">${HEINZGLAS}</button>`:''}${S.karte?`<button class="hot ding" id="h-karte" aria-label="Zwei Fahrkarten ans Meer" style="left:24.2%;top:25%;width:8.4%;aspect-ratio:1;rotate:-5deg">${svg(100,100,WARENBILD.karte)}</button>`:''}
 ${S.erloest?.length?`<button class="hot" id="h-licht" aria-label="Kleine Lichter am Fenster">${S.erloest.slice(0,9).map((_,i)=>`<i style="--i:${i}"></i>`).join('')}</button>`:''}
 ${dusterEbene(S.n,tag?'tag':'heim')}</div><div id="dunkel"></div></div><div id="panel" class="denkt"><p id="gedanke"></p></div>`;
 const sagt=t=>{$('#gedanke').textContent=t;piep(520,.06)},um=k=>{const U=UMSEHEN[k],a=S.gesagt??={};if(spuk&&U.s&&!a[k+S.n]){a[k+S.n]=1;return U.s[(S.n+k.length)%U.s.length]}return zieh(U[tag?'tag':'abend']||U.abend||U.tag)};
 const G_=GEDANKEN[tag?'morgen':'abend'][S.n];$('#gedanke').textContent=satz1||R.heimDunkel()||(zieht?'Es zieht. Irgendwo ist etwas offen.':!tag&&spuk&&S.n==4?'Stand die Pflanze gestern nicht woanders?':!tag&&spuk&&S.n==5?'Der PC ist schon an.':G_);stand();
 $('#h-fenster').onclick=()=>{if(S.fensterauf&&tag){S.fensterauf=0;$('#offenfenster')?.remove();MUSIK.klopf(.2);sichern();return sagt('Sie schließen das Fenster. Sie waren sich sicher, dass es zu war.')}sagt(um('fenster'))};
 if($('#h-foto'))$('#h-foto').onclick=()=>{sagt(R.heimsatz('foto')||um('foto'));if(spuk){S.gerade=1;$('#h-foto').style.rotate='0deg'}};
 if($('#h-pflanze'))$('#h-pflanze').onclick=()=>{const hs=R.heimsatz('pflanze');if(hs)return sagt(hs);if(S.wasser===S.n)return sagt('Die hat heute schon genug.');S.wasser=S.n;$('#h-pflanze').style.filter='';sagt(durst?'Oh je, ganz trocken. Sie gießen sie. Das wird wieder.':'Sie gießen die Pflanze. Sie freut sich. Vermutlich.');sichern()};
 if($('#h-dose'))$('#h-dose').onclick=()=>sagt(`In der Blechdose: ${reihe(S.dose)}. ${tag?'Darum kümmern Sie sich nach dem Schlafen.':'Die kommt heute Nacht wieder mit.'}`);
 if($('#h-licht'))$('#h-licht').onclick=()=>sagt(LICHTTEXT(S.erloest.length));
 if($('#h-heinz'))$('#h-heinz').onclick=()=>{if(tag)return sagt(zieh(HEINZ.tag));const p=GASTPLAN[S.n]||{},z=!gesichter().length?0:(p.m??(S.n<6?0:1))+(p.g||0)+(p.e||0);sagt(HEINZ.abend[z<.5?0:z<1.6?1:2][S.n%2])};
 if($('#h-karte'))$('#h-karte').onclick=()=>{if(tag)return sagt('Der Zug fährt nur abends. Um 21:40 Uhr.');const P=$('#panel'),L=lauf;piep(520,.06);P.className='denkt frage';P.innerHTML='<p id="gedanke">Der Zug fährt um 21:40 Uhr. Wenn Sie heute einsteigen, kommen Sie nicht zurück.</p><div class="liste"><button id="k-los">Heute fahren</button><button id="k-nein">Noch eine Nacht</button></div>';
  $('#k-nein').onclick=()=>{P.className='denkt';P.innerHTML='<p id="gedanke"></p>';sagt('Noch eine Nacht. Die Fahrkarten laufen nicht ab. Das steht extra drauf.')};$('#k-los').onclick=()=>{MUSIK.tuer();wechsel('iris',()=>{if(L==lauf)ende('meer')},{x:28,y:38})}};
 $('#h-pc').onclick=()=>{if(tag)return sagt(R.heimDunkel()?STROM.pc:um('pc'));piep(880);const L=lauf;inDenSchirm(()=>{if(L==lauf)pc(true)},{erst:S.gebootet!=S.n,text:STARTTEXT[S.n],tapete:()=>TAPETE(S.n,spuk),ton:MUSIK})};
 $('#h-bett').onclick=async()=>{if(!tag)return sagt(um('bett'));const L=lauf,offen=S.fensterauf,schlecht=!offen&&spuk&&chance(.6);if($('#h-bett').disabled)return;$('#h-bett').disabled=true;piep(330,.5,.04,'sine');await wechsel('lider',()=>{const d=$('#dunkel');if(d&&L==lauf){d.style.transition='none';d.classList.add('an');setTimeout(()=>d.style.transition='',60)}});if(L!=lauf)return;const aufwachen=f=>{f();if(!ruhig){const v=document.createElement('div');v.className='vorhang lider auf';v.innerHTML='<i></i><i></i>';document.body.append(v);setTimeout(()=>v.remove(),900)}};
  if(offen){S.fensterauf=0;S.offeneNaechte++;MUSIK.grusel(1,2);await schwarz('Es ist kalt. Etwas setzt sich ans Fußende. Es wiegt fast nichts.',4200);if(L!=lauf)return;if(S.offeneNaechte>1){MUSIK.klopf(.4);return ende('zuhause')}const x=S.privat.pop();S.phase='abend';sichern();return aufwachen(()=>zimmer(x?`Das Fenster ist wieder zu. Sie waren das nicht. ${x=='foto'?'Das Foto':'Die Pflanze'} ist weg.`:'Das Fenster ist wieder zu. Sie waren das nicht. Auf dem Boden sind nasse Fußspuren. Sie führen nur hinein.'))}if(schlecht)MUSIK.grusel(1,2.6);await schwarz(schlecht?zieh(TRAEUME_S):zieh(TRAEUME),schlecht?3600:2600);if(L!=lauf)return;S.phase='abend';S.gerade=0;sichern();aufwachen(zimmer)};
 R.jagdPlanen();R.heimspuk();R.stille('heim');
}

/* ---------- PC: Closed Dows ---------- */
const DOWS=(g=40)=>`<svg viewBox="0 0 40 40" width="${g}" height="${g}" style="width:${g}px;height:${g}px;flex:none" stroke="#2b1d3a" stroke-width="2" stroke-linejoin="round">${[[4,4,'#e2483d'],[21,4,'#3f9b5c'],[4,21,'#3b82c4'],[21,21,'#ffc93c']].map(([x,y,f])=>`<rect x="${x}" y="${y}" width="15" height="15" rx="1.5" fill="${f}"/><path d="M${x+1} ${y+4}h13M${x+1} ${y+7.5}h13M${x+1} ${y+11}h13" stroke-width="1.4"/>`).join('')}</svg>`;
const ICON={mail:p('M8 24H92V78H8Z','#fff6de')+p('M8 24L50 56L92 24'),bilder:r(8,16,84,68,'#8fd8f2',4)+c(70,34,9,'#ffc93c')+p('M8 76L36 44L56 66L68 54L92 80V84H8Z','#3f9b5c'),notiz:r(16,8,68,84,'#ffe38a',4)+p('M28 30H72M28 46H72M28 62H56'),rechner:r(18,8,64,84,'#cfd5e0',6)+r(27,17,46,18,'#3f9b5c',2)+[0,1,2].map(i=>[0,1,2].map(j=>r(27+i*17,43+j*15,11,10,j==2&&i==2?'#e2483d':'#fff',2,'stroke-width="2"')).join('')).join(''),shop:p('M14 34H86L78 88H22Z','#ff8b3d')+p('M34 34Q34 10 50 10Q66 10 66 34'),korb:p('M22 26H78L70 90H30Z','#cfd5e0')+p('M14 26H86M40 26V16H60V26M42 40L44 78M58 40L56 78'),markt:p('M10 46L46 10H88V52L52 90Z','#ffc93c')+c(72,27,6,'#fff6de')+p('M38 48L56 66M48 38L66 56','none','stroke-width="5"'),kartei:r(10,30,80,58,'#c9963c',4)+r(18,14,30,20,'#fff6de',2)+r(40,20,34,18,'#fff6de',2)+r(10,38,80,50,'#e0b056',4)+r(34,54,32,16,'#fff6de',2)+p('M40 62H60'),arbeit:r(24,8,52,84,'#a06a3e',2)+c(66,52,4,'#ffc93c')+p('M8 92H92'),aus:c(50,54,34,'#e2483d')+p('M50 14V50','none','stroke-width="9"')};
const ic=k=>svg(100,100,ICON[k]);
Object.assign(ICON,ICON_NEU);
let OS=null;
const polizei=(k,w,x)=>{const X=POLIZEI[k],W=w?{n:PERSONEN[w].name,nn:namn(w),er:er(w),ihn:weibl(w)?'sie':'ihn',ihm:weibl(w)?'ihr':'ihm',...x}:x||{};return{v:AMT,b:X.b,t:satz(X.t,W)}};
function geschichteMails(){const n=S.n,m=[],[a,...rest]=S.tote;
 if(n==6)m.push(S.metzgertot?FRAUKRUSE[S.saege=='monster'?'weg':'da']:S.saege=='metzger'?{v:'Fleischerei Kruse',b:'Danke! Und eine Sache noch',t:'<p>Tach!</p><p>Säge ist wieder da, die Sau ist zerlegt, alles prima.</p><p>Eins nur: <b>Die Flecken waren nicht alle von mir.</b> Ich kenne Schwein. Das war kein Schwein. Ich habe der Polizei Bescheid gesagt.</p><p>Bleiben Sie wach.<br>Kruse</p>'}:FRAUKRUSE.lebt);
 if(n==7&&S.metzgertot)m.push(polizei('kuehl'));
 // Wer früher meldet, ist einen Schritt weiter: Am Tag nach der Meldung wird die Person gefunden.
 const G=S.geklaert,tagDanach=w=>G[w]!=null&&Math.floor(G[w])+1==n&&G[w]%1==0,selbst=w=>G[w]!=null&&G[w]%1==.5&&Math.ceil(G[w])==n;
 if(a&&n==6)m.push(polizei('zeugen'));
 if(a&&tagDanach(a))m.push(polizei('gefunden',a));else if(a&&n==8&&!(G[a]<8))m.push(polizei('warten'));
 if(a&&selbst(a))m.push(polizei('selbst',a));
 if(n==12)m.push(vogtErklaert(S.erloest.length,S.verbrannt.length));if(S.kreuz?.post==n)m.push(pfarramt);
 for(const w of rest){const g=S.wegen[w]||'ohne';
  if(n==(S.totseit[w]||7)&&!(G[w]<n))m.push(polizei('zweiterfall',w,{ma:OPFER[w].m[1],mb:OPFER[w].m[2],grund:satz(FEHLTGRUND[['saege','ohne','begleiter'].includes(g)?g:'sache'],DINGE[g]?{was:formen(g).mein.slice(1)}:{})}));
  if(tagDanach(w))m.push(polizei(rest.indexOf(w)?'gefunden3':'gefunden2',w));if(selbst(w))m.push(polizei('selbst2',w))}
 return m}
// Vor Vogts Erklärung (Nacht 12) versteht im Büro keiner, was da passiert ist.
function geistBericht(b){const kl=S.n>12,W=seins(b.p);
 if(b.geholt)return`<p><b>${b.wer}</b> ist nicht zu Hause angekommen. Vor dem Tresen standen heute früh nur noch zwei Schuhe.</p><p class="klein">Hinter ${W.ihm} stand jemand. Mit jeder Frage kam er näher. Bei der fünften war es zu spät.</p>`;
 if(b.echo)return`<p>${b.gut?'Etwas, das keine eigenen Worte hat, ist mit leeren Händen gegangen. Gut so!':`Etwas, das keine eigenen Worte hat, hat jetzt ${b.den}. Seitdem klingelt hier das Telefon, und wir hören uns selbst.`}</p><p class="klein">${b.grund}</p>`;
 if(b.falsch&&!b.gut)return`<p>Vor dem Tresen war heute früh eine nasse Spur. Jemand muss lange dort gestanden und gewartet haben. Es war wohl nicht das richtige Stück.</p><p class="klein">${b.grund}</p>`;
 if(b.gut)return(kl?`<p><b>${b.wer}</b> ist gegangen. Diesmal wirklich. Dieses Gesicht kann sich keiner mehr leihen.</p>`:`<p>Vor dem Tresen war der Boden heute früh ganz warm, und es roch nach Sommer. Olga sagt, so schön sei es hier noch nie gewesen.</p>`)+`<p class="klein">${b.grund}</p>`;
 return(kl?`<p>Das war wirklich <b>${b.wer}</b>. ${W.er=='sie'?'Sie':'Er'} wollte nur ${b.den} und ist verbrannt.</p>`:`<p>Auf dem Tresen ist ein Brandfleck, der nicht weggeht. Er hat fünf Finger. Hatten Sie heute Nacht Feuer?</p>`)+`<p class="klein">${b.grund}</p>`}
function postfach(){
 const m=[...MAILS[S.n]];
 if(S.bericht.length)m.unshift({pflicht:true,v:'Heidi Heller',b:S.n==2?'Ihre ersten Abholscheine':'Ihre Abholscheine',t:R.scheinGruss(S.n)+S.bericht.map(b=>{const T=(b=>{if(b.geist||b.echo||b.geholt)return geistBericht(b);if(b.zurueck)return b.gut?`<p><b>${b.wer}</b> ist überglücklich: ${b.was} gefunden! Das haben Sie sich gemerkt, Respekt.</p>`:`<p><b>${b.wer}</b> hat vergeblich nachgefragt (${b.was}). ${b.dose?'Dabei liegt das Gesuchte in der Blechdose. Heute Nacht kommt noch ein letzter Versuch.':'Dabei war es da, in einem der anderen Fundstücke.'}</p>`;if(b.klein&&!b.luegt)return b.gut?`<p><b>${b.wer}</b> ist überglücklich: ${b.was} gefunden! Und das, obwohl es in einem fremden Fundstück steckte.</p>`:`<p><b>${b.wer}</b> hat vergeblich nachgefragt (${b.was}). ${b.dose?'Dabei liegt es in der Blechdose.':'Dabei steckte es in einem der anderen Fundstücke.'} Heute Nacht kommt noch ein Versuch.</p>`;if(b.fehlt)return b.gut?`<p><b>${b.wer}</b> hat das Gesuchte gar nicht bei uns verloren (${b.was}). Gut, dass Sie nichts Falsches mitgegeben haben.</p>`:`<p><b>${b.wer}</b> hat etwas Fremdes mitbekommen und zurückgebracht (${b.was}). Das Richtige war gar nicht in der Schublade.</p>`;if(!b.luegt&&!b.gut)return b.falsch?`<p><b>${b.wer}</b> hat das falsche Stück bekommen und es zurückgebracht (${b.was}). Es lagen zwei davon in der Schublade.</p>`:`<p>Heute hat jemand angerufen. Es ging um <b>${b.den}</b>. Es wurde wohl der Falsche weggeschickt. Der Besitzer versucht es heute Nacht noch mal.</p>`;if(b.monster){const e=weibl(b.p)?'sie':'er',Eb=b.gut?`Wer auch immer das war, hat ${b.den} nicht bekommen. ${b.groll?'Aber ohne guten Grund lässt sich so jemand nicht wegschicken. Fragen Sie vorher nach der <b>Uhrzeit</b>. Liegt er da um Stunden daneben, muss er gehen. An Regeln halten sie sich.':'Gut erkannt!'}`:`Wer auch immer das war, hat jetzt ${b.den}.${b.opfer?` Gehört hat das Stück aber <b>${namn(b.opfer)}</b>. Dort geht heute niemand ans Telefon.`:''}`;return`<p>Jemand, der aussah wie <b>${b.wer}</b>, wollte ${b.den}. ${b.fort?`Aber ${b.wer} ist verreist. Das haben wir schriftlich.`:b.tot?S.geklaert[b.p]!=null?`Aber ${b.wer} ist seit Tagen tot.`:`Wir wollten bei ${namn(b.p)} nachfragen. Dort geht seit Tagen niemand ans Telefon.`:`${b.wer} selbst sagt, ${e} sei gestern Nacht gar nicht hier gewesen.`} ${Eb}${b.zusatz||''}</p><p class="klein">${b.grund}</p>`}return`<p>${b.luegt?(b.gut?`<b>${b.wer}</b> hat gelogen (${b.was}). Gut erkannt!`:`<b>${b.wer}</b> hat gelogen (${b.was}). Der echte Besitzer war heute hier und hat nach Ihnen gefragt.`):`<b>${b.wer}</b> ist glücklich wieder vereint: ${b.was}.`}${b.zusatz||''}</p><p class="klein">${b.grund}</p>`})(b);return R.scheinPost(b,T)||`<div class="zeile ${b.gut?'gut':'schlecht'}">${b.p?kopfbild(b.p):''}<div>${T}</div></div>`}).join('')+`<p>Ihr Lohn: ${S.lohn} Euro${S.abzug?` (${S.abzug} Euro Abzug wegen vertauschter Sachen)`:''}.</p>${S.rest?.length?`<p class="klein">In der Schublade geblieben: ${S.rest.join(', ')}. Das liegt heute Nacht noch da.${S.lager?' Den Rest hat Olga ins Lager gebracht.':''}</p>`:''}`});
 m.push(...geschichteMails(),...R.stromMail(),...R.schutzMail(),...R.jagdMail(),...R.spaetPost(),...S.post.filter(x=>x.n==S.n));
 if(!m.some(x=>x.pflicht))m[0]={...m[0],pflicht:true};
 return m;
}
function pc(gezoomt=false){wo('Zuhause, Abend '+S.n);haupt.className='';
 const APPS={mail:['E-Mails',winMail],bilder:['Bilder',winBilder],notiz:['Notizen',winNotiz],rechner:['Rechner',winRechner],kartei:['Kundenkartei',winKartei],...(S.n>6?{schutz:['Schutzplan',e=>R.winSchutz(e,OS,ic,svg,OS.auf,fenster)]}:{}),...(S.n>4&&(S.spuren.length||S.n>5)?{akte:['Spurenakte',winAkte]}:{}),...(S.n>1?{shop:['Dienstbedarf',winShop],markt:[MARKT.name,winMarkt]}:{}),korb:['Papierkorb',winKorb]};
 const spuk=S.wissen&&S.n>=4,erst=S.gebootet!=S.n;S.gebootet=S.n;
 OS={APPS,offen:[],reihe:[],mini:new Set,max:new Set,mail:null,bild:null,rege:performance.now()};
 haupt.innerHTML=`<div id="pc"><div class="monitor"><div id="schirm" class="${erst?'startet':''}"><div class="tapete">${TAPETE(S.n,spuk)}</div>
 <div id="icons">${Object.entries(APPS).map(([k,a],i)=>`<button data-app="${k}" style="--i:${i}"><i>${ic(k)}</i><span>${a[0]}</span></button>`).join('')}</div><div id="fensterplatz"></div><div id="meldungen" aria-live="polite"></div>
 <div id="startmenue" hidden><div class="rand"><b>Closed Dows</b></div><div class="apps">${Object.entries(APPS).map(([k,a])=>`<button data-app="${k}"><i>${ic(k)}</i>${a[0]}</button>`).join('')}<hr><button id="b-los2"><i>${ic('arbeit')}</i>Zur Arbeit</button><button id="b-aus"><i>${ic('aus')}</i>Herunterfahren</button></div></div>
 <div id="leiste"><button id="b-start" aria-label="Startmenü" aria-expanded="false">${DOWS(24)}<span>Zu</span></button><div id="offene"></div>${R.heimDunkel()?'<b class="akku">Akku: 9 %</b>':''}<time aria-label="Uhrzeit">${UHRZEIT[S.n].replace(':','<u>:</u>')}</time><button id="b-los"><i>${ic('arbeit')}</i>Zur Arbeit</button></div><i class="roehre"></i></div>
 <div class="kinn"><b>Nachtlicht 17</b><i class="schlitze"></i><button id="b-pcaus" aria-label="PC ausschalten"><i></i></button></div></div></div>`;
 const schirm=$('#schirm'),start=x=>{const m=$('#startmenue');m.hidden=!x;$('#b-start').setAttribute('aria-expanded',x)};
 const auf=k=>{start(false);$('#meldungen').replaceChildren();OS.mini.delete(k);if(!OS.reihe.includes(k))OS.reihe.push(k);OS.offen=OS.offen.filter(x=>x!=k).concat(k);MUSIK.klick();piep(740,.06);fenster()};
 const vorn=()=>OS.offen.filter(k=>!OS.mini.has(k)).at(-1);
 OS.auf=auf;OS.vorn=vorn;OS.zu=k=>{OS.offen=OS.offen.filter(x=>x!=k);OS.reihe=OS.reihe.filter(x=>x!=k);OS.mini.delete(k);OS.max.delete(k);piep(440,.06);fenster()};
 OS.tab=k=>{if(vorn()==k){OS.mini.add(k);piep(520,.05);fenster()}else auf(k)};
 haupt.querySelectorAll('[data-app]').forEach(b=>b.onclick=()=>auf(b.dataset.app));
 $('#b-start').onclick=e=>{e.stopPropagation();MUSIK.klick();start($('#startmenue').hidden)};
 schirm.addEventListener('click',e=>{const b=e.target.closest('[data-auf]');if(b)auf(b.dataset.auf)});
 schirm.addEventListener('pointerdown',e=>{if(!e.target.closest('#startmenue,#b-start'))start(false)});
 const ausmachen=()=>{if(schirm.classList.contains('ausgehend'))return;const L=lauf;start(false);schirm.classList.add('ausgehend');MUSIK.roehre(false);const hinten=spuk&&S.n>=6&&chance(.5);if(hinten&&!ruhig){schirm.insertAdjacentHTML('beforeend',`<div class="spiegelung">${bild('fenstergestalt')}</div>`);MUSIK.grusel(.6,1.2)}
  setTimeout(()=>{if(L!=lauf)return;OS=null;if(hinten)MUSIK.normal(4);ausDemSchirm(()=>zimmer())},ruhig?0:hinten?1900:620)};$('#b-aus').onclick=$('#b-pcaus').onclick=ausmachen;
 $('#b-los').onclick=$('#b-los2').onclick=()=>{start(false);const j=postfach().findIndex(m=>m.pflicht);if(!S.gelesen.includes(S.n+'-'+j)){auf('mail');osHinweis('Hinweis','Eine Mail von der Arbeit ist noch ungelesen.');return}const L=lauf;MUSIK.tuer();wechsel('iris',()=>{if(L!=lauf)return;OS=null;nacht()},{x:50,y:52})};
 const ungelesen=postfach().filter((m,i)=>!S.gelesen.includes(S.n+'-'+i)).length,fertig=()=>{if(!schirm.isConnected)return;schirm.classList.remove('startet');schirm.classList.add('da');osZahl();const wu=S.wunsch&&angebot().find(x=>x.k==S.wunsch&&!x.da&&!x.zu&&S.geld>=x.preis&&S.n>=x.ab);if(wu&&!ungelesen)setTimeout(()=>schirm.isConnected&&OS&&!OS.offen.length&&osMeldung('shop','Genug gespart!',wu.name+' für '+wu.preis+' €',()=>auf('shop')),700);if(ungelesen)setTimeout(()=>{if(schirm.isConnected&&OS&&!OS.offen.length)osMeldung('mail',ungelesen==1?'Eine neue Nachricht':ungelesen+' neue Nachrichten',postfach().find((m,i)=>!S.gelesen.includes(S.n+'-'+i))?.v,()=>auf('mail'))},ruhig?0:700)};
 osLeben(schirm,spuk);
 if(erst)osStart(schirm,spuk,fertig,gezoomt);else if(gezoomt)fertig();else{MUSIK.roehre(true);schirm.insertAdjacentHTML('beforeend','<div class="strahl"></div>');setTimeout(()=>$('.strahl')?.remove(),ruhig?0:620);fertig()}}
// Einschalten: Das Logo mit den fallenden Läden kommt schon, während die Kamera auf den Monitor zufährt (inDenSchirm in pc.js). gezoomt = Logo steht schon.
// Danach läuft unter dem Balken durch, was der Rechner so meldet. Ein Klick überspringt alles.
async function osStart(schirm,spuk,fertig,gezoomt){const b=document.createElement('div');b.id='boot';b.className='zwei_'+(gezoomt?' steht':'');b.innerHTML=(gezoomt?'':'<div class="strahl"></div>')+BOOTBILD(STARTTEXT[S.n]);schirm.append(b);let weg=false;const ende=()=>{if(weg)return;weg=true;b.classList.add('weg');setTimeout(()=>b.remove(),ruhig?0:420);fertig()};b.onclick=ende;
 const w=async ms=>{await kurz_(ruhig?Math.min(ms,40):ms);return!weg&&b.isConnected};
 if(!gezoomt){MUSIK.roehre(true);for(let i=0;i<4;i++)setTimeout(()=>!weg&&MUSIK.klopf(.07),260+i*150);if(!await w(900))return}
 const t=b.querySelector('small');MUSIK.platte(1.6);if(!await w(620))return;
 for(const z of BIOS(S.n,spuk)){t.textContent=z;const seltsam=/dahinter|03:12|offen/.test(z);if(seltsam)MUSIK.platte(.3);if(!await w(seltsam?1150:260))return}
 [523,392,659,784].forEach((f,i)=>setTimeout(()=>piep(f,.45,.05,'sine'),i*130));if(!await w(260))return;ende()}
function osZahl(){if(!OS)return;const n=postfach().filter((m,i)=>!S.gelesen.includes(S.n+'-'+i)).length;document.querySelectorAll('#icons [data-app=mail],#startmenue [data-app=mail]').forEach(b=>{b.querySelector('em')?.remove();if(n)b.insertAdjacentHTML('beforeend',`<em>${n}</em>`)})}
function osHinweis(titel,text){$('#oshinweis')?.remove();$('#schirm').insertAdjacentHTML('beforeend',`<div id="oshinweis" role="alertdialog"><header>${titel}</header><p>${text}</p><button>OK</button></div>`);$('#oshinweis button').onclick=()=>$('#oshinweis').remove();piep(300,.2)}
function osMeldung(icon,titel,text,klick){const m=$('#meldungen');if(!m)return;const e=document.createElement('button');e.innerHTML=`<i>${ic(icon)}</i><span><b>${titel}</b>${text||''}</span>`;const weg=()=>{e.classList.add('weg');setTimeout(()=>e.remove(),ruhig?0:260)};e.onclick=()=>{weg();klick?.()};m.replaceChildren(e);[784,1046].forEach((f,i)=>setTimeout(()=>piep(f,.22,.05,'sine'),i*110));setTimeout(weg,7000)}
// Was von allein passiert: Bildstörung, ein zweiter Mauszeiger, Bildschirmschoner
function osLeben(schirm,spuk){let zeiger=spuk&&S.n>=7&&!ruhig?14+Math.random()*10:0,stoer=spuk?9+Math.random()*14:0,sek=0;const rege=()=>{if(OS)OS.rege=performance.now();$('#schoner')?.remove()};
 for(const t of['pointermove','pointerdown','keydown'])schirm.addEventListener(t,rege);
 const uhr=setInterval(()=>{if(!schirm.isConnected||!OS)return clearInterval(uhr);sek++;if($('#boot')||document.hidden)return;
  if(stoer&&sek>stoer){stoer=sek+18+Math.random()*30;const z=$('#leiste time'),alt=z.innerHTML;z.textContent='03:12';schirm.classList.add('stoerung');if(S.n>=6)MUSIK.platte(.3);setTimeout(()=>{schirm.classList.remove('stoerung');z.innerHTML=alt},ruhig?1200:340)}
  if(zeiger&&sek>zeiger&&!OS.offen.length){zeiger=0;zweiterZeiger(schirm)}
  if(!OS.offen.length&&!$('#schoner')&&performance.now()-OS.rege>75000&&!$('#oshinweis'))schirm.insertAdjacentHTML('beforeend',`<div id="schoner"><div class="flug">${DOWS(74)}</div>${spuk&&S.n>=6?`<div class="spiegelung">${bild('fenstergestalt')}</div>`:''}</div>`)},1000)}
async function zweiterZeiger(schirm){const ziel=schirm.querySelector('#icons [data-app=notiz]');if(!ziel)return;const R=schirm.getBoundingClientRect(),Z=ziel.getBoundingClientRect(),e=document.createElement('i');e.className='zeiger2';e.style.transform=`translate(${R.width*.82}px,${R.height*.7}px)`;schirm.append(e);await kurz_(700);if(!e.isConnected)return;e.style.transform=`translate(${Z.left-R.left+Z.width/2}px,${Z.top-R.top+Z.height/2}px)`;await kurz_(2300);if(!e.isConnected)return;ziel.classList.add('beruehrt');MUSIK.klick();await kurz_(260);MUSIK.klick();await kurz_(900);ziel.classList.remove('beruehrt');e.style.transform=`translate(${R.width*.5}px,${R.height*.46}px)`;await kurz_(2100);e.classList.add('weg');await kurz_(600);e.remove()}
// Gleicht die Fenster mit OS ab. Was schon offen ist, bleibt stehen, nur der Inhalt wird neu gebaut.
function fenster(){const P=$('#fensterplatz');if(!P||!OS)return;if(OS.offen.includes('bilder')&&OS.bild==6)MUSIK.grusel(.8,4);else MUSIK.normal(3);
 const oben=OS.vorn();osZahl();
 $('#offene').innerHTML=OS.reihe.map(k=>`<button data-tab="${k}" class="${k==oben?'an':''}" aria-label="${OS.APPS[k][0]}"><i>${ic(k)}</i><span>${OS.APPS[k][0]}</span></button>`).join('');
 $('#offene').querySelectorAll('button').forEach(b=>b.onclick=()=>OS.tab(b.dataset.tab));
 P.querySelectorAll('.fen:not(.geht)').forEach(f=>{if(!OS.offen.includes(f.dataset.f)){f.classList.add('geht');f.removeAttribute('data-f');setTimeout(()=>f.remove(),ruhig?0:190)}});
 OS.offen.forEach((k,i)=>{let f=P.querySelector(`.fen[data-f="${k}"]`);const neu=!f,o=OS['pos_'+k]||=[4+Object.keys(OS.APPS).indexOf(k)*3,/mail|shop|kartei|akte|schutz/.test(k)?1:2+Object.keys(OS.APPS).indexOf(k)*2];
  if(neu){f=document.createElement('section');f.className='fen f-'+k;f.dataset.f=k;f.style.setProperty('--l',o[0]+'%');f.style.setProperty('--t',o[1]+'%');f.innerHTML=`<header><i>${ic(k)}</i><b>${OS.APPS[k][0]}</b><button class="mini" aria-label="Verkleinern"></button><button class="gross_" aria-label="Vergrößern"></button><button class="zu" aria-label="Schließen">×</button></header><div class="in"></div>`;P.append(f);const platz=100*(1-f.offsetWidth/P.clientWidth);if(o[0]>platz)f.style.setProperty('--l',(o[0]=Math.max(0,platz))+'%');
   const h=f.querySelector('header'),q=$(`#icons [data-app=${k}] i`)?.getBoundingClientRect(),R=f.getBoundingClientRect();if(q)f.style.transformOrigin=`${q.left+q.width/2-R.left}px ${q.top+q.height/2-R.top}px`;f.classList.add('kommt');setTimeout(()=>{f.classList.remove('kommt');f.style.transformOrigin=''},ruhig?0:300);
   f.querySelector('.zu').onclick=()=>OS.zu(k);f.querySelector('.mini').onclick=()=>OS.tab(k);const g=f.querySelector('.gross_').onclick=()=>{OS.max.has(k)?OS.max.delete(k):OS.max.add(k);piep(620,.05);fenster()};h.ondblclick=e=>{if(e.target.tagName!='BUTTON')g()};
   f.addEventListener('pointerdown',e=>{if(OS&&OS.vorn()!=k&&!e.target.closest('header button')){OS.offen=OS.offen.filter(x=>x!=k).concat(k);ordnen()}});
   h.onpointerdown=e=>{if(e.target.tagName=='BUTTON'||OS.max.has(k))return;const R=P.getBoundingClientRect(),o=OS['pos_'+k],sx=e.clientX,sy=e.clientY,a=[...o];h.setPointerCapture(e.pointerId);h.onpointermove=m=>{f.classList.add('zieht');o[0]=Math.max(0,Math.min(70,a[0]+(m.clientX-sx)/R.width*100));o[1]=Math.max(0,Math.min(70,a[1]+(m.clientY-sy)/R.height*100));f.style.setProperty('--l',o[0]+'%');f.style.setProperty('--t',o[1]+'%')};h.onpointerup=h.onpointercancel=()=>{h.onpointermove=null;f.classList.remove('zieht')}}}
  const seite=k=='mail'?OS.mail:k=='bilder'?OS.bild:0,e=f.querySelector('.in'),y=e.scrollTop,gleich=!neu&&f.dataset.seite==String(seite);
  if(neu||k!='notiz')OS.APPS[k][1](e);f.dataset.seite=seite;if(gleich)e.scrollTop=y;else{e.scrollTop=0;if(!neu){e.classList.remove('blaettert');void e.offsetWidth;e.classList.add('blaettert')}}});ordnen()}
function ordnen(){const oben=OS.vorn();document.querySelectorAll('.fen[data-f]').forEach(f=>{const k=f.dataset.f;f.style.zIndex=OS.offen.indexOf(k)+1;f.classList.toggle('vorn',k==oben);f.classList.toggle('klein_',OS.mini.has(k));f.classList.toggle('voll',OS.max.has(k))});document.querySelectorAll('#offene [data-tab]').forEach(b=>b.classList.toggle('an',b.dataset.tab==oben))}
// Absender: Kunden mit Gesicht, alle anderen mit farbigem Buchstaben
function absender(v){const w=Object.keys(PERSONEN).find(w=>PERSONEN[w].name==v);if(w&&FERTIG.has(w+'_steht'))return kopfbild(w);const h=[...v].reduce((a,z)=>a*31+z.charCodeAt(0)|0,7);return`<span class="buchst" style="background:${['#e2483d','#3f9b5c','#3b82c4','#d79a1e','#7a5aa6','#2f8f86'][Math.abs(h)%6]}">${v==AMT?'P':v.replace(/^[^\p{L}]+/u,'')[0]||'?'}</span>`}
function winMail(e){const post=postfach(),key=i=>S.n+'-'+i,zeit=i=>{const m=19*60+52-i*53-(S.n*17+i*29)%23;return`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`},m=OS.mail!=null?post[OS.mail]:null;
 e.classList.toggle('liest',!!m);
 e.innerHTML=`<div class="mail">${post.map((m,i)=>`<button data-m="${i}" class="${S.gelesen.includes(key(i))?'':'un'} ${i===OS.mail?'an':''}">${absender(m.v)}<span><small>${m.v}</small><b>${m.b}</b></span><time>${zeit(i)}</time></button>`).join('')}</div>
 <article>${m?`<button id="b-zur">‹ Postfach</button><header>${absender(m.v)}<div><h3>${m.b}</h3><p>Von: ${m.v}<br>An: Sie. Heute, ${zeit(OS.mail)} Uhr</p></div></header><div class="text">${m.t}</div>`:`<div class="leer"><i>${ic('mail')}</i><p>Wählen Sie links eine Nachricht.</p></div>`}</article>`;
 if(m)e.querySelector('#b-zur').onclick=()=>{OS.mail=null;MUSIK.klick();fenster()};
 e.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{OS.mail=+b.dataset.m;MUSIK.klick();if(!S.gelesen.includes(key(OS.mail)))S.gelesen.push(key(OS.mail));for(const w of S.tote)if(gefunden(w)&&post[OS.mail].v==AMT){spur('id_'+w,`${PERSONEN[w].name} ist tot. Das hat die Polizei bestätigt.`);if(w==S.tote[0]){spur('t_lebt',`Zeugen haben ${namn(w)} noch gegrüßt, als ${er(w)} schon tot war.`);spur('t_uhr','Alle Zeugen sagen: Ort und Tag wusste '+er(w)+' genau. Nur die Uhrzeit war jedes Mal falsch.')}}if(S.saege=='monster'&&/Säge/.test(post[OS.mail].b))spur('t_saege','Metzger Kruse war längst verschwunden, als „er“ seine Säge abgeholt hat.');fenster()})}
function winBilder(e){const L=[['motiv_hund','Bruno_am_See'],['motiv_berg','Urlaub_2019'],['motiv_katze','Nachbarskatze_wieder_sauer'],['motiv_torte','Geburtstag'],['motiv_meer','letzter_Abend'],['motiv_ente','WARUM_so_nah'],...(S.wissen&&S.n>=3?[['zimmer','heute_0312']]:[])];
 if(OS.bild!=null){const b=L[OS.bild],zu=i=>{OS.bild=i;MUSIK.klick();fenster()};e.innerHTML=`<div class="betrachter"><button class="pf" data-pf="-1" aria-label="Voriges Bild">‹</button><div class="gross">${bild(b[0])}</div><button class="pf" data-pf="1" aria-label="Nächstes Bild">›</button></div><p class="bildname">${b[1]}.bild${b[0]=='zimmer'?'<br><span class="klein">Aufgenommen heute, 03:12 Uhr. Da waren Sie arbeiten.</span>':''}</p><button class="alle">Alle Bilder</button>`;e.querySelector('.alle').onclick=()=>zu(null);e.querySelectorAll('[data-pf]').forEach(x=>x.onclick=()=>zu((OS.bild+ +x.dataset.pf+L.length)%L.length));return}
 e.innerHTML=`<div class="galerie">${L.map((b,i)=>`<button data-b="${i}" style="--i:${i}"><i>${bild(b[0])}</i>${b[1]}</button>`).join('')}</div>`;e.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{OS.bild=+b.dataset.b;MUSIK.klick();fenster()})}
function winNotiz(e){e.innerHTML=`<label for="notizfeld" class="klein">notizen.txt</label><textarea id="notizfeld" rows="7" placeholder="Wer war komisch? Wer sucht noch was?"></textarea>${S.wissen&&S.n>=4?'<p class="klein" style="margin:8px 0 0">neu.txt</p><p style="margin:0">ich habe mir deinen stift geliehen</p>':''}`;const t=e.querySelector('textarea');t.value=S.notiz||'';t.oninput=()=>{S.notiz=t.value;sichern()}}
function winRechner(e){OS.r||={z:'0',a:null,o:'',neu:true};const R=OS.r,zeig=()=>e.querySelector('output').textContent=R.z.replace('.',',');
 e.innerHTML=`<div class="rech"><output>0</output>${['7','8','9','÷','4','5','6','×','1','2','3','−','0',',','=','+','C'].map(x=>`<button data-r="${x}">${x}</button>`).join('')}</div>`;zeig();
 const rechne=()=>{const b=+R.z,a=R.a;if(a==null||!R.o)return b;const v={'+':a+b,'−':a-b,'×':a*b,'÷':b?a/b:NaN}[R.o];return Math.round(v*1e9)/1e9};
 e.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const x=b.dataset.r;piep(600,.04);if(x=='C')Object.assign(R,{z:'0',a:null,o:'',neu:true});else if(/\d/.test(x)){R.z=R.neu||R.z=='0'?x:(R.z+x).slice(0,12);R.neu=false}else if(x==','){if(R.neu){R.z='0.';R.neu=false}else if(!R.z.includes('.'))R.z+='.'}else{const v=R.neu&&x!='='?(R.a??+R.z):rechne();R.z=Number.isFinite(v)?String(v):'Geht nicht';R.a=x=='='||!Number.isFinite(v)?null:v;R.o=x=='='?'':x;R.neu=true}zeig()})}
function winKorb(e){const L=[...PAPIERKORB,...(S.wissen&&S.n>=4?[PAPIERKORB_SPUK]:[])];e.innerHTML=`<div class="dateien">${L.map(([n],i)=>`<button data-d="${i}"><i>${svg(100,100,p('M22 8H62L80 26V92H22Z','#fff')+p('M62 8V26H80','#dfe4ec')+p('M34 44H68M34 58H68M34 72H56','none','stroke="#9aa3b5" stroke-width="4"'))}</i>${n}</button>`).join('')}</div><p class="klein">${L.length} Objekte. Endgültig löschen ist hier nicht möglich.</p>`;
 e.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{MUSIK.klick();osHinweis(...L[b.dataset.d])})}
// Die Blechdose kommt abends mit nach Hause. Verkaufen oder nachts wieder mitnehmen, das entscheidet man hier.
function winMarkt(e){e.innerHTML=`<div class="kasse gelb_"><b>${MARKT.name}</b><span>${MARKT.ich}, <strong>${S.geld} €</strong></span></div><h3>In Ihrer Blechdose</h3>${S.dose.map(t=>{const W=WERT[t.art];return`<div class="ware markt"><i>${kramBild(t)}</i><div><b>${gross(nennen(t))}</b><br>${t.aus?`aus: ${t.aus}<br>`:''}${!W?'Wertlos':BAR.includes(t.art)?`Bargeld: ${W} Euro`:`Schätzwert: ca. ${W} Euro`}</div><button data-mk="${t.id}">${!W?'Wegwerfen':BAR.includes(t.art)?'Behalten':'Verkaufen'}</button></div>`}).join('')||'<p class="klein">Die Dose ist leer.</p>'}${S.dose.length?'<p class="klein">Was in der Dose bleibt, nehmen Sie heute Nacht wieder mit zur Arbeit.</p>':''}${S.verkauft.some(v=>!v.bar)?`<h3 style="margin-top:14px">Verkauft</h3>${[...S.verkauft].reverse().filter(v=>!v.bar).map(v=>`<p style="margin:6px 0"><b>${gross(nennen(v))}</b>, ${v.preis} Euro<br><span class="klein">„${v.lob}“</span></p>`).join('')}`:''}`;
 e.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{const t=S.dose.find(t=>t.id==b.dataset.mk),W=WERT[t.art]||0,bar=!W||BAR.includes(t.art),preis=bar?W:Math.max(1,Math.round(W*(.8+Math.random()*.4)));
  S.dose=S.dose.filter(x=>x!=t);S.verkauft.push({...t,preis,bar,lob:zieh(KLEIN[t.art]?.mk?MARKT.makaber:S.wissen&&S.n>=4&&chance(.5)?MARKT.seltsam:MARKT.lob)});if(KLEIN[t.art]?.mk)S.gierig=1;S.geld+=preis;if(W){aufsteigen(b,`+${preis} €`,'plus');MUSIK.kasse()}else piep(240,.2);stand();sichern();fenster()})}
// Jeder, der schon einmal da war, bekommt eine Karte.
function winKartei(e){const da=Object.keys(PERSONEN).filter(w=>S.kartei[w]),fremd=STAMM.filter(w=>!S.kartei[w]).length;
 e.innerHTML=(S.zettel?'<div class="idazettel"><b>Idas Zettel</b><br>Sie wissen Dinge, die sie nicht wissen können. Sie vergessen nichts. Sie sehen aus wie immer, aber sie sind nicht wie immer.</div>':'')+(da.length>5?'<input id="karteisuche" type="search" placeholder="Name suchen" aria-label="Name suchen" autocomplete="off">':'')+'<div class="karten">'+(da.map(karte).join('')||'<p>Noch leer. Wer nachts zu Ihnen kommt, bekommt hier eine Karte.</p>')+'</div>'+(da.length&&fremd?`<p class="klein">${fremd} Stammkunden haben Sie noch nicht getroffen.</p>`:'');
 const f=e.querySelector('#karteisuche');if(f){const los=()=>{OS.suche=f.value;const q=f.value.trim().toLowerCase();e.querySelectorAll('.karte').forEach((k,i)=>k.hidden=!PERSONEN[da[i]].name.toLowerCase().includes(q))};f.value=OS.suche||'';f.oninput=los;los()}}
// Alles Verdächtige sammelt sich hier. Wer jemanden für tot hält, kann es ihm nachts auf den Kopf zusagen. Man sollte es nur nicht tun.
function winAkte(e){const leute=Object.keys(S.kartei).filter(w=>STAMM.includes(w)),offen=S.tote.filter(w=>S.geklaert[w]==null&&stufe(w)>0),fertig=S.tote.filter(w=>S.geklaert[w]!=null),heute=S.gemeldet==S.n,knopf=(w,an)=>`<button data-v="${w}" aria-pressed="${an}">${kopfbild(w)}<span>${PERSONEN[w].name}</span></button>`;
 const teil1=S.n>5&&(offen.length||!fertig.length)?`<h3 style="margin-top:14px">${fertig.length?'Der zweite Fall: ':''}Wer ist verschwunden?</h3><p class="klein">Wen halten Sie für tot? Markieren Sie die Person. Melden Sie es der Polizei, dann geht es schneller voran. Und steht sie trotzdem nachts vor Ihnen: Überlegen Sie gut, was Sie zu ihr sagen.</p><div class="verdacht">${leute.filter(w=>!fertig.includes(w)).map(w=>knopf(w,S.verdacht.includes(w))).join('')}</div>${S.verdacht.filter(w=>!fertig.includes(w)).map(w=>`<button class="melden" data-melden="${w}" ${heute||!offen.length?'disabled':''}>Der Polizei melden: ${PERSONEN[w].name} wird vermisst</button>`).join('')}${heute&&offen.length?'<p class="klein">Heute fährt Kommissarin Brandt nicht noch einmal los. Morgen wieder.</p>':''}`:'';
 const teil2=fertig.length?`<h3 style="margin-top:14px">Was wir wissen</h3><p><b>${fertig.map(w=>PERSONEN[w].name).join(' und ')}</b> ${fertig.length>1?'kommen':'kommt'} nicht mehr zurück.</p>${S.taeter?'<p>Es war keiner Ihrer Kunden. Es sieht nur so aus wie sie. Es kennt jeden Ort und jeden Tag, aber <b>keine Uhrzeit</b>.</p><p class="klein">Kommissarin Brandt sitzt nachts am Telefon. Einmal pro Nacht können Sie sie anrufen.</p>':''}`:'';
 e.innerHTML=`${teil1}${teil2}<h3 style="margin-top:14px">Spuren</h3>${S.spuren.map(x=>`<p class="spur"><small>Nacht ${x.n}</small>${x.t}</p>`).join('')||'<p>Noch keine. Sehen Sie nachts genau hin.</p>'}`;
 const neu=()=>{sichern();const y=e.scrollTop;fenster();const n=$('[data-f=akte] .in');if(n)n.scrollTop=y},post=m=>{S.post.push({n:S.n,...m});MUSIK.glocke();sichern();fenster();OS.auf('mail');OS.mail=null;fenster()};
 e.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const w=b.dataset.v;S.verdacht=S.verdacht.includes(w)?S.verdacht.filter(x=>x!=w):[...S.verdacht,w].slice(-2);piep(300,.15);neu()});
 e.querySelectorAll('[data-melden]').forEach(b=>b.onclick=()=>{const w=b.dataset.melden;if(offen.includes(w)){const erst=!fertig.length;S.geklaert[w]=S.n;S.geld+=25;if(erst)S.durch=Math.max(0,S.durch-1);spur('gemeldet_'+w,`Gemeldet und bestätigt: ${PERSONEN[w].name} ist verschwunden.`);post(polizei(erst?'ja':'zweiter',w))}else{S.gemeldet=S.n;S.verdacht=S.verdacht.filter(x=>x!=w);post(polizei('nein',w))}});}
// Alles, was es zu kaufen gibt. art: anschaffung, verbrauch, karte
const mehrfach=k=>S.mehr?.[k]||0;
function angebot(){const L=[];if(!S.lampe)L.push({k:'licht',name:'Neue Tischlampe',preis:10,text:'Die alte ist nicht wieder aufgetaucht.'});
 for(const[k,x]of Object.entries(PERKS))L.push({k,...x,da:S.perks.includes(k),zu:x.braucht&&!S.perks.includes(x.braucht)?`Braucht: ${PERKS[x.braucht].name}`:''});
 const noetig={espresso:!S.espresso,torte:S.taten>0,kerze:S.ziel>0,politur:S.kreuz&&S.kreuz.n<3,wecker:true};
 for(const[k,x]of Object.entries(VERBRAUCH))L.push({k,...x,preis:x.preis+x.stufe*mehrfach(k),weg:true,zu:noetig[k]?'':x.nein});
 return[{k:'karte',...FAHRKARTE,da:!!S.karte},...L].map(x=>({...x,ab:x.ab||0}))}
function kaufen(k){const x=angebot().find(x=>x.k==k);S.geld-=x.preis;if(S.wunsch==k)S.wunsch='';
 if(k=='licht')S.lampe=true;else if(k=='karte')S.karte=S.n;else if(x.weg){(S.mehr??={})[k]=mehrfach(k)+1;if(k=='espresso')S.espresso=1;if(k=='torte')S.taten=Math.max(0,S.taten-1);if(k=='kerze')S.ziel=Math.max(0,S.ziel-1);if(k=='politur')S.kreuz.n=3;if(k=='wecker')S.wecker=(S.wecker||0)+1;setTimeout(()=>$('#schirm')&&osHinweis(x.name,VERBRAUCHT[k]),ruhig?0:500)}else S.perks.push(k);
 OS.frisch=k;MUSIK.kasse();stand();sichern();fenster()}
function winShop(e){const A=angebot(),frei_=A.filter(x=>S.n>=x.ab),bald=A.filter(x=>S.n<x.ab).sort((a,b)=>a.ab-b.ab).slice(0,2),fehlt=x=>Math.max(0,x.preis-S.geld),wunsch=frei_.find(x=>x.k==S.wunsch&&!x.da);
 const balken=x=>`style="--voll:${Math.max(0,Math.min(100,S.geld/x.preis*100))}%"`;
 const ware=x=>{const arm=S.geld<x.preis;return`<div class="ware ${x.da?'da':x.zu?'teuer':''} ${OS.frisch==x.k?'frisch':''} ${S.wunsch==x.k&&!x.da?'wunsch':''}"><i>${WARENBILD[x.k]?svg(100,100,WARENBILD[x.k]):ic('shop')}</i><b>${x.name}</b><p>${x.text}</p><button data-k="${x.k}" ${x.da||x.zu?'disabled':''} class="${!x.da&&!x.zu&&arm?'spar':''}" ${arm?balken(x):''} ${arm&&!x.zu&&!x.da?`aria-label="${x.name} als Sparziel, es fehlen ${fehlt(x)} Euro"`:''}>${x.da?'Gekauft':x.zu||(arm?`${x.preis} €, noch ${fehlt(x)}`:x.preis+' €')}</button></div>`};
 const teil=(t,l)=>l.length?`<h3>${t}</h3><div class="waren">${l.map(ware).join('')}</div>`:'',K_=frei_.find(x=>x.k=='karte');
 e.innerHTML=`<div class="kasse"><b>Dienstbedarf</b><span>Guthaben <strong>${S.geld} €</strong></span>${wunsch?`<div class="ziel" ${balken(wunsch)}><span>Sparziel: ${wunsch.name}</span><span>${fehlt(wunsch)?`noch ${fehlt(wunsch)} €`:'Geschafft!'}</span></div>`:''}</div>
 ${K_?`<div class="plakat ${K_.da?'da':''} ${OS.frisch=='karte'?'frisch':''}"><i>${svg(100,100,WARENBILD.karte)}</i><div><b>${K_.name}</b><p>${K_.da?'Sie hängen zu Hause an der Wand. Der Zug fährt jeden Abend.':K_.text}</p>${K_.da?'':`<button data-k="karte" class="${fehlt(K_)?'spar':''}" ${fehlt(K_)?balken(K_):''}>${K_.preis} €${fehlt(K_)?`, noch ${fehlt(K_)}`:''}</button>`}</div></div>`:''}
 ${teil('Für die Arbeit',frei_.filter(x=>x.k!='karte'&&!x.heim&&!x.weg))}${teil('Für zu Hause',frei_.filter(x=>x.heim))}${teil('Zum Aufbrauchen',frei_.filter(x=>x.weg))}
 ${bald.length?`<h3>Bald im Sortiment</h3><div class="waren">${bald.map(x=>`<div class="ware bald"><i>${WARENBILD[x.k]?svg(100,100,WARENBILD[x.k]):ic('shop')}</i><b>${x.name}</b><p>Ab Nacht ${x.ab} für ${x.preis} €.</p></div>`).join('')}</div>`:''}`;OS.frisch=null;
 e.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const x=A.find(x=>x.k==b.dataset.k);if(S.geld<x.preis){S.wunsch=S.wunsch==x.k?'':x.k;piep(660,.08);sichern();return fenster()}aufsteigen(b,`−${x.preis} €`,'minus');kaufen(x.k)})}

/* ---------- Fälle erzeugen ---------- */
const uz=s=>`${s} Uhr`;
const kram=(art,x)=>({id:++S.nr,art,farbe:zufallsfarbe(art),...x});
function inhaltWuerfeln(k,nicht){const B=BEHAELTER[k];
 if(!B)return{motiv:wuerfel(Object.keys(MOTIV[k]).filter(m=>m!=nicht?.motiv))};
 const aus=(nicht?.drin||[]).map(t=>t.art),n=1+Math.floor(Math.random()*Math.min(B.n,S.n<2?2:B.n)),l=mische(B.p.filter(a=>!aus.includes(a))).slice(0,n).map(a=>kram(a));
 if(B.gr&&chance(.4))l[l.length-1]=kram(wuerfel(B.gr.filter(a=>!aus.includes(a))));return{drin:l}}
// Ehrliche Leute haben oft nicht mehr alles im Kopf. Wertvolles merken sie sich eher. Was sie vergessen haben, vermissen sie auch nicht.
function erinnern(i){const d=i.drin;if(!d||i.kennt||S.n<2||d.length<2)return;const z=d.length>2?(chance(.75)?wuerfel([1,2]):d.length):chance(.4)?1:2;
 i.kennt=d.map(t=>[t.id,(WERT[t.art]||0)+Math.random()*30]).sort((a,b)=>b[1]-a[1]).slice(0,z).map(x=>x[0])}
const bekannt=i=>i.drin&&i.kennt?{...i,drin:i.drin.filter(t=>i.kennt.includes(t.id))}:i;
// Wer eingesprochen wird, nennt den Inhalt ohne Farben, sonst wären es Hunderte Aufnahmen.
const inhaltText=(k,i,fall,wer)=>i.drin?reihe(i.drin,fall,SPRECHER.includes(wer)):MOTIV[k][i.motiv];
function inhaltSatz(wer,k,i0){const T=INHALTSATZ[wer],i=bekannt(i0),luecke=i.drin&&i.drin.length<i0.drin.length;if(i.drin&&!i.drin.length)return zieh(T.leer);const z=i.drin?.length==1&&KLEIN[i.drin[0].art]?.z;
 const a=satz(zieh(i.drin?T.drin:T.motiv),{n:inhaltText(k,i,'n',wer),a:inhaltText(k,i,'a',wer)});
 return a+(luecke&&chance(.5)&&!/mehr|nur |oder habe|vergessen|das war|sicher|safe|andere/i.test(a)?' '+zieh(LUECKE[wer]):z&&chance(.6)?' '+z:'')}
// Zieht aus einer Liste, ohne dass sich etwas wiederholt, bis alles einmal dran war.
const beutel=new Map(),zieh=l=>{let b=beutel.get(l);if(!b?.length)beutel.set(l,b=mische(l));return b.pop()};
const gross=x=>String(x)[0].toUpperCase()+String(x).slice(1);
const zufallsfarbe=(k,nicht)=>{const P=PALETTE[k],h=wuerfel(P.h.filter(x=>!nicht||!aehnlich(x,nicht.h)))||P.h[0],d=wuerfel(P.d.filter(x=>!aehnlich(x,h)));return{h,d:d||P.d[0]}};
// Alle Formen eines Fundstücks: {mein} {meinen} {meinem} {der} {den} {dem} {er} {ihn} {ihm} {meins} (= meiner/meine/meins). Groß geschrieben steht es am Satzanfang.
function formen(k){const d=DINGE[k],g=d.er=='er'?0:d.er=='sie'?1:2,nom=d.name,akk=d.akk.replace(/^\S+ /,''),a=(...x)=>x[g];
 return{mein:a('mein ','meine ','mein ')+nom,meinen:a('meinen ','meine ','mein ')+akk,meinem:a('meinem ','meiner ','meinem ')+akk,der:a('der ','die ','das ')+nom,den:a('den ','die ','das ')+akk,dem:a('dem ','der ','dem ')+akk,diesen:a('diesen ','diese ','dieses ')+akk,er:a('er','sie','es'),ihn:a('ihn','sie','es'),ihm:a('ihm','ihr','ihm'),meins:a('meiner','meine','meins')}}
const satz=(t,w)=>t.replace(/\{(\p{L}+)\}/gu,(_,k)=>k in w?w[k]:gross(w[k.toLowerCase()]));
const plauder=w=>{const l=PLAUSCH[w],f=l.filter(x=>x.q!=S.kartei?.[w]?.pl);return wuerfel(f.length?f:l)};
// Kapitän Harms liegt bei Uhrzeiten immer daneben, aber nie weiter als drei Stunden. Wer nur aussieht wie er, liegt mindestens fünf daneben.
const harmsDaneben=()=>wuerfel([-3,-2,-2,2,2,3]);
function fall(wer,ding,luegt,nr,alt,gehoert){
 const d=DINGE[ding],heute=S.n-1,P=TEXTE[wer],G=GESCHICHTEN[ding][wer]||Object.values(GESCHICHTEN[ding])[0],farbe=alt?.farbe||(PERS[ding]==wer?FESTFARBE[ding]:ding=='brille'&&BRILLENFARBE[wer]?{...zufallsfarbe(ding),h:BRILLENFARBE[wer]}:zufallsfarbe(ding)),ausT=aussehen(ding,farbe),pro=formen(ding);
 const tag=alt?alt.tag:TAGE[(heute-1-Math.floor(Math.random()*2)+7)%7];
 const ort=alt?alt.ort:wuerfel(ORTE),std=alt?alt.std:11+Math.floor(Math.random()*8),[auf,fein]=d.makel;
 const inh=alt?.inh||inhaltWuerfeln(ding),PL=plauder(wer);if(!luegt)erinnern(inh);
 const f={wer,ding,luegt,sid:alt?.sid,pl:PL.q,farbe,inh,ort,tag,std,gestellt:[],log:[],band:!luegt||chance(.35),lug:{},grund:[]},A=f.A={};
 const zeit=(t,s)=>satz(zieh(P.zeit),{t,s}), wo=o=>satz(zieh(P.ort),{o,...pro}), aus=x=>wortwahl(wer,satz(zieh(P.look),{x,...pro}));
 A.look=aus(ausT);A.ort=wo(ort);A.zeit=zeit(tag,std);A.spezial=inhaltSatz(wer,ding,inh);A.m0=G[2];A.m1=G[4];
 // Schaden, der erst beim Verlieren entstanden ist. Der ehrliche Besitzer kennt ihn nicht.
 f.frisch=alt?(alt.frisch&&alt.frisch.art=='dreck'&&S.n>=3?null:alt.frisch):S.n>1&&chance(.45)?{...FRISCH[ding=='brille'||ding=='uhr'?2:wuerfel([0,0,1])],x:STELLE[ding][0],y:STELLE[ding][1],auff:1}:null;
 A.m2=satz(zieh(P.neu),pro);
 A.makel=satz(zieh(P.makel),{...pro,m:auf.nenn+(fein&&chance(.5)?' und '+fein.nenn:'')});
 if(wer=='harms'&&luegt)A.zeit=zeit(tag,std+harmsDaneben());
 const echt={...A}; // Lauscher kennen nur, was gestern laut gefragt wurde
 if(!luegt){ // höchstens ein kleiner, verzeihlicher Irrtum
  const p=S.n==1&&nr==0?'':wer=='harms'?'zeit':chance(.55)?wuerfel((S.n<3?['zeit','fein']:['zeit','fein','ort']).filter(x=>x!='zeit'||wer!='yildiz')):'';
  if(p=='zeit'){A.zeit=zeit(tag,std+(wer=='harms'?harmsDaneben():wuerfel([-1,1])));f.grund.push(wer=='harms'?'Die Uhrzeit stimmte nicht ganz. Harms verschätzt sich bei allen Zahlen, das steht auch in der Kartei.':'Die Uhrzeit war nur eine Stunde daneben. So etwas passiert ehrlichen Leuten.')}
  else if(p=='ort'){const o2=wuerfel(ORTE.filter(o=>o!=ort));A.ort=satz(zieh(P.vage),chance(.5)?{o:ort,n:o2}:{o:o2,n:ort});f.grund.push('Beim Ort gab es eine kleine Unsicherheit, aber der richtige war dabei.')}
  else if(p=='fein'){A.makel=satz(zieh(P.makel),{...pro,m:auf.nenn});A.m1=zieh(P.nie);f.grund.push(`${fein.name}: So klein, das kann man wirklich übersehen.`)}
  if(inh.kennt&&inh.kennt.length<inh.drin.length)f.grund.push('Beim Inhalt fehlte etwas in der Aufzählung. Das kann man schon mal vergessen.');
  f.grund.push(`Aussehen, Inhalt und der auffällige Makel (${auf.name}) waren bekannt. Das zählt am meisten.`);
 }else{
  // Diebe haben das Stück meist kurz gesehen: Farbe oft richtig, Inhalt und Makel fast nie. Monster wissen alles.
  // Gestaltwandler kommen nur nach Plan (siehe totengaeste) und nur mit dem Gesicht von Toten.
  f.monster=!!N?.zwang;
  const K6=['look','spezial','makel','m0','ort','zeit'],hf=chance({1:.4,2:.55}[S.n]||.7),df=chance(.5);
  const w=[!(hf&&df),chance(.88),chance(.88),chance(.9),chance(.5),chance(.5)],lug=new Set(f.monster?[]:K6.filter((k,i)=>w[i]));
  const fremd=(l,x)=>wuerfel(l.filter(y=>!aehnlich(x,y))),Pf=PALETTE[ding],fh=hf&&df?fremd(Pf.h,farbe.h)||'grau':hf?farbe.h:fremd(Pf.h,farbe.h)||wuerfel(['grau','grün','rot'].filter(x=>!aehnlich(x,farbe.h)));
  const falschF={h:fh,d:df?farbe.d:fremd(Pf.d.filter(x=>x!=fh),farbe.d)||wuerfel(['grün','rot'].filter(x=>!aehnlich(x,farbe.d)))};
  if(!f.monster&&BEHAELTER[ding])lug.add('spezial');while(!f.monster&&lug.size<3)lug.add(wuerfel(K6));
  const o2=wuerfel(ORTE.filter(o=>o!=ort)),t2=wuerfel(TAGE.filter(t=>t!=tag)),neu={look:aus(aussehen(ding,falschF)),spezial:BEHAELTER[ding]&&chance(.45)?zieh(UNWISSEN[wer]):inhaltSatz(wer,ding,BEHAELTER[ding]&&chance(.2)?{drin:[]}:inhaltWuerfeln(ding,inh)),m0:G[3],makel:satz(zieh(P.keine),{...pro,f:d.falsch}).trim(),ort:wo(o2),zeit:chance(.5)?zeit(t2,std):zeit(tag,std>14?std-5:std+5)};
  const wahr={look:gross(ausT)+'.',spezial:gross(inhaltText(ding,inh,'n'))+'.',m0:auf.obs,makel:auf.obs,ort:`Gefunden ${ort}.`,zeit:`${tag}, ${uz(std)}.`};
  const q={look:'Aussehen',spezial:'Inhalt',m0:auf.name,makel:'Makel',ort:'Ort',zeit:'Zeit'};
  lug.forEach(k=>{A[k]=neu[k];f.lug[k]=1});
  if(gehoert){for(const k of K6)if(gehoert[k]){A[k]=echt[k];delete f.lug[k];lug.delete(k)}else{A[k]=neu[k];f.lug[k]=1;lug.add(k)}
   if(lug.size<2)for(const k of ['m0','spezial']){A[k]=neu[k];f.lug[k]=1;lug.add(k)}}
  if(chance(.6)){A.m2=zieh(P.alt);f.lug.m2=1}
  f.lug.m1=1;A.m1=chance(.4)?zieh(P.nie):G[5];
  f.beleg=K6.filter(k=>lug.has(k)).map(k=>[k,`${q[k]}: „${A[k]}“ Tatsächlich: ${wahr[k]}`]);
  if(f.monster){const X=MONSTER[wer];f.lug={};A.m1=G[4];A.m2=satz(zieh(X.neu),pro);
   // Ort, Tag und Inhalt sitzen immer. Die Uhrzeit nie: Die kann er nur schätzen.
   const falsch=falscheStunde(std);const zf=t=>satz(t,{t:tag,s:falsch});A.zeit=zf(zieh(vertont(wer,P.genau,zf)||vertont(wer,P.zeit,zf)||P.genau));f.beleg.push(['zeit',`Uhrzeit: „${A.zeit}“ Tatsächlich: ${uz(std)}. Ort und Tag stimmten genau, die Uhrzeit überhaupt nicht.`]);
   if(BEHAELTER[ding]){A.spezial=satz(zieh(INHALTGENAU[wer]),{n:inhaltText(ding,inh,'n',wer)});f.beleg.push(['spezial',`Inhalt: „${A.spezial}“ So lückenlos weiß das nach Tagen keiner mehr.`])}
   for(const k of mische(['m0','look']).slice(0,chance(.45)?2:1)){
    if(k=='m0'){A.m0=satz(zieh(X.story),pro);f.beleg.push([k,`${auf.name}: „${A.m0}“ So spricht niemand über seine eigenen Sachen.`])}
    if(k=='look'){A.look=satz(zieh(X.sicht),{x:ausT,...pro});f.beleg.push([k,`Aussehen: „${A.look}“ So etwas weiß niemand über seine eigenen Sachen.`])}}
   if(f.frisch)f.beleg.push(['m2',`${f.frisch.name}: „${A.m2}“ Der Schaden kam erst nach dem Verlieren. Der Besitzer kann ihn nicht kennen.`])}
 }
 sieht(f,wer,ding);
 if(f.monster&&chance(.78)){A.plausch=zieh(PL.d);f.beleg.push(['plausch',`„${PL.q}“ „${A.plausch}“ So ist ${PERSONEN[wer].name} sonst nicht. Siehe Kundenkartei.`])}else A.plausch=zieh(PL.e);
 return f;
}
// Wer etwas Eigenes vermisst, steht ohne da. Ein Doppelgänger kennt nur das alte Aussehen und trägt es noch.
function sieht(f,wer,ding){if(!traegt(wer,ding))return;const n=PERSONEN[wer].name,F_=OHNEFRAGE[wer][ding],w=formen(ding);
 if(!f.luegt){f.ohne=ding;f.A.ohne=zieh(F_.h);f.fo=F_.q;f.grund.unshift(`${DINGE[ding].name}: Man konnte sehen, dass ${w.er} fehlte.`)}
 else{f.ohne='';f.A.ohne=zieh(NOCHDA[wer][1]);f.fo=TRAEGTNOCH[ding][duzt(wer)?1:0]||TRAEGTNOCH[ding][0];f.beleg.unshift(['trug',`${n} suchte ${w.den} und trug ${w.ihn} dabei die ganze Zeit.`]);f.trug=true}}
// Jemand sucht etwas Kleines, das in einem fremden Fundstück oder in der Blechdose steckt. Gesucht wird nur, was wirklich noch da ist.
// Welches Teil es ist, entscheidet sich erst, wenn die Person an der Reihe ist. Ging es vorher mitsamt der Tasche weg, fragt niemand danach.
const kleinFall=(wer,alt)=>{const PL=plauder(wer);return{wer,pl:PL.q,klein:true,such:alt?.id||0,zurueck:!!alt,fehlt:false,luegt:false,ding:'',gestellt:[],log:[],band:true,lug:{},grund:[],PL}};
// Eine Kamera in einer Tasche ist ein ganzes Fundstück: mit Makeln und Innenleben, genau wie die in der Schublade.
function ganz(t,s){const wo=t.wo||(s?{ort:s.ort,tag:s.tag,std:s.std}:t.st?{}:{ort:wuerfel(ORTE),tag:TAGE[(S.n+4)%7],std:12+Math.floor(Math.random()*7)});
 if(!t.st){const x=stueck(t.art,{farbe:t.farbe});x.frisch=chance(.4)?{...wuerfel(FRISCH.filter(m=>m.art!='dreck')),x:STELLE[t.art][0],y:STELLE[t.art][1],auff:1}:null;if(x.frisch)x.makel.push({...x.frisch});if(x.drin)x.eigen=x.drin.map(y=>({...y}));t.st=x}
 Object.assign(t.st,wo);Object.defineProperty(t.st,'t',{value:t,enumerable:false,configurable:true,writable:true});return t.st}
const traeger=t=>N.kiste.find(s=>s.drin?.some(x=>x.id==t.id));
const passtzu=(f,t)=>!GROSS[t.art]||darf(f.wer,t.art)&&!traegt(f.wer,t.art)&&!N.cases.some(g=>!g.klein&&g.ding==t.art);
const fremdes=()=>[...S.dose.map(t=>({t,aus:t.aus})),...N.kiste.flatMap(s=>(s.drin||[]).map(t=>({t,s,aus:DINGE[s.ding].name})))].filter(({t})=>t.fremd&&(KLEIN[t.art]?.s||GROSS[t.art]));
function kleinFinden(f){const l=fremdes(),z=f.such?l.find(x=>x.t.id==f.such):l.find(x=>x.t.id==f.will&&passtzu(f,x.t))||wuerfel(l.filter(x=>passtzu(f,x.t)));if(!z)return false;const{t,s}=z,wo=t.wo??=s?{ort:s.ort,tag:s.tag,std:s.std}:{ort:wuerfel(ORTE),tag:TAGE[(S.n+4)%7],std:12+Math.floor(Math.random()*7)};
 if(GROSS[t.art]){const st=ganz(t,s),x=fall(f.wer,t.art,!f.such&&!!f.schwindel,1,{...wo,farbe:t.farbe,frisch:st.frisch,inh:st.eigen?{drin:st.eigen}:{motiv:st.motiv}});x.grund.unshift(`${DINGE[t.art].name}: steckte in einem anderen Fundstück (${z.aus}).`);
  Object.assign(f,x,{beleg:x.beleg||[],klein:true,voll:true,tid:t.id,stueck:st});return true}
 const art=t.art,farbe=t.farbe,P=TEXTE[f.wer],pro=formen('k_'+art),x=KLEIN[art].b.replace('{h}',farbe.h).replace('{d}',FARBEN[farbe.d][1]);
 Object.assign(f,{voll:false,luegt:false,lug:{},fo:'',ohne:'',ding:'k_'+art,art,farbe,tid:t.id,...wo,A:{look:satz(zieh(P.look),{x,...pro}),ort:satz(zieh(P.ort),{o:wo.ort,O:gross(wo.ort),...pro}),zeit:satz(zieh(P.zeit),{t:wo.tag,s:Math.min(22,wo.std+(f.wer=='harms'?harmsDaneben():wuerfel([0,0,0,1,-1])))}),makel:zieh(P.nie),plausch:zieh(f.PL.e)},grund:[`Das Gesuchte steckte in einem anderen Fundstück (${z.aus}). Aussehen und Fundort haben gepasst.`]});return true}
const begruende=f=>f.luegt?[...f.beleg].sort((a,b)=>(['trug','name','gesicht'].includes(b[0])||f.gestellt.includes(b[0]))-(['trug','name','gesicht'].includes(a[0])||f.gestellt.includes(a[0]))).slice(0,2).map(x=>x[1]).join('<br>'):f.grund.join(' ');
const passt=(s,a)=>{const B=BEHAELTER[s.ding];return!!B&&(B.p.includes(a)||!!B.gr?.includes(a)||!!KLEIN[a]?.m&&['koffer','tasche','trompete','spieluhr'].includes(s.ding)||!!KLEIN[a]?.mk&&['koffer','tasche',...(KLEIN[a].k<2?['spieluhr','boerse','trompete']:[])].includes(s.ding))};
const weggenommen=()=>[...S.dose,...S.verkauft];
const stueck=(ding,x)=>({id:++S.nr,ding,farbe:zufallsfarbe(ding),...inhaltWuerfeln(ding),makel:DINGE[ding].makel.map(m=>({...m})),mark:[],...x});
// Die Schublade bleibt, wie sie ist: Was gestern liegen blieb, liegt heute noch da. Dazu kommt, was tagsüber abgegeben wurde.
const PLAETZE=[[2,3,-9],[26,8,6],[51,2,-5],[75,9,10],[1,50,8],[26,55,-6],[50,49,7],[38,27,-12]];
function kisteFuellen(){
 const zuf=()=>({ort:wuerfel(ORTE),tag:TAGE[(S.n+4)%7],std:11+Math.floor(Math.random()*8)}),faelle=N.cases.filter(f=>!f.klein&&!f.fehlt),nach={};
 N.kiste=JSON.parse(JSON.stringify(S.kiste||[])).map(s=>({...s,liegt:(s.liegt||0)+1,mark:[],makel:S.n>=3?s.makel.filter(m=>m.art!='dreck'):s.makel}));
 for(const f of faelle){let s=f.sid&&N.kiste.find(s=>s.id==f.sid)||nach[f.ding];
  if(!s){s=stueck(f.ding,{ort:f.ort,tag:f.tag,std:f.std,farbe:f.farbe,frisch:f.frisch,...(f.inh.drin?{drin:f.inh.drin.filter(t=>!weggenommen().some(x=>x.id==t.id)).map(t=>({...t})),eigen:f.inh.drin.map(t=>({...t}))}:{motiv:f.inh.motiv})});if(f.frisch)s.makel.push({...f.frisch});N.kiste.push(s)}
  nach[f.ding]=f.stueck=s}
 const da=new Set([...N.cases.map(f=>f.ding),...N.kiste.map(s=>s.ding)]);
 // Manchmal liegt etwas doppelt da: gleiche Sorte, andere Farbe.
 const weg=N.cases.find(f=>f.fehlt&&!f.klein),quelle=weg||wuerfel(faelle.filter(f=>!f.wieder&&!f.spaet&&!DINGE[f.ding].makaber));
 if(S.n>=2&&quelle&&N.kiste.length<7&&chance(weg?.6:.55)){const f=quelle,z=zuf();if(z.ort==f.ort)z.ort=ORTE.find(o=>o!=f.ort);const a={...wuerfel(ABWEICHUNG),x:DINGE[f.ding].makel[0].x,y:DINGE[f.ding].makel[0].y,auff:1};N.kiste.push(stueck(f.ding,{...z,makel:[a],doppel:true,farbe:zufallsfarbe(f.ding,f.farbe)}))}
 // Zwei bis drei Sachen, nach denen heute niemand fragt. Viele davon sind einfach leer.
 const frei=()=>N.kiste.filter(s=>!faelle.some(f=>f.stueck==s)).length,soll=chance(.5)?3:2;
 for(const k of mische(Object.keys(DINGE).filter(k=>k!='schluessel'&&!DINGE[k].klein&&!DINGE[k].makaber&&!DINGE[k].pers&&!da.has(k)))){if(frei()>=soll||N.kiste.length>=7)break;const s=stueck(k,zuf());if(s.drin&&chance(.5))s.drin=[];N.kiste.push(s)}
 // Fremdes in neuen Behältern: manchmal Müll, manchmal etwas von jemand anderem
 if(S.n>=2)for(const s of N.kiste){s.eigen??=(s.drin||[]).map(t=>({...t}));if(s.liegt||!s.drin||!chance(.4))continue;const a=wuerfel((chance(.5)?MUELL:Object.keys(KLEIN).filter(k=>KLEIN[k].s)).filter(a=>passt(s,a)&&!s.drin.some(t=>t.art==a)));if(a)s.drin.push(kram(a,{fremd:true}))}
 // Etwas Bestimmtes in einen passenden Behälter legen, am liebsten in einen neuen.
 const hinein=(art,x,lieber)=>{const Z=mische(N.kiste.filter(s=>passt(s,art)&&s.drin&&s.drin.length<5)).sort((a,b)=>(a.liegt||0)-(b.liegt||0)||(lieber?faelle.some(f=>f.stueck==b)-faelle.some(f=>f.stueck==a):0));let s=Z[0];
  if(!s){s=stueck('koffer',zuf());s.drin=[];s.eigen=[];const i=N.kiste.length>=7?N.kiste.findIndex(s=>!faelle.some(f=>f.stueck==s)&&!DINGE[s.ding].makaber&&!s.drin?.some(t=>t.fremd)):-1;i<0?N.kiste.push(s):N.kiste.splice(i,1,s)}
  s.drin=s.drin.filter(t=>t.art!=art);const t=kram(art,{fremd:true,...x});s.drin.push(t);return t.id};
 const kf=N.cases.find(f=>f.klein&&!f.such);
 if(kf&&chance(.5)){const a=wuerfel(Object.keys(GROSS).filter(a=>passtzu(kf,{art:a})&&!N.kiste.some(s=>s.ding==a||s.drin?.some(t=>t.art==a))));if(a){kf.will=hinein(a,{});kf.schwindel=chance(LUEGT[kf.wer]>1?.6:LUEGT[kf.wer]?.35:.15)}}
 if(kf&&!fremdes().length)hinein(wuerfel(Object.keys(KLEIN).filter(k=>KLEIN[k].s)),{});
 let mk=FUNDPLAN[S.n];if(mk=='erb')mk=S.tote[0]&&'erb_'+S.tote[0];if(mk)hinein(mk,{},chance(.6));
 for(const s of N.kiste){s.eigen??=(s.drin||[]).map(t=>({...t}));if(s.drin&&!s.liegt)s.drin=mische(s.drin)}
 // Jedes Stück behält seinen Platz.
 const belegt=new Set(N.kiste.map(s=>s.platz).filter(x=>x!=null)),platz=mische([0,1,2,3,4,5,6]).filter(i=>!belegt.has(i));
 for(const s of N.kiste){s.platz??=platz.shift()??7;s.pos=PLAETZE[s.platz]}
}
// Feierabend: zwei bis drei Sachen bleiben liegen, der Rest kommt ins Lager.
function aufraeumen(){const muss=N.kiste.filter(s=>s.id==S.z?.sid||S.sucher&&s.drin?.some(t=>t.id==S.sucher.id)||DINGE[s.ding].makaber&&S.n<7),rest=mische(N.kiste.filter(s=>!muss.includes(s))).sort((a,b)=>((a.liegt||0)>1)-((b.liegt||0)>1)),n=chance(.5)?3:2;
 S.kiste=[...muss,...rest.slice(0,Math.max(0,n-muss.length))].map(({pos,mark,...s})=>s);S.rest=S.kiste.map(s=>`${DINGE[s.ding].name} (${s.farbe.h})`);S.lager=N.kiste.length>S.kiste.length}

/* ---------- Bühne ---------- */
function buehne(){haupt.className='zwei';wo('Nacht '+S.n);
 haupt.innerHTML=`<div id="buehne"><div id="welt"><div class="bg">${bild('buero')}</div>${verfallEbene(S.n,'buero')}<button class="teil" id="fenster" aria-label="Fenster" tabindex="-1"><div class="draussen">${himmel(S.n)}</div>${S.n>=7?ABDRUCK(S.n):''}<span class="gast"></span>${S.n>=6?`<span class="laden l">${LADENBLATT()}</span><span class="laden r">${LADENBLATT()}</span>`:''}</button><div class="teil" id="uhr">${UHR(132,11)}</div>${S.perks.includes('disko')?`<div class="teil" id="disko" aria-hidden="true"><i class="kette"></i><i class="kugel"></i></div><div class="diskolicht" aria-hidden="true">${'<i></i>'.repeat(14)}</div>`:''}${aushaenge()}${S.n>=8?SPURENBILD():''}${S.bildan?`<button class="teil" id="wandbild" aria-label="Bild an der Wand">${WANDBILD(bildstufe())}</button>`:''}<div id="regalloch"></div>
 <div class="teil b0" id="begleiter" aria-hidden="true">${S.n>=14?bild('fenstergestalt'):''}</div><div class="teil" id="kunde"><i></i></div><div class="teil" id="tresen">${bild('tresen')}</div><div class="teil echt" id="haende"><i></i></div><span id="truhe" hidden></span><button class="teil" id="tresenschein" aria-label="Abholschein ansehen"></button><div class="teil" id="spiess" aria-hidden="true"></div>${S.katze?'<button class="teil ruhig" id="katze" aria-label="Krümel, die Katze"></button>':''}${S.perks.includes('thermo')?`<div class="teil" id="thermo" role="img" aria-label="Thermometer">${THERMOBILD}<b>19°</b></div>`:''}<div class="teil" id="lampe"></div><div class="schein"></div><div class="staub">${'<i></i>'.repeat(7)}</div></div><div id="holz"></div><div id="nah" hidden></div><div id="nacht" hidden></div>
 <div id="blase" hidden></div><div id="farbe" style="background:${tint()}"></div>${dusterEbene(S.n,'buero')}<div id="dunkel"></div></div><div id="panel"></div>`;
 fleckZeigen();fensterZeigen();lampeZeigen();if(S.katze){katze('schlaeft');$('#katze').onclick=katzeKlick}$('#fenster').onclick=fensterKlick;document.querySelectorAll('[data-aushang]').forEach(b=>b.onclick=()=>aushangZeigen(b.dataset.aushang));MUSIK.regen({regen:.05,gewitter:.08}[WETTER[S.n]]||0);$('#truhe').classList.toggle('blutig',S.n>=9);regalZeigen();if($('#wandbild'))$('#wandbild').onclick=wandbildZeigen;$('#uhr').onclick=()=>{if(N?.uhrrueck){N.uhrrueck=false;bemerkt(zieh(ANOTEXT.uhr))}};$('#lampe').onclick=()=>{if($('#lampe').classList.contains('kopf')){$('#lampe').classList.remove('kopf');bemerkt(ANOTEXT.lampe[0])}};$('#tresenschein').onclick=()=>{if(K&&K.phase=='verhoer'&&!K.fertig&&K.sicht!='schein')scheinAuf()};if(N)R.tresenSchein(true);
 // Der Lichtkegel folgt überall hin, auch über Schubladen und Notizblock. Die sieht man im Dunkeln sonst nicht.
 const b=$('#buehne'),li=e=>{if(!b.isConnected)return;const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100+'%',y=(e.clientY-r.top)/r.height*100+'%',p=$('#panel');for(const z of[b,p])if(z){z.style.setProperty('--x',x);z.style.setProperty('--y',y)}if(N?.fratze&&imLicht())fratzeWeg()};haupt.onpointermove=haupt.onpointerdown=li;
}
function fensterZeigen(){const f=$('#fenster');if(!f)return;f.classList.toggle('zu',!!N?.laden);$('#buehne').classList.toggle('gastda',!!N?.gast&&!N.laden);const g=f.querySelector('.gast'),n=N?.gast||0;if(!g)return;const z=n?`g${Math.min(n,3)}`:K?.belauscht?'g0':'';if(g.dataset.z!=z){g.dataset.z=z;g.className='gast '+z;g.innerHTML=z?bild('fenstergestalt'):''}}
function lampeZeigen(){$('#lampe').innerHTML=S.lampe?bild('lampe'):'';$('#lampe').classList.toggle('aus',!!N?.dunkel);$('#nacht').hidden=hell_();$('#welt').classList.toggle('dunkel',!hell_())}
let abbruch=0;
/* ---------- Anomalien: Der Raum verändert sich, wenn man nicht hinsieht ---------- */
const bildstufe=()=>Math.min(5,1+S.n-S.bildan),bemerkt=t=>{piep(196,.5,.05,'sine');if(K&&K.phase=='verhoer'&&!K.fertig)hinweis(t)};
function regalZeigen(){const g=$('#regalloch');if(!g)return;const R=S.regal&&REGALDINGE[S.regal.ding];g.innerHTML=R?`<button class="teil" style="left:${R.p[0]}%;top:${R.p[1]}%;width:${R.p[2]}%;height:${R.p[3]}%" aria-label="Leere Stelle im Regal"><img src="${datei(`regal_ohne_${S.regal.ding}`)}" alt="" draggable="false"></button>`:'';if(R)g.firstChild.onclick=()=>bemerkt(R.weg)}
function wandbildZeigen(){if($('#plakat'))return;const n=bildstufe();piep(150,.4,.05,'sine');haupt.insertAdjacentHTML('beforeend',`<div id="plakat" class="gemaelde" role="button" tabindex="0" aria-label="Bild schließen"><div>${WANDBILD(n)}<p>${BILDTEXT[n]}</p></div></div>`);$('#plakat').onclick=()=>$('#plakat')?.remove()}
function anomalienPlanen(){S.anom??=[];const n=ANOMALIEN_PRO_NACHT[S.n]||0,frei=Object.keys(ANOMALIE).filter(k=>S.n>=ANOMALIE[k].ab&&!S.anom.slice(-3).includes(k)&&!(k=='regal'&&S.regal)&&!(k=='bild'&&S.bildan)&&!(k=='plakat'&&!$('.aushang'))&&!(k=='lampe'&&!S.lampe));
 N.anom=mische(frei).slice(0,n).map((k,i)=>({k,bei:i%Math.max(1,N.cases.length),nach:1+Math.floor(Math.random()*3)}))}
function anomalieSchritt(ende){const a=N.anom?.find(a=>!a.an&&N.i>=a.bei&&(a.k=='schatten')==!!ende&&(ende||K&&K.gestellt.length>=a.nach));if(!a)return;a.an=1;S.anom.push(a.k);const L=lauf,spaeter=(ms,f)=>setTimeout(()=>{if(L==lauf)f()},ms);
 if(a.k=='uhr')N.uhrrueck=true;
 if(a.k=='regal'){S.regal={ding:wuerfel(Object.keys(REGALDINGE)),n:S.n};spaeter(1500,regalZeigen)}
 if(a.k=='fenster')spaeter(1800,()=>{N.alleAn=true;const d=$('#fenster .draussen');if(d)d.innerHTML=himmel(S.n);spaeter(9000,()=>{N.alleAn=false;if(d)d.innerHTML=himmel(S.n)})});
 if(a.k=='notiz'&&K){K.log.push([' ',`<i class="fremd">${zieh(FREMDEZEILE)}</i>`]);spaeter(1200,()=>$('#b-buch')?.classList.add('neues'))}
 if(a.k=='bild')S.bildan=S.n+1;
 if(a.k=='kopfzeile')spaeter(2200,()=>{wo(wuerfel([...KOPFZEILE(S.n),...(S.n>10?[`Bei Ihnen ist es ${new Date().toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})} Uhr`]:[])]));spaeter(2600,()=>wo('Nacht '+S.n))});
 if(a.k=='plakat')spaeter(1600,()=>{const p=$('.aushang'),b=p?.querySelector('.kopfbild');if(!b)return;const alt=b.innerHTML,kl=p.className;p.className=kl.replace(/st\d/,'st4 zimmerbild');b.innerHTML=bild('zimmer');spaeter(4200,()=>{b.innerHTML=alt;p.className=kl})});
 if(a.k=='augen')spaeter(1500,R.augenZeigen);
 if(a.k=='lampe')spaeter(2000,()=>$('#lampe')?.classList.add('kopf'));
 if(a.k=='knopf')spaeter(2600,()=>{if(!K||K.fertig)return;const[id,t]=wuerfel(Object.entries(KNOPFTEXT)),s=$('#'+id+' span');if(!s)return;s.textContent=t;spaeter(850,()=>{if(K&&!K.fertig&&K.phase=='verhoer')panel()})})}
// Jemand geht hinaus. Sein Schatten bleibt noch einen Moment stehen.
async function schattenBleibt(){const k=$('#kunde');if(!k||!N.fig)return;const e=document.createElement('div');e.className=k.className.replace(/geht|raus|da/g,'')+' schattenrest';e.innerHTML=k.innerHTML;e.querySelectorAll('img').forEach(i=>i.classList.toggle('an',i.dataset.k=='steht'||i.dataset.h=='steht'));k.after(e);await raus();await warte(ruhig?100:1900);e.classList.add('weg');setTimeout(()=>e.remove(),1500)}
const UHR=(m,h)=>svg(60,60,c(30,31.5,27,'rgba(20,10,26,.35)','stroke="none"')+c(30,30,26.5,'#7a4526','stroke-width="2.6"')+c(30,30,21.5,'#c9963c','stroke-width="1.6"')+c(30,30,19,'#f6ebd0','stroke-width="1.8"')+Array.from({length:12},(_,i)=>`<path d="M30 14v${i%3?2.2:4.2}" transform="rotate(${i*30} 30 30)" stroke-width="${i%3?1.4:2.4}"/>`).join('')+`<path d="M30 31V20.5" transform="rotate(${h} 30 30)" stroke-width="3.4"/><path d="M30 32V15.5" transform="rotate(${m} 30 30)" stroke-width="2.2"/>`+c(30,30,2.2,'#7a2a2e','stroke-width="1"'));
/* Der Aushang: anfangs nur ein Schatten, jede Nacht erkennt man mehr. */
const stufe=w=>{const n=S.n-(S.totseit[w]||(S.tote.indexOf(w)?7:5))+(S.tote.indexOf(w)?1:0);return S.geklaert[w]!=null&&n>0?4:Math.min(3,n)};
// Nach der letzten Warnung hängt dort auch ein Zettel, auf dem man selbst gesucht wird.
const ICHBILD='<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#cbbf9f"/><path d="M12 100Q14 70 38 64Q28 52 30 36Q32 16 50 16Q68 16 70 36Q72 52 62 64Q86 70 88 100Z" fill="#241a30"/></svg>';
const aushaenge=()=>{if(S.n<6&&S.ziel<2)return'';const l=S.tote.filter(w=>S.n>5&&stufe(w)>0).slice(S.ziel>1?-1:-2);if(S.ziel>1)l.push('ich');
 return l.map((w,i)=>w=='ich'?`<button class="teil aushang a${i} ich" data-aushang="ich" aria-label="Aushang: Vermisst"><b>VERMISST</b><span class="kopfbild">${ICHBILD}</span></button>`:`<button class="teil aushang a${i} st${stufe(w)}" data-aushang="${w}" aria-label="Aushang"><b>${S.erloest.includes(w)?'IN FRIEDEN':'VERMISST'}</b>${kopfbild(w)}</button>`).join('')};
function aushangNeu(){if(!$('#uhr'))return;document.querySelectorAll('.aushang').forEach(x=>x.remove());$('#uhr').insertAdjacentHTML('afterend',aushaenge());document.querySelectorAll('[data-aushang]').forEach(b=>b.onclick=()=>aushangZeigen(b.dataset.aushang))}
const fleckZeigen=()=>{$('#fleck')?.remove();if(S.verbrannt?.length)$('#tresen')?.insertAdjacentHTML('afterend',`<svg class="teil" id="fleck" viewBox="0 0 120 40" aria-hidden="true">${S.verbrannt.slice(-3).map((_,i)=>`<g transform="translate(${8+i*36} ${4+i%2*5}) scale(.34)" opacity=".62"><path d="${HANDAB}" fill="#1a0d10"/></g>`).join('')}</svg>`)};
function aushangZeigen(w){if($('#plakat'))return;if(w=='ich'){piep(150,.5);haupt.insertAdjacentHTML('beforeend',`<div id="plakat" role="button" tabindex="0" aria-label="Aushang schließen"><div class="st4"><b>VERMISST</b><span class="kopfbild">${ICHBILD}</span><p>Arbeitet nachts.<br>Hat zweimal nicht genau hingesehen.<br>Zuletzt gesehen: heute.</p></div></div>`);$('#plakat').onclick=()=>$('#plakat')?.remove();return}const n=stufe(w),m=OPFER[w].m.slice(0,Math.min(3,n));piep(300,.12);m.forEach((x,i)=>spur('aushang_'+w+i,'Aushang: '+x));haupt.insertAdjacentHTML('beforeend',`<div id="plakat" role="button" tabindex="0" aria-label="Aushang schließen"><div class="st${n}"><b>${S.erloest.includes(w)?'IN FRIEDEN':gefunden(w)?'TOT AUFGEFUNDEN':'VERMISST'}</b>${kopfbild(w)}<p>${n>3?PERSONEN[w].name+'<br>':''}${m.join('<br>')}</p></div></div>`);$('#plakat').onclick=()=>$('#plakat')?.remove()}
const HANDAB='M30 96Q12 84 14 62Q4 50 8 44Q14 42 20 54L18 20Q20 12 26 18L30 46L34 10Q40 4 43 12L42 46L50 14Q57 10 58 20L52 50L62 30Q69 28 68 38L60 66Q58 90 44 97Z';
const ABDRUCK=n=>`<svg class="abdruck" viewBox="0 0 400 430" preserveAspectRatio="none" aria-hidden="true">${[[70,150,-14,1],[250,90,12,.9],[270,250,24,1.05],[120,280,-6,.8]].slice(0,n-5).map(([x,y,a,q])=>`<path d="${HANDAB}" transform="translate(${x} ${y}) rotate(${a}) scale(${q})" fill="${n>8?'#8c1f2a':'#c9d6e6'}" opacity="${n>8?.62:.3}"/>`+(n>8?`<path d="M${x+30} ${y+90}V${y+150}M${x+44} ${y+92}V${y+125}" stroke="#8c1f2a" stroke-width="5" opacity=".5" stroke-linecap="round"/>`:'')).join('')}</svg>`;
const SPURENBILD=()=>`<svg class="teil kratzer" viewBox="0 0 100 60" aria-hidden="true">${[8,20,32,44].map((x,i)=>`<path d="M${x} ${4+i*2}Q${x+9} 28 ${x+5} ${54-i*3}" fill="none" stroke="#120a16" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>`).join('')}${S.n>8?[62,70,78,86].map((x,i)=>`<path d="M${x} ${10+i}Q${x+4} 30 ${x+2} ${48+i}" fill="none" stroke="#120a16" stroke-width="3" stroke-linecap="round" opacity=".6"/>`).join('')+'<path d="M58 40L92 18" stroke="#120a16" stroke-width="3" opacity=".6"/>':''}</svg>`;
/* ---------- Etwas in der Schublade (ab Nacht 8) ---------- */
function truheZeigen(){$('#truhe')?.classList.toggle('rumpelt',!!N?.rumpelt);$('#b-truhe')?.classList.toggle('rumpelt',!!N?.rumpelt)}
// Manchmal bewegt sich etwas darin. Es hört nach ein paar Sekunden von selbst auf. Wer wartet, dem passiert nichts.
function truheSchritt(){if(S.n<8||R.stromlos()==1||K.fertig||N.gast||K.sicht!='raum'||N.rumpelt)return;
 if((N.rumpelmal||0)>=(S.n>9?2:1)||!(chance(.1+Math.min(4,S.n-8)*.04)||S.n==8&&K.nr>1&&K.gestellt.length>1&&!N.rumpelmal))return;
 const L=lauf,f=K;N.rumpelmal=(N.rumpelmal||0)+1;N.rumpelt=1;for(const t of[0,140,2600,2720,5200])setTimeout(()=>{if(L==lauf&&N.rumpelt)MUSIK.klopf(.24)},t);MUSIK.grusel(.55,1.5);if(S.katze)katze('buckel');truheZeigen();hinweis(TRUHE[S.griff?2:1]);
 setTimeout(()=>{if(L!=lauf||!N.rumpelt)return;N.rumpelt=0;truheZeigen();MUSIK.normal(4);if(S.katze)katze('ruhig');if(K==f&&!K.fertig&&K.phase=='verhoer'&&K.sicht=='raum')hinweis('In der Schublade ist es wieder still.')},8000)}
// Wer hineingreift, während sich darin etwas bewegt, ist nicht allein. Beim ersten Mal nimmt sie nur ein Stück. true = es war das zweite Mal
function zugriff(){N.rumpelt=0;truheZeigen();MUSIK.grusel(1,.3);grummel();setTimeout(()=>MUSIK.normal(6),2500);if(S.griff)return true;S.griff=1;const l=N.kiste.filter(s=>!N.cases.slice(N.i).some(f=>f.stueck==s)&&!DINGE[s.ding].makaber),s=wuerfel(l);if(s)N.kiste=N.kiste.filter(x=>x!=s);
 K.meldung=(s?`Eine Hand war schneller als Sie. ${gross(formen(s.ding).der)} ist weg.`:'Eine Hand hat nach Ihrer gegriffen. Sie war sehr kalt.')+' Beim nächsten Mal nimmt sie nicht das Stück.';spur('griff','In der Schublade ist eine Hand. Einmal hat sie nur ein Fundstück genommen. Nicht hineingreifen, wenn sich etwas bewegt.');const b=$('#buehne');b.classList.add('schreck');setTimeout(()=>b.classList.remove('schreck'),420);return false}
let uhrZeit=22*60;
setInterval(()=>{const u=$('#uhr');if(!u||document.hidden)return;uhrZeit+=N?.uhrrueck?-9:chance(S.n<3?0:S.n<5?.03:.1)?-7:1;const m=uhrZeit*6,h=uhrZeit/2;u.innerHTML=UHR(m,h)},1000);
// Eine Figur besteht aus gestapelten Bildern. Umgeschaltet wird nur die Sichtbarkeit, darum flackert nichts.
const KOERPER=['steht','redet','laeuft','seltsam','denkt','verschraenkt','zuckt','stuetzt','jubelt','leer','gruss'],GANZ=['laeuft','seltsam','denkt','jubelt','leer','gruss'];
const KOPF=['steht','steht_auf','redet','froh','nervoes','nervoes_auf','ertappt','ertappt_auf','sauer','sauer_auf'];
const echt=w=>FERTIG.has(w+'_steht'),kann=(w,k)=>FERTIG.has(w+'_'+k);
const kannK=(w,q,o)=>kann(w,q)&&!(o&&!AMKOPF.includes(o)&&!OHNEKOERPER.includes(q));
const vorladenOhne=(w,o)=>Promise.race([Promise.all((AMKOPF.includes(o)?OHNEKOPF:OHNEKOERPER).filter(q=>kann(w,q)).map(q=>{const i=new Image();i.src=pfad(w,q,o);return i.decode().catch(()=>{})})),new Promise(r=>setTimeout(r,2500))]);
function figurBauen(w,o){const h=(HALS[w]||.25)*100,F=KOPFFORM[w],im=(q,rolle,clip)=>`<img data-${rolle}="${q}" src="${pfad(w,q,rolle=='k'&&AMKOPF.includes(o)&&!GANZ.includes(q)?'':o)}" alt="" draggable="false"${clip?` style="clip-path:${clip}"`:''}>`;
 return KOERPER.filter(q=>kannK(w,q,o)).map(q=>im(q,'k',GANZ.includes(q)?'':F?koerperSchnitt(w):`inset(${h}% 0 0 0)`)).join('')+KOPF.filter(q=>kann(w,q)).map(q=>im(q,'h',F?kopfSchnitt(w):`inset(0 0 ${100-h-.15}% 0)`)).join('')}
// Wie weit sich jemand vorbeugt, damit die Hände auf dem Tresen liegen (Unterkante der Hände im Bild, 0 bis 768).
// Nicht jeder macht es sich am Tresen bequem. Pfeiffer hat es eilig, Ida traut sich nicht.
const LEHNTGERN={rosalba:.2,nguyen:.25,vogt:.25,vogtuhr:.25,harms:.4,nico:.33,niklas:.33,yildiz:.25,metzger:.3,albrecht:.12,kowalski:.35,fridolin:.2,anselm:.15,huber:.35,kevin:.3,mira:.15,haeberle:.15};
const HANDUNTEN={vogtuhr:625,vogt:625,nguyen:654,rosalba:602,kevin:638,mira:624,haeberle:628,huber:665,nico:614,niklas:609,yildiz:617,albrecht:637,pfeiffer:661,harms:707,ida:718,metzger:647,spiegel:652,kowalski:644,anselm:623,lauenstein:686,fridolin:624},GROSS_={chefin:.87,blum:.96,nico:.96,yildiz:.97,albrecht:.92,paolo:.95,kern:.88,ida:.94,harms:.98,kowalski:.95,nguyen:.93,anselm:.95,lauenstein:.95,rosalba:.94,fridolin:.97,haeberle:.92,huber:.96,mira:.94,kevin:.96};
// Auf breiten Bildschirmen ist oben weniger Platz. Dann werden alle im gleichen Verhältnis kleiner, damit kein Kopf abgeschnitten wird.
const eng=()=>{const e=$('#welt');if(!e||!e.offsetHeight)return 1;const h=e.offsetHeight;return Math.max(.6,Math.min(1,(.86*h+e.offsetTop-8)/(.728*h)))},groesse=w=>+((GROSS_[w]||1)*eng()).toFixed(3);
addEventListener('resize',()=>{if(N&&N.fig&&$('#kunde'))figur()});
const lehnt=w=>HANDUNTEN[w]?((81.2-(86-(1-HANDUNTEN[w]/768)*groesse(w)*74.25))/74.25*100):0;
function figur(){if(!N||!N.fig)return;const w=N.fig,e=echt(w),m=N.miene||'',ohne=e?ohneWas(w):'',wo=w+'|'+ohne;
 let k=N.leer?'leer':N.geht?'laeuft':N.seltsam?'seltsam':N.koerper||'steht';if(e&&!kannK(w,k,ohne))k='steht';
 let h=GANZ.includes(k)?'':N.mund?(m=='froh'?'froh':(m||'steht')+'_auf'):m=='froh'&&N.spricht?'steht':m||'steht';if(h&&e&&!kann(w,h))h=N.mund&&kann(w,'redet')?'redet':'steht';
 const n=PLATZ[w]?w:w+'_'+(N.geht?'laeuft':N.seltsam?'seltsam':N.mund?'redet':m||'steht');
 const vf=K?.wer==w&&K.verfall||0;for(const o of[$('#kunde'),$('#haende')])if(o)o.dataset.vf=vf;
 for(const o of [$('#kunde')]){if(!o)continue;o.classList.toggle('echt',e);o.classList.toggle('geist',!!(N.geistda||K?.geist&&K.wer==w));const i=o.querySelector('i');
  if(e){if(i.dataset.w!=wo){i.dataset.w=wo;i.dataset.n='';i.innerHTML=`<span class="figur">${figurBauen(w,ohne)}${[1,2,3].filter(t=>kann(w,'tot'+t)).map(t=>`<img data-t="${t}" src="${datei(w+'_tot'+t)}" alt="" draggable="false">`).join('')}</span>`}
   for(const x of i.querySelectorAll('img'))x.classList.toggle('an',x.dataset.t?+x.dataset.t==vf&&!['laeuft','leer','jubelt','gruss'].includes(k):x.dataset.k?x.dataset.k==k:x.dataset.h==h)}
  else if(i.dataset.n!=n){i.dataset.n=n;i.dataset.w='';i.innerHTML=`<span class="figur">${bild(n)}</span>`}}
 const ku=$('#kunde'),ha=$('#haende'),st=e&&k=='stuetzt'&&HANDUNTEN[w];ku?.style.setProperty('--gross',groesse(w));ku?.style.setProperty('--lehn',(st?lehnt(w):0)+'%');
 if(ha){ha.style.setProperty('--gross',groesse(w));ha.style.setProperty('--lehn',(st?lehnt(w):0)+'%');ha.classList.toggle('an',!!st);if(st&&ha.dataset.w!=w){ha.dataset.w=w;ha.firstChild.innerHTML=`<span class="figur"><img class="an" src="${datei(`${w}_haende`)}" alt="" draggable="false"></span>`}}}
// Im Dunkeln zieht manchmal jemand ein Gesicht, wenn die Taschenlampe woanders ist. Nur wer etwas zu verbergen hat. Der Lichtkegel macht sofort Schluss damit.
function imLicht(){const g=$('#kunde'),b=$('#buehne')?.getBoundingClientRect(),q=g?.getBoundingClientRect();if(!b||!q||!q.width)return true;const x=parseFloat($('#buehne').style.getPropertyValue('--x')||56)/100*b.width,y=parseFloat($('#buehne').style.getPropertyValue('--y')||42)/100*b.height,cx=q.left-b.left+q.width/2,cy=q.top-b.top+q.height*.2;return Math.hypot(x-cx,y-cy)<b.width*.24}
function fratzeWeg(){if(!N?.fratze)return;N.fratze=0;$('#nacht')?.classList.remove('ahnung');N.seltsam=false;if(N.fmiene!=null){N.miene=N.fmiene;N.fmiene=null}figur()}
function fratzen(f){const L=lauf,weiter=()=>setTimeout(schritt,4200+Math.random()*7800),schritt=()=>{if(L!=lauf||K!=f||f.fertig)return fratzeWeg();if(hell_()||N.spricht||N.geht||N.fratze||f.monster&&N.koerper=='stuetzt'||imLicht()||!chance(f.monster?.6:f.luegt?.4:.25))return weiter();
  // Auch bei Ehrlichen bewegt sich mal etwas im Dunkeln. Das Gesicht bleibt aber ihres.
  N.fratze=1;$('#nacht').classList.add('ahnung');if(f.monster)N.seltsam=true;else if(f.luegt){N.fmiene=N.miene;N.miene=wuerfel(['sauer','froh'])}figur();setTimeout(()=>{if(L==lauf&&K==f)fratzeWeg();weiter()},110+Math.random()*130)};weiter()}
const ruhe=()=>{if(N){N.mund=false;N.spricht=false}figur()};
// Wer nicht mehr lebt, bringt Kälte mit. Meistens. Und manchmal friert auch nur jemand.
const gradFuer=f=>f.monster||f.geist||f.echo?chance(.86)?10+Math.floor(Math.random()*5):18:f.begleiter?16:chance(.07)?15:19+Math.floor(Math.random()*3);
function klima(g=19,still=false){const t=$('#thermo b');if(t){const frost=WETTER[S.n]=='schnee'?1:0;t.textContent=g-frost+'°';$('#thermo').style.setProperty('--grad',Math.max(.08,Math.min(1,(g-frost-4)/22)));$('#thermo').setAttribute('aria-label','Thermometer: '+(g-frost)+' Grad');$('#thermo').classList.toggle('kalt',g<16)}$('#disko')?.classList.toggle('steht',still)}
async function rein(fig){const L0=lauf;await personLaden(fig);if(L0!=lauf||!N)return;if(!N.stumm)MUSIK.glocke();if(S.katze&&$('#katze')?.classList.contains('schlaeft'))katze('ruhig');N.fig=fig;N.miene='';N.koerper='';N.lehnt=0;N.gelehnt=false;N.geht=true;const k=$('#kunde');k.className='teil geht';figur();await warte(80);k.classList.add('da');if(K&&fig==K.wer)klima(K.grad,K.grad<16&&chance(.6));await warte(ruhig?50:1300);k.classList.remove('geht');N.geht=false;ruhe()}
async function raus(){R.tuerZu(true);const k=$('#kunde');const p_=$('#panel');if(p_&&!p_.querySelector('p')){p_.className='';p_.innerHTML=''}abbruch++;stimmeAus();$('#blase').hidden=true;N.geht=true;N.koerper='';if($('#begleiter'))$('#begleiter').className='teil b0';k.className='teil geht raus';klima();figur();await warte(ruhig?50:1300);N.geht=false}
async function schwarz(t,ms=1300){const d=$('#dunkel');d.innerHTML=t?`<span class="traumtext">${t}</span>`:'';d.classList.add('an');await warte(ms+500);d.classList.remove('an');await warte(300)}
// Wie oft sich ein Nachgemachter verrät: mal bei diesem Satz, mal bei jenem, spätestens beim vierten. Je länger er den Körper schon trägt, desto öfter.
function haspler(){const v=K.verfall||0;if((K.ruhigeSaetze=(K.ruhigeSaetze||0)+1)<4&&!chance(.2+.09*v))return 0;K.ruhigeSaetze=0;return 1+ +chance(.12*v)}
async function sprich(name,text,hz=200,haltung){const leih=N?.leih&&K&&name==PERSONEN[K.wer]?.name?N.leih:'',dran=K&&name==PERSONEN[K.wer]?.name;text=wortwahl(leih||SPRECHER.find(w=>PERSONEN[w].name==name),text);if(leih)hz=PERSONEN[leih].stimme;fratzeWeg();stimmeAus();const b=$('#blase'),id=++abbruch;if(!b)return;b.hidden=false;b.innerHTML='<b></b><span></span><i aria-hidden="true"></i>';b.firstChild.textContent=name;const s=b.children[1],r=b.lastChild;r.textContent=text;
 const selbst=name=='Sie';if(!selbst){const lehnt_=N.koerper=='stuetzt'&&N.lehnt>0;if(lehnt_){N.lehnt--;ruhe()}else{N.koerper='';N.lehnt=0;ruhe();}
  if(lehnt_){if(haltung=='denkt'&&!ruhig){await warte(180);if(id!=abbruch)return}}
  else if(haltung=='gruss'&&kann(N.fig,'gruss')&&!ruhig){b.hidden=true;N.koerper='gruss';figur();await warte(420);if(id!=abbruch)return;b.hidden=false}
  else if(haltung=='denkt'&&kann(N.fig,'denkt')&&!ruhig){N.koerper='denkt';figur();await warte(260);if(id!=abbruch)return}
  else if(N.miene=='ertappt'&&!ruhig&&OPT.tempo<2){await warte(200);if(id!=abbruch)return}
  // Der Arm bleibt einen ganzen Satz lang oben oder unten, nur der Mund bewegt sich.
  // Wer sich auf den Tresen lehnt, bleibt mindestens zwei Aussagen lang so. Nur das Gesicht reagiert weiter.
  if(!lehnt_){N.koerper=haltung&&haltung!='denkt'&&haltung!='gruss'&&kann(N.fig,haltung)?haltung:N.miene=='sauer'&&kann(N.fig,'verschraenkt')?'verschraenkt':K&&!K.fertig&&!K.geist&&!N.gelehnt&&chance(LEHNTGERN[N.fig]||0)&&kann(N.fig,'stuetzt')?'stuetzt':wuerfel(['','','redet']);if(N.koerper=='stuetzt'){N.lehnt=wuerfel([1,1,2]);N.gelehnt=true}else N.gelehnt=false}
  N.spricht=true;figur()}
 // Gibt es eine Aufnahme, läuft der Text im Takt der Stimme mit. Sonst piepst es wie immer.
 const geist=dran&&K.geist,haspelt=dran&&(K.monster||K.echo)?haspler():0,wer=geist?'':K?.echo&&[...ECHO.weg,...ECHO.durch,ECHO.tot].includes(text)?STIMMLAGE.gestalt&&'gestalt':leih?STIMMLAGE[leih]&&leih:/^Heidi Heller/.test(name)?STIMMLAGE.heidi&&'heidi':name=='???'?STIMMLAGE.gestalt&&'gestalt':Object.keys(STIMMLAGE).find(w=>wer_(w)?.name==name.replace(' (am Telefon)','')),ton=wer&&tonAn&&!OPT.stumm?await stimme(wer,text,{tief:!!N?.seltsam,haspler:haspelt}):null;if(id!=abbruch)return;
 const takt=ton?ton.dauer*1000/text.length:0,start=performance.now();
 let fertig=false;b.onclick=()=>fertig=true;
 for(let i=1;i<=text.length&&!fertig;i++){if(id!=abbruch)return;const z=text[i-1];s.textContent=text.slice(0,i);r.textContent=text.slice(i);
  if(ton){N.mund=ton.pegel()>.07;figur();const d=start+i*takt-performance.now();if(d>4&&OPT.tempo<3)await warte(d);continue}
  if(!selbst&&i%4==0){N.mund=/[a-zäöüß]/i.test(z)&&!N.mund;figur()}if(i%3==0&&z!=' ')geist?piep(hz*(1.45+Math.random()*.12),.16,.016,'sine'):piep(hz*(haspelt&&i>text.length*.4&&i<text.length*.4+8?1.5:1)*(.9+Math.random()*.2),.05,.03,'square');if(OPT.tempo<3)await warte(ruhig?0:(/[.!?…]/.test(z)?150:22)*[1.7,1,.45][OPT.tempo])}
 if(id!=abbruch)return;s.textContent=text;r.textContent='';b.onclick=()=>{const l=document.querySelectorAll('#panel [data-i]');if(l.length==1)l[0].click()};
 if(ton)while(id==abbruch&&performance.now()<start+ton.dauer*1000){N.mund=ton.pegel()>.07;figur();await warte(60)}
 if(id!=abbruch)return;if(!selbst){ruhe();if(N.koerper!='stuetzt'){await warte(900);if(id==abbruch&&N){N.koerper='';figur()}}}}
const wahl=(opts,text='')=>new Promise(ok=>{$('#panel').className='wahl';$('#panel').innerHTML=`<div class="p-text">${text?`<p>${text}</p>`:''}</div><div class="liste">${opts.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('')}</div>`;$('#panel').querySelectorAll('button').forEach(b=>b.onclick=()=>{piep(660);ok(+b.dataset.i)})});
const sag=async(n,t,hz,weiter='Weiter',text='',haltung)=>{const w=wahl([weiter],text);sprich(n,t,hz,haltung);await w};
const chefin=(t,h)=>sag('Heidi Heller',t,340,'Weiter','',h);

/* ---------- Nacht ---------- */
// Ab Nacht 2 vermisst öfter jemand etwas, das man ihm ansieht. Wer seins schon wiederhat, kommt so schnell nicht noch mal damit.
function persoenlich(leute,luegen,dinge,n){if(S.n<2||!chance(S.n==2?.8:.6))return;const l=mische([...Array(Math.min(n,dinge.length)).keys()]).flatMap(i=>{const w=leute[i],k=[...Object.keys(PERS).filter(k=>PERS[k]==w),...(BRILLENTRAEGER.includes(w)?['brille']:[])].filter(k=>!S.persdran.includes(w+k)&&!dinge.includes(k)&&!S.kiste.some(s=>s.ding==k));return k.length?[[i,wuerfel(k)]]:[]});
 const x=l.find(x=>!luegen[x[0]]);if(!x)return;const[i,k]=x; // nur Ehrliche: Betrüger tragen ihr Stück ja sichtbar
 dinge[i]=k;S.persdran.push(leute[i]+k)}
// Doppelgänger kennen nur das alte Aussehen: Sie tragen immer alles.
// Fehlt jemandem etwas Eigenes, sieht man das nur, solange es noch in unserer Schublade liegt. Danach hat er sich Ersatz besorgt.
const fehltNoch=w=>{const k=S.ohne?.[w];return k&&(N?.kiste||S.kiste||[]).some(s=>s.ding==k)?k:''};
const ohneWas=w=>(K?.monster||K?.geist||K?.echo)&&K.wer==w?'':K&&K.wer==w&&K.ohne!==undefined?K.ohne:fehltNoch(w);
// Jeder verliert nur, was zu ihm passt (KREIS). Passt gerade gar nichts, kommt jemand anderes.
function verteilen(leute,pool,n){const d=[];for(let i=0;i<n;i++)for(let j=i;j<leute.length;j++){const x=pool.find(k=>!d.includes(k)&&darf(leute[j],k));if(!x)continue;[leute[i],leute[j]]=[leute[j],leute[i]];d.push(x);break}return d}
// Gestaltwandler tragen nur Gesichter von Toten. Am liebsten ein frisches, und nicht jede Nacht dasselbe.
// Ein geliehener Körper hält vier Besuche. Beim ersten sieht man nichts, danach immer mehr, dann kann er nicht mehr.
const haelt=w=>!S.erloest.includes(w)&&(S.verfall[w]||0)<4;
function traegtAb(f){f.verfall=S.verfall[f.wer]||0;S.verfall[f.wer]=f.verfall+1;S.maske[f.wer]=S.n;if(f.verfall>1)f.beleg.unshift(['gesicht',f.verfall>2?'Durch die Wange konnte man die Zähne sehen. So kommt niemand mehr allein durch eine Tür.':'Die Haut war grau und an den Wangen eingefallen. Das war beim letzten Besuch noch nicht so.'])}
async function zerfaellt(f){await sag('Sie',`Draußen vor der Tür gibt etwas nach. Es klingt nicht nach Holz. ${namn(f.wer)[0].toUpperCase()+namn(f.wer).slice(1)} kommt wohl nicht noch einmal wieder.`,170);spur('zerfallen_'+f.wer,`${PERSONEN[f.wer].name}: Der Körper hat nicht mehr gehalten. Was darin war, braucht jetzt einen neuen.`)}
function totengaeste(tausche,schlicht){if(S.n<6||!gesichter().length)return;const frei_=gesichter().filter(w=>haelt(w)&&!N.cases.some(f=>f.wer==w)&&w!=N.sucht),pl=GASTPLAN[S.n]?.m;
 const wieviele=(S.hungrig==S.n?-1:0)+(pl!=null?Math.floor(pl)+ +chance(pl%1):S.n==6?+chance(.6):S.n==7?+(!S.kartei[gesichter()[0]]?.doppel||chance(.5)):S.n==10&&gesichter().length>2&&chance(.5)?2:1),l=frei_.sort((a,b)=>(S.maske[a]||0)-(S.maske[b]||0)||gesichter().indexOf(a)-gesichter().indexOf(b));
 const bekannt_=l.filter(w=>S.verfall[w]&&S.maske[w]<S.n-1).sort((a,b)=>S.verfall[b]-S.verfall[a])[0];if(bekannt_&&chance(.5))l.unshift(...l.splice(l.indexOf(bekannt_),1));l.splice(Math.max(0,wieviele));
 for(const w of l){const ehrliche=N.cases.filter(f=>!f.luegt&&!f.wieder&&!f.spaet&&!f.klein).length;let k=schlicht(ehrliche<2);if(k<0)k=schlicht();
  const d=[N.cases[k]?.ding,...mische([...S.alt,...S.stapel]),'schirm'].find(d=>d&&!DINGE[d].pers&&!DINGE[d].makaber&&darf(w,d)&&!N.cases.some((c,i)=>i!=k&&c.ding==d));if(!d)continue;
  N.zwang=true;const f=fall(w,d,true,8);N.zwang=false;traegtAb(f);
  k<0?N.cases.push(f):N.cases.splice(k,1,f);S.maske[w]=S.n}}
// Geister: wirklich tot, harmlos. Sie wissen die Uhrzeit genau, sonst fast nichts mehr.
const seins=w=>({er:er(w),ihn:weibl(w)?'sie':'ihn',ihm:ihm(w),sein:weibl(w)?'ihr':'sein',seiner:weibl(w)?'ihrer':'seiner',n:PERSONEN[w].name,nn:namn(w)});
const freiesStueck=(w,k,vor)=>[N.cases[k]?.ding,...mische([...S.alt,...S.stapel]),'schirm'].find(d=>d&&!DINGE[d].pers&&!DINGE[d].makaber&&darf(w,d)&&(!vor||darf(vor,d))&&!N.cases.some((c,i)=>i!=k&&c.ding==d));
function platzFrei(schlicht){const ehrliche=N.cases.filter(f=>!f.luegt&&!f.wieder&&!f.spaet&&!f.klein&&!f.geist).length;let k=N.cases.findIndex(f=>f.luegt==(ehrliche<2)&&!f.wieder&&!f.spaet&&!f.klein&&!f.zwilling&&!f.monster&&!f.geist&&!f.echo);return k<0?N.cases.findIndex(f=>!f.wieder&&!f.zwilling&&!f.monster&&!f.geist&&!f.echo&&f.wer!='metzger'):k}
function geisterGaeste(){const P=GASTPLAN[S.n];if(!P)return;
 let g=Math.floor(P.g||0)+ +chance((P.g||0)%1);const tot=()=>mische(S.tote.filter(w=>!S.erloest.includes(w)&&!S.verbrannt.includes(w)&&(S.totseit[w]||0)<=S.n&&!N.cases.some(f=>f.wer==w)));
 for(;g>0;g--){const T_=tot(),w=T_.includes('rosalba')&&chance(.7)?'rosalba':T_[0];if(!w)break;const k=platzFrei();if(k<0)break;const d=freiesStueck(w,k);if(!d)continue;const f=fall(w,d,false,8);
  Object.assign(f,{geist:true,frisch:null,lug:{},ohne:undefined});f.A.ort=zieh(GEISTORT);f.A.zeit=satz(zieh(GEISTZEIT),{s:f.std});f.A.plausch=zieh(GEISTPLAUSCH);if(w=='rosalba')f.pl='Wird die Nacht ruhig?';
  f.grund=[`${Er(w)} wusste die Uhrzeit auf die Minute, aber weder Ort noch Tag. Bei denen, die sich ein Gesicht nur leihen, ist es genau umgekehrt.`];N.cases.splice(k,1,f)}
 // Der Nachsprecher braucht jemanden vor sich, der wirklich etwas gesagt hat.
 if(P.e){const w=mische(gesichter().filter(w=>haelt(w)&&!N.cases.some(f=>f.wer==w)))[0],k=N.cases.findIndex((f,i)=>i>0&&!f.wieder&&!f.zwilling&&!f.monster&&!f.geist&&!f.klein&&!N.cases[i-1].klein&&!N.cases[i-1].geist&&!N.cases[i-1].monster);
  if(w&&k>0){const d=freiesStueck(w,k,N.cases[k-1].wer);if(d){const f=fall(w,d,true,8);Object.assign(f,{echo:true,ohne:undefined,trug:false});traegtAb(f);N.cases.splice(k,1,f)}}}
 if(P.b){const l=N.cases.filter(f=>!f.monster&&!f.geist&&!f.echo&&!f.klein&&!f.wieder&&!f.zwilling&&!f.luegt&&f.wer!='metzger'&&f.wer!='anselm');if(l.length)wuerfel(l).begleiter=true}}
function begleiterZeigen(){const n=K?.begleiter?Math.max(1,Math.min(5,1+K.gestellt.filter(k=>k!='hand').length-S.perks.includes('schild'))):0,b=$('#begleiter');if(b)b.className='teil b'+n}
function begleiterSchritt(){const n=K.gestellt.filter(k=>k!='hand').length;begleiterZeigen();const mehr=+S.perks.includes('schild');if(n>=5+mehr){K.geholt=true;MUSIK.grusel(1,.5);setTimeout(()=>K?.ok&&!K.fertig&&K.ok(),ruhig?50:900);return}const t=BEGLEITER[Math.max(n>1?2:0,n-mehr)];if(t){hinweis(satz(t,seins(K.wer)));MUSIK.grusel([0,.2,.4,.7,.95][Math.min(4,n)],1.5);if(S.katze)katze('buckel')}}
async function nacht(){
 const L=++lauf;N={bericht:[],seltsam:false,bonus:0,war:[],i:0,spiegel:S.perks.includes('spiegel'),brandt:!!S.taeter};uhrZeit=22*60;MUSIK.pegel(laut_());MUSIK.ruhe(musikGrund(),5);DUNKELTON.stufe(DUSTER(S.n));buehne();$('#panel').innerHTML='<p>Schichtbeginn.</p>';
 await nachtkarte(S.n,WETTER[S.n],himmel(S.n),Promise.all([vorladen(RAUMBILDER()),S.n==1?personLaden('chefin'):0]));if(L!=lauf)return;
 if(S.n>4&&!S.tote.length){verschwinden();if(S.tote[0])S.totseit[S.tote[0]]=5}
 const letzte=S.n==20||S.n>21,z=S.z,su=S.sucher;S.z=null;S.sucher=null;
 let lauscher=z&&z.belauscht&&S.n>=3&&!DINGE[z.ding].pers,neuN=(S.n>=15?5:S.n>=5?4:3)-(z?1:0)-(lauscher?1:0)-(su?1:0);
 // Wer lange nicht da war, ist zuerst dran. In der ersten Nacht nur die drei Alteingesessenen.
 const fremde=mische(STAMM.filter(w=>AB[w]&&!S.kartei[w]&&AB[w]<=S.n)).sort((a,b)=>AB[a]-AB[b]).slice(0,S.n<6?1:2); // nie zu viele neue Gesichter auf einmal
 const leute=mische(S.n==1?['blum','kern','nico']:STAMM.filter(lebt).filter(w=>!AB[w]||S.kartei[w]||fremde.includes(w))).filter(p=>p!=z?.wer&&p!=su?.wer&&p!=S.aerger[0]?.wer).sort((a,b)=>(S.kartei[a]?.zuletzt||0)-(S.kartei[b]?.zuletzt||0));
 // Wer schwindelt heute? Das hängt vom Menschen ab, siehe LUEGT. Wer oft schwindelt, darf ab und zu auch ehrlich dran sein.
 const schlitzohren=new Set();for(let k=BETRUEGER(S.n);k>0;k--){const l=leute.filter(w=>LUEGT[w]&&!schlitzohren.has(w)),g=l.map(w=>(LUEGT[w]>1?3:.5)*(S.kartei[w]?.zuletzt==S.n-1?.4:1));let x=Math.random()*g.reduce((a,b)=>a+b,0);const w=l.find((_,i)=>(x-=g[i])<0);if(w&&(LUEGT[w]>1||S.n==1||chance(.5)))schlitzohren.add(w)}
 const lw=lauscher&&leute.find(w=>LUEGT[w]&&!schlitzohren.has(w)&&!traegt(w,z.ding)&&darf(w,z.ding)),lauscht_=!!lw;if(lw)leute.splice(leute.indexOf(lw),1);else if(lauscher)neuN++;
 const ehrlich=leute.filter(w=>!schlitzohren.has(w)&&(LUEGT[w]<3||chance(.35))),vorn=mische([...[...schlitzohren].slice(0,neuN-1),...ehrlich.slice(0,Math.max(1,neuN-schlitzohren.size))]);leute.splice(0,leute.length,...vorn,...leute.filter(w=>!vorn.includes(w)&&!schlitzohren.has(w)));
 // Von dem, was liegen blieb, meldet sich höchstens zu einem Stück noch der Besitzer. Nach den anderen fragt nie jemand.
 const S0=wuerfel(S.kiste.filter(s=>s.id!=z?.sid&&s.ding!=z?.ding&&!s.doppel&&!DINGE[s.ding].makaber&&!DINGE[s.ding].pers)),sp=S0&&S.n>1&&chance(.65)?{sid:S0.id,ding:S0.ding,ort:S0.ort,tag:S0.tag,std:S0.std,farbe:S0.farbe,frisch:S0.frisch,inh:S0.motiv?{motiv:S0.motiv}:{drin:S0.eigen}}:null;
 const liegt=S.kiste.map(s=>s.ding),dinge=verteilen(leute,[...S.stapel,...mische(S.alt)].filter(d=>d!=z?.ding&&!liegt.includes(d)&&!DINGE[d].makaber&&!DINGE[d].pers),neuN),luegen=dinge.map((_,i)=>schlitzohren.has(leute[i]));persoenlich(leute,luegen,dinge,neuN);dinge.forEach((d,i)=>{if(luegen[i]&&traegt(leute[i],d))luegen[i]=false});
 N.cases=dinge.map((d,i)=>fall(leute[i],d,luegen[i],i));
 if(sp){let i=luegen.slice(0,dinge.length).findIndex((x,i)=>!x&&darf(leute[i],sp.ding));if(i<0){const a=luegen.slice(0,dinge.length).findIndex(x=>!x),b=leute.findIndex((w,j)=>j>=dinge.length&&darf(w,sp.ding));if(a>=0&&b>=0){[leute[a],leute[b]]=[leute[b],leute[a]];i=a}}
  if(i>=0){dinge[i]=sp.ding;N.cases[i]=Object.assign(fall(leute[i],sp.ding,false,i,sp),{spaet:true})}}
 if(z){const rueck=fall(z.wer,z.ding,false,0,z);rueck.wieder=true;rueck.frisch=z.frisch&&rueck.frisch;N.cases.push(...(lauscht_?[Object.assign(fall(lw,z.ding,true,1,z,z.gehoert),{wieder:true,lauscht:true,frisch:rueck.frisch})]:[]),rueck)}
 if(S.n>=2&&!letzte&&S.n!=9&&!su&&!z&&chance(S.n==5?.3:.65)){const i=N.cases.findIndex(f=>!f.luegt&&!f.spaet);if(i>=0){dinge.splice(dinge.indexOf(N.cases[i].ding),1);N.cases[i]=kleinFall(N.cases[i].wer)}}
 // Nacht 5: Metzger Kruse, oder jemand, der aussieht wie er. Bleibt die Säge liegen, kommt der echte in Nacht 6.
 const schlicht=l=>N.cases.findIndex(f=>(l==null||f.luegt==l)&&!f.wieder&&!f.spaet&&!f.klein&&!f.zwilling),tausche=(l,g)=>{let i=schlicht(l);if(i<0)i=schlicht();i<0?N.cases.push(g):N.cases.splice(i,1,g)};
 const saege=S.kiste.find(s=>s.ding=='saege');
 if(S.n==5||S.n==6&&saege&&!S.metzgertot){const m=S.n==5&&chance(.5);S.metzgertot||=m;N.zwang=m;const f=fall('metzger','saege',m,8,saege&&{sid:saege.id,ort:saege.ort,tag:saege.tag,std:saege.std,farbe:saege.farbe,frisch:saege.frisch,inh:{motiv:saege.motiv}});N.zwang=false;tausche(m,f)}
 // Ab Nacht 6: Jemand kommt, der seit Tagen tot ist. Kein Gesicht kommt zweimal in einer Nacht, außer mit Absicht in Nacht 17.
 N.sucht=su?.wer;totengaeste(tausche,schlicht);geisterGaeste();
 if(su)N.cases.push(kleinFall(su.wer,su));
 if(S.n>=2&&!letzte){const e=N.cases.filter(f=>!f.klein).filter(f=>!f.luegt&&!f.wieder&&!f.zwilling&&!f.geist&&!f.begleiter);if(e.length&&chance(.75))wuerfel(e).belauscht=true}
 if(S.n>=2&&chance(.4)){const e=N.cases.filter(f=>!f.luegt&&!f.geist&&!f.begleiter&&!f.wieder&&!f.belauscht&&!f.klein&&!f.spaet&&!f.zwilling&&f.wer!='metzger'&&!traegt(f.wer,f.ding));if(e.length&&!N.cases.some(f=>f.klein)){const f=wuerfel(e);f.fehlt=true;f.frisch=null}}
 const wut=S.aerger[0];if(wut&&N.cases.length>1){const i=N.cases.findIndex(f=>f.wer==wut.wer&&!f.wieder&&!f.zurueck&&!f.spaet&&!f.zwilling&&!f.geist&&!f.echo&&f.wer!='metzger');if(i>=0){const[f]=N.cases.splice(i,1);if(dinge.includes(f.ding))dinge.splice(dinge.indexOf(f.ding),1)}}
 {const da=new Set();N.cases=N.cases.filter(f=>!da.has(f.wer)&&da.add(f.wer))}
 kisteFuellen();N.cases=N.cases.filter(f=>!f.klein||kleinFinden(f));R.spaetPlanen();N.unsichtbar=chance(.5)?'g':'m';ereignissePlanen();anomalienPlanen();N.zugplan=N.cases.length>1&&chance(S.n==5?.8:.5)?1+Math.floor(Math.random()*(N.cases.length-1)):-1;stand();
 N.kamera=S.perks.includes('kamera')?1+S.perks.includes('nachtpaket'):0;N.kaffee=S.perks.includes('kaffee');if(S.espresso){S.espresso=0;N.bonus++}
 if(S.wach){S.wach=0;N.bonus++;N.hinweis=PROTOKOLL.wach}
 R.helfer();R.stille('buero');
 if(R.stromlos()){await R.stromWeg();if(L!=lauf)return}
 if(S.n==1)await intro();if(S.n==15)await traum();if(S.n==18)await schleife();if(L!=lauf)return;
 if(wut){S.aerger.shift();if(await besuch(wut)){ende('raus');return}if(L!=lauf)return}
 if(S.n==3)await sag('Sie','Ruhig heute.',170);
 if(S.n>=6&&S.n<22&&S.offen.length){if(await besitzerKommt(S.offen.shift())){if(L==lauf)await sterben('eingetauscht');return}if(L!=lauf)return}
 if(S.n>=4&&S.n<6&&S.offen.length&&S.lampe){S.offen.shift();S.lampe=false;lampeZeigen();MUSIK.ruhe(musikGrund(),5);await sag('Sie','Wo ist denn die Tischlampe hin? Die stand doch gestern noch hier.',170)}
 if(L!=lauf)return;
 for(let i=0;i<N.cases.length;i++){
  if(L!=lauf)return;
  N.i=i;stand();if(!N.gast){N.laden=false;fensterZeigen()}
  if(i==Math.min(1,N.cases.length-1)){await R.jagdHinweis();if(L!=lauf)return}
  if(i)MUSIK.ruhe(musikGrund(),14);
  if(N.ereignis[i]){if(await ereignis(N.ereignis[i])===true){if(L==lauf)await sterben('ersatzteil');return}if(L!=lauf)return}
  if(S.n==9&&i==2){if(await unsichtbar())return;if(L!=lauf)return}
  if(S.n==17&&i==2){if(await zweiGleiche())return;if(L!=lauf)return}
  if(S.n==7&&i==2){if(await falscheHeidi()){if(L==lauf)await sterben('abgeloest');return}if(L!=lauf)return}
  if(S.n>=3&&!N.dunkel&&i==S.n%3)await flackern();
  else if(S.n>=3&&i==S.n%3)await flackern();
  if(!N.cases[i].klein||kleinFinden(N.cases[i])){const x=N.cases[i+1];await personLaden(N.cases[i].wer);if(L!=lauf)return;if(x)setTimeout(()=>L==lauf&&personLaden(x.wer),2500);await kunde(N.cases[i],i);if(L==lauf&&!N.tot&&N.cases[i]?.verfall>2)await zerfaellt(N.cases[i])}if(L!=lauf)return;
  if(N.dunkel&&!R.stromlos()){N.dunkel=false;lampeZeigen();piep(900,.1);MUSIK.ruhe(musikGrund(),4)}
 }
 if(L!=lauf)return;
 N.i=N.cases.length;stand();let halb=false;if(S.n==10){const e=await finale();if(L!=lauf)return;if(e=='schluessel')return sterben(e);await raus();
  // Zu viele durchgelassen: Das ist das Ende. Beim nächsten Versuch hat man eine Chance, sonst käme man nie weiter.
  if(e=='verlaengert'){await schwarz('',1500);if(L!=lauf)return;const a=laden();if(a){a.durch=Math.min(a.durch,2);try{localStorage.setItem(KEY,JSON.stringify(a))}catch{}}return ende(e)}halb=true}
 if(S.n>=20){if(await R.spaetEnde()=='tot'||L!=lauf)return}
 if(S.n>=6||N.folgt)S.fensterauf=S.perks.includes('riegel')?0:+(N.folgt||N.gast>=2||S.n==7||S.durch>0&&chance(.45)||!!S.gierig||!!S.besuch);S.gierig=S.besuch=0;
 await R.jagdAnruf();if(L!=lauf)return;if(!halb&&S.n<22)await protokoll();if(L!=lauf)return;if(S.fensterauf&&S.erloest.length>2){S.fensterauf=0;S.licht=1}
 $('#panel').innerHTML='<p>Feierabend.</p>';await schwarz('Feierabend',1700);if(L!=lauf)return;
 aufraeumen();if(S.n==4)verschwinden();if(S.zweites){S.zweites=0;verschwinden(null,'saege')}if(N.opfer&&!R.schutz(N.opfer))verschwinden(N.opfer,N.opferding);R.jagdEnde();if(S.n==12&&!S.kreuz)S.kreuz={n:3,an:false,post:13}; // Wen es sonst noch trifft, steht in jagd.js: Er kündigt es an, und man hat einen Anruf.
 const dran=N.cases.filter(f=>!f.klein&&f.ding!='saege'&&!DINGE[f.ding].pers).map(f=>f.ding);S.alt.push(...dran.filter((d,i)=>!S.alt.includes(d)&&dran.indexOf(d)==i));S.stapel=S.stapel.filter(d=>!dran.includes(d));S.bericht=N.bericht;S.abzug=N.abzug||0;S.lohn=Math.max(0,N.bericht.filter(b=>b.gut).length*10-S.abzug);S.geld+=S.lohn;S.n++;S.phase='tag';if(S.n>8&&S.tote[0]&&S.geklaert[S.tote[0]]==null)S.geklaert[S.tote[0]]=8.5;for(const w of S.tote.slice(1))if(S.geklaert[w]==null&&S.n>(S.totseit[w]||7)+2)S.geklaert[w]=S.n-.5;
 // Sobald der erste Tote gefunden ist, begreift Kommissarin Brandt, womit sie es zu tun hat.
 if(!S.taeter&&S.tote.some(gefunden)){S.taeter=S.n;S.post.push({n:S.n,...polizei('richtig')})}sichern();const li=S.licht;S.licht=0;wechsel('rollade',()=>{if(L==lauf)zimmer(halb?HALBZEIT:li?LICHTSCHUTZ:S.n>6&&S.perks.includes('riegel')&&chance(.4)?'Der neue Riegel am Fenster hat gehalten. Er ist ganz verbogen.':undefined)},{klasse:S.n>8&&S.wissen?'schatten':'',halt:S.n>8&&S.wissen?650:120,ton:()=>MUSIK.rollo(),tonAuf:()=>MUSIK.rollo()});
}
async function intro(){await rein('chefin');
 for(const[i,t]of HEIDI.anfang.entries())await chefin(t,i?'':'jubelt');
 await raus();}
// Erwischt: doppelter Wert als Strafe, eine Stufe weiter. Bei Stufe 3 ist Schluss.
function strafen(wer,t){const b=20+2*(WERT[t.art]||0);S.taten++;S.geld-=b;S.dose=S.dose.filter(x=>x.id!=t.id);return{stufe:Math.min(3,S.taten),w:PERSONEN[wer].name,n:gross(nennen(t,'n',true)),b}}
async function tadel(v){MUSIK.grusel([0,.3,.6,1][v.stufe],4);if(S.n>=7&&S.n<=9){for(const x of TADEL[v.stufe].filter(x=>!/da sind|hier bin/.test(x)))await sag('Heidi Heller (am Telefon)',satz(x,v),340);MUSIK.normal(5);return}await rein('chefin');for(const x of TADEL[v.stufe])await chefin(satz(x,v));await raus();MUSIK.normal(5)}
// Dem Besitzer fehlt etwas. Entweder liegt es noch in der Dose, oder er hat es im Netz gefunden, oder es ist einfach weg. true = entlassen
async function besuch({wer,t}){const A=AERGER[wer],P=PERSONEN[wer],v=S.verkauft.find(x=>x.id==t.id&&!x.bar),da=S.dose.find(x=>x.id==t.id),w={n:nennen(t,'n',SPRECHER.includes(wer)),a:nennen(t,'a',SPRECHER.includes(wer)),p:v?.preis},zahl=(v?.preis||WERT[t.art]||5)+10;
 $('#panel').innerHTML='<p>Jemand kommt.</p>';await rein(wer);N.miene=v?'sauer':'nervoes';
 await sag(P.name,satz(zieh(v?A.da:A.fehlt),w),P.stimme);if(v)await sag(P.name,satz(zieh(A.wer),w),P.stimme,'Hm');
 const O=[...(da?[['geben',`${gross(nennen(t,'a'))} aus der Blechdose holen`]]:[['zahlen',`Entschuldigen und ${zahl} Euro zahlen`]]),['nein',v?'Abstreiten':'Haben wir nicht']],was=O[await wahl(O.map(o=>o[1]))][0];
 if(was=='geben'){S.dose=S.dose.filter(x=>x!=da);N.miene='froh';await sag(P.name,satz(zieh(A.zurueck),w),P.stimme);await raus();return false}
 if(was=='zahlen'){S.geld-=zahl;N.miene='';await sag(P.name,zieh(A.gut),P.stimme);await raus();return false}
 const lampe=v&&wer=='nico'&&S.lampe;N.miene='sauer';await sag(P.name,zieh(lampe?A.nimmt:A.nein),P.stimme);
 if(lampe){S.lampe=false;lampeZeigen();await sag('Sie','Er zieht den Stecker und klemmt sich Ihre Tischlampe unter den Arm.',170);MUSIK.ruhe(musikGrund(),5);await raus();return false}
 await raus();const x=strafen(wer,t);await tadel(x);return x.stufe>2}
async function flackern(){MUSIK.grusel(kipp(),1.6);for(const v of[.6,0,.8,0]){$('#dunkel').textContent='';$('#dunkel').style.opacity=v;await warte(420)}$('#dunkel').style.opacity='';MUSIK.normal(6)}
function fensterKlick(){if(S.n>=6){if(!N.laden){ladenZu();if(K&&K.phase=='verhoer'&&!K.fertig)panel()}return}
 if(K?.belauscht&&K.phase=='verhoer'&&!K.fertig){MUSIK.grusel(.5,3);sprich('Sie','Steht da jemand? Nein. Bestimmt nur der Baum.',170);const L=lauf;setTimeout(()=>{if(L==lauf)MUSIK.normal(4)},4500)}}

/* ---------- Ein Kunde ---------- */
// Zu Kleinkram gibt es vier Fragen, stellen darf man drei. Zu allem anderen sechs.
const winzig=f=>!!f?.klein&&!f.voll;
const maxFragen=()=>winzig(K)?3:6+(S.perks.includes('tee')?1:0)+(N?.bonus||0)+(K?.mehr||0);
const uebrig=()=>maxFragen()-K.gestellt.filter(k=>!frei_(k)).length-K.extra;
// Es trifft am liebsten Leute, die man schon kennt.
const opferWahl=l=>{const k=l.filter(w=>S.kartei[w]);return wuerfel(k.length?k:l)};
async function kunde(f,nr){
 K=f;K.extra=0;K.grad??=gradFuer(f);if(f.monster&&fehltNoch(f.wer)&&!f.trug){const x=fehltNoch(f.wer);f.trug=true;f.beleg.unshift(['trug',`${PERSONEN[f.wer].name} vermisst ${formen(x).den} noch immer. Wer hier stand, trug ${formen(x).ihn}.`])}
 const oh=ohneWas(f.wer);if(oh){const L0=lauf;await vorladenOhne(f.wer,oh);if(L0!=lauf)return}if(f.pl){const k=S.kartei[f.wer]??={besuche:0,doppel:0};k.pl=f.pl}K.nr=nr;K.sicht='raum';K.stueck0=null;N.kiste.forEach(s=>s.mark=[]);for(const t of [...S.dose,...N.kiste.flatMap(s=>s.drin||[])])if(t.st)t.st.mark=[];const P={...PERSONEN[f.wer],...TEXTE[f.wer]},d=DINGE[f.ding],w=formen(f.ding),L=lauf;
 // Der Nachsprecher hat draußen zugehört: Er sagt alles, was der Kunde vor ihm gesagt hat, mit dessen Stimme.
 N.leih=null;if(f.echo){const v=N.vor;if(!v||v.wer==f.wer){K=null;return}Object.assign(P,TEXTE[v.wer]);for(const k in v.A)if(typeof v.A[k]=='string')f.A[k]=v.A[k];f.lug={};f.vor=v.wer;f.beleg=[['trug',`${P.name} hat Wort für Wort dasselbe gesagt wie vorher ${PERSONEN[v.wer].name}. Nichts davon passte zu ${w.dem}.`]];N.leih=v.wer}
 stimmenVorladen(N.leih||f.wer,Object.values(f.A));gesehen(f.wer,'da');N.war.push(f.wer);N.miene='';
 $('#panel').innerHTML=`<p>Jemand kommt.${f.geist?' Die Glocke klingelt nicht.':''}</p>`;N.stumm=!!f.geist;await rein(f.wer);N.stumm=false;if(L!=lauf)return;begleiterZeigen();
 const nil=f.monster&&f.wer=='niklas'&&!f.wieder&&chance(.4)?zieh(NILLOC):'';if(nil){f.beleg.unshift(['name',`„${nil}“ Er heißt Niklas. Nilloc heißt hier niemand.`])}
 const gruss=nil?nil:f.geist?GEIST[f.wer].h:f.echo?N.vor.gruss:S.n>=8&&!f.zurueck&&!f.wieder&&ANGST[f.wer]&&chance(f.monster?.3:.6)?zieh(ANGST[f.wer]):f.zurueck?zieh(P.noch):zieh(f.wieder&&!f.lauscht?P.wieder:P.hallo);
 await sag(P.name,gruss,P.stimme,'Weiter','',S.n<8&&chance(f.monster?.4:.6)?'gruss':'');if(L!=lauf)return;
 if(!f.monster&&!f.geist&&!f.echo&&!f.klein)N.vor={wer:f.wer,gruss,A:f.A};
 N.seltsam=false;ruhe();
 if(!f.fehlt&&!f.klein&&!N.kiste.includes(f.stueck)){ // schon an den Lauscher gegangen
  if(f.monster){MUSIK.grusel(1,2);if(S.katze)faucht();await sag(P.name,satz(zieh(P.suche),w),P.stimme,'Das haben Sie doch vorhin abgeholt');N.seltsam=true;ruhe();await sag(P.name,zieh(ZWILLING),P.stimme,'…');N.seltsam=false;await raus();MUSIK.normal(5);K=null;return}
  await sag(P.name,satz(f.wieder?(SUCHSATZ[f.wer]||'Ich suche ')+'{meinen}.':zieh(P.suche),w),P.stimme,'In die Schublade schauen');N.miene='ertappt';await sag(P.name,satz(zieh(P.weg2),w),P.stimme,'Tut mir leid');N.miene='sauer';ruhe();await raus();K=null;return}
 fensterZeigen();
 // Wer schon beim Gruß am Tresen lehnt, bleibt bis zur ersten Antwort so.
 if(N.koerper=='stuetzt')N.lehnt=Math.max(N.lehnt,2);
 sprich(P.name,satz(zieh(P.suche),w),P.stimme);if(N.hinweis){K.meldung=N.hinweis;N.hinweis=''}
 await new Promise(ok=>{K.ok=ok;K.phase='verhoer';K.frei=performance.now()+350;$('#truhe').classList.add('ruft');panel();if(!hell_())fratzen(f)});fratzeWeg();$('#buch')?.remove();if(L!=lauf||N.tot)return;
 K.fertig=true;if(K.geholt)return geholt(f,P);$('#beweis')?.remove();K.sicht='raum';sicht();$('#truhe').classList.remove('ruft');
 const gab=K.gab,falsch=gab&&!f.luegt&&(f.voll?K.halt.t?.id!=f.tid:f.klein?!(K.halt.t?.art==f.art&&K.halt.t.farbe.h==f.farbe.h&&K.halt.t.farbe.d==f.farbe.d):K.halt!=f.stueck),gut=f.geist?!!(K.totsage||gab&&!falsch):f.fehlt?!gab:gab!=f.luegt&&!falsch;
 // Stimmt der Inhalt? Fremdes darf nicht mitgehen, Eigenes nicht fehlen.
 let zusatz='';if(gab&&!falsch&&!winzig(f)&&!f.geist&&K.halt.drin){const mit=K.halt.drin.filter(t=>!f.inh.drin?.some(x=>x.id==t.id)&&!KLEIN[t.art]?.m),weg=(bekannt(f.inh).drin||[]).filter(t=>!K.halt.drin.some(x=>x.id==t.id));
  if(mit.length){const arg=mit.some(t=>KLEIN[t.art]?.mk);N.abzug=(N.abzug||0)+(arg?15:5);zusatz+=` Darin war aber noch etwas Fremdes: ${reihe(mit)}. ${arg&&!f.monster?satz(zieh(AUFREGUNG),{n:P.name}):f.monster?'Das ist jetzt auch weg.':'Das ist jetzt weg.'}`;}
  // Fehlt etwas Eigenes, steht der Besitzer in der nächsten Nacht wieder da. Es geht ihm um das Wertvollste.
  if(!f.luegt&&weg.length){const t=[...weg].sort((a,b)=>(WERT[b.art]||0)-(WERT[a.art]||0))[0];S.aerger.push({wer:f.wer,t});zusatz+=` Zu Hause fehlte dann etwas: ${reihe(weg)}. ${Er(f.wer)} will heute Nacht noch mal nachfragen.`}}
 if(f.begleiter)zusatz+=satz(BEGLEITERWEG,{...seins(f.wer),seinen:weibl(f.wer)?'ihren':'seinen'});
 let dose=false;if(f.zurueck&&!gab){const t=S.dose.find(t=>t.id==f.tid);if(t){dose=true;S.aerger.push({wer:f.wer,t})}}
 if(gab&&!falsch&&f.klein&&K.halt.t){const id=K.halt.t.id;S.dose=S.dose.filter(t=>t.id!=id);for(const s of N.kiste)if(s.drin)s.drin=s.drin.filter(t=>t.id!=id)}
 if(f.klein&&!f.luegt&&!f.zurueck&&!gut&&!S.sucher){S.sucher={wer:f.wer,id:f.tid};dose=S.dose.some(t=>t.id==f.tid)}
 if(gab&&!falsch&&!f.klein)N.kiste=N.kiste.filter(s=>s!=K.halt);
 if(f.ding=='saege'&&gab&&!falsch){S.saege=f.monster?'monster':'metzger';if(f.monster)S.zweites=1}
 if(K.totsage&&!f.monster&&!f.geist&&!f.echo)zusatz+=` Sie haben ${namn(f.wer)} für tot erklärt. ${Er(f.wer)} war blass, aber am Leben.`;
 if(f.monster)gesehen(f.wer,'doppel');if(gab&&gut&&!f.luegt&&!f.geist)gesehen(f.wer,'froh');
 if(f.luegt&&!f.monster&&!f.echo)gesehen(f.wer,'luege');
 if(f.monster&&f.trug)spur('t_alt',`Wer aussah wie ${P.name}, trug etwas, das ${P.name} längst verloren hatte. Wie auf einem alten Foto.`);
 // Wer die Uhrzeit nicht wusste, muss gehen. Alles andere nimmt ein Gestaltwandler übel.
 const erwischt=f.monster&&!gab&&!K.totsage&&!K.nicht&&f.gestellt.includes('zeit'),zorn=f.monster&&!gab&&!K.totsage&&!erwischt;
 // Über das Fundstück findet er den, dem es gehört.
 const opfer=f.monster&&gab&&f.wer!='metzger'&&!N.opfer?opferWahl(STAMM.filter(w=>gefaehrdet(w)&&darf(w,f.ding)&&(!PERS[f.ding]||PERS[f.ding]==w))):null;if(opfer){N.opfer=opfer;N.opferding=f.ding}
 N.bericht.push({geist:f.geist,echo:f.echo,p:f.wer,tot:!lebt(f.wer),fort:S.verreist.includes(f.wer),wer:P.name,was:d.name,den:w.den,fehlt:f.fehlt,luegt:f.luegt,monster:f.monster,gut,falsch,zusatz,klein:f.klein,zurueck:f.zurueck,dose,opfer,groll:zorn,grund:begruende(f),schein:R.scheinFertig(f)});
 if(!gut){S.fehler++;if(f.luegt){if(f.monster){S.durch++;S.offen.push({ding:f.ding})}}else if(!f.wieder&&!f.fehlt&&!f.klein&&!f.geist&&f.wer!='metzger'&&!S.z){const h={};f.gestellt.forEach(k=>{if(['look','spezial','makel','m0','ort','zeit'].includes(k))h[k]=f.A[k]});S.z={wer:f.wer,ding:f.ding,sid:f.stueck?.id,ort:f.ort,tag:f.tag,std:f.std,farbe:f.farbe,frisch:f.frisch,inh:f.inh,belauscht:!!f.belauscht,gehoert:h}}}
 if(f.geist)return geistEnde(f,P,gab,falsch);
 if(f.echo)return echoEnde(f,P,gab);
 if(K.totsage&&!f.monster){N.miene='ertappt';await sag(P.name,TOTGESAGT.falsch[f.wer],P.stimme,'Oh. Entschuldigung');await raus();MUSIK.normal(6);K=null;fensterZeigen();return}
 if(K.totsage)return totgesagt(f,P);
 if(zorn)return wuetend(f,P);
 const nett=K.nicht&&(!f.luegt||chance(.65));N.miene=gab&&!falsch?'froh':nett?'':'sauer';
 const typ=f.luegt?(f.monster?'m':'b'):'h';if(f.monster){N.miene=gab?'froh':'';if(gab)S.wissen=true}
 const spruch=f.monster?(S.wissen?(gab?'drohung':'wegwissen'):(gab?'mdurch':'mweg')):(gab?'durch':'weg');
 if(!f.klein&&traegt(f.wer,f.ding)&&!f.luegt){S.ohne[f.wer]=gab&&!falsch?'':f.ding;if(gab&&!falsch)K.ohne=''}
 await sag(P.name,falsch?satz(zieh(P.falsch),w):gab?zieh(typ=='b'&&chance(.35)?P.durch:P.danke):nett?satz(zieh(NICHTDA[f.wer]),w):zieh(typ=='b'&&chance(.35)?P.weg:EHRLICHWEG[f.wer]),P.stimme);
 if(gab&&!falsch&&f.monster&&S.n>=7){const h=wahl([HANDSCHLAG.ja,HANDSCHLAG.nein]);sprich(P.name,duzt(f.wer)?'Gibst du mir die Hand darauf?':'Geben Sie mir die Hand darauf?',P.stimme-40);if(!await h){$('#blase').hidden=true;if(await gefahr('totengast'))return;if(L!=lauf)return}else{if(L!=lauf)return;await sag('Sie',satz(zieh(HANDSCHLAG.danach),{er:er(f.wer)}),170)}}
 if(f.monster&&gab&&!falsch&&f.wer!='metzger'&&await zielSchritt())return;if(L!=lauf)return;
 if(f.monster)MUSIK.grusel(kipp(),5); // erst jetzt, sonst verrät die Musik das Monster
 if(!falsch){ // eine Frage zum Abschied
  const W=f.wer,duz=duzt(W),k_=S.kartei[W],alle=[...Object.entries(ABSCHIED).filter(([k,x])=>(gab?x.gab:x.nein)&&ABSCHLUSS[W][k]).map(([k,x])=>[k,satz(duz&&x.d||!gab&&x.n||x.q,{den:w.den})]),...Object.entries(EIGEN[W]||{}).map(([k,x])=>[k,x.q])];
  // Drei zufällige Fragen. Was bei dieser Person schon dastand, kommt erst wieder dran, wenn alles einmal da war.
  let neu=mische(alle.filter(x=>!k_.fragen?.includes(x[0]))).sort((a,b)=>(N.fragen||[]).includes(a[0])-(N.fragen||[]).includes(b[0]));if(neu.length<3){neu=[...neu,...mische(alle.filter(x=>!neu.includes(x)&&!(k_.fragen||[]).slice(-3).includes(x[0]))),...alle.filter(x=>!neu.includes(x))];k_.fragen=(k_.fragen||[]).slice(-3)}
  const F=neu.filter((x,i)=>neu.findIndex(y=>y[0]==x[0])==i).slice(0,3);N.fragen=F.map(x=>x[0]);k_.fragen=[...(k_.fragen||[]),...N.fragen];
  const i=await wahl([...F.map(x=>x[1]),wuerfel(TSCHUESS)],`Noch eine Frage, bevor ${er(W)} geht?`);
  if(i<3){const k=F[i][0],X=EIGEN[W]?.[k]||ABSCHLUSS[W][k],N1=N.cases[N.i+1],warnt=typ=='h'&&k=='gesehen'&&S.n>=4&&N1?.monster&&WARNUNG[W]&&chance(.65),a=warnt?WARNUNG[W]:typ=='h'?(k=='wozu'?(winzig(f)?zieh(KLEINWOZU[W]):WOZU[f.ding][W]):zieh(X.h)):zieh(X[typ]);
   if(typ=='b')N.miene=chance(.6)?'nervoes':'';if(warnt)N.miene='nervoes';await sag(P.name,a,P.stimme,wuerfel(TSCHUESS),`Sie fragten: <b>${F[i][1]}</b>`)}
  else if(typ!='h'&&chance(.5))await sag(P.name,zieh(P[spruch]),P.stimme)}
 if(f.monster&&chance(.6)){N.seltsam=true;ruhe();await warte(280);N.seltsam=false;ruhe()}
 if(N.anom?.some(a=>a.k=='schatten'&&!a.an&&N.i>=a.bei)){anomalieSchritt(true);await schattenBleibt()}else await raus();if(erwischt){const z=S.ziel;S.ziel=Math.max(0,z-1);aushangNeu();if(!S.erwischt||z){await sag('Sie',S.erwischt||!z?z?ZIEL.gut[0]:satz(zieh(ERWISCHT),{er:er(f.wer),ihm:ihm(f.wer)}):satz(zieh(ERWISCHT),{er:er(f.wer),ihm:ihm(f.wer)})+' '+ZIEL.gut[0],170);$('#blase').hidden=true}S.erwischt=1}if(f.monster)MUSIK.normal(6);
 if(S.n==1){await rein('chefin');sprich('Heidi Heller',HEIDI.urteil[f.fehlt&&gut?0:gut?f.luegt?1:2:f.luegt?3:4],340,gut?'jubelt':'');await wahl(['Alles klar'],'Woran man es gemerkt hat:<br>'+begruende(f)+zusatz);if(nr==2)await chefin(HEIDI.schluss);await raus()}
 K=null;fensterZeigen();
}
// Abgelehnt ohne Grund oder angelogen: Er geht, aber er weiß jetzt, wo Sie wohnen. Zu Hause steht dann das Fenster offen.
async function wuetend(f,P){const L=lauf,w={er:er(f.wer)};S.wissen=true;S.groll++;N.folgt=true;N.miene='';MUSIK.grusel(1,.6);if(S.katze)faucht();N.koerper='';N.seltsam=true;ruhe();await sag('???',zieh(K.nicht?ZORN.luege:ZORN.grund),62,'…');if(L!=lauf)return;N.seltsam=false;
 if(!S.ziel)await sag(P.name,zieh(P.wegwissen),P.stimme,'…');if(L!=lauf)return;if(await zielSchritt())return;if(L!=lauf)return;await raus();await sag('Sie',satz(zieh(ZORN.folgt),w),170);if(L!=lauf)return;$('#blase').hidden=true;MUSIK.normal(6);K=null;fensterZeigen()}
// „Sie sind tot“: Beim ersten Mal kommt man mit dem Schrecken davon. Beim zweiten Mal nicht.
async function totgesagt(f,P){const L=lauf;S.wissen=true;S.tabu++;spur('tabu',`Ich habe ${namn(f.wer)} gesagt, dass ${er(f.wer)} tot ist. Das mache ich nie wieder.`);MUSIK.grusel(1,.5);if(S.katze)faucht();$('#welt').classList.add('grau');N.miene='';ruhe();
 await sag(P.name,zieh(duzt(f.wer)?TOTGESAGT.wahrD:TOTGESAGT.wahr),P.stimme,'…');if(L!=lauf)return;await schreck(f.wer);if(L!=lauf)return;if(S.tabu>1){if(await gefahr('totgesagt'))return;if(L!=lauf)return}S.ziel=Math.max(S.ziel,2);spur('ziel',ZIEL.merk);aushangNeu();
 for(const x of TABU){await sag('Sie',x,170);if(L!=lauf)return}$('#blase').hidden=true;N.bonus=Math.max(-2,N.bonus-1);grauen(0);K=null;fensterZeigen()}
// Er zählt mit. Eins ist ein Blick, zwei ist die letzte Warnung, drei ist das Ende. true = tot
async function zielSchritt(){const L=lauf,z=++S.ziel;N.koerper='';N.seltsam=true;ruhe();MUSIK.grusel(1,.6);if(z>2){await sag('???','Drei.',58,'…');if(L!=lauf)return true;if(await gefahr('gezeichnet'))return true;if(L!=lauf)return true;N.seltsam=false;ruhe();return false}
 await sag('???',zieh(z>1?ZIEL.zwei:ZIEL.eins),62,'…');if(L!=lauf)return true;if(z>1)spur('ziel',ZIEL.merk);aushangNeu();N.seltsam=false;ruhe();return false}
/* ---------- Geister, Nachsprecher, Begleiter ---------- */
async function weg_(){const k=$('#kunde');abbruch++;stimmeAus();$('#blase').hidden=true;k.className='teil';N.fig=null;$('#haende')?.classList.remove('an');N.koerper='';N.geistda=false;k.querySelector('i').innerHTML='';k.querySelector('i').dataset.w='';k.querySelector('i').dataset.n=''}
async function aufloesen(){const k=$('#kunde');N.koerper='';N.lehnt=0;figur();$('#panel').className='';$('#panel').innerHTML='<p>…</p>';$('#blase').hidden=true;MUSIK.normal(2);$('#welt').classList.add('hell');[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>piep(f,1.6,.035,'sine'),i*260));if(S.katze)katze('schaut');k.classList.add('aufloesen');await warte(ruhig?300:3000);await weg_();setTimeout(()=>$('#welt')?.classList.remove('hell'),2600)}
async function brennen(){const k=$('#kunde');N.koerper='';N.lehnt=0;figur();$('#panel').className='';$('#panel').innerHTML='<p>…</p>';MUSIK.grusel(1,.4);MUSIK.feuer();if(S.katze)katze('buckel');$('#welt').classList.add('feuer');k.insertAdjacentHTML('afterend',`<div class="teil" id="funken" aria-hidden="true">${Array.from({length:22},(_,i)=>`<i style="left:${8+i*41%84}%;animation-delay:${(i*.13)%1.6}s;--w:${(i%7-3)*9}px"></i>`).join('')}</div>`);k.classList.add('brennt');await warte(ruhig?500:3200);await weg_();$('#funken')?.remove();$('#welt').classList.remove('feuer');fleckZeigen();MUSIK.normal(7)}
async function geistEnde(f,P,gab,falsch){const L=lauf,W=seins(f.wer);
 if(gab&&falsch){N.miene='';await sag(P.name,zieh(GEISTFALSCH),P.stimme,'…');if(L!=lauf)return;await weg_();K=null;fensterZeigen();return}
 if(gab||K.totsage){S.erloest.push(f.wer);S.ziel=Math.max(0,S.ziel-1);N.miene='froh';await sag(P.name,K.totsage?zieh(GEISTWORT[duzt(f.wer)?'d':'s']):GEIST[f.wer].d,P.stimme,duzt(f.wer)?'Mach’s gut':'Machen Sie es gut');if(L!=lauf)return;await aufloesen();if(L!=lauf)return;await sag('Sie',satz(zieh(GEISTFORT),W),170);spur('erloest_'+f.wer,`${P.name} stand vor mir und wusste nur noch die Uhrzeit. Danach war es warm und hell. Ich glaube, das war wirklich ${W.er}.`)}
 else{S.verbrannt.push(f.wer);N.miene='ertappt';sprich(P.name,GEIST[f.wer].v,P.stimme);await warte(ruhig?100:1500);if(L!=lauf)return;await brennen();if(L!=lauf)return;await sag('Sie',satz(zieh(GEISTBRAND),W),170);spur('brand_'+f.wer,`${P.name} ist vor meinen Augen verbrannt. ${W.er=='sie'?'Sie':'Er'} hatte nur nach ${formen(f.ding).dem} gefragt. Und wusste die Uhrzeit ganz genau.`)}
 $('#blase').hidden=true;aushangNeu();K=null;fensterZeigen()}
async function echoEnde(f,P,gab){const L=lauf;N.miene='';N.leih=f.vor;await sag(P.name,K.totsage?ECHO.tot:zieh(gab?ECHO.durch:ECHO.weg),P.stimme,'…');if(L!=lauf)return;if(gab){N.bericht.at(-1).durch=1;if(await zielSchritt())return;if(L!=lauf)return}else if(S.katze)faucht();await raus();N.leih=null;await sag('Sie',satz(zieh(ECHO.danach),{vor:namn(f.vor)}),170);$('#blase').hidden=true;MUSIK.normal(6);K=null;fensterZeigen()}
// Zu viele Fragen: Der hinter ihm nimmt ihn mit.
async function geholt(f,P){const L=lauf,W=seins(f.wer);abbruch++;stimmeAus();$('#nah').hidden=true;$('#buehne').classList.remove('nah');$('#panel').className='';$('#panel').innerHTML='<p>…</p>';$('#blase').hidden=true;N.miene='ertappt';ruhe();grummel();const d=$('#dunkel');d.textContent='';for(const v of[.8,.2,1]){d.style.opacity=v;await warte(260)}await weg_();if($('#begleiter'))$('#begleiter').className='teil b0';await warte(ruhig?100:1400);d.style.opacity='';if(L!=lauf)return;
 await sag('Sie',satz(zieh(BEGLEITERNIMMT),W),170);verschwinden(f.wer,'begleiter');S.fehler++;N.bericht.push({p:f.wer,wer:P.name,was:DINGE[f.ding].name,geholt:true,gut:false,den:formen(f.ding).den});$('#blase').hidden=true;MUSIK.normal(6);K=null;fensterZeigen()}
// Alles wird still und dunkel. Dann nicht mehr.
async function schreck(w){abbruch++;stimmeAus();$('#blase').hidden=true;$('#panel').innerHTML='<p>…</p>';const d=$('#dunkel'),k=$('#kunde');d.textContent='';d.style.opacity=.94;MUSIK.pegel(0);await warte(ruhig?500:1500+Math.random()*900);
 const e=document.createElement('div');e.id='schreck';e.setAttribute('aria-hidden','true');e.innerHTML=`<i>${bild(w+'_seltsam')}</i>`;document.body.append(e);MUSIK.schreck();await warte(ruhig?500:780);e.remove();d.style.opacity=1;
 k.className='teil';N.fig=null;$('#haende')?.classList.remove('an');N.koerper='';k.querySelector('i').innerHTML='';k.querySelector('i').dataset.w='';await warte(1100);d.style.opacity='';MUSIK.pegel(laut_());await warte(500)}
/* Blick in die Schublade und auf das einzelne Stück, alles in der Szene */
const truheAuf=()=>{piep(200,.2);K.sicht='truhe';K.fragenauf=false;$('#buch')?.remove();sicht()},truheZu=()=>{piep(160,.2);K.sicht='raum';K.halt=null;K.fragenauf=false;sicht()},
 scheinAuf=()=>{MUSIK.klopf(.1);piep(240,.08);K.sicht='schein';K.fragenauf=false;$('#buch')?.remove();sicht()},scheinZu=()=>{MUSIK.klopf(.08);K.sicht=K.halt?K.halt.t&&!K.halt.makel?'dose':'ding':'raum';K.fragenauf=false;sicht()};
const regalPlatz=()=>{const b=new Set(N.kiste.map(s=>s.platz));return PLAETZE[[7,6,5,4,3,2,1,0].find(i=>!b.has(i))??7]};
function sicht(){
 if(K.sicht=='truhe'&&N.rumpelt&&K.phase=='verhoer'&&!K.fertig&&zugriff()){K.sicht='raum';return gefahr('truhe')}
 const n=$('#nah'),b=$('#buehne'),v=K.sicht;b.classList.toggle('nah',v!='raum');n.hidden=v=='raum';if(n.dataset.v!=v){n.dataset.v=v;n.classList.remove('neu');void n.offsetWidth;n.classList.add('neu')}if(v=='raum'){n.innerHTML='';return panel()}
 const s=v=='ding'?K.halt:null,d=s&&DINGE[s.ding];
 n.innerHTML=`<div class="rechts">${v=='schein'?R.scheinSicht():v=='truhe'?`<div id="kiste"><div class="bg">${bild('truhe_innen')}</div>${N.kiste.map(x=>`<button data-s="${x.id}" aria-label="${DINGE[x.ding].name}" style="left:${x.pos[0]}%;top:${x.pos[1]}%;rotate:${x.pos[2]}deg">${dingBild(x.ding,x.farbe)}</button>`).join('')}${S.regal&&S.regal.n<S.n?`<button id="b-regal" aria-label="Etwas, das nicht hierher gehört" style="left:${regalPlatz()[0]}%;top:${regalPlatz()[1]}%;rotate:${regalPlatz()[2]}deg"><img src="${datei(`regal_${S.regal.ding}`)}" alt="" draggable="false"></button>`:''}${S.n>=2?`<button id="b-dose" aria-label="Blechdose mit Kleinkram">${bild('dose')}<b>${S.dose.length}</b></button>`:''}</div>`
 :v=='dose'?`<div id="dose"><div class="bg">${bild('dose_innen')}</div><button id="b-zurueck">Dose schließen</button><div class="dinger">${S.dose.map(t=>`<button data-t="${t.id}" class="${K.halt?.t==t?'an':''}"><i>${kramBild(t)}</i>${gross(nennen(t))}<small>aus: ${t.aus}</small>${t.wo?`<small>${t.wo.ort}, ${t.wo.tag}, ${uz(t.wo.std)}</small>`:''}${WERT[t.art]?`<small>ca. ${WERT[t.art]} Euro</small>`:''}</button>`).join('')||(S.kreuz?.n?'':'<p>Noch leer. Hier landet, was in anderen Fundstücken nichts zu suchen hat.</p>')}${S.kreuz?.n?`<button id="b-kreuz" class="${S.kreuz.an?'an':''}"><i>${KREUZBILD}</i>Kreuz an einer Kette<small>${S.kreuz.an?'Sie tragen es um den Hals':'liegt in der Dose'}</small></button>`:''}</div>${K.halt?.t?doseAblage(K.halt.t):''}</div>`
 :`<div id="objekt"><div class="schild">Gefunden ${s.ort}<br>${s.tag}, ${uz(s.std)}</div><button id="b-zurueck">Zurücklegen</button><div id="sache"><div>${dingBild(s.ding,s.farbe)}</div><div class="m">${makelSvg(s)}</div></div><div id="fund"><span>${K.fund||(S.lampe?'Makel antippen':'Es ist dunkel. Leuchten Sie mit Finger oder Maus.')}</span>${s.ding==K.ding&&K.fundnr!=null&&s.mark.includes(K.fundnr)&&!K.gestellt.includes((s.doppel?'v':'m')+K.fundnr)&&uebrig()>0&&K.fund?`<button id="b-woher" data-woher="${(s.doppel?'v':'m')+K.fundnr}">Danach fragen</button>`:''}</div><button id="b-tat">${d.tat}</button></div>`}</div>`;figur();
 n.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{K.halt=N.kiste.find(s=>s.id==x.dataset.s);K.fund='';K.fundnr=null;K.sicht='ding';if(DINGE[K.halt.ding].makaber){spur('saege','In der Schublade lag eine Knochensäge mit dunklen Flecken.');MUSIK.grusel(.35,2);setTimeout(()=>MUSIK.normal(5),2600)}piep(500);sicht();inHand()});
 if($('#b-regal'))$('#b-regal').onclick=()=>{const R=REGALDINGE[S.regal.ding];S.regal=null;regalZeigen();MUSIK.grusel(.3,2);setTimeout(()=>MUSIK.normal(5),2600);K.meldung=R.da;sicht()};
 if($('#b-dose'))$('#b-dose').onclick=()=>{K.halt=null;K.sicht='dose';piep(260,.2);sicht()};
 if(v=='dose'){if($('#b-kreuz'))$('#b-kreuz').onclick=()=>{S.kreuz.an=!S.kreuz.an;piep(S.kreuz.an?784:392,.4,.05,'sine');K.halt=null;K.meldung=KREUZTEXT[S.kreuz.an?'an':'ab'];sicht();stand()};$('#b-zurueck').onclick=()=>{K.halt=null;K.sicht='truhe';piep(300);sicht()};n.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{const t=S.dose.find(t=>t.id==x.dataset.t);K.halt=GROSS[t.art]?ganz(t):{t,ding:'k_'+t.art,mark:[]};K.fund='';K.fundnr=null;piep(500);sicht()});if($('#b-naeher'))$('#b-naeher').onclick=()=>{K.sicht='ding';piep(500);sicht()};
  n.querySelectorAll('[data-in]').forEach(b=>b.onclick=()=>{einlegen(K.halt.t,N.kiste.find(s=>s.id==b.dataset.in));K.halt=null;sicht()})}
 if(v=='ding'){
  $('#b-zurueck').onclick=e=>{e.stopPropagation();const t=s.t,x=t&&traeger(t);K.fund='';K.fundnr=null;piep(300);if(x){K.halt=x;sicht();innenZeigen(x);return panel()}K.halt=null;K.sicht=t?'dose':'truhe';sicht()};
  $('#b-tat').onclick=e=>{e.stopPropagation();if(s.ding==K.ding)K.gesehen=true;if(s.drin?.some(t=>t.art=='glocke'))[0,120,240].forEach(t=>setTimeout(()=>piep(1900,.25,.05,'sine'),t));else piep(500);innenZeigen(s);panel()};
  if($('#b-woher'))$('#b-woher').onclick=e=>{e.stopPropagation();const k=$('#b-woher').dataset.woher;$('#b-woher').remove();frage(k)};
  $('#objekt').onclick=e=>{const r=$('#sache').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100,i=s.makel.findIndex((m,i)=>!s.mark.includes(i)&&Math.hypot(m.x-x,m.y-y)<12);
   if(i<0){const a=s.makel.findIndex((m,i)=>s.mark.includes(i)&&Math.hypot(m.x-x,m.y-y)<13);if(a>=0){K.fund=s.makel[a].obs;K.fundnr=a;sicht()}else $('#fund span').textContent='Hier ist nichts zu sehen.';return}s.mark.push(i);K.fund=s.makel[i].obs;K.fundnr=i;piep(990,.15);sicht()}}
 if(v=='schein')R.scheinBinden();
 panel();
}
// Beim In-die-Hand-Nehmen sagt manchmal jemand etwas. Doppelgänger wissen, was man da gerade hält.
function inHand(){const f=K,s=f?.halt,H=HAND[f?.wer];if(!s||!H||f.klein||f.geist||f.echo||f.phase!='verhoer'||f.fertig)return;const richtig=s==f.stueck,F_=formen(f.ding);let t='',b='';
 if(f.monster){if(richtig&&!f.hand&&(N.handmal||0)<1&&chance(.75)){t=satz(zieh(H.m),F_);b=`„${t}“ Das kann man von der anderen Seite des Tresens gar nicht sehen.`;f.hand=1;N.handmal=1}else if(!richtig&&!f.hand2&&(N.handmal||0)<1&&chance(.35)){t=zieh(DANEBEN[duzt(f.wer)?'d':'s']);b=`Sie nahmen etwas anderes in die Hand. „${t}“ Woher wusste ${er(f.wer)} das?`;f.hand2=1;N.handmal=1}}
 else if(!f.hand&&chance(.42)){f.hand=1;t=satz(zieh(f.luegt?H.b:H.h),F_)}
 if(!t)return;const nr=abbruch;setTimeout(()=>{if(K!=f||f.fertig||f.phase!='verhoer'||f.halt!=s||N.spricht||abbruch!=nr){f.hand=0;return}
  if(b){f.beleg.push(['hand',b]);f.gestellt.push('hand')}f.log.push([richtig?`Mit ${F_.dem} in der Hand`:'Mit etwas anderem in der Hand',t]);sprich(PERSONEN[f.wer].name,t,PERSONEN[f.wer].stimme);panel()},2400)}
// Kleinkram wandert zwischen Fundstück und Blechdose hin und her.
function einlegen(t,s){S.dose=S.dose.filter(x=>x!=t);const{aus,...x}=t;s.drin.push(x);piep(520,.2)}
function herausnehmen(t,s){s.drin=s.drin.filter(x=>x!=t);S.dose.push({...t,aus:DINGE[s.ding].name,wo:t.wo||{ort:s.ort,tag:s.tag,std:s.std}});piep(420,.2);}
const platzFuer=t=>N.kiste.filter(s=>s.drin&&s.drin.length<6&&passt(s,t.art)).sort((a,b)=>(DINGE[b.ding].name==t.aus)-(DINGE[a.ding].name==t.aus));
const stueckName=s=>DINGE[s.ding].name+(N.kiste.filter(x=>x.ding==s.ding).length>1?` (${s.farbe.h})`:'');
const doseAblage=t=>{const Z=platzFuer(t);return`<div class="ablage">${GROSS[t.art]?'<button id="b-naeher">Untersuchen</button>':''}${Z.length?'<b>Einlegen in:</b>':''}${Z.map(s=>`<button data-in="${s.id}">${stueckName(s)}</button>`).join('')}</div>`};
// Innenansicht: Kleinkram lässt sich antippen, ansehen, herausnehmen und wieder einlegen.
function innenZeigen(s){$('#innen')?.remove();const rein=s.drin&&s.drin.length<6?S.dose.filter(t=>passt(s,t.art)):[];
 $('#nah .rechts').insertAdjacentHTML('beforeend',`<div id="innen"><div class="polaroid">${innenBild(s)}</div><div id="kramkarte" hidden></div>${rein.length?'<button id="b-rein">Etwas einlegen</button>':''}<button id="b-innen">Schließen</button></div>`);
 const k=$('#kramkarte'),zu=()=>{$('#innen')?.remove();panel()},neu=()=>{innenZeigen(s);panel()};$('#b-innen').onclick=zu;$('#innen').onclick=e=>{if(e.target.id=='innen')zu()};
 if($('#b-rein'))$('#b-rein').onclick=()=>{k.hidden=false;piep(600);k.innerHTML=`<div><b>Aus der Blechdose:</b><span class="wahl">${rein.map(t=>`<button data-r="${t.id}" aria-label="${gross(nennen(t))} einlegen">${kramBild(t)}</button>`).join('')}</span></div>`;k.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{einlegen(rein.find(t=>t.id==b.dataset.r),s);neu()})};
 $('#innen').querySelectorAll('[data-kram]').forEach(b=>b.onclick=()=>{const t=s.drin.find(t=>t.id==b.dataset.kram),W=WERT[t.art];k.hidden=false;const M=KLEIN[t.art]?.mk?KLEIN[t.art]:null;if(M){spur(t.art,M.spur);MUSIK.grusel(.55,1.2);setTimeout(()=>MUSIK.normal(6),3200);piep(90,.8,.08,'sawtooth')}else piep(600);
  k.innerHTML=`<i>${kramBild(t)}</i><div><b>${gross(nennen(t))}${S.n>=2?`<small>${W?`Schätzwert: ca. ${W} Euro`:'Wertlos'}</small>`:''}</b>${M?`<p>${M.fund}</p>`:''}<span>${GROSS[t.art]?'<button id="b-naeher">Untersuchen</button>':''}${S.n>=2?'<button id="b-raus">In die Dose</button>':''}<button id="b-drin">Lassen</button></span></div>`;
  $('#b-drin').onclick=()=>k.hidden=true;if($('#b-naeher'))$('#b-naeher').onclick=()=>{K.halt=ganz(t,s);K.fund='';K.fundnr=null;K.sicht='ding';piep(500);sicht()};if($('#b-raus'))$('#b-raus').onclick=()=>{herausnehmen(t,s);neu()}})}
const makelSvg=s=>svg(100,100,s.makel.map((m,i)=>`<g transform="translate(${m.x} ${m.y}) scale(${m.auff?1:.62})" opacity="${m.auff||S.perks.includes('lupe')||s.mark.includes(i)?1:.55}">${MAKEL[m.art](m.fb)}</g>${s.mark.includes(i)?c(m.x,m.y,12,'none','stroke="#e2483d" stroke-width="2"'):''}`).join(''));
function hinweis(t){K.meldung=t;panel()}
function tipp(){
 if(K.meldung)return K.meldung;
 const h=K.halt;
 if(K.klein&&(S.kleintipp??=S.n)==S.n&&!(h?.t))return K.sicht=='raum'?(K.voll?'Nicht in der Schublade zu sehen? Vielleicht steckt es in einer Tasche, einem Koffer oder in der Blechdose.':'So etwas Kleines steckt meistens in einem anderen Fundstück oder in der Blechdose.'):K.sicht=='dose'?'Tippen Sie das passende Teil an, dann hängt es als Foto am Abholschein.':K.voll?'Antippen, dann „Untersuchen“. Danach geht es wie immer weiter.':'Schauen Sie in die Behälter. Was Sie finden, legen Sie in die Blechdose. Von dort geht es an den Kunden.';
 if(S.n>1||K.nr>0)return S.n==2&&K.nr==0&&K.sicht=='truhe'?'Manchmal liegt etwas doppelt in der Schublade. Vergleichen Sie Farbe, Zettel und Makel.':'';
 if(K.sicht=='raum'&&!K.gesehen)return'Heidi: Ziehen Sie unten die Schublade „Fundsachen“ auf.';
 if(K.sicht=='schein'&&!h)return'Heidi: Auf den Schein gehört noch das Foto. Holen Sie erst das Stück aus der Schublade.';
 if(K.sicht=='truhe')return`Heidi: Gesucht wird: ${DINGE[K.ding].name}. Tippen Sie das Stück an.`;
 if(h&&h.ding!=K.ding)return'Heidi: Das ist etwas anderes. Legen Sie es wieder zurück.';
 if(!K.gesehen)return'Heidi: Auf dem Zettel steht, wo und wann es gefunden wurde. Schauen Sie dann mit dem gelben Knopf hinein.';
 if(h&&!h.mark.length)return'Heidi: Sehen Sie etwas Kaputtes oder Auffälliges? Tippen Sie direkt darauf.';
 if(K.gestellt.filter(k=>k!='hand').length<3)return'Heidi: Jetzt fragen! Tippen Sie unten auf die Sprechblase. Am meisten verraten Aussehen, Inhalt und Makel.';
 return K.sicht=='schein'?'Heidi: Lesen Sie noch einmal durch, was gesagt wurde. Dann der Stempel.':'Heidi: Passen die Antworten? Dann das Stempelfach auf: Genehmigt. Zwei klare Fehler? Abgelehnt. Und wenn die Beschreibung zu nichts passt: Nicht da.';
}
function fragen(){const duz=duzt(K.wer),F=formen(K.ding),d=DINGE[K.ding],h=K.halt&&K.halt.ding==K.ding?K.halt:null,l=[['look',`Wie sieht ${F.er} aus?`]];if(!d.klein)l.push(['makel','Gibt es irgendwelche Makel?']);
 if((K.gesehen||BEHAELTER[K.ding])&&!d.klein)l.push(['spezial',duz&&K.ding=='buch'?'Was benutzt du als Lesezeichen?':INHALTFRAGE[K.ding]]);l.push(['ort',`Wo ${duz?'hast du':'haben Sie'} ${F.ihn} verloren?`],['zeit','Wann war das?']);if(S.n>=3)l.push(['plausch',K.pl]);if(K.fo)l.push(['ohne',K.fo]);if(seherin()&&K.gestellt.includes('plausch'))l.push(...SEHERIN.fragen);
 if(K.wieder)l.push(['beweis',duz?'Hast du einen Beweis?':'Haben Sie einen Beweis?']);if(h)h.mark.forEach(i=>l.push([(h.doppel?'v':'m')+i,`${h.makel[i].obs} Woher kommt das?`]));
 if(N.kamera&&!K.gefilmt)l.push(['x_kam','Kamera ansehen']);if(N.kaffee&&!winzig(K))l.push(['x_kaffee','Kaffee anbieten']);if(N.spiegel)l.push(['x_spiegel','In den Spiegel schauen']);if(N.brandt)l.push(['x_brandt','Kommissarin Brandt anrufen']);if(N.vogtfrage)l.push(['x_vogt','Vogt fragen']);
 // Jede Frage behält ihren Platz. Neue kommen hinten dran, gestellte werden nur abgehakt.
 K.plaetze??=[];for(const x of l)if(!K.plaetze.some(y=>y[0]==x[0]))K.plaetze.push(x);return K.plaetze}
function beweisfoto(){const d=DINGE[K.ding],m=d.makel[0];$('#beweis')?.remove();haupt.insertAdjacentHTML('beforeend',`<div id="beweis" role="button" tabindex="0" aria-label="Foto schließen"><div><i>${bild(K.wer+'_froh')}</i><b>${dingBild(K.ding,K.farbe)}<span>${makelSvg({makel:[m],mark:[]})}</span></b></div></div>`);$('#beweis').onclick=()=>$('#beweis').remove()}
// Madame Rosalba konnte zu Lebzeiten nur raten. Ihr Geist sieht wirklich, was kommt. Die Fragen danach kosten nichts.
const seherin=()=>!!K?.geist&&K.wer=='rosalba',frei_=k=>/^w\d/.test(k);
function sehen(k){const l=N.cases.slice(N.i+1).filter(f=>!f.klein),nm=a=>a.map(f=>namn(f.wer)),und=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' und '+a.at(-1),X=SEHERIN;
 const fest=S.n==9&&N.i<=1&&N.cases.length>2?X.unsichtbar:S.n==17&&N.i<=1&&N.cases.length>2?X.zwei:S.n==10?X.spiegel:S.n==20&&R.vogtErsetzt()?X.vogt:'';
 const boese=nm(l.filter(f=>!f.geist&&(f.monster||f.echo))),geist=nm(l.filter(f=>f.geist)),luege=nm(l.filter(f=>f.luegt&&!f.monster&&!f.echo));
 if(k=='plausch')return boese.length||geist.length||fest?X.nein:X.ja;
 if(k=='w1')return[boese.length?satz(X.boese[+(boese.length>1)],{x:und(boese)}):'',geist.length?satz(X.geist,{x:und(geist)}):'',fest].filter(Boolean).join(' ')||X.keiner;
 if(k=='w2')return luege.length?satz(X.luege,{x:und(luege)}):X.ehrlich;
 if(k=='w3'){if(S.jagd?.n==S.n&&lebt(S.jagd.w))return satz(X.naechster,{n:PERSONEN[S.jagd.w].name,ihm:ihm(S.jagd.w)});if(!S.prophezeit){const m=mische(STAMM.filter(w=>gefaehrdet(w)&&!offenes().includes(w)&&(S.kartei[w]?.besuche||!AB[w])));S.prophezeit=m[0]||''}return S.prophezeit?satz(X.naechster,{n:PERSONEN[S.prophezeit].name,ihm:ihm(S.prophezeit)}):X.niemand}
 return S.ziel>1?X.ich[0]:S.durch>2?X.ich[1]:satz(X.ich[2],{x:NAECHTE-S.n>1?`noch ${NAECHTE-S.n} Nächte`:NAECHTE-S.n?'noch eine Nacht':'heute zum letzten Mal'})}
function antwort(k){if(seherin()&&(k=='plausch'||frei_(k)))return[sehen(k),0];const T=TEXTE[K.echo&&K.vor||K.wer];
 if(k=='beweis')return K.luegt?[zieh(T.ohne),1]:[zieh(T.beweis),0]; // [Text, gelogen]
 if(k[0]=='v')return K.luegt?[zieh(T.alt),1]:[satz(zieh(T.nicht),formen(K.ding)),0];
 return[K.A[k],K.lug?.[k]]}
// Alles, was man selbst am Stück entdeckt hat, bleibt nachlesbar.
function notizen(){const da=[...N.kiste,...(K.voll?[K.stueck]:[])].filter(s=>s.ding==K.ding&&(s.mark.length||K.gesehen));if(!da.length)return'';
 return`<div><b>Selbst entdeckt</b>${da.map(s=>`<div class="notiz fundnotiz">${K.gesehen?`<i class="klein">${innenBild(s)}</i>`:''}<div>${da.length>1?`<b>${gross(s.farbe.h)}</b>`:''}${s.mark.map(i=>s.makel[i].obs).join('<br>')||'Noch keine Makel gefunden.'}</div></div>`).join('')}</div>`}
// Alles liegt auf dem Tresen: links Notizblock, Fragen und Schublade, rechts die Entscheidung. Jeder Knopf behält seinen Platz.
const TOTWORT=()=>S.n>6&&S.metzgertot||S.tote.some(gefunden); // erst wenn ein Todesfall bekannt ist, dann aber bei jedem
const hoch=()=>innerHeight>=innerWidth;
addEventListener('resize',()=>{if(K&&K.phase=='verhoer'&&!K.fertig&&$('#panel.verhoer'))panel()});
function panel(){
 if(!K||K.phase!='verhoer'||K.fertig)return;const u=uebrig(),T=tipp(),h=K.halt,y=$('#panel .p-fragen')?.scrollTop||0,nah=K.sicht!='raum',lade=nah&&K.sicht!='schein',offen=hoch()&&!nah||!!K.fragenauf;K.frei??=performance.now()+350;
 const extra=k=>k[0]=='x'&&!{x_kam:N.kamera&&!K.gefilmt,x_kaffee:N.kaffee,x_spiegel:N.spiegel,x_brandt:N.brandt,x_vogt:N.vogtfrage}[k],knopf=([k,q])=>K.gestellt.includes(k)?`<button class="ab" data-w="${k}" aria-label="Schon gefragt: ${q}">${q}</button>`:k[0]=='x'?`<button id="b-${k.slice(2)}" class="neu" ${extra(k)?'disabled':''}>${q}</button>`:`<button data-q="${k}" class="${/^(m\d|v|w\d)/.test(k)?'neu':''}" ${u<1&&!frei_(k)?'disabled':''}>${q}</button>`;
 const F=fragen(),neu=(K.gezeigt||0)<F.length&&!!K.gezeigt,taste=(id,bild_,text,kl='',an='')=>`<button id="${id}" class="taste ${kl}" ${an}><i>${knopfBild(bild_)}</i><span>${text}</span></button>`;
 $('#panel').className=`verhoer${offen?' offen':''}${nah?' beitruhe':''}`;
 $('#panel').innerHTML=`<div class="p-gesucht"><span>Gesucht:</span><strong>${DINGE[K.ding].name}</strong></div>
 ${T?`<p id="tipp">${T}</p>`:''}
 <div class="p-fragen" ${offen?'':'hidden'}><div class="liste fragen">${F.map(knopf).join('')}</div></div>
 <div class="p-dock">
  <div class="mittel">${taste('b-buch','block','Notizen','frei'+($('#buch')?' an':''))}${taste('b-fragen','fragen',`Fragen<small class="pips" aria-label="Noch ${u}">${Array.from({length:maxFragen()},(_,i)=>`<u class="${i<u?'':'weg'}"></u>`).join('')}</small>`,`${offen?'an':''} ${neu&&!offen?'neues':''}`)}</div>
  <div class="ende"><button id="b-truhe" class="fach ${lade?'an':''} ${N.rumpelt?'rumpelt':''} ${S.n>=9?'blutig':''}"><span>${lade?'Zuschieben':'Fundsachen'}</span></button><button id="b-stempel" class="fach klein_ ${K.sicht=='schein'?'an':''}"><span>${K.sicht=='schein'?'Zu':'Stempel'}</span></button></div></div>
 ${N.gast?`<button id="b-laden" class="alarm">Fenster zu!</button>`:''}${N.zug?`<button id="b-tuer" class="alarm tuerzu">Tür zu!</button>`:''}`;if($('#b-tuer'))$('#b-tuer').onclick=()=>{if(K.sicht!='raum'){K.sicht='raum';K.halt=null;sicht()}R.tuerZu();panel()};
 const m=$('#panel .p-fragen');m.scrollTop=y;
 // Kam gerade eine neue Frage dazu, soll man sie auch sehen.
 if((K.gezeigt||0)<F.length&&(offen||!K.gezeigt)){if(K.gezeigt)m.scrollTop=9999;K.gezeigt=F.length}
 $('#b-fragen').onclick=()=>{piep(560,.05);if(hoch()&&!nah)return;K.fragenauf=!K.fragenauf;panel()};
 $('#b-truhe').onclick=()=>{if(K.gestempelt)return;lade?truheZu():K.halt?scheinZu():truheAuf()};$('#b-stempel').onclick=()=>{if(K.gestempelt)return;K.sicht=='schein'?scheinZu():scheinAuf()};
 if(K.sicht=='schein'&&!K.gestempelt)R.scheinNeu();else R.tresenSchein();
 $('#b-buch').onclick=()=>{$('#buch')?$('#buch').remove():notizblock();panel()};
 if($('#buch'))notizblock();
 $('#panel').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const P=PERSONEN[K.wer];sprich(P.name,K.antw[b.dataset.w],P.stimme)});
 K.meldung='';
 $('#panel').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>frage(b.dataset.q));
 if($('#b-laden'))$('#b-laden').onclick=()=>{if(K.sicht!='raum'){K.sicht='raum';K.halt=null;sicht()}ladenZu();panel()};
 if($('#b-spiegel'))$('#b-spiegel').onclick=spiegelblick;if($('#b-vogt'))$('#b-vogt').onclick=R.vogtFrage;
 if($('#b-brandt'))$('#b-brandt').onclick=()=>{N.brandt=false;[0,120,600,720].forEach(t=>setTimeout(()=>piep(440,.1,.04),t));const w=K.wer,a=satz(zieh(BRANDT[K.geist&&S.n>11?'geist':!K.monster&&!K.geist&&!K.echo?'echt':gefunden(w)?'tot':'weg']),seins(w));K.log.push(['Anruf bei Kommissarin Brandt',a]);hinweis(a)};
 if($('#b-kaffee'))$('#b-kaffee').onclick=()=>{N.kaffee=false;K.mehr=3;MUSIK.klick();const a=satz(zieh(KAFFEE[K.monster?'m':K.geist?'g':K.echo?'e':'mensch']),seins(K.wer));K.log.push(['Kaffee',a]);hinweis(a)};
 if($('#b-kam'))$('#b-kam').onclick=()=>{N.kamera--;K.gefilmt=true;const n=PERSONEN[K.wer].name,a=K.geist?'Auf dem Video geht die Tür auf und wieder zu. Zu sehen ist niemand.':K.band?`${n} ist am Fundort zu sehen. Das heißt nur: war dort.`:`${n} ist nicht zu sehen. War also nie dort.`;K.log.push(['Überwachungskamera',a]);hinweis(a)};
}
// Das Notizbuch zeigt die Kundenkartei am Tresen, die Person vor einem zuerst.
const karte=w=>{const k=S.kartei[w],I=KARTEI[w];return`<div class="karte">${kopfbild(w)}<div><b>${PERSONEN[w].name}</b><small>${I.seit}</small><p>${I.text}</p><p><b>Merkmal:</b> ${I.eigen}</p><small>${k.besuche} ${k.besuche==1?'Besuch':'Besuche'}, zuletzt in Nacht ${k.zuletzt||1}</small>${k.luege?`<p class="warnung">Hat schon ${k.luege==1?'einmal':k.luege+'-mal'} geschwindelt.</p>`:''}${gefunden(w)?`<p class="warnung">Ist tot.</p>`:''}${S.verreist.includes(w)?'<p class="warnung">Verreist. Wer jetzt so aussieht, hat das Gesicht nur gestohlen.</p>':''}${k.doppel?`<p class="warnung">Achtung: ${k.doppel==1?'Einmal':k.doppel+'-mal'} stand hier schon jemand anderes mit diesem Gesicht.</p>`:''}</div></div>`};
let blatt='gesagt';
function notizblock(){const alt=$('#buch .blatt'),y=alt?.scrollTop||0,gleich=alt?.dataset.b,kartei=S.perks.includes('notizbuch'),B=[['gesagt','Gesagt'],['regeln','Regeln'],...(kartei?[['kunden','Kunden']]:[])];if(!B.some(b=>b[0]==blatt))blatt='gesagt';if(!alt)piep(420,.15);$('#buch')?.remove();
 const da=[K.wer,...Object.keys(PERSONEN).filter(w=>w!=K.wer&&S.kartei[w])];
 haupt.insertAdjacentHTML('beforeend',`<div id="buch" class="${alt?'':'neu'}" role="dialog" aria-label="Notizblock"><div class="ringe" aria-hidden="true">${'<i></i>'.repeat(9)}</div><div class="lasche">${B.map(([k,t])=>`<button data-blatt="${k}" aria-pressed="${k==blatt}">${t}</button>`).join('')}<button id="b-buchzu" aria-label="Notizblock weglegen">×</button></div><div class="blatt" data-b="${blatt}">${blatt=='gesagt'?(K.log.length?[...K.log].reverse().map(([q,a])=>`<div class="notiz"><b>${q}</b>${a}</div>`).join(''):'<p>Noch nichts. Hier schreiben Sie mit, was gesagt wurde.</p>')+notizen():blatt=='regeln'?`<h3>Heidis Regeln</h3><ul>${[...REGELN,...(S.n>=12?VOGTREGELN:[])].map(r=>`<li>${r}</li>`).join('')}</ul>`:da.map(karte).join('')}</div></div>`);
 if(gleich==blatt)$('#buch .blatt').scrollTop=y;$('#b-buchzu').onclick=()=>{$('#buch')?.remove();panel()};$('#buch').querySelectorAll('[data-blatt]').forEach(b=>b.onclick=()=>{blatt=b.dataset.blatt;piep(560,.05);notizblock()})}
// Einmal pro Nacht: Im Spiegel sieht man, wer wirklich vor einem steht.
function spiegelblick(){N.spiegel=false;const w=K.wer,m=K.monster||K.echo,g=K.geist;piep(1568,.6,.04,'sine');if(m)MUSIK.grusel(.8,1.5);haupt.insertAdjacentHTML('beforeend',`<div id="spiegel" role="button" tabindex="0" aria-label="Spiegel weglegen"><div class="glas"><i>${g?'':echt(w)?`<img src="${pfad(w,m?'seltsam':'steht',ohneWas(w))}" alt="">`:bild(w+(m?'_seltsam':'_steht'))}</i></div></div>`);$('#spiegel').onclick=()=>{$('#spiegel')?.remove();if(m)MUSIK.normal(4)};K.log.push(['Handspiegel',g?'Im Spiegel ist niemand. Nur der leere Laden.':m?`Das Spiegelbild von ${namn(w)} lächelt. ${PERSONEN[w].name} lächelt nicht.`:'Ein ganz normales Spiegelbild.']);if(m)S.wissen=true;panel()}
function frage(k){if(K.gestempelt)return;const q=fragen().find(x=>x[0]==k);if(!q||K.gestellt.includes(k)||uebrig()<1&&!frei_(k))return;K.antw??={};const P=PERSONEN[K.wer];let[a,lug]=antwort(k);K.gestellt.push(k);
 const x=S.n<3?.8:.55,W=WESEN[K.wer]||{grund:'',w:0,doppel:''};
 N.miene=K.monster?(W.doppel&&chance(.45)?W.doppel:chance(.3)?'froh':''):lug&&chance(x)&&W.grund!='nervoes'?(/^(m|v)\d/.test(k)?'ertappt':'nervoes'):chance(W.w)?W.grund:K.wer!='albrecht'&&!lug&&!K.luegt&&chance(S.n==1?.06:S.n>8?.36:.16)?'nervoes':chance(.3)?'froh':'';
 K.log.push([q[1],a]);K.antw[k]=a;
 if(k=='beweis'&&!K.luegt)beweisfoto();
 sprich(P.name,a,P.stimme,/^(ort|zeit)$/.test(k)&&chance(.6)?'denkt':/^m1|^v/.test(k)||(k=='m2'&&!K.luegt)?'zuckt':'');
 if(S.katze&&!K.belauscht&&K.gestellt.length==2&&!K.geist&&!K.begleiter&&(K.monster||K.echo?chance(.75):chance(.05)))setTimeout(()=>{if(K&&!K.fertig)faucht()},900);if(S.katze&&K.geist&&K.gestellt.length==2)setTimeout(()=>{if(K?.geist&&!K.fertig){MUSIK.schnurren();hinweis('Krümel schnurrt. Bei Fremden macht er das sonst nie.')}},900);
 anomalieSchritt();if(gastSchritt()){panel();return gefahr('fenster')}if(R.kaltSchritt()){panel();K.gestellt.length=Math.min(K.gestellt.length,99);return gefahr('kalt')}truheSchritt();R.zugSchritt();if(K?.begleiter)begleiterSchritt();panel()}

/* ---------- Zugang für die Bausteine (heim.js, jagd.js, finale.js, keller2.js) ---------- */
const R={himmel,TOTWORT,musikGrund,mailGelesen:f=>{const i=postfach().findIndex(f);return S.gelesen.includes(S.n+'-'+i)},$,haupt,ruhig,warte,wuerfel,chance,mische,zieh,satz,gross,bild,piep,grummel,sag,wahl,redet,fragt,sprich,kommt,rein,raus,figur,ruhe,hinweis,stand,sichern,spur,namn,er,Er,ihm,weibl,duzt,seins,kopfbild,STAMM,lebt,gesichter,haelt,gefaehrdet,verschwinden,offenes,personLaden,buehne,schwarz,ende,gefahr,sterben,flackern,lampeZeigen,fensterZeigen,grauen,verpuffen,weg_,aufloesen,brennen,katze,faucht,chefin,wer_,zimmer,klima,formen,musikGrund,laut_,wo,aushangNeu,kunde,wechsel,erw:EREIGNIS,anomalie:ANOMALIE,
 get S(){return S},set S(x){S=x},get N(){return N},set N(x){N=x},get K(){return K},set K(x){K=x},get lauf(){return lauf},stopp(){abbruch++;stimmeAus()}};
for(const t of TEILE)t(R);

$('#b-menue').onclick=menue;
titel();
}
