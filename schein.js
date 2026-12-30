/* Der Abholschein: Er liegt auf dem Tresen, füllt sich mit dem, was der Kunde sagt, und bekommt am Ende einen Stempel.
   Das Fundstück, das man in der Hand hat, hängt als Foto mit einer Büroklammer daran. Heidi liest am nächsten Tag alle Scheine. */
const AUSWEIS={ // g geboren, a Anschrift, b Beruf, x eine Zeile, die niemand braucht
 blum:{g:'14. März 1951',a:'Lindenweg 3, 2. Stock',b:'Notar im Ruhestand',x:['Hobbys','Schach gegen mich. Ich führe.']},
 kern:{g:'„Das fragt man nicht“',a:'Rosengasse 12, bei der Katze',b:'Oma, hauptberuflich',x:['Im Notfall anrufen','Nicht meine Schwester!']},
 nico:{g:'9. November, reicht das?',a:'Oben links klingeln',b:'Schüler (leider)',x:['Telefon','Akku leer']},
 yildiz:{g:'2. Mai 1983',a:'Endstation Linie 7, dann rechts',b:'Busfahrer',x:['Erreichbar','In der Pause. Elf Minuten.']},
 albrecht:{g:'30. August 1985',a:'Klinik am Park, meistens',b:'Ärztin',x:['Unterschrift','Unleserlich (Beruf)']},
 pfeiffer:{g:'Dafür habe ich keine Zeit',a:'Siehe Visitenkarte',b:'Geschäftlich',x:['Beschwerden','Bitte Zusatzblatt verwenden']},
 harms:{g:'Vor hundert Jahren, ungefähr',a:'Am Kai, das Haus mit dem Anker',b:'Kapitän a. D.',x:['Seemeilen','Neun Millionen. Mindestens.']},
 ida:{g:'17. Juni 1998, Entschuldigung',a:'Büchergasse 5',b:'Bibliothekarin',x:['Bemerkung','Die Schrift tut mir leid.']},
 niklas:{g:'Zu früh am Morgen',a:'Da, wo noch Licht brennt',b:'Macht irgendwas mit Computern',x:['Offene Projekte','Bitte Rückseite benutzen']},
 kowalski:{g:'11. 11., 11 Uhr 11',a:'Nummer neun, Parterre',b:'Hausmeister',x:['Schlüssel','Alle. Auch Ihrer.']},
 nguyen:{g:'21. März 2000',a:'Blumenladen am Eck',b:'Floristin',x:['Lieblingsblume','Fragen Sie das nie wieder.']},
 anselm:{g:'Im Jahr des Herrn 1958',a:'Pfarrhaus St. Antonius',b:'Beruf? Berufung!',x:['Vorgesetzter','Sieht alles']},
 lauenstein:{g:'Aus gutem Hause',a:'Schloss Lauenstein, Ostflügel',b:'Von Beruf Gräfin',x:['Personal','Zurzeit im Urlaub. Seit 1994.']},
 rosalba:{g:'Bei Vollmond',a:'Festplatz, dritter Wohnwagen',b:'Wahrsagerin',x:['Nächster Besuch','Wissen wir beide schon.']},
 fridolin:{g:'Verschwunden!',a:'Simsalabim 1',b:'Zauberkünstler',x:['Haustiere','Dieter (im Hut)']},
 haeberle:{g:'Koschtet des ebbes?',a:'Nummer neun, 3. Stock links',b:'Kehrwoche',x:['Bemerkung','Rückseite no unbenutzt, bitte aufheba.']},
 huber:{g:'1. Mai, am Feiertag',a:'Taxistand Bahnhof',b:'Taxi vierzehn',x:['Religion','Schweinsbraten']},
 mira:{g:'Im Refrain',a:'Unterführung, da wo es hallt',b:'Straßenmusik',x:['Wohnsitz','Wechselt mit dem Wetter']},
 kevin:{g:'Baujahr 1996, top gepflegt',a:'Studio „Pump!“, Bank drei',b:'Trainer',x:['Bankdrücken','Extra Zeile bitte!']},
 metzger:{g:'7. Februar 1966',a:'Bahnhofstraße 8, hinten durch',b:'Metzgermeister',x:['Heute im Angebot','Leberwurst']}};
const ANGABE=[['look','Aussehen'],['makel','Makel'],['spezial','Inhalt'],['ort','Verloren'],['zeit','Wann']];
const STEMPEL={ja:['GENEHMIGT','#2f7f49'],nein:['ABGELEHNT','#b3262e'],nicht:['NICHT DA','#2c5f8a'],tot:['VERSTORBEN','#2b1d3a']};
const KLAMMER='<svg viewBox="0 0 30 74" class="klammer" aria-hidden="true"><path d="M8 24V56Q8 68 16 68T24 56V16Q24 5 14.5 5T5 16V52" fill="none" stroke="#2b1d3a" stroke-width="6" stroke-linecap="round"/><path d="M8 24V56Q8 68 16 68T24 56V16Q24 5 14.5 5T5 16V52" fill="none" stroke="#c3cbd9" stroke-width="2.8" stroke-linecap="round"/></svg>';
const STEMPELBILD=f=>`<svg viewBox="0 0 70 84" aria-hidden="true"><ellipse cx="35" cy="78" rx="30" ry="5" fill="rgba(10,5,15,.35)" stroke="none"/><path d="M27 34Q24 44 14 50H56Q46 44 43 34Z" fill="#8a4f31" stroke="#2b1d3a" stroke-width="3"/><circle cx="35" cy="20" r="16" fill="#b06b3e" stroke="#2b1d3a" stroke-width="3"/><path d="M26 14Q29 8 36 8" fill="none" stroke="#e8b98d" stroke-width="3.5" stroke-linecap="round"/><path d="M8 50H62V64H8Z" fill="#6d3f27" stroke="#2b1d3a" stroke-width="3"/><path d="M11 64H59V72H11Z" fill="${f}" stroke="#2b1d3a" stroke-width="3"/></svg>`;
const scheinFoto=f=>f?f.t?kramBild(f.t):dingBild(f.ding,f.farbe):'';
// x: {wer,was,nr,foto,angaben:[[Feld,Text]],stempel}
const abschein=(x,kl='')=>{const A=AUSWEIS[x.wer]||{},feld=(a,b,k='')=>`<div class="${k}"><small>${a}</small><span>${b||''}</span></div>`,da=Object.fromEntries(x.angaben||[]);
 return`<div class="absch ${kl}"><header><b>Fundbüro Sonnenschein</b><span>Abholschein Nr. ${String(x.nr).padStart(4,'0')}</span></header>
 <div class="wer_">${feld('Name',PERSONEN[x.wer].name)}${feld('Geboren',A.g)}${feld('Anschrift',A.a)}${feld('Beruf',A.b)}${A.x?feld(A.x[0],A.x[1]):''}${feld('Vermisst',x.was,'fett')}</div>
 <div class="sagt_"><h4>Angaben des Kunden</h4>${ANGABE.map(([k,l])=>feld(l,da[l]?`„${da[l]}“`:'',da[l]?'':'leer_')).join('')}</div>
 ${x.foto?`<div class="foto_">${KLAMMER}<i>${scheinFoto(x.foto)}</i></div>`:''}${x.stempel?`<b class="stempelab s_${x.stempel}" style="--f:${STEMPEL[x.stempel][1]}">${STEMPEL[x.stempel][0]}</b>`:''}</div>`};
TEILE.push(R=>{const{$}=R,foto=(f,h)=>!h||h.ding!=f.ding?null:h.t?{t:{art:h.t.art,farbe:h.t.farbe}}:{ding:h.ding,farbe:h.farbe};
 const daten=f=>({wer:f.wer,was:DINGE[f.ding].name,nr:f.nr_??=(R.S.scheinnr=(R.S.scheinnr||411)+1),foto:foto(f,f.halt),angaben:ANGABE.filter(([k])=>f.antw?.[k]&&f.gestellt.includes(k)).map(([k,l])=>[l,f.antw[k]]),stempel:f.gestempelt||''});
 R.scheinSicht=()=>{const f=R.K,tot=R.TOTWORT(),h=f.halt,geht=!!h&&h.ding==f.ding,st=(k,id,an='')=>`<button id="${id}" data-st="${k}" class="stempel" ${an}><i>${STEMPELBILD(STEMPEL[k][1])}</i><span>${STEMPEL[k][0][0]+STEMPEL[k][0].slice(1).toLowerCase().replace('t da','t da')}</span></button>`;
  return`<div id="scheinsicht"><div id="scheinplatz">${abschein(daten(f))}</div><div id="stempelfach">${st('ja','b-ja',geht?'':'disabled')}${st('nein','b-nein')}${st('nicht','b-nicht')}${tot?st('tot','b-tot'):''}${geht?'':'<p>Genehmigen geht erst, wenn Sie das Stück in die Hand genommen haben.</p>'}</div></div>`};
 R.scheinNeu=()=>{const p=$('#scheinplatz');if(p&&R.K)p.innerHTML=abschein(daten(R.K));R.tresenSchein()};
 R.scheinBinden=()=>{document.querySelectorAll('#stempelfach [data-st]').forEach(b=>b.onclick=()=>stempeln(b.dataset.st,b))};
 // Ein Stempel ist eine Entscheidung. Er knallt aufs Papier, dann erst erfährt es der Kunde.
 const stempeln=(k,b)=>{const f=R.K,L=R.lauf;if(!f||f.gestempelt||f.fertig||performance.now()<f.frei)return;f.gestempelt=k;$('#buch')?.remove();$('#stempelfach').classList.add('zu');b.classList.add('schlaegt');
  setTimeout(()=>{if(L!=R.lauf||R.K!=f)return;MUSIK.stempel();$('#scheinplatz').scrollTop=0;R.scheinNeu();$('#scheinplatz')?.classList.add('knall')},R.ruhig?0:260);
  setTimeout(()=>{if(L!=R.lauf||R.K!=f||f.fertig||R.N.tot)return;f.gab=k=='ja';if(k=='nicht')f.nicht=true;if(k=='tot')f.totsage=true;f.ok()},R.ruhig?30:1350)};
 // Was auf dem Schein bleibt. Das Foto hängt nur dran, wenn man das Stück am Ende auch in der Hand hatte.
 R.scheinFertig=f=>{f.gestempelt||=f.totsage?'tot':f.nicht?'nicht':f.gab?'ja':'nein';const x=daten(f);R.N.scheine=(R.N.scheine||0)+1;setTimeout(R.tresenSchein,500);return x};
 // Auf dem Tresen: Klemmbrett mit dem laufenden Schein, daneben der Zettelspieß mit allen erledigten.
 let alt='';R.tresenSchein=neu=>{const a=$('#tresenschein'),s=$('#spiess');if(!a||!R.N)return;const f=R.K&&R.K.phase=='verhoer'&&!R.K.fertig?R.K:null,n=R.N.scheine||0,x=f?daten(f):null,k=JSON.stringify([x?.nr,x?.angaben.length,x?.foto,x?.stempel,n]);if(k==alt&&!neu)return;alt=k;a.disabled=!f;
  a.innerHTML=`<svg viewBox="0 0 100 130"><path d="M10 122L16 128H92L86 122Z" fill="rgba(10,5,15,.4)" stroke="none"/><path d="M8 14H88V122H8Z" fill="#a9653f" stroke="#2b1d3a" stroke-width="3.5" stroke-linejoin="round"/>${f?`<path d="M15 24H81V115H15Z" fill="#fffaf0" stroke="#2b1d3a" stroke-width="2"/><path d="M21 38H50M21 45H46M21 52H48" stroke="#7f93a8" stroke-width="2.2"/>${x.angaben.map((_,i)=>`<path d="M21 ${68+i*9}q5 -4 10 0t10 0 10 0 10 0 ${4+i*3%9} 0" fill="none" stroke="#2b3f7a" stroke-width="2.2" stroke-linecap="round"/>`).join('')}`:''}<path d="M34 8H62V22H34Z" fill="#c3cbd9" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"/><circle cx="48" cy="9" r="5" fill="#8d97aa" stroke="#2b1d3a" stroke-width="2.5"/></svg>${x?.foto?`<i>${scheinFoto(x.foto)}</i>`:''}`;
  s.innerHTML=`<svg viewBox="0 0 80 110"><ellipse cx="40" cy="102" rx="26" ry="6" fill="#3a2a20" stroke="#2b1d3a" stroke-width="3"/><path d="M40 100V10" stroke="#2b1d3a" stroke-width="5"/><path d="M40 98V12" stroke="#c3cbd9" stroke-width="2"/>${Array.from({length:n},(_,i)=>`<path d="M${13+i*5%7} ${88-i*9}L${66-i*3%6} ${83-i*9}L${70-i*2%5} ${93-i*9}L${15+i*3%5} ${97-i*9}Z" fill="${['#fffaf0','#f6edd8','#fff6de'][i%3]}" stroke="#2b1d3a" stroke-width="2" stroke-linejoin="round"/>`).join('')}<path d="M40 ${90-n*9}V10" stroke="#2b1d3a" stroke-width="4"/><path d="M40 ${90-n*9}V11" stroke="#dfe5ee" stroke-width="1.6"/></svg>`};
 // Heidi am nächsten Tag
 R.scheinPost=(b,T)=>b.schein?`<div class="pruefung ${b.gut?'gut':'schlecht'}">${abschein(b.schein,'klein')}<div class="heidis">${T.replace(/<p class="klein">([\s\S]*?)<\/p>/,(_,g)=>`<div class="anbei"><small>Angeheftet: Ihre Notizen</small>${g}</div>`)}</div></div>`:'';
 R.scheinGruss=n=>n==2?'<p>Guten Morgen! Ich habe mir Ihre <b>Abholscheine</b> angesehen. Das mache ich jeden Tag: Schein lesen, bei den Leuten nachfragen, ob alles gestimmt hat. Ihre Notizen hatten Sie ja hinten drangeheftet, sehr ordentlich!</p>':n>6&&n<10?'<p>Grüße von der Ostsee! Olga hat mir Ihre Scheine am Telefon vorgelesen, und ich habe ein bisschen herumtelefoniert.</p>':['<p>Ich bin Ihre Scheine durchgegangen und habe nachgefragt.</p>','<p>Ihre Scheine lagen schön gestapelt auf dem Spieß. Hier ist, was ich herausbekommen habe.</p>','<p>Alles gelesen, alle angerufen. Fast alle.</p>'][n%3];
});
