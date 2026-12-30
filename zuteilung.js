/* Wer kann was verlieren? Jedes Fundstück gehört zu einem festen Kreis von drei bis vier Leuten, ein paar Sachen hat jeder.
   Auch Betrüger bleiben in ihrem Kreis, sonst verrät schon das Ding, wer lügt. Dinge für nur eine Person stehen in sachen.js (PERS). */
const ALLE='alle';
const KREIS={
 schirm:ALLE,boerse:ALLE,bund:ALLE,
 teddy:['kern','yildiz','albrecht','niklas'],
 uhr:['blum','kern','pfeiffer','harms'],
 tasche:['blum','kern','albrecht','ida'],
 kanne:['yildiz','albrecht','harms','niklas'],
 kamera:['blum','nico','ida','niklas'],
 spieluhr:['blum','kern','harms','ida'],
 koffer:['blum','nico','pfeiffer','harms'],
 brille:['kern','albrecht','pfeiffer','ida'],
 trompete:['blum','nico','yildiz','niklas'],
 buch:['nico','kern','pfeiffer','ida'],
 kugel:['kern','yildiz','harms','niklas']};
const darf=(wer,ding)=>{const k=KREIS[ding];return!k||k==ALLE||k.includes(wer)};

/* ---------- Zeichen auf Anhängern und in Schneekugeln. Jedes passt scheinbar zu jemandem, es heißt aber nichts. ---------- */
const ZEICHEN={
 krone:p('M16 78V30L34 50L50 20L66 50L84 30V78Z','#ffc93c')+r(16,70,68,14,'#e8a91c',3)+c(50,20,5,'#e2483d')+c(16,28,5,'#e2483d')+c(84,28,5,'#e2483d')+c(50,58,5,'#3b82c4'),
 stern:p('M50 8L62 37L93 40L69 60L77 91L50 74L23 91L31 60L7 40L38 37Z','#ffc93c')+p('M50 26V60','none','stroke="#fff3c4" stroke-width="4" opacity=".7"'),
 anker:c(50,20,9,'none','stroke-width="8"')+p('M50 29V84M30 42H70M18 60Q22 86 50 86Q78 86 82 60','none','stroke-width="8"'),
 bus:r(8,26,84,48,'#d8352b',7)+r(16,34,16,16,'#cdeee8',2)+r(37,34,16,16,'#cdeee8',2)+r(58,34,16,16,'#cdeee8',2)+r(79,34,9,30,'#cdeee8',2)+p('M8 58H78','none','stroke-width="3"')+c(28,76,9,'#4a4452')+c(72,76,9,'#4a4452'),
 pferd:p('M30 88H74V80Q68 74 70 58Q72 26 48 14L46 24L36 28Q26 40 20 54Q22 64 32 62L46 54Q48 66 36 78L30 82Z','#f0dfb8')+c(45,36,3.4,INK)+p('M56 22Q66 36 62 56','none','stroke-width="3"'),
 ente:p('M12 58Q26 66 38 54Q28 26 50 20Q72 18 70 42Q92 48 88 66Q82 86 52 86Q18 86 12 58Z','#ffc93c')+p('M68 32L86 36L70 46Z','#ff8b3d')+c(58,34,3.6,INK)+p('M44 62Q56 74 72 62','none','stroke-width="3"'),
 buch:p('M50 28Q30 16 8 24V78Q30 70 50 82Q70 70 92 78V24Q70 16 50 28Z','#fff6de')+p('M50 28V82M18 38Q30 34 42 40M18 52Q30 48 42 54M58 40Q70 34 82 38M58 54Q70 48 82 52','none','stroke-width="3"'),
 katze:p('M22 46L20 12L42 28H58L80 12L78 46Q82 86 50 88Q18 86 22 46','#e39a4a')+c(38,52,4.4,INK)+c(62,52,4.4,INK)+p('M46 64H54L50 69Z','#ff8fa0')+p('M10 56L28 60M10 70L28 68M90 56L72 60M90 70L72 68','none','stroke-width="3"'),
 herz:p('M50 86Q8 56 16 32Q24 12 42 20Q50 24 50 34Q50 24 58 20Q76 12 84 32Q92 56 50 86Z','#ff6b5e'),
 turm:p('M36 88L42 32H58L64 88Z','#fff6de')+p('M40 50H60L62 66H38Z','#d8352b')+r(39,20,22,13,'#ffc93c',2)+p('M36 20Q50 4 64 20Z','#d8352b')+p('M62 24L94 14V36L62 30ZM38 24L6 14V36L38 30Z','#fff3c4','stroke="none" opacity=".8"')};
const zeichenBild=k=>svg(100,100,ZEICHEN[k]);

/* ---------- Zwei neue Fundstücke ---------- */
const neuesDing=(k,name,akk,er,tat,falsch,makel,pal,stelle,frage,motiv,gesch,wozu,zeichnung,innen)=>{
 DINGE[k]={name,akk,er,tat,falsch,makel};PALETTE[k]=pal;STELLE[k]=stelle;INHALTFRAGE[k]=frage;MOTIV[k]=motiv;
 GESCHICHTEN[k]=Object.fromEntries(Object.entries(gesch).map(([w,l])=>[w,['','',...l]]));WOZU[k]=wozu;
 D[k]=zeichnung;PLATZ['ding_'+k]=()=>svg(100,100,D[k]);LEER[k]=innen;PLATZ['leer_'+k]=()=>svg(100,100,LEER[k])};
neuesDing('bund','Schlüsselbund','meinen Schlüsselbund','er','Anhänger umdrehen','Einer der Schlüssel klemmt manchmal.',
 [M_('Klebeband','flicken',30,66,1,'Um einen Schlüssel ist blaues Klebeband gewickelt.','blaues Klebeband um einen Schlüssel'),M_('Kratzer','kratzer',72,64,0,'Quer über den Anhänger geht ein Kratzer.','ein Kratzer auf dem Anhänger')],
 {h:['silbern','golden','kupfern'],d:['rot','blau','grün','gelb','schwarz','orange'],t:'mit einem {d} Anhänger',hx:['#e02020'],dx:['#2040e0']},[46,30],'Was ist auf dem Anhänger?',
 {anker:'ein kleiner Anker',bus:'ein roter Bus',pferd:'ein Schachpferd',ente:'eine Ente',buch:'ein aufgeschlagenes Buch',katze:'eine Katze',herz:'ein Herz'},
 {blum:['Ich verwechsle sie ständig. Das Klebeband ist der Haustürschlüssel.','Klebeband? Das hat der Schlosser so gemacht.','Er hing neben dem Kleingeld. Kleingeld ist rücksichtslos.','Der ist ganz frisch, vermute ich.'],
  kern:['Blau ist die Haustür! Sonst stehe ich da und probiere, bis es hell wird.','Das ist, damit er nicht rostet, mein Herz.','Das war die Katze. Die spielt damit.','Ach, das ist nur ein Haar.'],
  nico:['Das ist der für unten. Im Dunkeln fühl ich den so.','Hat der Hausmeister drangemacht, glaub ich.','Ich mach damit Flaschen auf. Sag’s nicht meiner Mum.','Das ist nur Dreck.'],
  yildiz:['Blaues Band heißt: Haustür. Meine Kinder können ihn so auch finden.','Das ist Werksausstattung.','Mein Wechselgeld. Es kratzt an allem.','Der ist von heute, glaube ich.'],
  albrecht:['Markierung. Blau heißt Wohnung. Um vier Uhr früh denke ich nicht mehr.','Isolierband. Gegen Stromschlag.','Kitteltasche. Schere.','Lichtreflex.'],
  pfeiffer:['Damit ich nachts den richtigen erwische. Der Bewegungsmelder ist defekt. Seit März.','Ein Farbleitsystem. Gibt es in jeder guten Firma.','Ich drehe ihn, wenn ich telefoniere. Also immer.','Unmöglich. Das ist Edelstahl.'],
  harms:['Backbord is der für die Haustür. Den hab ich markiert, sonst find ich nich rein.','Das hält den Rost ab.','Hab damit mal ’ne Dose Ölsardinen aufgemacht. Oder zehn.','Da is nix. Das is Tang.'],
  ida:['Ich beschrifte alles. Hier war kein Platz für ein Schild, also nur ein Band.','Das, äh, war im Geschäft schon so.','Ich halte ihn so fest, wenn ich nachts nach Hause gehe. Mit dem Ring am Finger.','Ich glaube, das ist nur Staub?']},
 {blum:'Um hineinzukommen. Im Moment lässt mich der Nachbar durchs Fenster.',kern:'Na, für die Haustür! Und für den Keller, da stehen meine Einmachgläser.',nico:'Haustür. Klingeln ist nicht, meine Mum hat Frühschicht.',yildiz:'Haustür, Keller, Fahrradschloss. Die Fahrräder gehören den Kindern, das Schleppen mir.',albrecht:'Wohnung und Spind. Zurzeit wohne ich im Spind.',pfeiffer:'Wohnung, Briefkasten, und einer, von dem ich nicht mehr weiß, wofür er ist. Der macht mir Sorgen.',harms:'Haustür und Briefkasten. Kommt eh nur Werbung. Aber die kommt pünktlich.',ida:'Haustür und Briefkasten. Und der kleine ist für mein Tagebuch. Oh. Das hätte ich nicht sagen sollen.'},
 c(50,24,17,'none','stroke-width="8"')+c(50,24,17,'none','stroke="#cfd5e0" stroke-width="3.5"')+`<g transform="rotate(24 44 38)">${c(40,48,11,ROT_)+c(40,48,4,'#fff6de')+p('M36 58H44V92H54V86H48V80H54V74H44M36 58V96H44V92',ROT_)}</g>`+`<g transform="rotate(4 50 38)">${c(50,50,10,ROT_)+c(50,50,3.6,'#fff6de')+p('M46 59H54V95H46Z',ROT_)+p('M54 80H61V86H54M54 70H59V75H54',ROT_)}</g>`+`<g transform="rotate(-26 56 38)">${r(52,42,26,40,BLAU_,6)+c(65,49,3.4,'#fff6de')}</g>`,
 r(0,0,100,100,BLAU_)+c(50,8,5,'#fff6de')+r(12,18,76,74,'#fff6de',8));
neuesDing('kugel','Schneekugel','meine Schneekugel','sie','Schütteln und hineinsehen','Der Schnee fällt vielleicht etwas langsam.',
 [M_('Sprung','riss',36,30,1,'Ein Sprung im Glas. Es tropft nicht, noch nicht.','ein Sprung im Glas'),M_('Preisschild','sticker',70,86,0,'Unten klebt ein Rest vom Preisschild.','ein Rest vom Preisschild')],
 {h:['rot','blau','grün','schwarz','weiß'],d:['golden','silbern','gelb','rot'],t:'mit einem {d} Rand unter dem Glas',hx:['#e02020'],dx:['#2040e0']},[60,78],'Was steht in der Kugel?',
 {anker:'ein kleiner Anker',bus:'ein roter Doppeldeckerbus',turm:'ein Leuchtturm',katze:'eine Katze',ente:'eine gelbe Ente',herz:'ein Herz'},
 {kern:['Die ist mir beim Staubwischen aus der Hand gehopst. Hopp, sagte sie, und dann klirr.','Das ist kein Sprung, das ist Eis!','Drei Mark achtzig! Das kratze ich nicht ab, das ist ein Beweis!','Das ist ein Fussel, mein Herz.'],
  yildiz:['Vollbremsung. Sie stand auf dem Armaturenbrett. Einmal.','Das gehört zur Winterlandschaft.','Meine Tochter hat sie vom Taschengeld gekauft. Das Schild bleibt dran.','Da klebt nur Staub.'],
  harms:['Is mir aus der Koje gerollt. Windstärke zwanzig. Na gut, ich hab sie umgestoßen.','Das is ’n Haar vom Kater.','Hab ich nie abgekriegt. Hab’s mit Spucke versucht. Drei Jahre lang.','Das is ’n Algenrest.'],
  niklas:['Hab getestet, ob sie einen Sturz vom Schreibtisch aushält. Ergebnis: fast.','Das ist ein Designmerkmal. Ganz bestimmt.','Vier Euro neunundneunzig. Ich lass das dran, damit ich mich weiter ärgere.','Keine Ahnung, was da klebt.']},
 {kern:'Die hat mir meine Schwester mitgebracht. Sie wollte mir eine lange Nase machen, und jetzt steht sie bei mir auf dem Klavier.',yildiz:'Ein Mitbringsel von meiner Tochter. Aus dem ersten Urlaub ohne mich.',harms:'Hat mir einer mitgebracht, der noch wegfährt. Ich guck da rein, wenn’s draußen nich schneit.',niklas:'Mitbringsel von ’nem Kumpel. Hässlich, oder? Ich lieb sie.'},
 c(50,42,36,'#d8f1f7')+p('M22 60Q50 48 78 60Q72 76 50 78Q28 76 22 60Z','#fff','stroke="none"')+[[34,30],[64,24],[70,44],[27,46],[52,18],[44,42],[58,52],[38,55],[60,36],[50,31],[72,33],[33,40]].map(([x,y],i)=>c(x,y,i%3?2.4:3.6,'#fff','stroke="none"')).join('')+c(50,42,36,'none')+p('M28 28Q36 14 50 13','none','stroke="#fff" stroke-width="4"')+r(20,70,60,9,BLAU_,4)+p('M22 79H78L86 95H14Z',ROT_),
 r(0,0,100,100,'#cdeee8')+c(50,46,45,'#e4f6fa')+p('M10 66Q50 54 90 66Q80 90 50 91Q20 90 10 66Z','#fff','stroke-width="2"')+r(10,90,80,14,ROT_,3)+[[24,30],[74,22],[82,48],[18,50],[50,10],[64,34],[36,16]].map(([x,y])=>c(x,y,2.8,'#fff','stroke-width="1"')).join(''));
REGELN.push('Ein Anker heißt nicht gleich <b>Kapitän Harms</b>. Andenken kauft jeder, und Schlüssel hat jeder.');
