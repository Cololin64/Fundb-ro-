/* Die Geschichte ab Nacht 5: die Säge, der Metzger, der verschwundene Stammkunde und was man in fremden Koffern findet.
   Der Ablauf steckt in spiel.js, hier stehen Texte, Zeichnungen und Daten. */

/* ---------- Metzger Kruse und seine Säge ---------- */
PERSONEN.kern.w=1;
PERSONEN.metzger={name:'Metzger Kruse',stimme:92};HALS.metzger=.262;
for(const q of['steht','redet','laeuft','seltsam','froh','nervoes','ertappt','sauer','steht_auf','nervoes_auf','ertappt_auf','sauer_auf','denkt','verschraenkt','zuckt','stuetzt'])FERTIG.add('metzger_'+q);
DINGE.saege={name:'Knochensäge',akk:'meine Knochensäge',er:'sie',makaber:true,tat:'Griff ansehen',falsch:'Vielleicht ist sie ein bisschen stumpf.',
 makel:[F('Flecken','fleck',45,69,1,'Dunkle Flecken auf dem Blatt. Getrocknet, aber nicht alt.','dunkle Flecken auf dem Blatt','','','#7d1a22'),F('Zahnlücke','riss',74,76,0,'Zwei Zähne fehlen. Der Stahl ist dort ganz blank.','zwei fehlende Zähne','','')]};
PALETTE.saege={h:['rot','braun','schwarz','grün'],d:['silbern'],t:'mit einem {d} Blatt',hx:['#e02020'],dx:['#2040e0']};
STELLE.saege=[20,40];INHALTFRAGE.saege='Was ist in den Griff gebrannt?';
MOTIV.saege={schwein:'ein Schweinekopf',krone:'eine Krone',stern:'ein Stern'};
RITZ.schwein=c(50,54,30,'none','stroke-width="6"')+p('M28 34L22 16L44 26M72 34L78 16L56 26','none','stroke-width="6"')+`<ellipse cx="50" cy="62" rx="14" ry="10" fill="none" stroke-width="5"/>`+c(45,62,2.5,INK)+c(55,62,2.5,INK)+c(38,46,3,INK)+c(62,46,3,INK);
GESCHICHTEN.saege={metzger:['','','Schwein. Was denn sonst? Ich bin Metzger, kein Florist.','Das ist Rost. Oder Ketchup.','Am Donnerstag, am Schinkenbein. Zack, zwei Zähne raus.','Das muss hier passiert sein. Bei Ihnen.']};
WOZU.saege={metzger:'Morgen früh um fünf kommt eine halbe Sau. Mit dem Brotmesser wird das nix.'};
D.saege=p('M12 60H82L92 72H12Z','#2040e0')+p('M12 72l4 6l4 -6l4 6l4 -6l4 6l4 -6l4 6l4 -6l4 6l4 -6l4 6l4 -6l4 6l4 -6l4 6l4 -6l4 6l4 -6l4 6l4 -6','#cfd5e0','stroke-width="1.6"')+p('M88 66Q100 24 62 18L24 20Q12 22 14 40','none','stroke-width="10"')+p('M88 66Q100 24 62 18L24 20Q12 22 14 40','none','stroke="#8f93a3" stroke-width="5"')+p('M6 34Q4 26 14 26Q28 24 30 36Q30 44 26 50Q30 60 24 68Q16 74 8 68Q2 60 6 50Q2 42 6 34Z','#e02020')+p('M13 40Q20 36 22 44V56Q18 62 13 56Z','#3b2a35','stroke-width="2"')+c(50,81,1.8,'#7d1a22','stroke="none"')+c(54,87,1.3,'#7d1a22','stroke="none"');
PLATZ.ding_saege=()=>svg(100,100,D.saege);
LEER.saege=r(0,0,100,100,'#6b3f2a')+p('M0 18Q50 8 100 20M0 86Q50 76 100 88M0 52Q30 46 60 54','none','stroke="#4a2a1c" stroke-width="2"');PLATZ.leer_saege=()=>svg(100,100,LEER.saege);
TEXTE.metzger={
 hallo:['Tach. Ist hier noch wer wach? Gut.','N’Abend! Kruse, Fleischerei Kruse, Ecke Bahnhofstraße.','Tach auch. Nicht erschrecken wegen der Schürze.'],
 suche:['Ich vermisse {meinen}. Ohne die bin ich aufgeschmissen.','Mir fehlt {mein}. Hat die einer abgegeben? Hoffentlich kein Kind.','Klingt jetzt komisch, ich weiß. Aber ich suche {meinen}.'],
 look:['{X}. Gutes Werkzeug, von meinem Vater.','Na, {x}. Eine Säge halt.','{X}. Liegt schwer in der Hand.'],
 ort:['{O}, glaube ich. Ich hatte da Lieferung.','Das war {o}. Kiste hinten offen, Säge weg.','{O}. Da hab ich den Wagen kurz stehen lassen.'],
 zeit:['Am {t} gegen {s} Uhr. Nach der Tour.','{T}, so {s} Uhr rum. Da mach ich Pause. Mettbrötchen.','Am {t}. {S} Uhr, ungefähr.'],
 makel:['Klar, {m}. Die arbeitet ja auch.','{M}. Sieht wild aus, ist aber normal.','Ja, {m}. Bei mir hat alles Flecken.'],
 keine:['Nee. Die ist wie neu.','Macken? Nix. {f}','Nicht dass ich wüsste.'],
 danke:['Prima! Kommen Sie mal vorbei, Sie kriegen eine Scheibe Wurst.','Wunderbar. Dann kann die Sau ja kommen.','Dank Ihnen! Und keine Angst, die beißt nur bei der Arbeit.'],
 weg:['Hören Sie mal, das ist mein Werkzeug!','Na, Sie machen mir Spaß. Und womit soll ich morgen arbeiten?'],
 drohung:['Danke. Jetzt passt er endlich in den Koffer.','Gut. Es sind noch zwei Beine übrig.','Danke. Sie haben kräftige Schultern. Nur so.'],
 wegwissen:['Dann eben mit den Händen. Das dauert nur länger.','Macht nichts. Der Rest läuft ja nicht weg.'],
 mdurch:['Danke. Ich war mittendrin.','Gut. Er wird sonst steif.'],mweg:['Schade. Dann bleibt er eben am Stück.','Ich finde schon etwas. Es muss ja nur scharf sein.'],
 neu:['Das? Nee. Das ist nicht von mir.','Moment. Das war da vorher nicht.','Den kenne ich nicht. Und ich kenne die Säge seit dreißig Jahren.'],
 nie:['Echt? Hab ich nie drauf geachtet.','Ist mir nicht aufgefallen.'],alt:['Ach, das ist uralt.','Das war schon bei meinem Vater.'],
 nicht:['Nee. So was hat meine nicht.','Das ist nicht an meiner dran.'],vage:['{O} oder {n}. Ich fahr so viele Touren.','Entweder {o} oder {n}. Hauptsache Lieferung.'],
 wieder:['Tach, ich noch mal. Ich brauch die wirklich.'],beweis:['Hier, Foto vom Betriebsjubiläum. Da hab ich sie in der Hand.'],ohne:['Beweis? Fragen Sie die Schweine.'],
 weg2:['Wie, weg? Wer holt denn eine Knochensäge ab?'],falsch:['Das ist keine Säge. Das sieht doch ein Blinder.'],noch:['Tach, ich noch mal.'],
 genau:['Am {t} um {s} Uhr und vier Minuten. Da hat er aufgehört zu zappeln.','{T}, {s} Uhr elf. Es wurde gerade ruhig.']};
EHRLICHWEG.metzger=TEXTE.metzger.weg;
ABSCHLUSS.metzger={
 wozu:{h:[WOZU.saege.metzger],b:['Zum Sägen.'],m:['Er passt sonst nicht in die Schublade.','Zum Teilen. Teilen ist etwas Schönes, sagt man.']},
 gemerkt:{h:['Kühlhaus auf, Haken leer. Da wird dir kalt, auch ohne Kühlhaus.'],b:['Einfach so.'],m:['Es ging auf einmal nicht mehr weiter. Mitten im Knie.']},
 heute:{h:['Schlafen bis vier. Dann Wurst.','Schürze waschen. Die Leute im Bus gucken schon.'],b:['Nichts.'],m:['Aufräumen. Es liegt noch überall etwas.','Ich habe noch jemanden da.']},
 suchen:{h:['Beim Kollegen in der Weststadt. Der leiht mir eine, aber dann redet er ein Jahr davon.'],b:['Woanders.'],m:['Muss ich nicht. Es geht auch mit Geduld.']},
 boese:{h:['Ach wat. Bei der Schürze hätt ich mir auch nicht getraut.'],b:['Ja.'],m:['Nein. Ich bin hungrig.']}};
EIGEN.metzger={wurst:{q:'Was ist heute im Angebot?',h:['Mettwurst! Und Leberkäse, solange er warm ist.'],b:['Alles.'],m:['Etwas Neues. Es war sehr höflich. Spielte wohl nicht mehr mit.']},schuerze:{q:'Ist das auf Ihrer Schürze echt?',h:['Schwein, Rind, Senf. Das unten links ist Kirschmarmelade.'],b:['Farbe.'],m:['Noch.']}};
MONSTER.metzger={sicht:['{X}. Sie liegt auf der Seite. Die Zähne zeigen zu Ihnen.','{X}. Und noch ein bisschen klebrig, nicht?'],story:['Das ist nicht vom Schwein.','Ach das. Das war der Letzte. Der hat gezappelt.','Das ist von ihm. Es war sehr viel mehr.'],neu:['Das kam, als er sich gewehrt hat.','Das ist von dem Reißverschluss.']};
NICHTDA.metzger=['Mist. Na, danke fürs Gucken.'];INHALTSATZ.metzger={drin:['{N}.'],motiv:['{N}. Hat mein Vater reingebrannt.','{N}, na klar. Handarbeit.'],leer:['Nix.']};
KLEINWOZU.metzger=['Privat.'];LUECKE.metzger=['Und noch was.'];
KARTEI.metzger={seit:'Fleischerei Kruse, Bahnhofstraße',text:'Metzger in dritter Generation. Laut, herzlich, riecht nach Räucherkammer. Die Flecken auf der Schürze sind vom Schwein.',eigen:'Redet über Wurst. Nie über Menschen.'};
WESEN.metzger={grund:'froh',w:.3,doppel:''};
PLAUSCH.metzger=[{q:'Was machen Sie morgen in die Wurst?',e:['Majoran, Pfeffer und ein Geheimnis. Das Geheimnis ist mehr Majoran.','Schwein, Salz, Liebe. Hauptsächlich Schwein.'],d:['Wen, meinen Sie?','Das weiß ich erst, wenn ich fertig bin.','Morgen? Der ist heute noch ganz frisch.']}];
AERGER.metzger=AERGER.blum;

/* ---------- Was in fremden Koffern liegt ---------- */
// mk = makaber: kommt nur nach Plan, nie zufällig. fund = was man beim Ansehen denkt.
const MAKABER={
 knochen:{g:'m',w:'Knochen',k:2,mk:1,fund:'Zu groß für ein Huhn. An einem Ende sind gerade Sägespuren.',spur:'Ein Knochen mit geraden Sägespuren lag in einem Fundstück.'},
 finger:{g:'m',w:'Finger mit Ring',k:1,mk:1,fund:'Er ist kalt. Der Nagel ist frisch geschnitten. Der Rest auch.',spur:'Ein Finger. Sauber abgetrennt, der Ring sitzt noch.'},
 ohr:{g:'n',w:'Ohr',k:1,mk:1,fund:'In Zeitungspapier gewickelt. Die Zeitung ist von morgen.',spur:'Ein Ohr, eingewickelt in die Zeitung von morgen.'},
 auge:{g:'n',w:'Auge im Glas',k:1,mk:1,fund:'Man kann das Glas drehen, wie man will. Es sieht Sie trotzdem an.',spur:'Ein Auge im Glas. Es sieht einen an.'}};
// Das persönliche Stück des Verschwundenen. Der wichtigste Hinweis.
const ERBSTUECK={
 blum:{g:'f',w:'zerrissene Fliege',k:1,fund:'Rot. Auf der Rückseite ist ein kleiner Springer eingestickt. Der Knoten ist viel zu eng.',spur:'Eine zerrissene rote Fliege mit einem gestickten Schachspringer.'},
 kern:{g:'f',w:'gerissene Perlenkette',k:1,fund:'Gelbe Perlen, der Verschluss ist verbogen. Sie riecht nach Salbeibonbon.',spur:'Eine gerissene gelbe Perlenkette. Sie riecht nach Salbeibonbon.'},
 nico:{g:'n',w:'Stück gelber Stoff',k:1,fund:'Ein Fetzen von einem Kapuzenpullover, die weiße Kordel hängt noch dran. Riecht nach Knoblauchsoße.',spur:'Ein Fetzen von einem gelben Kapuzenpullover. Riecht nach Knoblauchsoße.'},
 yildiz:{g:'n',w:'abgerissenes Abzeichen',k:1,fund:'Gelb, mit einer Sieben. Ein Stück rote Jacke hängt noch daran.',spur:'Ein abgerissenes gelbes Abzeichen mit einer Sieben.'},
 albrecht:{g:'n',w:'Stethoskop',k:2,fund:'Wenn man es sich ins Ohr steckt, hört man etwas schlagen. Sehr langsam.',spur:'Ein Stethoskop, in dem noch etwas schlägt.'},
 pfeiffer:{g:'n',w:'zertretenes Headset',k:1,fund:'Es ist noch verbunden. Jemand atmet.',spur:'Ein zertretenes Headset. Die Verbindung steht noch.'},
 harms:{g:'f',w:'nasse Kapitänsmütze',k:2,fund:'Sie ist klatschnass. Seit Tagen hat es nicht geregnet.',spur:'Eine klatschnasse Kapitänsmütze.'},
 ida:{g:'m',w:'abgeschnittener Zopf',k:2,fund:'Kastanienbraun, unten eine grüne Schleife. Sehr ordentlich geflochten. Sehr ordentlich abgeschnitten.',spur:'Ein abgeschnittener brauner Zopf mit grüner Schleife.'}};
for(const w in ERBSTUECK)MAKABER['erb_'+w]={...ERBSTUECK[w],mk:1};
Object.assign(KLEIN,MAKABER);
for(const k in MAKABER)PALETTE[k]={h:['rot'],d:['blau']};
Object.assign(WERT,{knochen:15,finger:40,ohr:25,auge:30,...Object.fromEntries(Object.keys(ERBSTUECK).map(w=>['erb_'+w,10]))});
MARKT.makaber=['Endlich vollständig.','Passt. Haben Sie auch den linken?','Danke. Ich hole den Rest persönlich ab.','Das ist meins. Woher haben Sie das?'];
const HAUT='#e3c3ae',HAUTD='#c39a88';
Object.assign(KRAMBILD,{
 knochen:`<g transform="rotate(-32 50 50)">${p('M20 42Q8 38 10 28Q14 18 24 24Q30 14 38 22Q42 30 36 38H66Q74 38 76 40V60Q74 62 66 62H36Q42 70 38 78Q30 86 24 76Q14 82 10 72Q8 62 20 58Q16 50 20 42Z','#efe6d0')}${p('M76 40V60','none','stroke="#8c2a33" stroke-width="4"')}${p('M34 46Q48 50 62 46M40 55H58','none','stroke="#cbbf9f" stroke-width="2"')}</g>`,
 finger:`<g transform="rotate(24 50 50)">${p('M36 88V32Q36 12 50 12Q64 12 64 32V88Q50 94 36 88Z',HAUT)}${p('M56 14Q64 20 64 32V88Q60 90 57 90Q62 50 56 14Z',HAUTD,'stroke="none"')}${p('M41 18Q50 12 59 18V32Q50 38 41 32Z','#f3e3da')}${p('M38 50Q50 54 62 50M38 55Q50 59 62 55','none','stroke-width="1.8"')}${p('M34 68H66V78H34Z','#ffc93c')}${c(50,68,6,'#2040e0')}${p('M36 88Q50 95 64 88','none','stroke="#8c2a33" stroke-width="5"')}</g>`,
 ohr:p('M10 62L30 22L84 30L92 74L52 92Z','#e9e2d2')+p('M22 58L40 64M26 48L46 54M62 74L82 66M64 82L80 74','none','stroke="#a59fae" stroke-width="2"')+p('M40 70Q28 36 52 26Q76 22 74 46Q72 58 64 64Q60 80 48 78Q42 76 40 70Z',HAUT)+p('M48 62Q40 40 54 36Q66 34 64 48Q62 54 56 54Q54 62 50 64','none',`stroke="${HAUTD}" stroke-width="4"`)+p('M48 62Q40 40 54 36Q66 34 64 48','none','stroke-width="2"'),
 auge:r(22,24,56,64,'#cfe6e2',10)+r(22,40,56,48,'#b7d8c6',10,'opacity=".9"')+r(26,12,48,16,'#c9963c',4)+c(50,62,19,'#fffaf0')+c(50,62,9.5,'#5a8a6a')+c(50,62,4.6,INK)+c(46,58,2.4,'#fff','stroke="none"')+p('M34 54Q38 58 40 56M66 72Q62 68 60 70M36 72Q40 70 41 72','none','stroke="#c0473f" stroke-width="1.6"')+p('M50 81Q48 86 52 88','none','stroke="#c0473f" stroke-width="2.4"')+p('M29 34V74','none','stroke="#fff" stroke-width="3" opacity=".7"'),
 erb_blum:p('M50 50L16 30Q8 50 16 72Z','#c23b3b')+p('M50 50L82 28L78 42L90 50L80 58L84 72Z','#c23b3b')+r(41,40,18,20,'#a02c30',4)+p('M26 44Q34 50 26 58M72 44Q66 50 72 56','none','stroke="#7d1a22" stroke-width="2"')+p('M20 60L28 66','none','stroke="#5a1016" stroke-width="5"'),
 erb_kern:p('M14 34Q30 82 58 76Q84 66 86 26','none','stroke-width="2"')+[[14,34],[18,46],[25,58],[34,68],[46,75],[59,75],[70,67],[78,55],[83,41],[86,27]].map(([x,y])=>c(x,y,6,'#ffd45c')).join('')+c(40,28,5,'#ffd45c')+c(58,42,5,'#ffd45c')+c(48,92,4.4,'#ffd45c')+p('M10 26L18 22','none','stroke-width="4"'),
 erb_nico:p('M16 26L44 18L60 24L84 16L88 50L76 62L82 82L56 78L40 88L22 76L26 54L12 46Z','#ffc93c')+p('M30 30Q34 54 28 72M62 28Q58 50 66 72','none','stroke="#d79a1e" stroke-width="2.4"')+p('M44 24Q40 48 50 60Q58 70 50 84','none','stroke-width="7"')+p('M44 24Q40 48 50 60Q58 70 50 84','none','stroke="#fff" stroke-width="3.4"')+p('M66 66Q76 60 78 72Q70 78 66 66','#7d1a22','stroke="none" opacity=".8"'),
 erb_yildiz:p('M10 30L34 16L64 22L90 14L86 60L92 84L58 78L30 90L16 66Z','#b3373c')+p('M28 26H72V56Q72 72 50 82Q28 72 28 56Z','#f0b62f')+p('M39 38H60L48 66','none','stroke-width="6"')+p('M10 30l5 4l-2 6l6 3','none','stroke-width="2"'),
 erb_albrecht:p('M26 12Q18 48 44 54Q72 48 66 12','none','stroke-width="9"')+p('M26 12Q18 48 44 54Q72 48 66 12','none','stroke="#5a6275" stroke-width="5"')+p('M45 54Q44 84 66 82Q80 80 78 66','none','stroke-width="9"')+p('M45 54Q44 84 66 82Q80 80 78 66','none','stroke="#5a6275" stroke-width="5"')+c(78,58,13,'#c9d0db')+c(78,58,7,'#8d97a8')+c(26,11,5,INK)+c(66,11,5,INK),
 erb_pfeiffer:p('M20 66Q14 20 50 18Q80 18 82 46','none','stroke-width="11"')+p('M20 66Q14 20 50 18Q80 18 82 46','none','stroke="#4a4a5e" stroke-width="6"')+r(10,58,22,26,'#3b3a4c',7)+p('M82 46L74 56L86 62L78 74','none','stroke-width="6"')+p('M30 78Q48 92 60 84','none','stroke-width="6"')+c(62,83,6,'#3b3a4c')+c(21,71,3.6,'#62d0ff','stroke="none"'),
 erb_harms:p('M18 52Q12 24 50 20Q88 24 82 52Q50 40 18 52Z','#f4f1ea')+p('M18 50Q50 38 82 50V62Q50 50 18 62Z','#2c3a5e')+p('M16 62Q50 48 84 62Q80 76 66 70Q50 62 34 70Q20 76 16 62Z','#231d30')+c(50,36,8,'#e3b04a')+p('M50 31v10M46 38q4 4 8 0','none','stroke-width="2"')+p('M30 80q-4 8 0 10q4 -2 0 -10M56 78q-4 8 0 10q4 -2 0 -10M74 82q-4 8 0 10q4 -2 0 -10','#8fd8f2','stroke-width="1.6"'),
 erb_ida:`<g transform="rotate(28 50 50)">${[14,27,40,53,66].map((y,i)=>p(`M36 ${y}Q50 ${y+16} 64 ${y}Q68 ${y+12} 50 ${y+18}Q32 ${y+12} 36 ${y}Z`,'#8a4f30')).join('')}${p('M40 84L44 98M50 84V99M60 84L56 98','none','stroke-width="4"')}${p('M38 78H62V86H38Z','#5a7a4a')}${p('M38 82L24 74V92ZM62 82L76 74V92Z','#5a7a4a')}${p('M34 14H66','none','stroke="#5b3520" stroke-width="6"')}</g>`});
for(const k in MAKABER)PLATZ['klein_'+k]=()=>svg(100,100,KRAMBILD[k]);
for(const k of['knochen','finger','ohr','auge',...['blum','kern','nico','yildiz','albrecht','pfeiffer','harms','ida'].map(w=>'erb_'+w)])FERTIG.add('klein_'+k); // Collins Bilder, Blut aus blut.py
const FUNDPLAN={6:'knochen',7:'erb',8:'finger',9:'ohr',10:'auge'};

/* ---------- Der Verschwundene ---------- */
// Drei Merkmale vom Aushang, jede Nacht eines mehr. geruecht = was Nachbarn erzählen.
const OPFER={
 blum:{m:['Ging abends gern um den Block.','Spielt allein Brettspiele.','Trug zuletzt eine rote Fliege.'],geruecht:'Im Café steht seit Tagen ein Schachbrett. Mitten in der Partie. Und keiner zieht.'},
 kern:{m:['Redete mit jedem.','Verteilte Bonbons im Bus.','Trug zuletzt eine gelbe Perlenkette.'],geruecht:'In der Lindenstraße sitzt eine Katze am Fenster und schreit. Die Nachbarn sagen, seit Tagen macht da keiner auf.'},
 nico:{m:['War immer müde.','Aß jeden Tag beim selben Imbiss.','Trug zuletzt einen gelben Kapuzenpullover.'],geruecht:'Der Mann vom Dönerladen hat gefragt, wo sein bester Kunde bleibt. In der Schule fehlt auch einer.'},
 yildiz:{m:['War jede Nacht unterwegs.','Auf die Minute pünktlich.','Trug zuletzt eine rote Dienstjacke.'],geruecht:'Die Linie 7 fährt jetzt ein anderer. Der grüßt nicht. Der blinkt nicht mal.'},
 albrecht:{m:['Schlief sehr wenig.','Trank heimlich Kakao.','Trug zuletzt einen weißen Kittel.'],geruecht:'In der Klinik suchen sie jemanden für die Nachtschicht. Von heute auf morgen. Der Spind ist noch voll.'},
 pfeiffer:{m:['War immer in Eile.','Fütterte morgens um sechs die Enten.','Trug zuletzt einen hellblauen Anzug.'],geruecht:'Unten am Teich schreien die Enten. Der Mann im Anzug, der sie immer füttert, kommt nicht mehr.'},
 harms:{m:['Hatte immer Zeit.','Duzte jeden.','Trug zuletzt eine weiße Mütze.'],geruecht:'Am Hafen steht eine Bank leer, die seit zehn Jahren nicht leer war.'},
 ida:{m:['War sehr leise. Erst am dritten Tag hat es jemand bemerkt.','Entschuldigte sich oft.','Trug zuletzt eine rosa Strickjacke.'],geruecht:'In der Bibliothek brennt seit Nächten Licht. Aber die Tür ist zu, und die Bücher stapeln sich davor.'}
};
// Wenn man einem Toten auf den Kopf zusagt, dass er tot ist.
const TOTGESAGT={
 wahr:['Wer hat Ihnen das gesagt?','Tot. Ach ja. Das war es, was sich so komisch angefühlt hat.','Schade. Ich hatte mich gerade daran gewöhnt, jemand zu sein.'],
 noch:['Noch nicht. Aber gut geraten.','Ich? Nein. Ich habe nie gelebt.'],
 falsch:{blum:'Tot? Ich bitte Sie. Ich habe heute Abend noch Tee getrunken. Glaube ich.',kern:'Tot? Also so was! Ich habe Kuchen im Ofen!',nico:'Alter. Was? Ich bin nur müde!',yildiz:'Mein Freund, fassen Sie mal an. Warm. Und jetzt fahre ich lieber.',albrecht:'Ich habe Puls. Ich habe eben nachgesehen. Sehen Sie auch mal bei sich nach.',pfeiffer:'Tot? Das hätte in meinem Kalender gestanden!',harms:'Nee. Das wüsst ich. Oder? Nee.',ida:'Oh. Oh nein. Bin ich …? Nein. Nein, ich glaube nicht. Entschuldigung.',metzger:'Seh ich so aus? Ich bin Metzger. Wenn hier einer weiß, was tot ist, dann ich.'}
};
/* Ab Nacht 8 haben auch die Lebenden Angst */
TOTGESAGT.wahrD=['Wer hat dir das gesagt?',...TOTGESAGT.wahr.slice(1)];
const ANGST={
 blum:['Guten Abend. Verzeihen Sie, ich bin gerannt. Ich renne sonst nie.','Guten Abend. Schließen Sie bitte hinter mir ab.'],
 kern:['Mein Herz, machen Sie schnell. Da draußen geht einer hinter allen her.','Abend. Ich habe die ganze Treppe über laut gesungen. Damit ich nichts höre.'],
 nico:['Bro, mach die Tür zu. Mach die Tür zu!','Hey. Draußen brennt keine Laterne mehr. Keine einzige.'],
 yildiz:['Ich habe heute fünf Minuten. Der Bus ist voll, und ich habe niemanden einsteigen lassen.','Guten Abend. Ich lasse den Motor laufen. Fragen Sie nicht.'],
 albrecht:['Schnell bitte. In der Notaufnahme sitzen Leute, die keiner angemeldet hat.','Abend. Mein Puls ist hundertzehn. Das ist er nie.'],
 pfeiffer:['Ich zahle, was Sie wollen, wenn ich hier zehn Minuten stehen darf.','Mein Telefon klingelt. Es ist meine eigene Nummer.'],
 harms:['Moin. Mach’s kurz. Der Nebel kommt schon unter der Tür durch.','Moin. Hab sechs Stürme überlebt. Aber so was hab ich noch nich gehört.'],
 ida:['Bitte. Bitte lassen Sie mich einen Moment hinter den Tresen. Oh. Nein? Entschuldigung.','Jemand hat draußen meinen Namen gesagt. Ganz oft hintereinander.']
};
const EREIGNIS_TEXTE={
 geruecht:{an:['Ich habe nichts verloren. Ich muss nur mit jemandem reden.','Haben Sie den Aushang gesehen?'],aus:['Ich sage ja nichts. Aber man macht sich Gedanken.','Schließen Sie heute gut ab.']},
 stueckwerk:{da:['Guten Abend. Ich habe etwas verloren.','Von mir.'],
  raetsel:{knochen:'Es hat mich aufrecht gehalten. Seitdem gehe ich so schief.',finger:'Ich habe damit auf Leute gezeigt. Und einmal Ja gesagt.',ohr:'Es saß links. Seitdem kommt alles nur von einer Seite.',auge:'Es hat alles gesehen. Es sieht Sie auch jetzt an.'},
  richtig:['Ja. Das ist meins. Es passt noch.','Danke. Sie sind der Erste, der hinsieht.'],falsch1:'Das ist nicht von mir. Das ist von dem anderen. Einmal dürfen Sie sich irren.',
  luege:['Sie lügen. Ich kann es hören. Ein bisschen.','Dann suche ich bei Ihnen zu Hause. Sie schlafen ja so fest.'],leer:'Nein. Hier riecht es auch nicht nach mir. Entschuldigen Sie die Störung.'}
};
/* Etwas in der Schublade (ab Nacht 8) */
const TRUHE=['','In der Schublade hat sich etwas bewegt.','Die Schublade klappert. Sie schiebt sich von selbst einen Fingerbreit auf.','Aus dem Spalt schauen vier Finger. Die Schublade geht auf.'];
Object.assign(ENDEN,{
 truhe:{t:'Fundsache Nummer 43',x:['Die Schublade ging auf, ganz langsam, und eine sehr lange Hand hat Sie am Ärmel genommen. Nicht grob. Eher so, wie man etwas zurücklegt.','Am nächsten Abend schaut jemand Neues in die Schublade. Zwischen Koffer und Regenschirm liegt ein Namensschild. Es ist noch warm.'],k:'Wenn die Schublade klappert: Hände weg. Auch wenn es eine Frage kostet.'},
 totengast:{t:'Nachruf',x:['Sie haben einem Toten seine Sachen gegeben. Jetzt hat er alles, was er braucht. Fast alles.','Er nimmt Ihre Hand, als wollte er sich bedanken. Seine ist kalt, und er lässt nicht mehr los. In der Zeitung von morgen stehen Sie schon drin.'],k:'Der Aushang, die Mails, das Fundstück: Man konnte wissen, wer tot ist. Tragen Sie es in die Spurenakte ein.'},
 ersatzteil:{t:'Ersatzteil',x:['„Auch nicht meins“, sagt er. „Aber Ihres würde passen.“ Er hat recht.','Olga findet am Morgen ein sehr ordentliches Büro. In der Blechdose liegt etwas Neues. Sie macht die Schublade wieder zu und kündigt.'],k:'Hören Sie genau hin, was ihm fehlt. Beim zweiten Fehler bedient er sich selbst.'}
});
ENDEN.feierabend.x[1]=ENDEN.feierabend.x[1].replace('Sie schließen das Fenster','Die Schublade ist leer und bleibt es heute auch. Sie schließen das Fenster');
const AUFREGUNG=['{n} hat sehr laut geschrien.','{n} hat die Polizei gerufen und danach den Pfarrer.','{n} will nie wieder etwas verlieren.'];
REGELN.push('Was liegen bleibt, <b>liegt morgen noch in der Schublade</b>. Nach ein paar Tagen kommt es ins Lager.');
const ICON_NEU={akte:r(14,12,72,78,'#c9a26a',4)+r(24,20,52,62,'#fff6de',2)+c(44,44,13,'#cfe6f2')+p('M54 54L68 70','none','stroke-width="7"')+p('M32 28H66M32 72H48','none','stroke-width="3"')};

// Verfall der Toten: drei Schichten je Gesicht, erzeugt von verfall.py
for(const w of['blum','kern','nico','niklas','yildiz','albrecht','pfeiffer','harms','ida','metzger','kowalski','nguyen','anselm','lauenstein','rosalba','fridolin','haeberle','huber','mira','kevin'])for(const t of[1,2,3])FERTIG.add(w+'_tot'+t);
