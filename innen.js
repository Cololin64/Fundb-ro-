// Beliebiges rot/blaues Bild in zwei Farben (Hexwerte) zeigen.
function gefaerbt(n,H,D){if(ROH[n])try{const key=n+H+D;return`<img src="${farbeMerken(key,()=>umfaerben(ROH[n],H,D))}" alt="" draggable="false">`}catch{delete ROH[n]}
 if(FERTIG.has(n))return bild(n);return PLATZ[n]().replaceAll('#e02020',H).replaceAll('#2040e0',D)}
const kramBild=t=>GROSS[t.art]?dingBild(t.art,t.farbe):MAKABER[t.art]?bild('klein_'+t.art):gefaerbt('klein_'+t.art,FARBEN[t.farbe.h][0],FARBEN[t.farbe.d][0]);
const ZEICHENPLATZ={gebiss:[29,28,42],kopfhoerer:[31,31,38],gehstock:[27,27,46],handschuh:[31,30,38]};
const RITZ={anker:c(50,24,7,'none','stroke-width="6"')+p('M50 31V78M34 42H66M22 60Q26 80 50 80Q74 80 78 60','none','stroke-width="6"'),herz:herzchen(50,50,2.6,'none'),stern:stern(50,52,3.4,'none'),krone:p('M20 72V34L36 52L50 28L64 52L80 34V72Z')};
// Innenansicht zusammensetzen: leerer Behälter plus Inhalt oder Motiv.
function innenBild(s){const k=s.ding,H=FARBEN[s.farbe.h][0],D=k=='kanne'?TRANK[s.motiv]:FARBEN[s.farbe.d][0];let h=`<div class="innen-bg">${gefaerbt('leer_'+k,H,D)}</div>`;
 if(s.drin){const[x,y,w,hh]=BEHAELTER[k].r,n=s.drin.length,sp=n<2?1:n<5?2:3,ze=Math.ceil(n/sp),g=Math.min(w/sp,hh/ze,44)*1.08;
  h+=s.drin.map((t,i)=>{const cx=x+w*((i%sp)+.5)/(i>=sp*(ze-1)&&n%sp?n%sp:sp),cy=y+hh*(Math.floor(i/sp)+.5)/ze;return`<button class="kram" data-kram="${t.id}" aria-label="${nennen(t)}" style="left:${cx-g/2}%;top:${cy-g/2}%;width:${g}%;rotate:${[-9,7,-4,12,-14,5][t.id%6]}deg">${kramBild(t)}</button>`}).join('')}
 else if(k=='uhr')h+=`<div class="foto" style="left:7.2%;top:10.8%;width:85.4%;border-radius:50%">${bild('motiv_'+s.motiv)}</div>`;
 else if(k=='kamera')h+=`<div class="foto" style="left:12.7%;top:12.7%;width:75%">${bild('motiv_'+s.motiv)}</div>`;
 else if(k=='schirm'||k=='saege'||DINGE[k].pers)h+=`<div class="foto" style="left:15%;top:15%;width:70%;border:0;background:none;opacity:.8">${svg(100,100,RITZ[s.motiv])}</div>`;
 else if(k=='brille')h+=`<div class="foto" style="left:0;top:0;width:100%;border:0;background:none">${svg(100,100,[22,50,78].map(x=>s.motiv=='herz'?herzchen(x,49,1.5,'#fff'):s.motiv=='stern'?stern(x,49,1.5,'#fff'):c(x,49,9,'#fff')).join(''))}</div>`;
 else if(k=='bund'||k=='kugel')h+=`<div class="foto" style="left:${k=='bund'?25:29}%;top:${k=='bund'?30:26}%;width:${k=='bund'?50:42}%;border:0;background:none">${zeichenBild(s.motiv)}</div>`;
 else if(ZEICHENPLATZ[k]){const[x,y,w]=ZEICHENPLATZ[k];h+=`<div class="foto" style="left:${x}%;top:${y}%;width:${w}%;border:0;background:none">${zeichenBild(s.motiv)}</div>`}
 else h+='<!-- kein Motivbild -->';
 return`<div class="innen-sz">${h}</div>`}
