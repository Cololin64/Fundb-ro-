/* Eigene Ideen für die späten Nächte (29.12.2026). Der Ablauf steckt in spiel.js.
   Protokoll  (ab 5)  : Zum Feierabend fragt das Schichtprotokoll, was heute anders war. Wer aufpasst, ist morgen wacher.
   Lichter            : Jeder erlöste Geist lässt zu Hause ein kleines Licht am Fenster. Ab drei bleibt das Fenster nachts zu.
   Anfrage    (ab 4)  : Jemand ruft an und fragt, ob etwas in der Schublade liegt. Nachsehen geht nicht, man muss es wissen.
   Vorgelesen (ab 9)  : Jemand kennt, was man selbst in die Notizen am PC getippt hat.
   Keller     (ab 13) : Drei Abzweigungen im Dunkeln. Man hört und sieht (Atemwolke), auf welcher Seite etwas atmet.
   Traum      (15)    : Rollentausch. Diesmal steht man selbst vor dem Tresen und wird befragt.
   Zwei       (17)    : Dasselbe Gesicht zweimal gleichzeitig, einmal echt (Geist), einmal geliehen.
   Schleife   (18)    : Die Schicht beginnt noch einmal als Nacht 1. */
const PROTOKOLL={frage:'Schichtprotokoll, letzte Zeile: Was war heute anders als sonst?',nichts:'Nichts. Alles wie immer.',
 was:{uhr:'Die Wanduhr ging rückwärts',regal:'Im Regal fehlte etwas',fenster:'Gegenüber ging überall Licht an',notiz:'Im Notizblock stand etwas Fremdes',schatten:'Ein Schatten blieb stehen',kopfzeile:'Oben links stand kurz etwas anderes',plakat:'Auf dem Aushang war ein Zimmer zu sehen',lampe:'Die Lampe stand auf dem Kopf',knopf:'Auf einem Knopf stand etwas anderes'},
 gut:['Sie unterschreiben. Es fühlt sich gut an, sich auf die eigenen Augen verlassen zu können.','Genau so war es. Sie sind sich ganz sicher.'],schlecht:['Sie unterschreiben. Der Stift schreibt weiter, als Sie schon losgelassen haben.','Sie unterschreiben. Irgendetwas daran stimmt nicht.'],
 mail:x=>({v:'Schichtprotokoll',b:'Ihre Eintragung von gestern',t:`<p>Unter „Besondere Vorkommnisse“ steht in Ihrer Handschrift:</p><p><b>${x}.</b></p><p>Sie erinnern sich, dass Sie etwas anderes geschrieben haben.</p>`}),
 wach:'Sie sind heute hellwach: eine Frage mehr pro Kunde.'};
const LICHTTEXT=n=>n==1?'Auf dem Fensterbrett ist ein kleines Licht. Keine Kerze. Es ist einfach da.':n==2?'Zwei kleine Lichter am Fenster. Sie flackern nicht.':`${['','','','Drei','Vier','Fünf','Sechs','Sieben','Acht'][n]||'Viele'} kleine Lichter am Fenster. Seit sie da sind, ist es nachts zu geblieben.`;
const LICHTSCHUTZ='Draußen an der Scheibe sind frische Abdrücke. Weiter ist nichts gekommen. Die Lichter am Fenster brennen noch.';
const ANFRAGE={an:['„Guten Abend. Ist bei Ihnen zufällig {ein} abgegeben worden?“','„Hallo? Nur ganz kurz: Haben Sie {ein} da?“','„Fundbüro? Gut. Ich suche {ein}. Liegt so etwas gerade in Ihrer Schublade?“'],
 ja:'Ja, das liegt hier',nein:'Nein, leider nicht',richtig:['„Das ging ja schnell. Sie haben ja alles im Kopf! Ich lasse Ihnen fünf Euro zukommen.“','„Danke. Endlich mal jemand, der weiß, was er sagt.“ Am nächsten Morgen liegen fünf Euro im Briefkasten.'],falsch:['„Komisch. Ihre Chefin hat mir gerade das Gegenteil gesagt.“','„Hm. Sie klingen nicht sicher. Ich rufe lieber noch mal an, wenn jemand anderes da ist.“'],
 selbst:['„Guten Abend. Ist bei Ihnen jemand abgegeben worden? Ungefähr so groß wie Sie. Arbeitet nachts.“ Die Stimme ist Ihre.','„Gut. Dann hole ich ihn nachher ab. Ich habe ja die Adresse.“','„Schade. Dann suche ich weiter. Ich bin ganz in der Nähe.“']};
const VORGELESEN=t=>['Ich habe nichts verloren. Ich habe etwas gelesen.',`Sie haben geschrieben: „${t}“`,'Das ist hübsch. Aber schreiben Sie so etwas nicht auf. Lesen kann ich auch.'];
const KELLER={an:'Die Lampe summt und geht aus. Die Sicherungen sind unten im Keller.',opt:['Hinuntergehen','Im Dunkeln weitermachen'],bleibt:'Dann eben im Dunkeln. Unten fällt etwas um. Ganz leise, als wäre es enttäuscht.',
 gang:['Eine Treppe, dann ein Gang. Er teilt sich. Auf einer Seite atmet etwas.','Wieder eine Abzweigung. Es ist jetzt näher. Halten Sie die Luft an und hören Sie hin.','Ganz hinten summt der Sicherungskasten. Zwei Türen. Hinter einer wartet jemand.'],
 daneben:'Etwas streift Ihren Ärmel und zieht die Hand wieder zurück. Das war die falsche Seite. Noch einmal geht das nicht gut.',
 geschafft:'Klack. Oben geht das Licht an. Neben dem Kasten steht eine alte Geldkassette mit 15 Euro. Und ein Stuhl, der noch warm ist.'};
ENDEN.keller={t:'Sicherung',x:['Sie sind dem Atmen gefolgt. Es hat kurz ausgesetzt, als es Sie bemerkt hat. Vor Freude.','Oben im Büro geht die Lampe wieder an. Jemand hat unten die Sicherung hineingedreht. Er kommt jetzt die Treppe herauf und hat Ihre Schuhe an.'],k:'Hinhören und hinsehen: Gehen Sie dorthin, wo nichts atmet.'};
const TRAUM={an:['Guten Abend. Fundbüro Sonnenschein. Sie stehen heute auf der falschen Seite.','Was haben Sie verloren?'],
 was:[['Meinen Schlaf','Schlaf. Davon haben wir viel. Er gehört alles anderen.'],['Meinen Namen','Den Namen. Ja. Den hatten Sie am ersten Abend noch.'],['Nichts. Ich arbeite hier.','Das sagen alle. Dann stellen sie sich trotzdem an.']],
 wo:['Wo haben Sie das verloren?',['Hinter diesem Tresen','Zu Hause','Das weiß ich nicht mehr'],['Ort: genau.','Zu Hause. Da war ich auch schon.','Kein Ort. Aha.']],
 uhr:['Und wie viel Uhr war es?',['3 Uhr 12','Kurz nach Mitternacht','Das weiß ich nicht'],['Auf die Minute genau. Dann wissen Sie ja, was das bedeutet.','Ungefähr also. Dann besteht noch Hoffnung.','Die Uhrzeit fehlt. Dann sind Sie vielleicht einer von uns.']],
 aus:'Haben wir nicht.',wach:'Sie heben den Kopf vom Tresen. Auf Ihrer Wange ist der Abdruck vom Notizblock. Draußen klingelt der erste Kunde.',
 mail:(was,uhr)=>({v:'nachtschicht_fund',b:'Ihre Verlustmeldung',t:`<p>Wir haben Ihre Angaben aufgenommen.</p><p>Verloren: <b>${was}</b><br>Uhrzeit: <b>${uhr}</b></p><p>Falls es jemand abgibt, melden wir uns. Falls Sie jemand abgibt, auch.</p>`})};
const ZWEI={an:'Die Tür geht auf. Die Glocke klingelt nur einmal. Aber es kommen zwei herein. {n} und {n}.',beide:['Das ist meins.','Nein. Das ist meins.'],
 zettel:'In der Schublade liegt {ein}. Auf dem Zettel steht: {o}, {t}, {s} Uhr. Beide wollen es haben.',
 fragen:[['Wer von Ihnen ist echt?',{g:'Ich. Glaube ich.',m:'Ich. Das sehen Sie doch.'}],['Wo ging es verloren?',{g:'Da war Nebel. Mehr weiß ich nicht.',m:'{O}. Drei Schritte vom Eingang, links.'}],['An welchem Tag?',{g:'Der Tag ist mir weggerutscht.',m:'Am {t}. Da gibt es keinen Zweifel.'}],['Wie viel Uhr war es?',{g:'{S} Uhr. Auf die Minute. Seitdem ist es immer {s} Uhr.',m:'Spät. Oder früh. Gegen {f} Uhr?'}]],
 gut:'Der andere sieht zu, wie es hell wird. Dann legt er das geliehene Gesicht ab wie einen nassen Mantel und geht rückwärts hinaus.',
 schlecht:'Der andere sagt nichts mehr. Er hat nur auf Ihre Hände gesehen, bis zuletzt.',keinem:'Beide gehen. Der eine dreht sich an der Tür noch einmal um. Der andere muss sich dafür nicht umdrehen.'};
const SCHLEIFE={opt:['Das haben Sie mir schon gesagt','Nicken'],danach:'Als die Tür zufällt, steht im Kalender wieder das richtige Datum. Heidi war heute gar nicht hier. Oder sie ist nie gegangen.',
 genickt:'Sie wissen nicht, wie oft Sie genickt haben. Draußen ist es viel später geworden. Heute stellen Sie eine Frage weniger.'};
const BEGLEITERWEG=' {Er} sagt, die ganze Zeit habe jemand in {seinen} Nacken geatmet. Auf dem Heimweg war es dann weg.';
Object.assign(PERKS,{salz:{name:'Ein Sack Streusalz',preis:35,ab:11,text:'Einmal vor das Fenster gestreut. Es klopft dann höchstens noch einmal pro Nacht.'},
 schild:{name:'Schild „Bitte einzeln eintreten“',preis:55,ab:14,text:'Manche halten sich daran. Wenn hinter jemandem noch jemand steht, haben Sie eine Frage mehr Zeit.'}});

/* ---------- Nacht 9: Jemand kommt herein, den man nicht sieht. Kein Gesicht, nur Antworten. ---------- */
// g = ein Toter, der sein Stück will (weiß nur die Uhrzeit), m = etwas anderes (weiß alles, nur nicht die Uhrzeit)
const UNSICHTBAR={an:'Die Tür geht auf und wieder zu. Die Dielen knarren bis zum Tresen. Dort hört es auf.',
 hallo:['Guten Abend. Bin ich dran?','Mir fehlt {mein}.'],
 zettel:'Vor dem Tresen steht niemand. In der Schublade liegt {ein}. Auf dem Zettel steht: {o}, {t}, {s} Uhr.',
 fragen:[['Wo stehen Sie?',{g:'Hier. Ich habe gewinkt. Entschuldigung, ich dachte, das sieht man.',m:'Direkt vor Ihnen. Jetzt neben Ihnen. Jetzt wieder vor Ihnen.'}],['Wo ging {er} verloren?',{g:'Es war draußen. Mehr ist davon nicht übrig.',m:'{O}. Ich war dabei.'}],['An welchem Tag?',{g:'Den Tag habe ich nicht mehr. Der ist mir auch verloren gegangen.',m:'Am {t}. Schreiben Sie das ruhig auf.'}],['Wie viel Uhr war es?',{g:'{S} Uhr. Da bin ich mir sicher. Danach kam keine Uhrzeit mehr.',m:'Gegen {f} Uhr. Oder später. Was steht denn auf Ihrem Zettel?'}]],
 legen:'{Den} auf den Tresen legen',nein:'„Hier ist niemand.“',
 gutG:['Danke. Sie sind der Erste, der mir geantwortet hat.','Als Sie wieder hinsehen, ist der Tresen leer. Neben der Lampe liegt ein Zehnmarkschein. Er ist noch warm.'],
 neinG:['Ach so. Dann stimmt es wohl.','Die Tür geht nicht auf. Er ist also noch hier. Den Rest der Nacht flüstert neben Ihnen jemand immer dieselbe Uhrzeit. Eine Frage weniger pro Kunde.'],
 legenM:'{Er} wird vom Tresen gezogen, ganz langsam. Dann etwas schneller.',
 neinM:['Schade. Sie hätten mich fast hereingelassen.','Die Tür geht auf und wieder zu. An der Stelle vor dem Tresen ist das Holz nass.']};
