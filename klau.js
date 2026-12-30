/* Aus der Blechdose verkaufen und was daraus wird. Texte: {a} = einen Ring, {n} = ein Ring, {N} am Satzanfang, {p} = Preis. */
const WERT={ring:50,glocke:8,ball:2,socke:1,auto:12,schluessel:3,knopf:1,muschel:4,murmel:5,wuerfel:2,feder:2,stempelkarte:4,kinokarte:1,haargummi:1,pfeife:4,zahn:1,geldschein:20,muenzen:5,brille:22,uhr:45,boerse:14,buch:8,kamera:60,teddy:12,kanne:9};
// Nachsatz, wenn jemand nicht mehr alles weiß, was drin war.
const LUECKE={blum:['Da war noch etwas, aber es will mir nicht einfallen.','Mehr bekomme ich gerade nicht zusammen.','Vollständig ist die Liste vermutlich nicht.'],kern:['Und noch irgendwas. Ach, mein Kopf!','Da war bestimmt noch mehr, aber fragen Sie mich nicht.','Den Rest habe ich vergessen, mein Herz.'],nico:['Und noch irgendein Kram, kein Plan.','Rest weiß ich nicht mehr, ehrlich.','Da war noch was. Egal.']};
const BAR=['geldschein','muenzen'];
const MARKT={name:'Trödelbucht',ich:'nachtschicht_fund',
 lob:['Schnelle Lieferung, alles super!','Wie beschrieben. Gerne wieder.','Meine Oma hatte so was auch!','Top. Woher haben Sie das eigentlich?','Passt perfekt in meine Sammlung.','Riecht ein bisschen nach Keller, sonst toll.','Günstiger als im Laden. Danke!','Hatte ich mir kleiner vorgestellt. Trotzdem fünf Sterne.'],
 seltsam:['War noch warm.','Danke. Ich wohne ganz in Ihrer Nähe.','Schön, dass es wieder da ist.','Das lag doch in der Truhe. Links unten.']};
// Der Besitzer findet sein Stück im Netz wieder.
const AERGER={
 blum:{fehlt:['Guten Abend noch einmal. Zu Hause fiel mir auf, dass etwas fehlt: {n}. Lag das vielleicht noch hier?','Es ist mir unangenehm. Aber es war nicht alles drin. Ich vermisse {a}.','Verzeihung, ich muss noch einmal stören. Haben Sie zufällig {a} gefunden?'],zurueck:['Ausgezeichnet. Dann habe ich mich also nicht geirrt.','Ich danke Ihnen. Jetzt ist alles wieder beisammen.'],
  da:['Guten Abend. Ich habe in der Trödelbucht gestöbert. Dort wurde {n} verkauft. Genau das fehlt mir seit neulich.','Verzeihen Sie die Störung. Ich vermisse {a}. Und in der Trödelbucht ist kürzlich {n} verkauft worden. Ein Zufall?','Ich will niemanden beschuldigen. Aber {n}, verkauft in der Trödelbucht, zwei Tage nach meinem Besuch hier?'],
  wer:['Der Verkäufer nennt sich „nachtschicht_fund“. Haben Sie dafür eine Erklärung?','Verkauft von „nachtschicht_fund“, für {p} Euro. Möchten Sie mir etwas sagen?'],
  gut:['Ich nehme das Geld an. Vergessen werde ich es nicht.','Immerhin sind Sie ehrlich. Wenn auch etwas spät.'],nein:['Dann wird Frau Heller das klären. Guten Abend.','Wie Sie meinen. Ich spreche mit Ihrer Chefin.']},
 kern:{fehlt:['Ich noch mal! Zu Hause habe ich alles ausgekippt, und wissen Sie was? Es fehlt was: {n}!','Jetzt bin ich extra noch mal los. Haben Sie {a} gesehen? Das war sonst immer dabei.','Entschuldigung, mein Herz. Da fehlt noch was. {N}, um genau zu sein.'],zurueck:['Ach, wunderbar! Ich dachte schon, ich werde vergesslich.','Sie sind ein Schatz. Beim nächsten Mal bringe ich Kuchen mit.'],
  da:['Ach, mein Herz. Meine Schwester hat mir da was im Internet gezeigt. {N}, und ich schwöre, das gehört mir!','Ich wollte mir in der Trödelbucht Ersatz kaufen. Und was sehe ich da? {N}. Genau wie bei mir!','Sie glauben es nicht. Da verkauft jemand {a} im Internet, und das ist meins!'],
  wer:['Der Verkäufer heißt „nachtschicht_fund“. Das waren doch nicht Sie, oder?','{p} Euro hat jemand dafür bekommen. Sie wissen da nicht zufällig etwas?'],
  gut:['Na gut. Jeder macht mal Dummheiten. Aber nie wieder, ja?','Dass Sie das zugeben, rechne ich Ihnen an. Schlafen Sie mal drüber.'],nein:['Dann habe ich mich wohl geirrt. Ich rufe trotzdem mal bei Frau Heller an.','Hm. Das macht mich jetzt traurig. Frau Heller soll das entscheiden.']},
 nico:{fehlt:['Yo, ich noch mal. Da hat was gefehlt. {N}. Liegt das noch bei euch?','Hey. War nicht alles drin. Ich such noch {a}.','Bro, ich hab zu Hause geguckt und da fehlt was: {n}. Hast du was gesehen?'],zurueck:['Yes! Ehrenmann.','Ah, nice. Hab schon gedacht, ich spinne.'],
  da:['Digga. Ich scroll so durch die Trödelbucht und seh {a}. Rat mal, wem der Kram gehört.','Ey, kurze Frage. Warum ist mein Zeug in der Trödelbucht? {N}, ich erkenn das doch.','Ich hab da was gefunden. Online. {N}. War in meinen Sachen, bevor ich hier war.'],
  wer:['Verkäufer: „nachtschicht_fund“. Nicht dein Ernst, oder?','„nachtschicht_fund“. Richtig unauffällig, Respekt. {p} Euro, ja?'],
  gut:['Okay. Fair. Aber ich behalt dich im Auge.','Passt. Aber mach das nicht noch mal, Bro.'],nimmt:['Wow. Okay. Cool cool cool.'],nein:['Alles klar. Dann red ich halt mit deiner Chefin.','Komisch. War aber drin. Ich frag mal deine Chefin.']}
};
// Drei Stufen: Warnung, Verfahren, Rauswurf. {w} = wer sich beschwert hat, {n} = was fehlte. Beides steht in einem eigenen Satz, damit Heidi es sprechen kann.
const TADEL=[null,
 ['Haben Sie kurz Zeit? Es gab eine Beschwerde. {w}.','Da hat etwas gefehlt. {n}.','Ich möchte glauben, dass das ein Versehen war. Den doppelten Wert muss ich Ihnen trotzdem abziehen.','Was in den Sachen steckt, gehört den Leuten. Bitte nicht noch einmal, ja?'],
 ['Schön, dass Sie da sind. Wir müssen reden.','Schon wieder eine Beschwerde. {w}.','Schon wieder fehlt etwas. {n}.','Ich musste das melden. Es läuft jetzt ein Verfahren gegen Sie.','Beim nächsten Mal kann ich nichts mehr für Sie tun. Und jetzt: gute Schicht!'],
 ['Sie wissen sicher, warum ich hier bin.','{n}. Das ist das dritte Mal.','Geben Sie mir bitte den Schlüssel. Sie brauchen morgen nicht mehr zu kommen.','Machen Sie sich keine Sorgen um die Stelle. Es findet sich immer jemand.']];
