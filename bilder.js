// Fertige Sprites hier eintragen (Dateiname ohne .png), dann ersetzt sprites/<name>.webp den Platzhalter.
const GESICHTER=['steht','redet','laeuft','seltsam','froh','nervoes','ertappt','sauer','steht_auf','nervoes_auf','ertappt_auf','sauer_auf'];
const FERTIG = new Set([...['blum','kern','nico'].flatMap(p=>GESICHTER.map(q=>p+'_'+q)),...['steht','steht_auf','redet','laeuft','froh','jubelt','leer'].map(q=>'chefin_'+q),...['yildiz','albrecht','pfeiffer','harms','ida','niklas'].flatMap(p=>[...GESICHTER,'denkt','verschraenkt','zuckt','stuetzt'].filter(q=>!/^froh_auf/.test(q)).map(q=>p+'_'+q)),...['steht','steht_auf','redet','laeuft','nervoes','nervoes_auf'].map(q=>'paolo_'+q),...['denkt','verschraenkt','zuckt','stuetzt'].map(q=>'nico_'+q),...['steht','steht_auf','redet','laeuft','seltsam','froh','stuetzt'].map(q=>'spiegel_'+q),'niklas_gruss',...['nico','yildiz','albrecht','pfeiffer','harms','ida','niklas','metzger','spiegel'].map(w=>w+'_haende'),...['ruhig','schaut','buckel','schlaeft'].map(q=>'katze_'+q),'fenstergestalt','besitzer','pflanze','zimmer','buero','tresen','truhe_innen','truhe_zu','truhe_offen','lampe','foto','zimmer_tag','dose','dose_innen',...['schirm','teddy','uhr','tasche','kanne','kamera','boerse','spieluhr','koffer','brille','trompete','buch'].flatMap(k=>['ding_'+k,'leer_'+k]),...['bonbon','stempelkarte','geldschein','zahn','ring','glocke','ball','kaese','socke','auto','schluessel','knopf','muschel','murmel','wuerfel','feder','muenzen','kinokarte','haargummi','pfeife','papier','apfel','kaugummi','tuch'].map(k=>'klein_'+k),...['hund','katze','ente','meer','berg','torte'].map(k=>'motiv_'+k)]);
// Höhe des Kinns (Anteil der Bildhöhe): darüber wird der Kopf getauscht, darunter der Körper.
// Kopfumriss je Person (Pixel im 512x768-Bild): links, rechts, bis hier Kasten, dann Kinnlinie [y, links, rechts], ab hier zeigt der Körper sich selbst.
// Damit bleiben hochgezogene Schultern ganz, statt an einer geraden Halslinie abgeschnitten zu werden.
const KOPFFORM={
 niklas:[160,347,140,[[172,190,324],[190,195,320],[191,222,296],[199,237,281]],134],
 nico:[183,330,140,[[156,221,301],[168,225,298],[178,231,293],[188,239,285]],134],
 yildiz:[171,341,140,[[156,189,321],[168,193,319],[180,199,313],[192,211,301],[204,227,285]],134],
 albrecht:[183,325,140,[[156,202,308],[168,213,297],[178,225,285],[191,239,271]],130],
 pfeiffer:[184,324,130,[[144,210,301],[168,215,297],[180,225,287],[193,239,273]],124],
 harms:[160,340,130,[[156,193,318],[180,199,313],[204,205,307],[218,215,297],[231,233,281]],112],
 ida:[162,349,146,[[160,189,323],[172,205,304],[182,219,291],[192,235,277]],142],
 metzger:[178,334,140,[[150,196,318],[160,198,316],[174,208,308],[185,226,290],[191,239,278]],132],
 kowalski:[160,352,150,[[166,193,320],[176,195,318],[186,201,312],[196,211,303],[205,223,292],[212,238,275]],140],
 anselm:[168,334,144,[[156,194,311],[168,202,304],[178,211,294],[187,222,283],[195,238,265]],136],
 haeberle:[160,354,168,[[172,209,317],[180,218,309],[188,230,300],[194,241,288],[200,254,276]],160],
 huber:[148,364,206,[[212,192,328],[222,196,324],[232,202,317],[242,212,308],[250,228,295],[257,241,281],[261,252,270]],178],
 mira:[160,360,150,[[152,209,316],[162,211,312],[172,215,308],[182,220,303],[192,228,296],[202,239,286],[210,250,275],[214,257,268]],144],
 kevin:[196,326,148,[[150,219,308],[162,221,306],[170,227,301],[180,236,292],[190,247,282],[196,253,276]],142],
 rosalba:[176,358,136,[[137,187,332],[171,187,332],[172,230,287],[178,241,276],[183,249,267]],132],
 nguyen:[176,350,154,[[156,213,313],[162,218,309],[170,222,303],[180,231,294],[190,242,284],[197,252,275],[203,259,267]],146],
 vogt:[156,368,148,[[150,207,313],[160,209,309],[170,214,305],[180,221,301],[190,231,293],[198,240,286],[205,247,280],[209,252,274]],138],
 vogtuhr:[156,368,148,[[150,207,313],[160,209,309],[170,214,305],[180,221,301],[190,231,293],[198,240,286],[205,247,280],[209,252,274]],138],
 lauenstein:[176,336,206,[[208,218,294],[214,227,286],[220,236,276],[225,246,266]],178],
 fridolin:[168,344,186,[[196,214,298],[206,218,294],[216,225,287],[227,236,276],[236,248,264]],180]};
for(const k of['muetze','kette','schleife','fliege','krawatte','ausweis','stethoskop','saege'])FERTIG.add('ding_'+k).add('leer_'+k);
const PZ=(x,y)=>(x/5.12).toFixed(2)+'% '+(y/7.68).toFixed(2)+'%';
const kopfSchnitt=w=>{const[a,b,y,k]=KOPFFORM[w];return'polygon('+[[a,0],[b,0],[b,y],...k.map(p=>[p[2],p[0]]),...[...k].reverse().map(p=>[p[1],p[0]]),[a,y]].map(p=>PZ(...p)).join(',')+')'};
const koerperSchnitt=w=>{const[a,b,,,y]=KOPFFORM[w];return'polygon('+[[0,0],[a,0],[a,y],[b,y],[b,0],[512,0],[512,768],[0,768]].map(p=>PZ(...p)).join(',')+')'};
const HALS={niklas:.262,blum:.25,kern:.292,nico:.243,chefin:.262,yildiz:.264,albrecht:.252,pfeiffer:.256,harms:.33,ida:.252,paolo:.254,spiegel:.252};
const INK='#2b1d3a';
const svg=(w,h,s)=>`<svg viewBox="0 0 ${w} ${h}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</svg>`;
const p=(d,f='none',x='')=>`<path d="${d}" fill="${f}" ${x}/>`, c=(x,y,r,f='none',k='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${k}/>`, r=(x,y,w,h,f,q=0,k='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${k}/>`;
const LOOK={
 blum:{haut:'#f3c69b',jacke:'#3f9b6c',extra:p('M63 78Q58 34 98 30Q142 30 137 78L132 62Q124 50 88 52Q74 54 68 64Z','#5b3524')+p('M100 137l-18-9v18zl18-9v18z','#ff6b5e'),haar:p('M66 66Q60 78 66 90M134 66Q140 78 134 90'),bart:p('M82 108Q100 98 118 108Q100 116 82 108','#7a4a32')},
 kern:{haut:'#f7d3b5',jacke:'#9a5fc7',extra:c(100,24,17,'#e8e3ee')+p('M62 78Q58 34 100 34Q142 34 138 78Q120 52 100 54Q80 52 62 78','#e8e3ee')+c(82,80,14)+c(118,80,14)+p('M96 80h8')+[80,90,100,110,120].map((x,i)=>c(x,136+[0,5,7,5,0][i],4,'#ffc93c')).join(''),haar:'',bart:''},
 nico:{haut:'#b97a50',jacke:'#ffc93c',extra:p('M62 72Q60 32 100 30Q140 32 138 72Q126 54 112 58L104 46L94 60L84 50Q70 56 62 72','#2f2440')+p('M88 130v26M112 130v26'),haar:'',bart:''}
};
function mensch(id,pose){
 const o=LOOK[id],w=pose=='seltsam',l=pose=='laeuft';
 const beine=l?p('M84 250L62 296M116 250L142 292','none','stroke-width="20"')+p('M84 250L62 296M116 250L142 292','none','stroke="#46618f" stroke-width="14"'):r(74,240,22,58,'#46618f',4)+r(104,240,22,58,'#46618f',4);
 const arme=w?p('M56 150Q26 220 40 290M144 150Q174 220 160 290','none',`stroke="${o.jacke}" stroke-width="15"`):pose=='redet'?p('M58 150Q26 172 38 126M142 150Q172 190 150 210','none',`stroke="${o.jacke}" stroke-width="18"`):p('M58 150Q40 190 52 226M142 150Q160 190 148 226','none',`stroke="${o.jacke}" stroke-width="18"`);
 const A=(x,y,dx=0,dy=0,q=4)=>c(x+dx,y+dy,q,INK), weit=(x,q)=>c(x,78,12,'#fff')+c(x,78,q,INK);
 const auge={seltsam:weit(82,2.5)+weit(118,2.5),ertappt:weit(82,4)+weit(118,4)+p('M70 58Q80 50 92 56M108 56Q120 50 130 58'),froh:p('M76 82Q83 72 90 82M110 82Q117 72 124 82'),nervoes:c(82,79,8,'#fff')+c(118,79,8,'#fff')+c(87,81,3.5,INK)+c(123,81,3.5,INK)+p('M72 66L90 60M128 66L110 60')+p('M138 58Q146 70 138 74Q130 70 138 58','#8fd8f2','stroke-width="2"'),sauer:A(84,82)+A(116,82)+p('M72 66L92 73M128 66L108 73','none','stroke-width="4"')}[pose]||A(83,80)+A(117,80);
 const mund={seltsam:p('M66 98Q100 134 134 98Q100 112 66 98','#fff')+p('M78 104v5M89 107v7M100 108v9M111 107v7M122 104v5','none','stroke-width="2"'),redet:p('M88 106Q100 100 112 106Q108 122 100 122Q92 122 88 106','#8c2b3d'),ertappt:c(100,112,5,'#8c2b3d'),froh:p('M82 103Q100 124 118 103Z','#fff'),nervoes:p('M84 110Q89 104 94 110T104 110T114 110'),sauer:p('M87 115Q100 105 113 115')}[pose]||p('M87 107Q100 116 113 107');
 return svg(200,300,beine+arme+p('M58 142Q100 118 142 142L150 252H50Z',o.jacke)+p('M64 72Q62 124 100 128Q138 124 136 72Q130 40 100 40Q70 40 64 72',o.haut)+o.haar+o.extra+(w?'':o.bart)+auge+mund);
}
const schatten=(a)=>svg(200,300,p('M52 300Q44 190 70 140Q56 60 100 50Q144 60 130 140Q156 190 148 300Z','#150d1f','stroke="none"')+(a?c(84,92,5,'#fff','stroke="none"')+c(116,92,5,'#fff','stroke="none"')+p('M54 180Q10 230 30 296M146 180Q190 230 170 296','none','stroke="#150d1f" stroke-width="12"'):c(86,94,3,'#fff','stroke="none"')+c(114,94,3,'#fff','stroke="none"')));
const D={
 schirm:p('M50 12v62q0 12 11 12t11-11','none','stroke="#8a5a34" stroke-width="6"')+p('M10 48Q14 14 50 12Q86 14 90 48Q80 40 70 48Q60 40 50 48Q40 40 30 48Q20 40 10 48','#ffc93c')+p('M50 12Q34 26 30 48M50 12Q66 26 70 48'),
 teddy:c(28,24,11,'#a86b3c')+c(72,24,11,'#a86b3c')+c(20,60,10,'#a86b3c')+c(80,60,10,'#a86b3c')+c(34,86,12,'#a86b3c')+c(66,86,12,'#a86b3c')+c(50,68,25,'#c98a54')+c(50,34,24,'#a86b3c')+c(42,31,2.5,INK)+c(58,31,2.5,INK)+c(50,42,8,'#e8bd8e')+c(50,39,2.5,INK)+p('M50 56L34 49v14zl16-7v14z','#ff6b5e'),
 uhr:p('M50 20Q60 2 82 10','none','stroke="#d79a1e" stroke-width="4"')+c(50,20,5,'#ffc93c')+c(50,58,33,'#ffc93c')+c(50,58,25,'#fff6de')+p('M50 58V42M50 58L62 64')+[0,90,180,270].map(a=>`<path d="M50 36v4" transform="rotate(${a} 50 58)"/>`).join(''),
 tasche:p('M32 42Q32 12 50 12Q68 12 68 42','none','stroke-width="6"')+p('M18 40H82L90 88H10Z','#ff6b5e')+p('M18 40H82L78 60Q50 70 22 60Z','#e2483d')+r(43,56,14,12,'#ffc93c',2),
 kanne:r(36,10,28,20,'#d5dbe6',4)+r(31,28,38,64,'#3b82c4',7)+p('M69 42Q88 44 86 58T69 74')+p('M31 38h38'),
 kamera:p('M14 34Q50 -14 86 34','none','stroke="#ff8b3d" stroke-width="6"')+r(8,30,84,52,'#3d3850',7)+r(8,30,84,16,'#d5dbe6',7)+r(36,22,28,12,'#d5dbe6',3)+c(48,60,19,'#1f1830')+c(48,60,11,'#5bb6d6')+c(44,56,3,'#fff'),
 boerse:r(12,26,76,52,'#3f9b6c',6)+p('M12 50H88')+r(64,40,24,20,'#5fbf8b',5)+c(76,50,3.5,'#ffc93c'),
 spieluhr:r(18,56,64,34,'#9a5fc7',4)+r(24,48,52,9,'#c79be8',3)+c(50,12,5,'#f7d3b5')+p('M50 17v14M50 22L36 14M50 22L64 14M50 40v8')+p('M34 40Q50 22 66 40Z','#ff9fb0')+p('M82 72h8v-8'),
 koffer:p('M38 28V16H62V28','none','stroke-width="5"')+r(8,28,84,58,'#ff8b3d',7)+p('M26 28V86M74 28V86','none','stroke-width="11"')+p('M26 28V86M74 28V86','none','stroke="#ffc93c" stroke-width="6"')+r(21,44,10,12,'#ffc93c',2)+r(69,44,10,12,'#ffc93c',2),
 brille:c(27,52,19,'#d8f1f7','stroke="#e2483d" stroke-width="6"')+c(73,52,19,'#d8f1f7','stroke="#e2483d" stroke-width="6"')+p('M46 48Q50 43 54 48M8 48L4 36M92 48L96 36','none','stroke="#e2483d" stroke-width="6"'),
 trompete:p('M8 48H70','none','stroke-width="9"')+p('M8 48H70','none','stroke="#ffc93c" stroke-width="5"')+r(22,48,36,20,'none',9,'stroke-width="7"')+p('M66 46Q80 44 92 28V72Q80 54 66 52Z','#ffc93c')+r(30,32,6,20,'#fff6de',2)+r(40,32,6,20,'#fff6de',2)+r(50,32,6,20,'#fff6de',2)+p('M26 68Q30 86 22 92','none','stroke="#3f9b6c" stroke-width="4"'),
 buch:p('M20 12H78V88H20Q14 88 14 82V18Q14 12 20 12Z','#2fb5ac')+p('M24 12V88')+p('M58 28A15 15 0 1 0 64 52A13 13 0 0 1 58 28','#ffe38a'),
 schluessel:c(44,24,16,'none','stroke-width="4"')+p('M38 38L28 84h8v-6h6v-7h-5L48 40','#d5dbe6')+p('M52 38L58 86h-9v-6h-5','#ffc93c')+r(62,34,24,32,'#ffc93c',4)+c(74,41,2.5,INK)
};
const PLATZ={
 zimmer:()=>svg(300,200,r(-3,-3,306,145,'#ffb59e')+r(-3,138,306,66,'#c9835b')+p('M0 160H300M0 180H300','none','stroke="#a9653f" stroke-width="1.5"')+r(100,22,76,66,'#2f4a86',3)+c(154,42,9,'#fff3c4','stroke="none"')+p('M138 22V88M100 55H176')+p('M90 16H112Q112 60 94 96ZM186 16H164Q164 60 182 96Z','#ff6b5e')+r(6,110,92,58,'#3b82c4',6)+r(6,84,10,92,'#8a5a34',3)+r(18,100,34,22,'#fff6de',8)+p('M52 118H98V152H48Z','#5bb6d6')+r(188,118,106,10,'#8a5a34',2)+p('M196 128V184M286 128V184','none','stroke-width="6"')+r(214,72,52,38,'#e8e3d5',5)+r(220,78,40,26,'#7fe0c3',3)+r(230,110,20,8,'#e8e3d5')+r(16,30,40,34,'#ffc93c',2)+p('M24 56L34 40L42 50L48 44')+p('M110 170H180L190 186H100Z','#ffc93c')),
 buero:()=>svg(300,200,r(-3,-3,306,206,'#4fc1b0')+r(-3,130,306,73,'#3a9c90')+r(18,24,78,76,'#1f3468',3)+p('M10 104H104','none','stroke-width="6"')+[0,1,2].map(i=>r(196,34+i*32,96,5,'#8a5a34')).join('')+r(202,14,24,20,'#ff6b5e',2)+r(230,20,18,14,'#ffc93c',2)+r(256,10,28,24,'#9a5fc7',2)+r(204,48,34,18,'#ffc93c',2)+r(246,44,18,22,'#3b82c4',2)+r(270,52,18,14,'#ff8b3d',2)+r(202,80,22,18,'#3b82c4',2)+r(232,76,34,22,'#ff6b5e',2)+''),
 tresen:()=>svg(300,60,r(-3,2,306,14,'#c9835b')+r(-3,16,306,50,'#8a5a34')+[30,110,190,270].map(x=>r(x-24,24,56,30,'#a9653f',3)).join('')),
 truhe_zu:()=>svg(100,80,r(8,34,84,42,'#a9653f',4)+p('M8 36Q8 8 50 8T92 36Z','#c9835b')+p('M8 36H92')+r(42,28,16,18,'#ffc93c',3)),
 truhe_offen:()=>svg(100,80,p('M8 30Q10 2 50 2T92 30Z','#8a5a34')+p('M10 30H90V40H10Z','#2b1d3a')+c(34,34,8,'#ffc93c')+c(56,33,9,'#ff6b5e')+r(66,26,14,12,'#3b82c4',2)+r(8,38,84,38,'#a9653f',4)+r(42,38,16,14,'#ffc93c',3)),
 lampe:()=>svg(80,100,r(20,88,40,9,'#e2483d',3)+p('M40 88V52L58 34','none','stroke-width="6"')+p('M46 14L72 40L48 46L38 30Z','#ff6b5e')+c(52,44,6,'#fff3c4')),
 chefin:()=>svg(200,300,p('M58 142Q100 118 142 142L156 300H44Z','#ff8b3d')+p('M54 100Q46 34 100 30Q154 34 146 100Q150 124 134 126H66Q50 124 54 100','#e2483d')+p('M66 74Q62 124 100 128Q138 124 134 74Q100 62 66 74','#f7d3b5')+c(84,86,4,INK)+c(116,86,4,INK)+p('M80 102Q100 122 120 102Z','#fff')+c(78,99,5,'#ff9f8f','stroke="none"')+c(122,99,5,'#ff9f8f','stroke="none"')+c(128,170,13,'#ffe38a')+[0,45,90,135,180,225,270,315].map(a=>`<path d="M128 152v-6" transform="rotate(${a} 128 170)"/>`).join('')),
 fenstergestalt:()=>schatten(0), besitzer:()=>schatten(1),
 foto:()=>svg(60,60,r(6,6,48,48,'#8a5a34',3)+r(13,13,34,34,'#d8f1f7')+c(24,30,6,'#f3c69b')+c(37,30,6,'#b97a50')+p('M16 47Q24 34 31 47Q37 34 45 47')),
 pflanze:()=>svg(60,80,p('M30 50Q8 40 8 16Q28 20 30 50Q32 14 50 8Q56 36 30 50','#3f9b6c')+p('M14 50H46L41 76H19Z','#ff6b5e'))
};
for(const k in LOOK)for(const q of['steht','redet','laeuft','seltsam','froh','nervoes','ertappt','sauer'])PLATZ[k+'_'+q]=()=>mensch(k,q);
PLATZ.truhe_innen=()=>svg(300,200,r(0,0,300,200,'#8a5a34')+r(12,10,276,180,'#4a2b52',8)+p('M12 60H288M12 110H288M12 160H288','none','stroke="#5b3866" stroke-width="2"')+c(6,6,3,'#ffc93c')+c(294,6,3,'#ffc93c')+c(6,194,3,'#ffc93c')+c(294,194,3,'#ffc93c'));
for(const k in D)PLATZ['ding_'+k]=()=>svg(100,100,D[k]);
const herz=(x,y,s=1)=>p(`M${x} ${y+8*s}Q${x-13*s} ${y-2*s} ${x-6*s} ${y-7*s}Q${x} ${y-9*s} ${x} ${y-3*s}Q${x} ${y-9*s} ${x+6*s} ${y-7*s}Q${x+13*s} ${y-2*s} ${x} ${y+8*s}`,'#ff6b5e');
const I={
 schirm:r(0,0,100,100,'#b87a48')+p('M0 20Q50 10 100 22M0 50Q40 60 100 48M0 84Q50 74 100 86','none','stroke="#8a5a34" stroke-width="2"')+c(50,24,7,'none','stroke-width="5"')+p('M50 31V78M34 42H66M22 60Q26 80 50 80Q74 80 78 60','none','stroke-width="5"'),
 teddy:r(0,0,100,100,'#c98a54')+p('M20 50Q50 22 80 50Q50 78 20 50','#7a4a2c')+p('M36 60Q38 34 50 34Q62 34 64 60L68 64H32Z','#ffc93c')+c(50,68,5,'#ffc93c'),
 uhr:r(0,0,100,100,'#ffc93c')+c(50,50,42,'#cfeaf5')+p('M30 34Q16 36 22 62L34 56ZM70 34Q84 36 78 62L66 56Z','#7a4a32')+p('M30 40Q50 18 70 40L68 66Q50 88 32 66Z','#c98a54')+c(42,47,3.5,INK)+c(58,47,3.5,INK)+c(50,59,5,INK)+p('M50 64V70Q56 82 50 80Q44 82 50 70','#ff8fa0'),
 tasche:r(0,0,100,100,'#8c2b3d')+[[24,28],[56,20],[80,42],[38,56],[66,66],[22,80],[50,86],[84,84]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*47})">${p('M-8 0L-16 -6V6ZM8 0L16 -6V6Z','#fff')}${c(0,0,8,['#5fbf8b','#ffc93c'][i%2])}</g>`).join(''),
 kanne:r(0,0,100,100,'#3b82c4')+c(50,50,43,'#d5dbe6')+c(50,50,36,'#7a4a32')+[[36,42,-12],[56,36,14],[54,60,-8],[36,62,20]].map(([x,y,a])=>`<g transform="rotate(${a} ${x} ${y})">${r(x-8,y-7,16,14,'#fff',4)}</g>`).join(''),
 kamera:r(0,0,100,100,'#2b1d3a')+r(6,14,88,72,'#8fd8f2')+r(6,62,88,24,'#3b82c4')+p('M22 86Q18 22 52 22Q86 22 80 86Z','#fff')+c(40,42,6,INK)+c(66,42,6,INK)+c(42,40,2,'#fff')+c(68,40,2,'#fff')+p('M34 58Q52 48 74 58Q54 78 34 58','#ff8b3d')+p('M36 59Q54 62 72 58'),
 boerse:r(0,0,100,100,'#3f9b6c')+r(12,20,76,60,'#fff6de',4)+[0,1,2,3,4,5,6,7].map(i=>{const x=25+(i%4)*17,y=40+Math.floor(i/4)*24;return p(`M${x-5} ${y}L${x} ${y+12}L${x+5} ${y}Z`,'#e0a05a','stroke-width="2"')+c(x,y-3,6,'#ff9fb0','stroke-width="2"')}).join(''),
 spieluhr:r(0,0,100,100,'#9a5fc7')+r(12,22,76,60,'#5b2f7c',4)+r(18,28,64,48,'#e2483d',3)+p('M36 40Q50 32 64 40Q70 54 60 66Q56 70 54 58Q50 52 46 58Q44 70 40 66Q30 54 36 40','#fff'),
 koffer:r(0,0,100,100,'#fff6de')+[['#ff6b5e',20],['#3b82c4',47],['#ffc93c',74]].map(([f,x])=>p(`M${x-9} 16H${x+9}V52Q${x+9} 78 ${x-8} 82Q${x-20} 80 ${x-14} 66L${x-9} 56Z`,f)+p(`M${x-9} 26H${x+9}`)).join(''),
 brille:r(0,0,100,100,'#cdeee8')+p('M0 40L100 28V60L0 74Z','#e2483d')+herz(22,56)+herz(50,52)+herz(78,48),
 trompete:r(0,0,100,100,'#d79a1e')+c(50,50,46,'#ffc93c')+c(50,50,36,'#8a5a12')+c(50,50,28,'#d4ee4a')+p('M30 32Q46 50 30 70M70 32Q54 50 70 70','none','stroke="#fff" stroke-width="4"'),
 buch:r(0,0,100,100,'#2fb5ac')+p('M6 14H94V90H6Z','#fff6de')+p('M50 14V90M14 28H42M14 40H42M14 52H42M58 74H86M58 82H86','none','stroke="#cdbb90"')+r(56,22,34,40,'#ffc93c',4)+c(66,34,4,'#d79a1e')+c(80,42,5,'#d79a1e')+c(66,52,3,'#d79a1e'),
 schluessel:r(0,0,100,100,'#cdeee8')+r(10,16,80,68,'#ffc93c',8)+p('M26 74V46H50V74M30 60H46M58 74V44M54 44H76V34H58V44M76 74V44','none','stroke-width="3"')+c(64,58,6,INK)+p('M58 74Q64 62 72 74Z',INK)
};
// Fehlt ein Gesichtsausdruck noch, zeigt die Person solange ihr normales Bild.
// Kleine Bilder und die Figuren aus leute3.js stecken in zwei Sammeldateien (bilder_klein.js, bilder_leute3.js), der Rest liegt einzeln in sprites/.
const GEPACKT={};let packsDa;const PACKS=new Promise(r=>packsDa=r),PACKZAHL=3;let packs_=0;
const datei=n=>GEPACKT[n]||`sprites/${n}.webp`;
function einpacken(D){Object.assign(GEPACKT,D);for(const i of document.querySelectorAll('img[src^="sprites/"]')){const n=i.getAttribute('src').slice(8,-5);if(D[n])i.src=D[n]}}
function packDa(D){einpacken(D);if(++packs_==PACKZAHL)packsDa()}
// In der Link-Fassung hat jede Person ein eigenes Paket (leute/<wer>.js), das erst geladen wird, wenn sie kommt. LEUTEPAKETE steht dann in bilder_klein1.js.
const PAKET={},leutePaket=w=>globalThis.LEUTEPAKETE?.includes(w)?PAKET[w]??=new Promise(r=>{const s=document.createElement('script');s.src=`leute/${w}.js`;s.onload=r;s.onerror=()=>{delete PAKET[w];r()};document.head.append(s)}):null;
const sprite=n=>FERTIG.has(n)?n:FERTIG.has(n.split('_')[0]+'_steht')?n.split('_')[0]+'_steht':n;
const bild=(n,alt='')=>FERTIG.has(n=sprite(n))?`<img src="${datei(n)}" alt="${alt}" draggable="false">`:PLATZ[n]();
// Makel werden immer per Code über das Bild gezeichnet.
const MAKEL={
 kratzer:()=>p('M-6 5L4 -6M-2 7L7 -3M-8 0L-1 -7','none','stroke="#fff" stroke-width="2.6"')+p('M-6 5L4 -6M-2 7L7 -3M-8 0L-1 -7','none','stroke-width="1.2"'),
 riss:()=>p('M-11 -7L-4 -2L-6 3L2 1L3 7L11 9','none','stroke-width="1.8"'),
 fleck:(f='#4b2a63')=>p('M-8 0Q-10 -8 -1 -7Q8 -10 8 -1Q11 7 2 7Q-7 10 -8 0',f,`stroke="${INK}" stroke-width=".6" opacity=".9"`)+c(11,-6,1.8,f,'stroke="none"'),
 brand:()=>p('M-6 0Q-6 -6 0 -5Q7 -6 6 1Q6 7 -1 6Q-7 6 -6 0','#1c1016','stroke="#7a3b1e" stroke-width="2"'),
 dreck:()=>'<g transform="scale(.78)">'+p('M-9 1Q-11 -6 -4 -6Q-1 -11 4 -7Q11 -6 9 0Q12 6 4 6Q0 11 -4 7Q-10 7 -9 1','#6b4423','stroke="none" opacity=".85"')+c(-12,-7,1.8,'#6b4423','stroke="none"')+c(12,8,2.2,'#6b4423','stroke="none"')+'</g>',
 loch:()=>p('M-6 0Q-5 -7 1 -5Q8 -5 6 2Q4 7 -2 6Q-8 5 -6 0','#1c1016','stroke-width="1.5"'),
 delle:()=>p('M-7 1Q0 -8 7 1Q0 6 -7 1','rgba(43,29,58,.35)','stroke="none"')+p('M-7 1Q0 7 7 1','none','stroke="#fff" stroke-width="1.6"'),
 naht:()=>p('M-13 0H13','none','stroke="#1f7a3f" stroke-width="2"')+p('M-10 -4v8M-5 -4v8M0 -4v8M5 -4v8M10 -4v8','none','stroke="#1f7a3f" stroke-width="1.8"'),
 flicken:()=>`<g transform="rotate(-9)">${r(-7,-6,14,12,'#3f74d1',1,'stroke-width="1.4" stroke-dasharray="2.5 2"')}</g>`,
 sticker:()=>p('M-8 -8H8V2L4 0L2 6L-3 3L-8 6Z','#fff6de','stroke-width="1.2"')+p('M0 -6L2 -2L6 -2L3 1L-3 1L-6 -2L-2 -2Z','#ff6b5e','stroke="none"')
};
for(const k in I)PLATZ['innen_'+k]=()=>svg(100,100,I[k]);
for(const k of['truhe_innen','tresen']){const a=PLATZ[k];PLATZ[k]=()=>a().replace('<svg ','<svg preserveAspectRatio="none" ')}

// Gegenstände in ihrer Farbe. Fertige Sprites sind rot/blau und werden umgefärbt, Platzhalter bekommen andere Farbwerte.
const ROH={},FARBBILD={};
function dingBild(k,f,innen){const n=(innen?'innen_':'ding_')+k,P=PALETTE[k];
 const H=FARBEN[f.h][0],D0=FARBEN[f.d][0],Dd=P.zart?hell(D0,.55):D0;
 if(ROH[n])try{const key=n+f.h+f.d;return`<img src="${farbeMerken(key,()=>umfaerben(ROH[n],H,Dd))}" alt="" draggable="false">`}catch{delete ROH[n]}
 if(innen&&['schirm','kamera','koffer'].includes(k))return PLATZ[n]();
 let s=(innen?I:D)[k];const von=[...P.hx,...(innen?[]:P.dx)],zu=[H,hell(H,.3),hell(H,-.25)];
 if(['tasche','trompete','uhr'].includes(k))zu.splice(1,2,hell(H,-.15),hell(H,-.4));
 if(innen&&k=='teddy')s=s.replaceAll('#c98a54',H);
 von.forEach((x,i)=>s=s.replaceAll(x,'@'+i+'@'));von.forEach((x,i)=>s=s.replaceAll('@'+i+'@',i<P.hx.length?zu[i]:Dd));return svg(100,100,s)}
// Umgefärbte Bilder: höchstens 40 merken
const farbeMerken=(key,mach)=>{if(!FARBBILD[key]){const l=Object.keys(FARBBILD);if(l.length>=40)delete FARBBILD[l[0]];const c=mach();FARBBILD[key]=c.toDataURL('image/png');c.width=c.height=0}return FARBBILD[key]};
// Vorab laden und entschlüsseln, damit beim Wechseln nie kurz nichts zu sehen ist.
// Raum und Fundstücke bleiben die ganze Nacht im Speicher, von den Leuten nur die letzten drei. Alles auf einmal wären 700 MB, daran scheitern iPads.
const VORRAT={};
async function vorladen(namen){await Promise.race([PACKS.then(()=>Promise.all(namen.filter(n=>FERTIG.has(n)&&!VORRAT[n]).map(async n=>{const i=new Image();i.src=datei(n);VORRAT[n]=i;try{await i.decode();if(/^(ding|innen|leer|klein)_/.test(n))ROH[n]=i}catch{}}))),new Promise(r=>setTimeout(r,15000))])}
const RAUMBILDER=()=>[...FERTIG].filter(n=>/^(ding|innen|leer|klein|katze|truhe|dose|unterlage|tresen|buero|lampe|fenstergestalt|besitzer|motiv)(_|$)/.test(n)),WARTEZIMMER=[];
async function personLaden(w,ms=5000){const l=[...FERTIG].filter(n=>n.startsWith(w+'_'));if(!l.length)return;const i=WARTEZIMMER.indexOf(w);if(i>=0)WARTEZIMMER.splice(i,1);WARTEZIMMER.push(w);while(WARTEZIMMER.length>3){const alt=WARTEZIMMER.shift();for(const n in VORRAT)if(n.startsWith(alt+'_'))delete VORRAT[n]}await Promise.race([PACKS.then(()=>leutePaket(w)).then(()=>vorladen(l)),new Promise(r=>setTimeout(r,ms))])}

