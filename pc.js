// Aussehen des Computers („Closed Dows“) und alle Übergänge zwischen den Szenen. Die Bedienung des PCs steht in spiel.js.
const RUHE_=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kurz_=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- Übergänge ----------
   wechsel(art, tausch): Vorhang geht zu, tausch() baut die neue Szene, Vorhang geht auf.
   iris = Kreis schließt sich, rollade = Rollladen fällt, lider = Augen gehen zu */
const VORHANG={iris:[560,640,'<i></i>'],rollade:[760,820,`<div class="rollo">${'<b></b>'.repeat(14)}</div><i class="wer"></i>`],lider:[620,900,'<i></i><i></i>']};
let vorhangZu=null;
async function wechsel(art,tausch,x={}){if(RUHE_)return tausch();if(vorhangZu)return;
 document.querySelectorAll('.vorhang').forEach(e=>e.remove());const[zu,auf,inhalt]=VORHANG[art],v=document.createElement('div');
 v.className=`vorhang ${art} ${x.klasse||''}`;v.style.setProperty('--x',(x.x??50)+'%');v.style.setProperty('--y',(x.y??50)+'%');v.innerHTML=inhalt;document.body.append(v);vorhangZu=v;x.ton?.();
 await kurz_(zu+(x.halt||0));vorhangZu=null;try{await tausch()}finally{v.classList.add('auf');x.tonAuf?.();setTimeout(()=>v.remove(),auf)}}
const BOOTBILD=text=>`<div class="logo">${['r','g','b','y'].map((k,i)=>`<i class="${k}" style="--i:${i}"></i>`).join('')}</div><b>Closed Dows</b><small>${text} …</small><div class="balken"><i></i></div>`;
const GLAS={l:.748,t:.406,b:.077,h:.109}; // Mattscheibe im Zimmerbild
// Weiche Kurve wie cubic-bezier in CSS. fahrt ruft f(0..1) in jedem Bild auf.
const kurve=(a,b,c,d)=>t=>{let l=0,h=1,u=t;for(let i=0;i<18;i++){const x=3*(1-u)*(1-u)*u*a+3*(1-u)*u*u*c+u*u*u;if(x<t)l=u;else h=u;u=(l+h)/2}return 3*(1-u)*(1-u)*u*b+3*(1-u)*u*u*d+u*u*u};
const fahrt=(ms,k,f)=>new Promise(ok=>{let t0=0,aus=false;const ende=()=>{if(aus)return;aus=true;f(1);ok()},schritt=t=>{if(aus)return;t0||=t;const x=Math.min(1,(t-t0)/ms);if(x>=1)return ende();f(k(x));requestAnimationFrame(schritt)};requestAnimationFrame(schritt);setTimeout(ende,ms+1500)});
/* Zwischen Zimmer und Bildschirm: Der echte PC sitzt von Anfang an klein im Glas des Zimmer-Monitors und wächst mit ihm zusammen.
   Es gibt nur eine Größe s, aus der sich beides ergibt. Darum kann nichts auseinanderlaufen, und am Ende wird nichts ausgetauscht. */
function kamera(b,w,M,wurzel){const R=w.getBoundingClientRect(),F=M.getBoundingClientRect(),T=M.querySelector('#schirm').getBoundingClientRect(),B=b.getBoundingClientRect();
 const gx=R.left+R.width*(GLAS.l+GLAS.b/2),gy=R.top+R.height*(GLAS.t+GLAS.h/2),gb=R.width*GLAS.b*1.02,gh=R.height*GLAS.h*1.02,s0=gh/T.height,cx=T.left+T.width/2,cy=T.top+T.height/2;
 const zx=(gx-cx*s0)/(1-s0),zy=(gy-cy*s0)/(1-s0),seite=Math.max(0,(T.width-gb/s0)/2); // z = der Punkt, der beim Fahren stehen bleibt
 M.style.transformOrigin=b.style.transformOrigin='0 0';M.style.willChange=b.style.willChange='transform';
 return q=>{const s=s0**(1-q),k=s/s0,e=1-q,rand=Math.min(1,Math.max(0,(q-.72)/.28));
  M.style.transform=q<1?`translate(${(zx-F.left)*(1-s)}px,${(zy-F.top)*(1-s)}px) scale(${s})`:'';
  // Erst nur die Mattscheibe zeigen, das Gehäuse kommt zum Schluss dazu
  const o=1-rand;M.style.clipPath=q<1?`inset(${(T.top-F.top)*o}px ${(F.right-T.right+seite*e)*o}px ${(F.bottom-T.bottom)*o}px ${(T.left-F.left+seite*e)*o}px round ${26*o+24}px)`:'';
  b.style.transform=`translate(${(zx-B.left)*(1-k)}px,${(zy-B.top)*(1-k)}px) scale(${k})`;b.style.opacity=1-rand}}
const feststellen=(b,B,P)=>{Object.assign(b.style,{position:'absolute',margin:0,left:B.left-P.left+'px',top:B.top-P.top+'px',width:B.width+'px',height:B.height+'px',right:'auto',bottom:'auto',pointerEvents:'none',zIndex:0})};
async function inDenSchirm(dann,x={}){const b=document.querySelector('#buehne.zuhause'),w=b?.querySelector('#welt');if(RUHE_||!w)return dann();if(w.classList.contains('hinein'))return;w.classList.add('hinein');document.querySelector('#panel')?.classList.add('weg');
 const m=document.createElement('div');m.className='matt erst';w.append(m);x.ton?.roehre(true);await kurz_(430);if(!b.isConnected)return;
 const B=b.getBoundingClientRect();dann();const pc=document.querySelector('#pc'),M=pc?.querySelector('.monitor');if(!M)return;
 feststellen(b,B,pc.getBoundingClientRect());b.removeAttribute('id');pc.prepend(b);M.style.position='relative';M.style.zIndex=1;
 const stell=kamera(b,w,M);stell(0);for(let i=0;i<4;i++)setTimeout(()=>b.isConnected&&x.erst&&x.ton?.klopf(.07),240+i*150);
 await fahrt(1050,kurve(.55,0,.2,1),stell);b.remove();M.removeAttribute('style')}
// Zurück ins Zimmer: derselbe Weg rückwärts. zeigen baut das Zimmer auf.
async function ausDemSchirm(zeigen){const M=document.querySelector('#pc .monitor');if(RUHE_||!M)return zeigen();const F=M.getBoundingClientRect(),g=M.querySelector('#schirm');g.className='';g.replaceChildren();g.style.background='#07060d';zeigen();const b=document.querySelector('#buehne.zuhause'),w=b?.querySelector('#welt');if(!w)return;
 const h=document.createElement('div');h.className='pcrest';Object.assign(M.style,{position:'absolute',left:F.left+'px',top:F.top+'px',width:F.width+'px',height:F.height+'px'});h.append(M);document.body.append(h);h.style.background='rgba(61,36,32,1)';const stell=kamera(b,w,M);
 // Erst zwei Bilder lang ungezoomt hinter der Abdeckung malen lassen, sonst rechnet der Browser das Zimmer in zwölffacher Größe
 for(let i=0;i<2;i++)await new Promise(r=>{requestAnimationFrame(r);setTimeout(r,300)});
 await fahrt(820,kurve(.45,0,.2,1),q=>{stell(1-q);b.style.opacity=1;h.style.background=`rgba(61,36,32,${Math.max(0,1-q*4)})`;M.style.opacity=Math.min(1,(1-q)*6)});h.remove();for(const k of['transform','transformOrigin','willChange','opacity'])b.style[k]=''}
// Titelkarte am Anfang jeder Schicht. bereit = Versprechen, dass alle Bilder geladen sind.
const WETTERWORT={klar:'Sternklar',regen:'Es regnet',schnee:'Es schneit',nebel:'Nebel',gewitter:'Gewitter'};
async function nachtkarte(n,wetter,himmel,bereit){const k=document.createElement('div');k.className='nachtkarte';
 k.innerHTML=`<div class="weite">${himmel}</div><div class="titel"><h2 aria-label="Nacht ${n}">${[...`Nacht ${n}`].map((z,i)=>`<span style="--i:${i}">${z==' '?'&nbsp;':z}</span>`).join('')}</h2><p>22 Uhr. ${WETTERWORT[wetter]||'Sternklar'}.</p></div>`;
 document.querySelectorAll('.nachtkarte').forEach(e=>e.remove());document.body.append(k);await Promise.all([kurz_(RUHE_?700:2500),bereit]);k.classList.add('weg');setTimeout(()=>k.remove(),RUHE_?10:900)}
// Kleine Zahl, die von einem Knopf aufsteigt (gekauft, verkauft)
function aufsteigen(el,text,art=''){if(!el||RUHE_)return;const R=el.getBoundingClientRect(),e=document.createElement('b');e.className='steigt '+art;e.textContent=text;e.style.left=R.left+R.width/2+'px';e.style.top=R.top+'px';document.body.append(e);setTimeout(()=>e.remove(),1100)}

/* ---------- Hintergrundbild: das Haus mit den geschlossenen Fenstern ----------
   Jeden Abend ist es etwas später. Und jemand kommt den Weg herunter. */
const mischen=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
function TAPETE(n,spuk){const t=Math.min(1,(n-1)/15),f=(a,b)=>mischen(a,b,t),zf=k=>{const x=Math.sin(k*91.7+7)*4375.5;return x-Math.floor(x)},ns='stroke="none"';let s='';
 s+=`<defs><linearGradient id="t-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f('#1f5f78','#070a1c')}"/><stop offset=".45" stop-color="${f('#5fa79a','#142548')}"/><stop offset=".72" stop-color="${f('#f6c587','#3a4a78')}"/></linearGradient>
 <radialGradient id="t-g"><stop offset="0" stop-color="#ffdf94" stop-opacity=".75"/><stop offset="1" stop-color="#ffdf94" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="900" fill="url(#t-h)" ${ns}/>`;
 for(let k=0;k<46;k++)s+=`<circle class="stern" style="--i:${k%7}" cx="${zf(k)*1600}" cy="${zf(k+60)*360}" r="${zf(k+20)*1.8+1}" fill="#fff6d8" opacity="${(.15+t*.75)*(.5+zf(k+9)*.5)}" ${ns}/>`;
 s+=t<.35?`<g ${ns}><circle cx="1220" cy="${520+t*260}" r="150" fill="#fff0bd" opacity=".25"/><circle cx="1220" cy="${520+t*260}" r="74" fill="#ffe8a6"/></g>`:`<g ${ns}><circle cx="1210" cy="170" r="98" fill="#fff3c4" opacity=".12"/><circle cx="1210" cy="170" r="56" fill="#fdf0c6"/><circle cx="1228" cy="186" r="9" fill="#e3d49c"/><circle cx="1192" cy="150" r="6" fill="#e3d49c"/></g>`;
 const wolke=(x,y,g,k)=>`<g class="wolke" style="--d:${k}s" ${ns}><path transform="translate(${x} ${y}) scale(${g})" d="M0 40Q-34 40-34 18T0-2Q8-34 44-30T84-6Q122-14 126 16T96 40Z" fill="${f('#fff1d6','#44527e')}" opacity="${.75-t*.4}"/></g>`;
 s+=wolke(300,190,1.7,90)+wolke(840,120,1.1,130)+wolke(1330,330,1.4,110);
 // Hügel
 s+=`<g ${ns}><path d="M0 560Q260 430 560 540T1100 510T1600 560V900H0Z" fill="${f('#5b9a86','#22315a')}"/><path d="M0 650Q340 520 700 610T1300 590T1600 640V900H0Z" fill="${f('#3f7f63','#182347')}"/><path d="M0 760Q420 610 860 690T1600 720V900H0Z" fill="${f('#2f6a4d','#111a35')}"/>
 <path d="M560 548Q610 590 580 630T700 690Q800 716 770 770T640 900H900Q930 800 860 748T690 660Q610 630 640 596T572 546Z" fill="${f('#e3c489','#3d466c')}" opacity=".85"/></g>`;
 // Bäume
 for(const[x,y,g]of[[180,690,1.2],[300,712,.8],[1330,690,1.3],[1450,704,.9],[1100,640,.45],[1160,644,.35]])s+=`<g transform="translate(${x} ${y}) scale(${g})" ${ns}><path d="M-7 0V-44H7V0Z" fill="${f('#6b4a34','#0d1226')}"/><path d="M0-190Q58-110 34-96Q74-44 0-36Q-74-44-34-96Q-58-110 0-190Z" fill="${f('#255a42','#0c142c')}"/></g>`;
 // Das Haus: vier Fensterläden in den Farben des Logos, alle zu
 const offen=spuk&&n>=16,L=(x,y,c,i)=>{const zu=!(offen&&i==3);return`<g><rect x="${x-7}" y="${y-7}" width="74" height="74" rx="4" fill="#ffd879" ${ns} opacity="${zu?.8:.15}"/><rect x="${x}" y="${y}" width="60" height="60" rx="3" fill="${zu?c:'#07060d'}" stroke="#2b1d3a" stroke-width="4"/>${zu?[14,26,38,50].map(d=>`<path d="M${x+5} ${y+d-4}h50" stroke="#2b1d3a" stroke-width="2.5" opacity=".55"/>`).join('')+`<path d="M${x+30} ${y}v60" stroke="#2b1d3a" stroke-width="3"/>`:`<g ${ns}><circle cx="${x+22}" cy="${y+27}" r="2.6" fill="#f3ecdc"/><circle cx="${x+36}" cy="${y+27}" r="2.6" fill="#f3ecdc"/></g>`}</g>`};
 s+=`<g transform="translate(905 500)" stroke="#2b1d3a" stroke-width="4" stroke-linejoin="round"><circle cx="110" cy="130" r="230" fill="url(#t-g)" ${ns}/><path d="M176 8V-92H206V22" fill="${f('#b5563f','#5d3340')}"/><path d="M0 40V236H220V40Z" fill="${f('#f3dfb6','#7a7390')}"/><path d="M-26 48L110-66 246 48Z" fill="${f('#cc5a45','#693447')}"/>${L(24,58,'#e2483d',0)}${L(136,58,'#3f9b5c',1)}${L(24,150,'#3b82c4',2)}${L(136,150,'#ffc93c',3)}<path class="rauch" d="M191-100q-16-24 4-44t0-50" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".22"/></g>`;
 // Laterne
 s+=`<g transform="translate(560 640)" stroke="#2b1d3a" stroke-width="4" stroke-linejoin="round"><circle cx="0" cy="-108" r="120" fill="url(#t-g)" ${ns} opacity="${.35+t*.5}"/><path d="M0 90V-84" stroke-width="9"/><path d="M-16-84H16L11-124H-11Z" fill="#ffe08a"/><path d="M-18-124H18L0-142Z" fill="#2b1d3a"/></g>`;
 // Wer da kommt. Nacht 4: ein Punkt auf dem Hügel. Nacht 15: am Haus.
 if(spuk&&n>=4&&n<16){const k=Math.min(1,(n-4)/11),x=[568,592,588,640,690,742,790,808,820,836,852,868][n-4],y=[552,584,616,652,676,706,742,756,752,748,744,740][n-4];s+=`<g class="wanderer" transform="translate(${x} ${y}) scale(${(.13+k*.62).toFixed(2)})" fill="#0a0710" ${ns}><ellipse cx="0" cy="-196" rx="19" ry="25"/><path d="M-9-176H9L12-164Q38-158 40-130L46-44Q46-34 40-36L28-104 24 0H8L0-74-8 0H-24L-28-104-40-36Q-46-34-46-44L-40-130Q-38-158-12-164Z"/></g>`}
 for(let k=0;k<9;k++)s+=`<circle class="funkel" style="--i:${k}" cx="${380+zf(k+3)*860}" cy="${690+zf(k+33)*150}" r="4" fill="#ffe38a" ${ns}/>`;
 return`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`}

/* ---------- Was beim Einschalten durchläuft ---------- */
const BIOS=(n,spuk)=>['Speicher: 640 KB, reicht',spuk&&n>=5?'Fenster gezählt: 4, davon 1 offen':'Fenster gezählt: 4, alle zu','Maus: da',spuk&&n>=7?'Benutzer: 1 davor, 1 dahinter':'Benutzer: 1',spuk&&n>=12?'Letzte Anmeldung: 03:12. Das waren nicht Sie.':'Kaffee: fehlt'];
const PAPIERKORB=[['gute_vorsaetze_final_FINAL2.doc','Seite 1: Früher ins Bett gehen. Die Datei endet hier.'],['diaet.xls','Montag: Salat. Dienstag: Pizza Paolo. Mittwoch bis Sonntag: siehe Dienstag.'],['fenster_oeffnen.exe','Closed Dows hat dieses Programm blockiert. Es ist besser so.']];
const PAPIERKORB_SPUK=['foto_von_dir_schlafend_01 bis _214','214 Dateien. Eine für jede Nacht, die Sie hier wohnen.'];

/* ---------- Bilder für den Dienstbedarf ---------- */
const WARENBILD={
 lupe:c(42,42,26,'#cfe6f2')+c(42,42,26,'none','stroke-width="6"')+p('M62 62L84 86','none','stroke-width="11"')+p('M30 34Q36 26 46 28','none','stroke="#fff" stroke-width="5"'),
 tee:p('M20 40H72V66Q72 84 54 84H38Q20 84 20 66Z','#fff6de')+p('M72 48Q90 46 88 60T70 68')+p('M24 46H68V52H24Z','#a8743c','stroke="none"')+p('M36 30Q30 22 37 15M50 30Q44 22 51 15','none','stroke="#8fa3a0" stroke-width="4"')+r(52,56,12,15,'#8fdc9f',2),
 kamera:p('M14 34L70 22 80 52 24 64Z','#cfd5e0')+c(74,38,8,'#2b1d3a')+c(26,45,4,'#e2483d')+p('M44 60V78H24M24 68V90','none','stroke-width="6"'),
 salz:p('M26 30Q14 88 22 90H78Q86 88 74 30Z','#efe3c4')+p('M26 30Q50 18 74 30 50 42 26 30Z','#fff')+r(32,50,36,20,'#3b82c4',3)+p('M38 60H62','none','stroke="#fff"'),
 schild:p('M50 12V30','none','stroke-width="4"')+c(50,12,5,'#ffc93c')+p('M26 32L50 16 74 32','none')+r(12,32,76,46,'#3b6b55',6)+p('M24 46H76M24 56H64M24 66H70','none','stroke="#fff6de" stroke-width="5"'),
 spiegel:c(50,36,27,'#e0b056')+c(50,36,20,'#bfe0ea')+p('M40 32Q44 22 54 22','none','stroke="#fff" stroke-width="5"')+p('M45 62H55L58 92H42Z','#e0b056'),
 riegel:r(10,38,80,24,'#a7adba',6)+r(18,44,52,12,'#e9ecf2',5)+c(64,40,7,'#ffc93c')+r(76,28,12,44,'#7f8696',3)+c(22,34,3,'#2b1d3a')+c(22,66,3,'#2b1d3a'),
 notizbuch:r(20,12,60,78,'#8c3f4e',5)+r(30,12,50,78,'#a94f5f',4)+r(42,28,28,16,'#fff6de',2)+p('M26 22H16M26 38H16M26 54H16M26 70H16','none','stroke-width="4"')+p('M62 12V34L67 28 72 34V12','#ffc93c'),
 licht:p('M30 16H70L84 48H16Z','#5f9e6e')+c(50,50,7,'#ffe38a')+p('M50 48V78','none','stroke-width="6"')+p('M30 88Q30 78 50 78T70 88Z','#c9963c')};

// Heinz schwimmt
const HEINZGLAS=`<svg viewBox="0 0 100 100" aria-hidden="true" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M24 14Q6 34 10 56 16 90 50 90T90 56Q94 34 76 14Z" fill="#d6eff6" fill-opacity=".55"/><path d="M12 38Q32 33 50 38T88 38Q96 88 50 88T12 38Z" fill="#7cc6de" fill-opacity=".72" stroke="none"/><path d="M17 74Q50 66 83 74 74 88 50 88T17 74Z" fill="#e8d09a" stroke="none"/><path d="M58 75V56H63V61H67V56H72V61H76V75Z" fill="#b7a0c9" stroke-width="2.2"/><path d="M30 76Q26 64 31 58T29 46" fill="none" stroke="#3f9b5c" stroke-width="4"/><g class="heinz"><path d="M-12 0Q0-10 13 0 0 11-12 0ZM-11 0L-22-7V8Z" fill="#ff8b3d" stroke-width="2.4"/><circle cx="6" cy="-1.500" r="1.700" fill="#2b1d3a" stroke="none"/></g><path d="M24 14H76" fill="none" stroke-width="4.500"/><path d="M20 30Q16 44 20 56" fill="none" stroke="#fff" stroke-width="3.500" opacity=".8"/></svg>`;
