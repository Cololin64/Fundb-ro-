// Leere Innenansichten, Kleinkram und Fotomotive als Platzhalter. #e02020 = Hauptfarbe, #2040e0 = Detailfarbe.
const RO='#e02020',BL='#2040e0',FUTTER='#d9d3dc';
const LEER={
 tasche:r(0,0,100,100,RO)+p('M10 14Q50 2 90 14L84 88Q50 100 16 88Z',FUTTER)+p('M10 14Q50 26 90 14'),
 boerse:r(0,0,100,100,'#cdeee8')+r(6,14,88,72,RO,6)+r(14,24,72,54,FUTTER,3)+p('M6 50H14M86 50H94')+p('M14 40H86','none','stroke-width="2"'),
 koffer:r(0,0,100,100,RO)+r(8,8,84,84,FUTTER,5)+p('M8 34H92M8 66H92','none','stroke="#b9b1bf" stroke-width="1.5"'),
 spieluhr:r(0,0,100,100,RO)+r(10,16,80,70,'#4b3a55',4)+r(16,24,68,56,FUTTER,3)+c(50,94,3,'#ffc93c'),
 buch:r(0,0,100,100,RO)+p('M6 10H94V92H6Z','#fff6de')+p('M50 10V92')+p('M14 24H42M14 34H42M14 44H42M14 54H42M14 64H36M58 24H86M58 34H86M58 44H86M58 54H86M58 64H78','none','stroke="#e6d9b8" stroke-width="2"'),
 teddy:r(0,0,100,100,RO)+p('M12 50Q50 8 88 50Q50 92 12 50','#4a4452')+p('M12 50Q50 8 88 50M12 50Q50 92 88 50','none','stroke="#d5dbe6" stroke-width="5" stroke-dasharray="3 4"'),
 trompete:r(0,0,100,100,'#cdeee8')+c(50,50,47,RO)+c(50,50,38,'#4a4452')+c(50,50,24,'#332c3c'),
 uhr:r(0,0,100,100,RO)+c(50,50,43,'none','stroke-width="2"')+c(50,50,37,FUTTER),
 kamera:r(0,0,100,100,RO)+r(12,12,76,76,'#c9c4d2',4)+c(94,30,3,'#4a4452')+c(94,50,3,'#4a4452'),
 brille:r(0,0,100,100,'#cdeee8')+p('M0 32L100 24V70L0 78Z',RO),
 schirm:r(0,0,100,100,BL)+p('M0 20Q50 10 100 22M0 84Q50 74 100 86','none','stroke-width="1.5" opacity=".35"'),
 kanne:r(0,0,100,100,'#cdeee8')+c(50,50,48,RO)+c(50,50,40,'#d5dbe6')+c(50,50,34,BL)
};
const herzchen=(x,y,s,f)=>p(`M${x} ${y+8*s}Q${x-13*s} ${y-2*s} ${x-6*s} ${y-7*s}Q${x} ${y-9*s} ${x} ${y-3*s}Q${x} ${y-9*s} ${x+6*s} ${y-7*s}Q${x+13*s} ${y-2*s} ${x} ${y+8*s}`,f);
const stern=(x,y,s,f)=>p('M'+[...Array(10)].map((_,i)=>{const a=i*Math.PI/5-Math.PI/2,q=(i%2?4:9.5)*s;return(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}).join('L')+'Z',f);
const KRAMBILD={
 bonbon:p('M32 50L10 34V66ZM68 50L90 34V66Z','#fff')+c(50,50,22,RO)+p('M38 40Q50 50 38 60M62 40Q50 50 62 60','none','stroke="#fff" stroke-width="3"'),
 stempelkarte:`<g transform="rotate(-6 50 50)">${r(8,22,84,56,'#fff6de',4)}${[0,1,2,3,4,5,6,7].map(i=>{const x=22+(i%4)*19,y=36+Math.floor(i/4)*24;return p(`M${x-5} ${y}L${x} ${y+12}L${x+5} ${y}Z`,'#a59fae','stroke-width="1.6"')+c(x,y-3,5,'#cfc9d6','stroke-width="1.6"')}).join('')}</g>`,
 geldschein:`<g transform="rotate(8 50 50)">${r(8,28,84,44,'#9fbf9a',3)}${r(15,35,70,30,'none',2,'stroke-width="1.5"')}${c(50,50,10,'#cfe0c6')}${p('M44 50H56M50 44V56','none','stroke-width="2"')}</g>`,
 zahn:p('M26 34Q28 14 50 24Q72 14 74 34Q78 54 66 82Q58 90 56 68Q50 56 44 68Q42 90 34 82Q22 54 26 34','#fff'),
 ring:c(50,60,27,'none','stroke-width="13"')+c(50,60,27,'none','stroke="#ffc93c" stroke-width="7"')+p('M36 26L44 12H56L64 26L50 40Z',BL)+p('M36 26H64','none','stroke-width="2"'),
 glocke:p('M22 72Q30 60 30 44Q32 20 50 20Q68 20 70 44Q70 60 78 72Z','#ffc93c')+c(50,80,8,'#ffc93c')+c(50,14,5),
 ball:c(50,50,36,'#d4ee4a')+p('M22 28Q42 50 22 72M78 28Q58 50 78 72','none','stroke="#fff" stroke-width="5"'),
 kaese:p('M12 24L84 18L90 78L16 84Z','#ffc93c')+c(36,42,7,'#d79a1e')+c(64,38,5,'#d79a1e')+c(58,64,8,'#d79a1e')+c(32,68,4,'#d79a1e'),
 socke:p('M36 10H64V48Q66 60 82 66Q92 76 80 88Q50 92 40 74Q36 66 36 48Z',RO)+p('M64 60Q66 60 82 66Q92 76 80 88Q70 90 62 87Z',BL)+p('M36 22H64'),
 auto:p('M8 62V48L26 44L36 28H64L76 44L92 50V62Z',RO)+p('M34 44L41 33H49V44ZM54 33H62L69 44H54Z',BL)+c(28,64,10,'#4a4452')+c(72,64,10,'#4a4452')+c(28,64,3,'#fff')+c(72,64,3,'#fff'),
 schluessel:c(30,34,17,'none','stroke-width="12"')+p('M42 46L80 84M66 70L76 60M74 78L84 68','none','stroke-width="12"')+c(30,34,17,'none','stroke="#cfd5e0" stroke-width="7"')+p('M42 46L80 84M66 70L76 60M74 78L84 68','none','stroke="#cfd5e0" stroke-width="7"'),
 knopf:c(50,50,37,RO)+c(50,50,27,'none','stroke-width="2"')+[[42,42],[58,42],[42,58],[58,58]].map(([x,y])=>c(x,y,4,INK)).join(''),
 muschel:p('M50 88L38 80Q4 60 14 34Q28 10 50 12Q72 10 86 34Q96 60 62 80Z','#e8cfa8')+p('M50 82V16M44 80L26 24M56 80L74 24M40 78L14 44M60 78L86 44','none','stroke-width="2"'),
 murmel:c(50,50,34,'#d8f1f7')+p('M28 62Q36 24 54 40T74 36Q70 72 50 62T28 62',BL,'stroke="none"')+c(38,34,6,'#fff','stroke="none"'),
 wuerfel:`<g transform="rotate(-9 50 50)">${r(18,18,64,64,RO,12)}${[[34,34],[66,34],[50,50],[34,66],[66,66]].map(([x,y])=>c(x,y,5.5,'#fff','stroke="none"')).join('')}</g>`,
 feder:p('M18 88Q30 40 74 12Q92 34 66 58Q44 78 26 80Z','#fff')+p('M74 12Q92 34 66 58Q60 34 74 12',BL)+p('M14 94Q40 56 72 20'),
 muenzen:c(36,60,21,'#ffc93c')+c(64,64,19,'#ffc93c')+c(52,36,20,'#ffc93c')+c(52,36,13,'none','stroke-width="1.6"')+c(64,64,12,'none','stroke-width="1.6"'),
 kinokarte:`<g transform="rotate(-10 50 50)">${p('M10 28H90V44Q82 50 90 56V72H10L14 64L8 56L14 48L8 40Z',RO)}${p('M70 30V70','none','stroke-dasharray="4 4" stroke-width="2"')}${stern(42,50,1.3,'#fff')}</g>`,
 haargummi:c(50,50,28,'none','stroke-width="19"')+c(50,50,28,'none',`stroke="${BL}" stroke-width="13"`)+c(50,50,28,'none','stroke-width="1.5" stroke-dasharray="3 9" opacity=".6"'),
 pfeife:p('M10 36H56Q84 36 86 60Q84 84 60 84Q38 84 38 58H10Z',RO)+c(61,60,10,'#4a4452')+r(24,30,14,9,'#fff',1),
 papier:p('M20 34L38 16L60 22L80 30L86 54L74 78L50 86L26 78L14 58Z','#fff')+p('M20 34L44 44L38 16M44 44L60 22M44 44L56 62L86 54M56 62L50 86M56 62L26 78M44 44L14 58','none','stroke-width="2"'),
 apfel:p('M28 22Q50 32 72 22Q70 40 60 50Q70 62 72 80Q50 90 28 80Q30 62 40 50Q30 40 28 22','#ecd9a0')+p('M50 26V10','none','stroke-width="4"')+p('M50 14Q62 2 72 10Q64 20 50 14','#3f9b5c')+p('M48 48v8M53 50v7','none','stroke-width="3"'),
 kaugummi:p('M12 30L80 18L90 70L22 84Z','#fff')+p('M34 48Q40 34 52 42Q68 36 66 54Q68 66 50 64Q34 66 34 48','#a59fae'),
 tuch:p('M14 40Q24 18 44 26Q60 12 72 28Q90 34 84 56Q88 78 64 78Q48 90 34 78Q12 78 14 40','#fff')+p('M28 44Q46 40 50 60M60 32Q54 48 74 60','none','stroke-width="2"')
};
const MOTIVBILD={
 hund:()=>r(0,0,100,100,'#bfe6f2')+I.uhr.replace(r(0,0,100,100,'#ffc93c')+c(50,50,42,'#cfeaf5'),''),
 katze:()=>r(0,0,100,100,'#ffd9c2')+p('M24 46L22 12L42 28H58L78 12L76 46Q80 84 50 86Q20 84 24 46','#e39a4a')+p('M50 28v12M40 30v8M60 30v8M24 56h12M76 56h-12','none','stroke-width="3"')+c(38,52,4,INK)+c(62,52,4,INK)+p('M32 46L44 48M68 46L56 48')+p('M46 62H54L50 67Z','#ff8fa0')+p('M40 76Q50 68 60 76'),
 ente:()=>r(0,0,100,100,'#8fd8f2')+r(0,70,100,30,'#3b82c4')+p('M16 100Q8 18 52 18Q94 18 86 100Z','#fff')+c(38,44,7,INK)+c(68,44,7,INK)+p('M30 62Q52 50 78 62Q56 86 30 62','#ff8b3d')+p('M32 63Q54 67 76 63'),
 meer:()=>r(0,0,100,100,'#ff9f6b')+c(50,58,20,'#ffe38a')+r(0,58,100,42,'#3b6fa8')+p('M20 72H60M44 84H84','none','stroke="#ffe38a"'),
 berg:()=>r(0,0,100,100,'#bfe6f2')+p('M-4 78L34 20L60 60L74 42L104 78Z','#8f93a3')+p('M34 20L46 39L36 44L26 38L22 38Z','#fff')+r(0,76,100,24,'#3f9b5c')+r(40,62,26,24,'#a06a3e')+p('M34 64L53 46L72 64Z','#7a4a32')+r(49,72,8,14,'#4a2b1d'),
 torte:()=>r(0,0,100,100,'#ffd9e6')+r(16,48,68,34,'#fff6de',4)+p('M16 56Q24 68 33 56T50 56T67 56T84 56V48H16Z','#ff9fb0')+[30,50,70].map(x=>r(x-3,28,6,20,'#8fd8f2')+c(x,22,4,'#ffc93c')).join('')
};
for(const k in LEER)PLATZ['leer_'+k]=()=>svg(100,100,LEER[k]);
for(const k in KRAMBILD)PLATZ['klein_'+k]=()=>svg(100,100,KRAMBILD[k]);
for(const k in MOTIVBILD)PLATZ['motiv_'+k]=()=>svg(100,100,MOTIVBILD[k]());
PLATZ.dose=()=>svg(100,80,r(8,22,84,50,'#cfd5e0',8)+r(4,12,92,18,'#8f93a3',6)+c(50,48,11,'#ffc93c'));
PLATZ.dose_innen=()=>svg(150,100,r(0,0,150,100,'#8f93a3',10)+r(10,10,130,80,'#5f6373',6));
