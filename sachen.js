/* Persönliche Sachen, die man der Person ansieht, Reaktionen auf das Stück in der Hand und wer sich wie verschätzt. */

/* ---------- Dinge, die nur einer Person gehören ---------- */
const PERS={muetze:'harms',kette:'kern',schleife:'ida',fliege:'blum',krawatte:'pfeiffer',ausweis:'yildiz',stethoskop:'albrecht'}; // Ding -> Besitzer
const BRILLENTRAEGER=['ida','kern'];
const FESTFARBE={muetze:{h:'weiß',d:'blau'},kette:{h:'golden',d:'silbern'},schleife:{h:'grün',d:'weiß'},fliege:{h:'rot',d:'golden'},krawatte:{h:'rosa',d:'weiß'},ausweis:{h:'weiß',d:'blau'},stethoskop:{h:'grau',d:'silbern'}};
const BRILLENFARBE={ida:'schwarz',kern:'golden'};
// Am Kopf oder am Körper: entscheidet, welche Bilder ausgetauscht werden.
const AMKOPF=['brille','muetze'],OHNEKOPF=['steht','steht_auf','redet','froh','nervoes','nervoes_auf','ertappt','ertappt_auf','sauer','sauer_auf','laeuft','seltsam','denkt'],OHNEKOERPER=['steht','redet','laeuft','seltsam'];
const traegt=(wer,ding)=>PERS[ding]==wer||ding=='brille'&&BRILLENTRAEGER.includes(wer);
const pfad=(w,q,o)=>datei(o&&(AMKOPF.includes(o)?OHNEKOPF:OHNEKOERPER).includes(q)&&FERTIG.has(w+'_'+q)?`ohne_${w}_${o}_${q}`:w+'_'+q);
const M_=(name,art,x,y,auff,obs,nenn,fb)=>F(name,art,x,y,auff,obs,nenn,'','',fb);
const persDing=(k,name,akk,er,tat,falsch,makel,pal,stelle,frage,wer,gesch,wozu,zeichnung,innen)=>{
 DINGE[k]={name,akk,er,pers:true,tat,falsch,makel};PALETTE[k]=pal;STELLE[k]=stelle;INHALTFRAGE[k]=frage;
 MOTIV[k]={anker:'ein kleiner Anker',herz:'ein Herz',stern:'ein Stern',krone:'eine Krone'};
 GESCHICHTEN[k]={[wer]:['','',...gesch]};WOZU[k]={[wer]:wozu};D[k]=zeichnung;PLATZ['ding_'+k]=()=>svg(100,100,D[k]);LEER[k]=innen;PLATZ['leer_'+k]=()=>svg(100,100,LEER[k])};
const ROT_='#e02020',BLAU_='#2040e0';
persDing('muetze','Kapitänsmütze','meine Kapitänsmütze','sie','Ins Futter schauen','Die sitzt vielleicht ein bisschen schief.',
 [M_('Brandloch','loch',30,34,1,'Ein kleines Brandloch oben im Stoff.','ein kleines Brandloch oben'),M_('Salzrand','fleck',62,62,0,'Ein weißer Rand auf dem Band. Schmeckt nach Meer.','ein Salzrand am Band','#e9eef2')],
 {h:['weiß','grau','schwarz','blau'],d:['blau','schwarz','rot','grün'],t:'mit einem {d} Band',hx:[ROT_],dx:[BLAU_]},[74,40],'Was ist ins Futter genäht?','harms',
 ['Pfeife. Hab sie abgesetzt, da saß die Glut noch drin. Hat zwei Tage nach Schaf gerochen.','Motten. Nehm ich an.','Der ist von achtundneunzig. Seitdem wasch ich sie nich mehr. Da steckt ’n Sturm drin.','Wird Zucker sein.'],
 'Ohne die erkennt mich im Hafen keiner. Und die Möwen werden frech.',
 p('M10 44Q8 18 50 14Q92 18 90 44L80 56H20Z',ROT_)+p('M18 52Q50 40 82 52L84 70Q50 58 16 70Z',BLAU_)+p('M16 70Q50 58 84 70Q74 88 50 86Q26 88 16 70Z','#2b2440')+c(50,34,4,'none','stroke="#e0a92a" stroke-width="3"')+p('M50 38V54M43 43H57M40 47Q42 54 50 54Q58 54 60 47','none','stroke="#e0a92a" stroke-width="3"')+c(20,62,3,'#ffc93c')+c(80,62,3,'#ffc93c'),
 r(0,0,100,100,ROT_)+p('M0 0H100V16Q50 30 0 16Z',BLAU_)+p('M0 60Q50 50 100 60M0 86Q50 76 100 86','none','stroke-width="1.5" opacity=".4"')+r(22,24,56,50,'#f6ecd6',4));
persDing('kette','Perlenkette','meine Perlenkette','sie','Verschluss ansehen','Die eine Perle ist vielleicht etwas kleiner.',
 [M_('Knoten','flicken',24,46,1,'Ein dicker Knoten in der Schnur, blau vernäht.','ein dicker Knoten in der Schnur'),M_('Zahnabdruck','kratzer',50,81,0,'In der größten Perle sind winzige Zahnabdrücke.','kleine Zahnabdrücke in der großen Perle')],
 {h:['golden','weiß','rosa','grün'],d:['silbern','rot','blau'],t:'aus runden Perlen, mit einem {d} Verschluss',hx:[ROT_],dx:[BLAU_]},[76,46],'Was ist in den Verschluss graviert?','kern',
 ['Die ist mir beim Tanzen gerissen, 1974! Dreiundvierzig Perlen unterm Büfett. Oder hundert. Auf jeden Fall viele.','Ein Knoten? Das ist der Verschluss, Kindchen.','Mein Enkel, als er zahnte. Der hielt sie für Bonbons.','Perlen haben manchmal Dellen. Das ist Natur.'],
 'Die trage ich seit meiner Verlobung. Ohne fühle ich mich wie im Bademantel.',
 p('M14 12Q18 62 50 82Q82 62 86 12','none','stroke-width="3"')+r(8,6,13,9,BLAU_,3)+[[15,22,5],[18,33,5.5],[23,44,6],[30,56,6.5],[39,68,7],[50,78,9],[61,68,7],[70,56,6.5],[77,44,6],[82,33,5.5],[85,22,5]].map(([x,y,q])=>c(x,y,q,ROT_)+c(x-q*.3,y-q*.35,q*.22,'#fff','stroke="none" opacity=".8"')).join(''),
 r(0,0,100,100,BLAU_)+c(50,50,42,'none','stroke-width="2" opacity=".5"')+c(0,50,10,ROT_)+c(100,50,10,ROT_));
persDing('schleife','Halsschleife','meine Halsschleife','sie','Innenseite ansehen','Vielleicht ist ein Ende etwas länger.',
 [M_('Teefleck','fleck',30,66,1,'Ein runder Teefleck auf dem linken Band.','ein Teefleck auf dem linken Band','#8a5a34'),M_('Tintenpunkt','fleck',70,40,0,'Ein winziger Tintenpunkt.','ein winziger Tintenpunkt','#26304f')],
 {h:['grün','rot','schwarz','lila'],d:['weiß','golden','rosa'],t:'zum Binden, mit {d} Nähten',hx:[ROT_],dx:[BLAU_]},[71,68],'Was ist innen eingestickt?','ida',
 ['Kamillentee. Ich bin beim Lesen eingenickt und, ähm, hineingefallen. Mit dem Kinn.','Ich glaube, das ist ein Schatten?','Vom Stempeln. Ich habe das Datum auf mich gestempelt.','Oh. Das ist bestimmt Staub.'],
 'Ohne sie merke ich ständig, dass ich einen Hals habe. Entschuldigung.',
 p('M46 36L30 88L14 80L40 32Z',ROT_)+p('M54 36L70 88L86 80L60 32Z',ROT_)+p('M50 30Q26 4 10 18Q6 36 14 46Q30 48 50 32Z',ROT_)+p('M50 30Q74 4 90 18Q94 36 86 46Q70 48 50 32Z',ROT_)+p('M18 24Q30 18 42 28M82 24Q70 18 58 28M26 78L42 42M74 78L58 42','none',`stroke="${BLAU_}" stroke-width="2" stroke-dasharray="4 3"`)+r(42,23,16,17,ROT_,5),
 r(0,0,100,100,ROT_)+p('M0 10H100M0 90H100','none',`stroke="${BLAU_}" stroke-width="3" stroke-dasharray="7 5"`));
persDing('fliege','Fliege','meine Fliege','sie','Innenseite ansehen','Sie könnte eine Spur zu groß sein.',
 [M_('Brandfleck','fleck',22,54,1,'Ein brauner Brandfleck am linken Flügel.','ein brauner Brandfleck links','#5a3420'),M_('Fädchen','kratzer',78,58,0,'Rechts zieht sich ein Fädchen heraus.','ein loses Fädchen rechts')],
 {h:['rot','blau','grün','schwarz'],d:['golden','silbern','weiß'],t:'zum Umhängen, mit einer {d} Schnalle',hx:[ROT_],dx:[BLAU_]},[37,60],'Was ist innen eingestickt?','blum',
 ['Eine Geburtstagskerze. Meine eigene, zum Siebzigsten. Ich habe mich zu tief verbeugt.','Das wird die Maserung der Seide sein.','Mein Schachgegner war eine Katze. Eine geliehene. Sie hat gewonnen.','Alte Seide franst eben aus.'],
 'Ein Hals ohne Fliege ist wie ein Satz ohne Punkt',
 p('M30 30Q50 14 70 30','none',`stroke="${BLAU_}" stroke-width="5"`)+r(64,20,10,10,BLAU_,2)+p('M46 46L12 28Q6 50 12 74L46 56Z',ROT_)+p('M54 46L88 28Q94 50 88 74L54 56Z',ROT_)+p('M20 42L40 49M20 60L40 53M80 42L60 49M80 60L60 53','none','stroke-width="2" opacity=".5"')+r(42,40,16,22,ROT_,5),
 r(0,0,100,100,ROT_)+p('M0 22H100M0 78H100','none',`stroke="${BLAU_}" stroke-width="4"`));
WOZU.fliege.blum+='.';
persDing('krawatte','Krawatte','meine Krawatte','sie','Rückseite ansehen','Der Knoten ist vielleicht etwas eng.',
 [M_('Kaffeefleck','fleck',50,66,1,'Ein Kaffeefleck, genau in der Mitte.','ein Kaffeefleck in der Mitte','#4a2c1a'),M_('Klammer','flicken',52,86,0,'Unten von hinten zusammengetackert.','eine Heftklammer am unteren Ende')],
 {h:['rosa','blau','rot','grau','gelb'],d:['weiß','schwarz','golden','silbern'],t:'mit {d} Streifen',hx:[ROT_],dx:[BLAU_]},[46,42],'Was ist innen eingestickt?','pfeiffer',
 ['Espresso, Vorstandssitzung, Vollbremsung. Ich saß auf einem Drehstuhl.','Das ist das Muster. Italienisch.','Getackert. Vor einem Termin. Von mir. Erzählen Sie das niemandem.','Eine Diebstahlsicherung, vermutlich.'],
 'In vierzig Minuten ist eine Videokonferenz. Oben Krawatte, unten Pyjama.',
 p('M40 8H60L64 22L57 30H43L36 22Z',ROT_)+p('M43 30H57L68 76L50 96L32 76Z',ROT_)+p('M38 58L58 38M34 74L64 46M40 86L68 66','none',`stroke="${BLAU_}" stroke-width="4"`),
 r(0,0,100,100,ROT_)+p('M50 0L22 100M50 0L78 100','none',`stroke="${BLAU_}" stroke-width="4"`));
persDing('ausweis','Dienstausweis','meinen Dienstausweis','er','Umdrehen','Das Foto ist nicht besonders gut geworden.',
 [M_('Knick','riss',34,62,1,'Einmal quer geknickt, genau durch das Foto.','ein Knick quer durch das Foto'),M_('Kaugummi','fleck',74,84,0,'Unten klebt ein Rest Kaugummi. Erdbeere.','ein Rest Kaugummi unten','#f08fae')],
 {h:['weiß','gelb','grün'],d:['blau','rot','schwarz','grün'],t:'an einem {d} Band',hx:[ROT_],dx:[BLAU_]},[72,54],'Was klebt auf der Rückseite?','yildiz',
 ['Meine Tochter hat ihn als Lesezeichen benutzt. In einem Buch mit Knöpfen.','Das ist das neue Sicherheitsmerkmal.','Den hat ein Fahrgast darangeklebt. Der Mann war vierzig.','Das ist der Leim vom Foto.'],
 'Ohne den lässt mich der Pförtner nicht aufs Gelände. Er ist mein Schwager.',
 p('M30 4L48 34M70 4L52 34','none',`stroke="${BLAU_}" stroke-width="8"`)+r(45,30,10,12,'#cfd5e0',2)+r(16,40,68,52,ROT_,7)+r(23,50,24,32,'#cdeee8',3)+c(35,60,6,'#e0a27a')+p('M25 82Q26 69 35 69Q44 69 45 82Z','#d8352b')+p('M54 56H76M54 66H76M54 76H68','none','stroke-width="3"'),
 r(0,0,100,100,ROT_)+p('M0 12H100','none',`stroke="${BLAU_}" stroke-width="14"`));
persDing('stethoskop','Stethoskop','mein Stethoskop','es','Rückseite ansehen','Der Schlauch ist vielleicht etwas hart.',
 [M_('Pflaster','flicken',37,58,1,'Der Schlauch ist mit einem Kinderpflaster geflickt.','ein Kinderpflaster am Schlauch'),M_('Delle','kratzer',70,71,0,'Eine Delle im Rand, so breit wie ein Zahn.','eine Delle am Rand')],
 {h:['grau','rot','blau','grün'],d:['silbern','golden','schwarz'],t:'mit einem {d} Bruststück',hx:[ROT_],dx:[BLAU_]},[41,78],'Was ist auf die Rückseite geritzt?','albrecht',
 ['Leck im Schlauch, drei Uhr nachts, Kinderstation. Es gab nur noch Dinosaurier.','Das ist medizinisches Klebeband.','Ein Patient hat hineingebissen. Wir reden nicht mehr darüber.','Materialermüdung.'],
 'Zum Abhören. Ohne das müsste ich den Leuten glauben, was sie sagen.',
 p('M20 8Q12 40 34 52Q56 40 48 8','none','stroke-width="9"')+p('M20 8Q12 40 34 52Q56 40 48 8','none',`stroke="${ROT_}" stroke-width="5"`)+p('M34 52Q30 92 54 92Q76 90 72 66','none','stroke-width="9"')+p('M34 52Q30 92 54 92Q76 90 72 66','none',`stroke="${ROT_}" stroke-width="5"`)+c(19,8,5,'#2b2440')+c(49,8,5,'#2b2440')+c(72,58,16,BLAU_)+c(72,58,9,'#f4f1ea'),
 r(0,0,100,100,'#c9835b')+c(50,50,46,BLAU_)+c(50,50,38,'none',`stroke="${ROT_}" stroke-width="2"`));
// Eine Frage zu dem, was man sieht. h = fehlt wirklich, m = Doppelgänger ohne das Stück, b = trägt es noch
const OHNEFRAGE={
 ida:{brille:{q:'Können Sie mich gut sehen?',h:['Sie sind ein sehr freundlicher Fleck.','Ähm. Ich habe eben den Garderobenständer gegrüßt. Also: nein.','Ab der Nasenspitze wird es weich. Entschuldigung, sind Sie links?'],m:['Ja. Jede einzelne Pore.','Sehr gut. Auf Ihrem Zettel dort steht „Milch“. Sie haben sie vergessen.','Ich sehe auch den hinter Ihnen.']},
  schleife:{q:'Fehlt Ihnen am Kragen nicht etwas?',h:['Ja, genau die! Es fällt auf, oder? Ich wusste, dass es auffällt.','Bitte nicht hinschauen. Ich habe schon versucht, den Kragen höher zu denken.'],m:['Ja. Man sieht jetzt, wo es zugeht.','Am Hals. Da fehlt mehr, als man denkt.']}},
 kern:{brille:{q:'Können Sie mich gut sehen?',h:['Ach, Kindchen, ich habe eben mit Ihrem Regenschirmständer geredet. Netter Mann.','Ich sehe, dass da wer ist. Sind Sie groß oder stehen Sie?','Nein! Aber Sie klingen hübsch.'],m:['Aber ja, mein Herz. Bis hinten in die Augen hinein.','Sie haben heute Morgen einen Knopf falsch geknöpft. Den dritten.','Besser als sie es je konnte.']},
  kette:{q:'Fehlt Ihnen da am Hals nicht etwas?',h:['Meine Kette! Sehen Sie? Nackt wie ein Huhn!','Ja, eben! Ich fasse da alle zwei Minuten hin und kriege jedes Mal einen Schreck.'],m:['Am Hals fehlt nichts, mein Herz. Der sitzt fest. Meistens.','Sie hatte da eine Kette. Darunter war es ganz weich.']}},
 harms:{muetze:{q:'Ist dir nicht kalt am Kopf?',h:['Kalt? Da oben is Arktis, min Jung. Minus hundert Grad, mindestens.','Und wie. Eben is ’ne Möwe draufgelandet. Die dachte, das is ’n Ei.','Jo. Guck nich so. Die drei Haare sind Absicht.'],m:['Kalt? Vier Grad. Da unten sind es immer vier Grad.','Nein. Die Mütze schwamm oben. Er nicht.']}},
 blum:{fliege:{q:'Sie tragen ja heute gar keine Fliege.',h:['Bitte sprechen Sie leiser. Ich bin praktisch unbekleidet.','Ich weiß. Ich bin den ganzen Weg im Schatten gegangen.'],m:['Er sagte, ohne sie sei er nicht er selbst. Er hatte recht.','Ich habe die Stelle frei gelassen. Fällt es sehr auf?']}},
 pfeiffer:{krawatte:{q:'Heute ganz ohne Krawatte?',h:['Das ist kein Freizeitlook, das ist ein Notstand!','Mein Assistent hat mich nicht erkannt. Er hat mir einen Kaffee ausgegeben.'],m:['Es zog immer so am Hals. Ich habe sie gelockert. Und dann nicht mehr.','Ein Hals braucht nichts. Er braucht nur Luft. Dachte er.']}},
 yildiz:{ausweis:{q:'Können Sie sich denn ausweisen?',h:['Womit denn? Genau das ist doch das Problem!','Ich könnte die Haltestellen der Linie 7 aufsagen. Rückwärts, wenn Sie wollen.'],m:['Das Foto auf dem Ausweis sieht mir ähnlich. Fast.','Ich bin Herr Yildiz. Das steht darauf. Dann stimmt es doch.']}},
 albrecht:{stethoskop:{q:'Sind Sie ohne Stethoskop im Dienst?',h:['Ich lege das Ohr auf. Wie 1810. Die Patienten sind begeistert.','Ja. Und nein, ich leihe mir keins. Die Kollegen lecken an allem.'],m:['Ich brauche keins. Ich höre Ihr Herz auch so. Es ist gerade schneller geworden.','Sie hat keinen Ton mehr gehört. Ich höre alle.']}}};
const TRAEGTNOCH={brille:['Aber Sie haben doch eine Brille auf?','Aber du hast doch eine Brille auf?'],muetze:['Sie haben doch eine Mütze auf?','Du hast doch eine Mütze auf?'],kette:['Und was ist das da um Ihren Hals?'],schleife:['Und was tragen Sie da am Kragen?'],fliege:['Und was tragen Sie da am Kragen?'],krawatte:['Und was tragen Sie da gerade?'],ausweis:['Und was hängt da um Ihren Hals?'],stethoskop:['Und was hängt da um Ihren Hals?']};
const NOCHDA={ // Mensch, der es noch trägt / Doppelgänger, der es noch trägt
 blum:[['Das ist mein Zweitstück. Für, äh, Notfälle.','Ach. Das. Sieh an.'],['Das ist angewachsen.','Er hatte zwei davon. Und einen Hals.']],
 kern:[['Das? Das ist, äh, geliehen! Von meiner Schwester!','Huch. Na so was. Wie kommt das denn dahin?'],['Das ist ihres. Das andere ist auch ihres.','Ach, das geht nicht ab, mein Herz.']],
 yildiz:[['Das? Ersatzteil. Hat jeder Bus.','Oh. Den hatte ich ganz vergessen.'],['Der hing schon dran, als ich ihn angezogen habe.','Das ist nur aufgemalt. Gut, nicht?']],
 albrecht:[['Das ist das Ersatzgerät. Für, äh, die andere Seite.','Das gehört der Klinik. Fast alles hier gehört der Klinik.'],['Das ist kein Schlauch.','Eins für mich. Eins für das, was noch schlägt.']],
 pfeiffer:[['Das ist die für dienstags!','Ich habe das outgesourct. Mehrfach.'],['Die ist seit gestern nicht mehr aufgegangen.','Seine. Ich sammle sie. Er hatte so viele.']],
 harms:[['Das? Das is die für an Land!','Ach du dicker Dorsch. Da isse ja.'],['Die is festgewachsen. Muscheln.','Die hier is seine. Die andere war auch seine.']],
 ida:[['Oh. Oh nein. Ich habe, ähm. Oh nein.','Das ist, äh, die Kopie?'],['Das ist nur ihre Haut. Schön geworden, oder?','Ich habe es mitgezeichnet. Dann war es da.']]};
for(const w in OHNEFRAGE)for(const k in OHNEFRAGE[w])if(!traegt(w,k))throw Error(w+k);

/* ---------- Das Stück in der Hand ---------- */
// m = Doppelgänger, h = ehrliche Leute, b = Betrüger. Kommt nur, wenn man es wirklich gerade genommen hat.
const HAND={
 blum:{m:['Sie haben {ihn} gerade umgedreht, nicht wahr?','Bitte mit beiden Händen. Er hat {ihn} immer mit beiden Händen gehalten.','{Er} liegt jetzt mit der linken Seite nach oben.'],h:['Sie sind so still. Ist das ein gutes Zeichen?','Darf ich fragen, ob sich etwas gefunden hat?','Lassen Sie sich ruhig Zeit. Ich stehe hier ganz bequem.'],b:['Haben Sie etwas? Ja? Das ist es bestimmt.','Wenn es ungefähr passt, nehme ich es.']},
 kern:{m:['Ja, so ist es gut. Und jetzt liegt ein Haar von Ihnen darauf, mein Herz.','Sie haben kalte Finger. {Er} mag das nicht.','{Er} liegt so hübsch in Ihrer Hand.'],h:['Haben Sie was? Ich höre Sie kramen!','Und? Spannen Sie eine alte Frau nicht so auf die Folter!','Wenn Sie einen Keks finden, der ist auch von mir.'],b:['Das ist es! Ich sehe zwar nichts, aber das ist es!','Nehmen Sie einfach das Schönste, Kindchen.']},
 nico:{m:['Du hältst {ihn} grad falsch rum.','Dein Daumen ist auf der kalten Stelle. Merkst du?','Ja. Den Griff hatte er auch so. Also ich.'],h:['Und, was gefunden?','Du guckst so. Ist es da oder ist es nicht da?','Alles gut, ich hab Zeit. Also eigentlich nicht, aber egal.'],b:['Haste was? Nehm ich.','Klingt gut, pack ein.']},
 yildiz:{m:['Sie halten {ihn} links herum. Er hielt {ihn} immer rechts.','{Er} lag vorhin noch weiter unten, nicht wahr?','Vorsicht. {Er} erinnert sich noch an die letzte Kurve.'],h:['Na? Endstation oder Umsteigen?','Haben Sie {ihn}? Ich will ja nicht drängeln. Aber der Bus drängelt.','Kein Stress. Ich habe elf Minuten.'],b:['Das ist es! Glaube ich. Was ist es denn?','Sieht gut aus, von hier. Ich sehe nichts.']},
 albrecht:{m:['Ihre Finger liegen auf der kalten Stelle.','Ihr Puls ist gestiegen, seit Sie {ihn} halten.','Nicht so fest. Das hat sie auch gesagt.'],h:['Befund?','Haben Sie etwas? Ein Nicken genügt.','Nehmen Sie sich Zeit. Ich schlafe solange im Stehen.'],b:['Positiv? Dann unterschreibe ich.','Sie zögern. Ist nicht nötig.']},
 pfeiffer:{m:['Gut liegt {er} in der Hand, nicht wahr? In Ihrer.','Sie drücken links etwas zu fest. Das hat er auch getan.','{Er} wird gerade wärmer. Das hat lange niemand mehr gemacht.'],h:['Und? Ja oder nein? Zeit ist Geld!','Ich höre Sie atmen, aber ich höre keine Ergebnisse.','Haben Sie {ihn}? Ich habe in vier Minuten einen Anruf.'],b:['Verpacken Sie es. Keine Rückfragen.','Perfekt. Was immer es ist.']},
 harms:{m:['Da is ’n Tropfen von mir drauf. Siehst du?','Jetzt hast du {ihn}. {Er} is noch nass, oder?','Halt {ihn} ruhig ’n büschen schräg. Dann läuft’s raus.'],h:['Hast wat an der Angel?','Und? Beißt was?','Lass dir Zeit. Ich hab mal drei Jahre auf ’n Aal gewartet. Oder drei Tage.'],b:['Jo, das isses! Was isses denn?','Wird schon passen, gib her.']},
 ida:{m:['Sie halten {ihn} sehr vorsichtig. Das hätte ihr gefallen.','Jetzt ist {er} neben Ihrer rechten Hand. Neben dem kleinen Finger.','Nicht umdrehen. Unten ist noch etwas von ihr.'],h:['Haben Sie, ähm, haben Sie etwas gefunden? Nur wenn es keine Umstände macht.','Sie sind so ruhig. Ist es kaputt? Es ist kaputt, oder?','Ich kann auch wiederkommen. Oder gar nicht.'],b:['Ist es, äh, ist es das? Dann ist es das.','Bitte schnell. Bitte.']},
 metzger:{m:['Vorsicht. Die Zähne zeigen zu Ihnen.','Klebt noch ein bisschen, nicht?','So hab ich sie auch gehalten. Er hat dabei gezählt.'],h:['Vorsicht, die ist scharf! Nicht am Blatt anfassen!','Haben Sie sie? Schwer, was?'],b:['Ja. Her damit.']}};
// Greift man daneben, weiß das nur, wer es nicht wissen kann.
const DANEBEN={d:['Nicht das. Das andere.','Kalt. Ganz kalt.','Das gehört ihm nicht. Leg es zurück.'],s:['Nicht das. Das andere.','Kalt. Ganz kalt, sagt man da doch?','Das nicht. Das gehört jemandem, der noch lebt.']};
// Statt Handgriffen verrät sich ein Doppelgänger bei der Beschreibung durch Zahlen, die niemand kennt.
const GENAUER={
 blum:['{X}. Dreihundertzwölf Gramm. Mit Staub dreihundertvierzehn.','{X}. Achtundvierzig Fingerabdrücke. Einer ist nicht von ihm.'],
 kern:['{X}, mein Herz. Sie hat {ihn} viertausendeinhundertsechsmal angefasst.','{X}. Und zwei Haare daran. Beide grau. Eins mit Wurzel.'],
 nico:['{X}. Wiegt genau 214 Gramm mehr als sein Handy.','{X}. Er hat {ihn} neunhundertdreimal fallen lassen. Ich hab gezählt.'],
 yildiz:['{X}. Neunzehn Zentimeter vom Fenster, vierte Reihe. Da lag {er}.','{X}. {Er} ist elftausendvierhundertzwei Kilometer mitgefahren.'],
 albrecht:['{X}. Oberflächentemperatur zuletzt: 31,4 Grad. Fallend.','{X}. Sieben Hautschuppen, zwei Blutgruppen.'],
 pfeiffer:['{X}. Restwert: vier Euro elf. Er hat das nie nachgerechnet.','{X}. Er hat {ihn} am Tag zweiundsechzigmal angesehen. Seine Tochter zweimal.'],
 harms:['{X}. Verdrängt genau siebenhundertelf Milliliter.','{X}. Sinkt mit vierzig Zentimetern in der Sekunde. Hab ich gemessen.'],
 ida:['{X}. Einhundertsechsundachtzig Fäden. Einer ist gerissen.','{X}. Sie hat dreiundzwanzigmal „meins“ dazu gesagt. Leise.'],
 metzger:['{X}. Zweiundsiebzig Zähne. Siebzig davon sind noch drin.','{X}. Blattlänge 351 Millimeter. Es reicht gerade so durch.']};
for(const w in GENAUER)MONSTER[w].sicht=GENAUER[w];

/* ---------- Zahlen: Menschen schätzen, Doppelgänger messen ---------- */
TEXTE.harms.zeit=['Am {t}. So gegen {s} Uhr. Oder was man an Land so Uhr nennt.','{T}, {s} Uhr rum. Die Flut stand bestimmt zwei Meter hoch. Ach was, fünf!','Das war {t}. {S} Uhr, schätz ich. Und Wellen wie Kirchtürme.','Am {t}, um {s} Uhr. Kurz nach dem zehnten Kaffee.','{T}. Ungefähr {s} Uhr. Tausend Möwen waren da. Mindestens.','Am {t} gegen {s} Uhr. Nebel, so dick, da konntst du ’n Anker reinhängen.','{T}, {s} Uhr vielleicht. Windstärke zwölf. Na gut, vier. Aber von vorn.','{S} Uhr, am {t}. Da hat’s hundert Liter geregnet. Allein auf mich.'];
TEXTE.harms.genau=['{T}, {s} Uhr, vier Minuten und elf Sekunden. Da ging er unter.','{T}, {s} Uhr. Die Flut stand bei zwei Meter neun.','{T}, {s} Uhr sieben. Wassertiefe elf Meter vierzig. Sicht null.'];
TEXTE.blum.zeit.push('Am {t}, etwa {s} Uhr. Es waren einige Leute dort. Zehn vielleicht, ich habe nicht gezählt.');
TEXTE.kern.zeit.push('{T}, gegen {s} Uhr! Da standen bestimmt hundert Leute herum. Na, oder zwölf.','Am {t}, so um {s} Uhr. Der Mond war riesig! Oder es war eine Laterne.');
TEXTE.nico.zeit.push('{T}, {s} Uhr oder so. Hatte noch so zwei Prozent Akku. Gefühlt null.');
TEXTE.ida.zeit.push('Am {t}, ungefähr {s} Uhr. Ich war irgendwo in der Mitte vom Kapitel. Oder am Anfang.');
TEXTE.pfeiffer.zeit.push('Am {t} gegen {s} Uhr. Ich hatte ungefähr achthundert Mails offen.');
TEXTE.albrecht.zeit.push('{T}, {s} Uhr. Etwa. Ich war seit gefühlt hundert Stunden wach.');
PLAUSCH.harms.push({q:'Wie hoch war deine höchste Welle?',e:['Zwanzig Meter! Na gut, zehn. Aber die kamen zweimal.','So hoch, da oben lag Schnee drauf.','Dreißig Meter. Beim nächsten Mal erzähl ich dir vierzig.'],d:['Vier Meter zwölf. Die dritte hat gereicht.','Acht Meter und sechs Zentimeter. Danach war es still.']},
 {q:'Wie viele Jahre bist du gefahren?',e:['Vierzig. Oder fünfzig. Hundert, wenn du meine Frau gefragt hättest.','Seit ich laufen kann. Vielleicht zwei Wochen vorher.'],d:['Vierzig Jahre, zwei Monate und neun Tage. Beim zehnten war Schluss.','Er fuhr vierzig Jahre. Ich fahre nicht. Ich sinke.']});
PLAUSCH.kern.push({q:'Wie viele Kuchen haben Sie wohl schon gebacken?',e:['Ach, eine Million! Und davon hat meine Schwester die Hälfte gegessen.','Hunderttausend? Fragen Sie meine Hüfte.'],d:['Zweitausendneunhundertvier. Der letzte ist noch im Ofen.','Sie hat gezählt. Ich zähle weiter.']});
Object.assign(KARTEI.harms,{text:'Fuhr vierzig Jahre zur See. Verschätzt sich bei <b>allem, was mit Zahlen zu tun hat</b>: Uhrzeiten, Wellen, Windstärken. Bei der Uhrzeit liegt er immer zwei, drei Stunden daneben, nie viel mehr. Er übertreibt gern und dann noch mal. Das ist kein Schwindel, das ist Harms. Das Knie tut ihm immer weh. Ohne seine Mütze geht er nicht aus dem Haus.',eigen:'Duzt jeden und hat alle Zeit der Welt. Eine <b>genaue</b> Zahl hat noch niemand von ihm gehört.'});
KARTEI.kern.text+=' Zahlen rundet sie auf, meistens bis hundert. Ohne ihre Brille erkennt sie keinen.';
KARTEI.ida.text+=' Ohne ihre Brille sieht sie nur bis zur Nasenspitze.';
KARTEI.blum.text+=' Trägt immer Fliege.';KARTEI.pfeiffer.text+=' Trägt seine Krawatte vermutlich auch im Schlaf.';
/* ---------- Dienstbedarf ---------- */
PERKS.notizbuch={name:'Notizbuch',preis:30,ab:2,text:'Ihre Abschrift der Kundenkartei. Damit können Sie auch am Tresen nachschlagen, wie jemand sonst so ist.'};
