/* Nur Stimmung, kein Einfluss auf das Spiel. Zwei Dinge:
   verfallEbene: Büro und Zimmer gehen von Nacht zu Nacht weiter kaputt.
   R.stille: alle halbe Minute eine Kleinigkeit, die man fast übersieht. Nichts davon verrät etwas über Kunden. */
const verfallEbene=(n,ort)=>{const heim=ort=='heim',t=[],w=(ab,s)=>{if(n>=ab)t.push(s)},stark=(ab,um=6)=>Math.min(1,.45+(n-ab)/um*.55).toFixed(2);
 // Spinnwebe in einer Ecke. sx und sy sagen, in welche Richtung sie sich spannt.
 const netz=(x,y,g,sx=1,sy=1,o=.5)=>{let s='';const W=[4,24,45,66,86].map(a=>a*Math.PI/180);for(const a of W)s+=`M0 0L${(Math.cos(a)*g*sx).toFixed(1)} ${(Math.sin(a)*g*sy).toFixed(1)}`;for(const r of[.3,.52,.74,.94])s+='M'+W.map((a,i)=>{const b=(W[i-1]+a)/2;return`${i?`Q${(Math.cos(b)*g*r*.8*sx).toFixed(1)} ${(Math.sin(b)*g*r*.8*sy).toFixed(1)} `:''}${(Math.cos(a)*g*r*sx).toFixed(1)} ${(Math.sin(a)*g*r*sy).toFixed(1)}`}).join('');return`<path d="${s}" transform="translate(${x} ${y})" fill="none" stroke="#dfe3ee" stroke-width=".32" stroke-linecap="round" opacity="${o}"/>`};
 const spinne=(x,y,l)=>`<g class="spinne"><path d="M${x} ${y}V${y+l}" stroke="#dfe3ee" stroke-width=".22" opacity=".6"/><ellipse cx="${x}" cy="${y+l+1}" rx="1" ry="1.3" fill="#120a16"/><path d="M${x-.7} ${y+l+.6}l-1.8 -1M${x-.8} ${y+l+1.2}l-2 .4M${x+.7} ${y+l+.6}l1.8 -1M${x+.8} ${y+l+1.2}l2 .4" stroke="#120a16" stroke-width=".35"/></g>`;
 const riss=(d,ab)=>`<g opacity="${stark(ab)}"><path d="${d}" transform="translate(.5 .5)" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width=".7" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#150d18" stroke-width=".75" stroke-linejoin="round" stroke-linecap="round"/></g>`;
 const fleck=(x,y,g,ab,f='#2c2413')=>`<g opacity="${(stark(ab)*.6).toFixed(2)}" transform="translate(${x} ${y}) scale(${g})" stroke-linejoin="round"><path d="M-13 -9Q-17 -3 -12 0Q-14 5 -9 6Q-8 11 -3 9Q0 14 4 9Q9 11 9 5Q15 4 12 -1Q16 -6 10 -9Q7 -14 1 -11Q-6 -15 -13 -9Z" fill="${f}" fill-opacity=".34" stroke="${f}" stroke-width=".6"/><path d="M-6 -8Q-12 -5 -8 -1Q-9 4 -3 3Q1 7 5 3Q8 -1 5 -4Q6 -9 0 -8Q-3 -11 -6 -8Z" transform="translate(3 -1)" fill="${f}" fill-opacity=".3"/><path d="M9 5Q17 8 16 13Q12 17 8 13Q5 9 9 5Z" fill="${f}" fill-opacity=".26" stroke="${f}" stroke-width=".4"/><path d="M-8 6Q-8.6 13 -8 19M-1 10Q-.4 19 -1.2 29M5 9Q5.5 13 5 17" fill="none" stroke="${f}" stroke-width=".7" stroke-linecap="round" opacity=".75"/></g>`;
 const kratzer=(x,y,l,ab)=>`<g opacity="${stark(ab)}" transform="translate(${x} ${y})">${[0,2.6,5.2,7.6].map((k,i)=>`<path d="M${k} ${i%2}Q${k-1.5} ${l*.5} ${k-3} ${l-i}" fill="none" stroke="#0f080d" stroke-width=".9" stroke-linecap="round"/><path d="M${k+.6} ${i%2}Q${k-.9} ${l*.5} ${k-2.4} ${l-i}" fill="none" stroke="#c89a68" stroke-opacity=".5" stroke-width=".3"/>`).join('')}</g>`;
 const ritz=(x,y,s,o)=>`<text x="${x}" y="${y}" font-family="Grandstander,cursive" font-size="8" fill="#120a10" opacity="${o}" transform="rotate(-5 ${x} ${y})">${s}</text>`;
 if(!heim){
  w(5,netz(196,13,17,1,1,stark(5,9)*.6));w(7,netz(293,41,15,-1,1,.42)+`<g class="uhrklein"><circle cx="229" cy="80.4" r="2.5" fill="#e9dcb4"/><path d="M229 80.400V78.500M229 80.400L230.6 80.6" class="z1" stroke="#2b1d3a" stroke-width=".5" stroke-linecap="round" fill="none"/></g>`);
  w(8,riss('M152 8L149 17L153 24L148 33L151 41L147 47M153 24L159 29L158 35',8));w(9,netz(106,10,14,1,1,.4));
  w(10,`<g opacity=".9" transform="translate(-2 20)" stroke-linejoin="round"><path d="M173 9L177 6L181 8L186 5L189 10L187 34Q184 41 180 36Q176 40 175 31L172 20Z" fill="#8b7a5c" stroke="#1d1420" stroke-width=".6"/><path d="M174.6 28Q176 40 180 36Q184 41 187.4 31L192 46L187 50L184 48L180 53L176 48L172 49Z" fill="#2c5540" stroke="#1d1420" stroke-width=".7"/><path d="M177 40L178 46M184 40L185 45" stroke="#1d3a2c" stroke-width=".5"/><path d="M177 13V25M181 11V31M185 14V27" stroke="#5e5039" stroke-width=".5"/></g>`);
  w(12,fleck(136,20,1.15,12));w(13,netz(196,66,14,1,1,.45)+spinne(262,41,7));w(14,'<circle cx="226.2" cy="52.9" r=".62" fill="#0a0508"/><circle cx="229.4" cy="52.9" r=".62" fill="#0a0508"/><path d="M226.2 53.200V56.800M229.4 53.200V55.6" stroke="#2a0a0e" stroke-width=".38" stroke-linecap="round"/>');
  w(15,riss('M188 62L181 70L184 78L176 86L178 95L171 103M176 86L168 88L163 84',15));w(16,kratzer(128,136,24,16)+kratzer(98,141,20,16));w(17,fleck(164,58,.8,17));w(18,ritz(139,98,'3:12',.5));w(20,kratzer(206,134,26,20)+netz(293,91,13,-1,1,.5)+riss('M112 70L118 78L115 88L121 97L118 108',20))
 }else{
  w(5,netz(204.5,129.4,13,1,1,.4));w(8,riss('M228 14L233 26L229 35L236 47L233 58M229 35L221 41L219 49',8));w(9,netz(93,29,13,-1,1,.42));
  w(12,fleck(78,28,1.2,12,'#40222a'));w(13,spinne(240,14,14));w(15,riss('M14 62L20 70L17 78L26 86M20 70L29 71',15));w(16,kratzer(62,92,20,16));w(18,fleck(262,40,.9,18,'#40222a'));w(19,ritz(44,104,'bald',.45));w(21,riss('M192 128L186 136L189 144L182 152',21))
 }
 return t.length?`<svg class="verfall" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">${t.join('')}</svg>`:''};
const STILLBILD={
 mensch:'<svg viewBox="0 0 60 120"><path d="M30 6Q41 6 41 19Q41 29 36 32Q52 37 53 60L55 120H5L7 60Q8 37 24 32Q19 29 19 19Q19 6 30 6Z" fill="#04030a"/></svg>',
 schirm:'<svg viewBox="0 0 60 120"><path d="M4 26Q10 2 32 3Q54 4 58 26Q50 21 44 26Q38 21 31 26Q24 21 17 26Q11 21 4 26Z" fill="#04030a"/><path d="M31 5V74" stroke="#04030a" stroke-width="2"/><path d="M26 26Q36 26 36 38Q36 46 32 49Q46 53 47 72L49 120H11L13 72Q14 53 24 49Q17 46 17 38Q17 26 26 26Z" fill="#04030a"/></svg>',
 hand:'<svg viewBox="0 0 100 160"><path d="M38 160L34 98Q20 84 12 62Q9 52 16 51Q22 51 26 62L36 76L30 20Q30 10 36 10Q42 10 43 20L48 64L52 8Q53 0 59 1Q65 2 64 11L62 66L76 22Q79 13 85 16Q90 18 88 27L75 78L86 66Q93 59 97 64Q100 69 94 78Q84 98 70 108L72 160Z" fill="#05030a"/></svg>',
 motte:'<svg viewBox="0 0 24 16"><g class="flatter"><path d="M12 8Q3 -2 1 5Q1 12 11 10Z" fill="#a08c6c" stroke="#2b1d3a" stroke-width=".8"/><path d="M12 8Q21 -2 23 5Q23 12 13 10Z" fill="#b39d7a" stroke="#2b1d3a" stroke-width=".8"/></g><ellipse cx="12" cy="9" rx="1.5" ry="4" fill="#3a2c22"/></svg>',
 vogel:'<svg viewBox="0 0 60 30"><path d="M0 8Q18 0 30 16Q42 0 60 8Q44 10 34 24L30 28L26 24Q16 10 0 8Z" fill="#14101c"/></svg>',
 laechel:'<svg viewBox="0 0 100 60"><g fill="none" stroke="#0d1230" stroke-width="4.5" stroke-linecap="round" pathLength="1"><path pathLength="1" d="M32 12V22"/><path pathLength="1" d="M66 11V22"/><path pathLength="1" d="M18 34Q50 62 84 32"/></g><path d="M22 40V54M61 45V58M80 37V46" stroke="#0d1230" stroke-width="1.5" opacity=".5"/></svg>',
 zeit:'<svg viewBox="0 0 100 60"><g fill="none" stroke="#0d1230" stroke-width="4.5" stroke-linecap="round"><path pathLength="1" d="M12 14Q32 8 30 24Q28 30 20 30Q34 30 32 42Q28 52 11 46"/><path pathLength="1" d="M44 24V25M44 40V41"/><path pathLength="1" d="M55 20L62 12V48"/><path pathLength="1" d="M72 22Q74 10 86 13Q96 20 84 34L72 48H94"/></g></svg>'};
TEILE.push(R=>{const{$,ruhig}=R,W=Math.random,drauf=(ziel,html,ms)=>{const z=$(ziel);if(!z)return;z.insertAdjacentHTML('beforeend',html);const e=z.lastElementChild;setTimeout(()=>e.remove(),ms);return e},himmelNeu=()=>{const d=$('#fenster .draussen');if(d)d.innerHTML=R.himmel(R.S.n)},
  offen=()=>!!$('#fenster .draussen')&&!R.N?.laden&&!R.N?.gast,klar=()=>['klar','nebel'].includes(WETTER[R.S.n]||'klar'),kurz=(k,ms,vor,nach)=>{const L=R.lauf;vor();setTimeout(()=>{if(L==R.lauf)nach()},ms)};
 const motten=(x,y,n)=>drauf('#welt',`<div class="motten" style="left:${x}%;top:${y}%">${Array.from({length:n},(_,i)=>`<i style="--d:${3+W()*3}s;--r:${22+W()*30}px;animation-delay:${-i*1.1}s">${STILLBILD.motte}</i>`).join('')}</div>`,14e3);
 const tropfen=(x,n,bis)=>{const L=R.lauf;for(let i=0;i<n;i++)setTimeout(()=>{if(L!=R.lauf||!$('#welt'))return;drauf('#welt',`<i class="tropf ${R.S.n>12?'dunkel_':''}" style="left:${x}%;--bis:${bis}"></i>`,1300);setTimeout(()=>L==R.lauf&&MUSIK.tropf(),820)},i*1700)};
 const staub=()=>drauf('#welt',`<div class="rieselt">${Array.from({length:14},()=>`<i style="left:${20+W()*60}%;animation-delay:${(W()*.9).toFixed(2)}s;--w:${(W()*2+1).toFixed(1)}px"></i>`).join('')}</div>`,4200),
  schritte=()=>{for(let i=0;i<6;i++)setTimeout(()=>MUSIK.klopf(.05+i*.012),i*620);setTimeout(staub,900)};
 const BUERO={
  lampe:{ab:3,geht:()=>R.S.lampe&&!R.N?.dunkel,f(){$('#welt').classList.add('zuckt');MUSIK.klick();setTimeout(()=>$('#welt')?.classList.remove('zuckt'),1500)}},
  vorbei:{ab:3,geht:offen,f(){const b=['regen','gewitter','schnee'].includes(WETTER[R.S.n]),halt=R.S.n>8&&W()<.4;drauf('#fenster .draussen',`<i class="gaenger ${halt?'haelt':''} ${W()<.5?'zurueck_':''}">${STILLBILD[b?'schirm':'mensch']}</i>`,15e3)}},
  murmel:{ab:3,f(){drauf('#welt','<i class="murmel"></i>',5200);[600,1400,2300,3300].forEach(t=>setTimeout(()=>R.piep(1900-t*.1,.03,.012,'triangle'),t));setTimeout(()=>MUSIK.klopf(.05),4300)}},
  motte:{ab:4,geht:()=>R.S.lampe&&!R.N?.dunkel,f(){motten(88,61,R.S.n>13?5:R.S.n>8?2:1)}},
  truhe:{ab:5,f(){const t=$('#b-truhe');if(!t||t.classList.contains('rumpelt'))return;t.classList.add('lugt');MUSIK.knarz(.02);setTimeout(()=>t.classList.remove('lugt'),1900)}},
  scheibe:{ab:5,geht:offen,f(){drauf('#fenster .draussen',`<div class="hauch">${STILLBILD[R.S.n>10&&W()<.5?'zeit':'laechel']}</div>`,11e3);MUSIK.atem(-.7,.03)}},
  lichter:{ab:6,geht:offen,f(){kurz('alleAus',3600,()=>{R.N.alleAus=1;himmelNeu();R.piep(70,.5,.05,'sine')},()=>{R.N.alleAus=0;himmelNeu()})}},
  schritte:{ab:6,f:schritte},
  uhr:{ab:7,f(){$('.uhrklein')?.classList.add('rast');setTimeout(()=>$('.uhrklein')?.classList.remove('rast'),4200);[0,1,2,3,4,5,6,7,8].forEach(i=>setTimeout(()=>R.piep(i%2?1500:1900,.02,.012,'square'),i*230))}},
  tropfen:{ab:8,f(){tropfen(45.6,4,74)}},
  hand:{ab:9,f(){drauf('#welt',`<i class="handschatten">${STILLBILD.hand}</i>`,9500)}},
  mond:{ab:9,geht:()=>offen()&&klar(),f(){kurz('mondauge',2600,()=>{R.N.mondauge=1;himmelNeu()},()=>{R.N.mondauge=0;himmelNeu()})}},
  spieluhr:{ab:10,f(){MUSIK.spieluhr()}},
  fluestern:{ab:11,f(){MUSIK.fluester(.028,3.2)}},
  herz:{ab:13,f(){$('#welt').classList.add('pocht');MUSIK.herz(6,.14);setTimeout(()=>$('#welt')?.classList.remove('pocht'),6600)}},
  regal:{ab:15,f(){drauf('#welt',`<div class="regalaugen">${[[69.5,15],[82,14.5],[91,28],[73,42],[88.5,41.5],[79,55],[94.5,54]].map(([x,y])=>`<i style="left:${x}%;top:${y}%;animation-delay:${(W()*1.4).toFixed(2)}s"></i>`).join('')}</div>`,5200)}}};
 const HEIM_={
  lampe:{ab:3,geht:()=>R.S.phase!='tag',f(){$('#welt').classList.add('zuckt');setTimeout(()=>$('#welt')?.classList.remove('zuckt'),1500)}},
  voegel:{ab:4,geht:()=>R.S.phase=='tag',f(){drauf('#welt',`<div class="voegel">${[0,1,2].map(i=>`<i style="top:${i*24}%;animation-delay:${i*.35}s">${STILLBILD.vogel}</i>`).join('')}</div>`,4200)}},
  schritte:{ab:6,f:schritte},motte:{ab:5,geht:()=>R.S.phase!='tag',f(){motten(78.5,40,R.S.n>12?4:2)}},
  mond:{ab:8,geht:()=>R.S.phase!='tag',f(){drauf('#welt','<i class="mondlid"></i>',3400)}},
  bildschirm:{ab:7,geht:()=>R.S.phase!='tag',f(){drauf('#welt','<i class="glasblick"><b></b><b></b></i>',900);MUSIK.platte(.3)}},
  tropfen:{ab:12,f(){tropfen(26,4,64)}},fluestern:{ab:11,f(){MUSIK.fluester(.024,2.6)}},spieluhr:{ab:9,f(){MUSIK.spieluhr(.016)}},knarz:{ab:5,f(){MUSIK.knarz(.05)}},herz:{ab:15,f(){MUSIK.herz(5,.12)}}};
 let zuletzt=[];
 R.stilleJetzt=k=>{const l=R.N?BUERO:HEIM_;l[k]?.f()};R.stillen={buero:Object.keys(BUERO),heim:Object.keys(HEIM_)};
 R.stille=ort=>{const L=R.lauf,l=ort=='heim'?HEIM_:BUERO,n=R.S.n;if(n<3)return;
  const weiter=ms=>setTimeout(()=>{if(L!=R.lauf)return;const K=R.K,frei=!document.hidden&&$('#welt')&&!$('#schirm')&&!$('#plakat')&&$('#nah')?.hidden!==false&&(ort=='heim'||R.N&&!R.N.gast&&!R.N.zug&&!R.N.rumpelt);
   if(frei){const o=Object.keys(l).filter(k=>n>=l[k].ab&&!zuletzt.includes(k)&&(l[k].geht?.()??true)&&(!ruhig||!l[k].bild));if(o.length){const k=R.wuerfel(o);zuletzt=[...zuletzt.slice(-3),k];try{l[k].f()}catch(e){console.warn('stille',k,e)}}}
   weiter((ort=='heim'?15e3:Math.max(20e3,44e3-n*1100))+W()*16e3)},ms);
  weiter(ort=='heim'?7e3+W()*8e3:14e3+W()*14e3)};
});
