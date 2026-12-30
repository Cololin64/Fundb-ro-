/* Der Vermisstenfall: melden, Hinweise sammeln, herausfinden, wer es war. Dazu: Was Doppelgänger wissen und was nicht. Der Ablauf steckt in spiel.js. */
const AMT='Kommissarin Brandt';
const POLIZEI={
 // {n} = Name, {er}/{Er}, {ihn}, {sein}
 ja:{b:'Sie hatten recht',t:'<p>Danke für Ihre Meldung. Ich war gerade in der Wohnung. <b>{n}</b> ist seit Tagen nicht dort gewesen. Auf dem Tisch steht kalter Tee, die Uhr an der Wand ist stehen geblieben.</p><p>Ohne Sie hätten wir noch Tage gebraucht. 25 Euro Belohnung habe ich Ihnen gleich überwiesen.</p><p>Wer das war, müssen Sie nicht herausfinden, das ist meine Arbeit. Mir hilft etwas anderes: Sie sehen nachts, wer kommt. <b>Passen Sie auf, ob {er} noch einmal vor Ihnen steht.</b></p><p>Brandt</p>'},
 zweiter:{b:'Leider wieder richtig',t:'<p>Auch bei <b>{nn}</b> macht niemand auf. Der Tee ist noch nicht ganz kalt. Wieder steht die Uhr.</p><p>25 Euro Belohnung sind unterwegs. Mir wäre lieber, ich müsste sie nicht zahlen.</p><p>Brandt</p>'},
 nein:{b:'Fehlalarm',t:'<p>Ich habe bei <b>{nn}</b> geklingelt. {Er} lebt, war im Bademantel und fand das nicht lustig.</p><p>Bitte sehen Sie sich den Aushang noch einmal genau an. Heute Abend fahre ich nirgends mehr hin. Morgen wieder.</p><p>Brandt</p>'},
 gefunden:{b:'Fund im Stadtpark',t:'<p>Wir haben <b>{nn}</b> gefunden. <b>Nicht alles.</b></p><p>Und jetzt wird es seltsam. Drei Zeugen haben {ihn} gestern Abend noch gegrüßt, und {er} hat freundlich zurückgegrüßt. Da war {er} schon seit Tagen tot.</p><p>Alle drei sagen dasselbe: {Er} wusste noch genau, <b>wo</b> und an <b>welchem Tag</b> man sich zuletzt getroffen hatte. <b>Nur nicht, um wie viel Uhr.</b> Da lag {er} jedes Mal um Stunden daneben.</p><p>Falls {er} bei Ihnen auftaucht: Geben Sie nichts heraus. Und geben Sie {ihm} nicht die Hand.</p><p>Brandt</p>'},
 gefunden2:{b:'Noch ein Fund',t:'<p>Wir haben auch <b>{nn}</b> gefunden. Ich habe aufgehört, in den Park zu gehen.</p><p>Falls {er} trotzdem vor Ihnen steht: Sie wissen ja Bescheid.</p><p>Brandt</p>'},
 zeugen:{b:'Zeugen gesucht',t:'<p>Seit einigen Tagen wird jemand vermisst, der nachts oft in Ihrer Gegend unterwegs war. Einen Namen haben wir noch nicht. Auf dem einzigen Foto erkennt man fast nichts.</p><p>In Ihrem Büro hängt ab heute ein <b>Aushang</b>. Wir ergänzen ihn jeden Tag.</p><p>Sie sehen nachts viele Leute. Wenn Sie wissen, wer fehlt: <b>Melden Sie es mir über Ihre Spurenakte.</b> Dann müssen wir nicht warten, bis wir es selbst herausfinden.</p><p>Kommissarin Brandt, Polizeiwache Innenstadt</p>'},
 warten:{b:'Fund im Stadtpark',t:'<p>Wir haben im Stadtpark etwas gefunden. <b>Nicht alles.</b> Es reicht, um zu wissen, dass die vermisste Person tot ist. Es reicht nicht für einen Namen.</p><p>Haben Sie wirklich keine Idee, wer es sein könnte? Der Aushang hängt bei Ihnen im Büro. Eine Meldung über die Spurenakte genügt.</p><p>Brandt</p>'},
 selbst:{b:'Identität geklärt',t:'<p>Wir haben es jetzt selbst herausgefunden: Es handelt sich um <b>{nn}</b>, tot seit mindestens fünf Nächten.</p><p>Was ich nicht verstehe: Zeugen haben {ihn} vorgestern noch gegrüßt. {Er} wusste genau, wo und an welchem Tag man sich zuletzt getroffen hatte. <b>Nur bei der Uhrzeit</b> lag {er} um Stunden daneben.</p><p>Falls {er} bei Ihnen auftaucht: <b>Fragen Sie nach der Uhrzeit.</b> Und geben Sie nichts heraus.</p><p>Brandt</p>'},
 selbst2:{b:'Zweiter Fall geklärt',t:'<p>Es handelt sich um <b>{nn}</b>. Wir haben aufgehört zu zählen.</p><p>Brandt</p>'},
 zweiterfall:{b:'Zweiter Fall',t:'<p>Seit gestern fehlt noch jemand. {ma} {mb}</p><p>Das Werkzeug wurde vermutlich kürzlich in einem Fundbüro abgeholt. Sie wissen da nicht zufällig etwas?</p><p>Brandt</p>'},
 alibi:{b:'Leider nein',t:'<p>{alibi}</p><p>Heute schaffe ich keinen weiteren Verdächtigen. Schlafen Sie eine Nacht darüber.</p><p>Brandt</p>'},
 richtig:{b:'Das glaubt mir hier keiner',t:'<p>Ich habe alle Zeugen noch einmal angerufen. Es gibt nur eine Erklärung: Das war jemand, der nur so aussieht. Der alles weiß, was die Leute wissen. Alles, bis auf die Uhrzeit.</p><p>Ich habe das eben meinem Chef erzählt. Er hat mir Urlaub angeboten. <b>Ich glaube Ihnen trotzdem.</b></p><p>Ab heute sitze ich nachts am Telefon. <b>Einmal pro Nacht</b> können Sie mich vom Tresen aus anrufen. Ich prüfe dann, ob die Person vor Ihnen gerade auch zu Hause ist.</p><p>Schließen Sie ab.<br>Brandt</p>'}
};
const ALIBI={
 blum:'Herr Blum hat zur Tatzeit Schach gespielt. Gegen sich selbst. Der Nachbar hat durch die Wand gehört, wie er sich gratuliert hat.',
 kern:'Frau Kern hat zur Tatzeit mit ihrer Schwester telefoniert. Vier Stunden lang. Die Schwester bittet uns, das nicht noch einmal abzufragen.',
 nico:'Nico saß zur Tatzeit beim Nachsitzen. Der Lehrer sagt, er habe geschlafen, aber anwesend war er.',
 yildiz:'Herr Yildiz saß am Steuer. Der Bordcomputer der Linie 7 hat jede Haltestelle notiert. Auf die Minute.',
 albrecht:'Dr. Albrecht stand im OP. Elf Zeugen, einer davon unter Narkose.',
 pfeiffer:'Herr Pfeiffer war in einer Videokonferenz. Es gibt eine Aufzeichnung. Ich habe sie gesehen. Ich will die drei Stunden zurück.',
 harms:'Kapitän Harms saß auf seiner Bank am Hafen. Er sagt, seit hundert Jahren. Die Hafenkamera sagt, seit sechs Uhr.',
 ida:'Ida war in der Bibliothek eingeschlossen. Sie hatte sich nicht getraut, laut zu rufen.',
 metzger:'Metzger Kruse war es nicht. Seine Frau, sein Lehrling und eine halbe Sau können das bezeugen.'};
const TAETER={frage:'Wer war das?',keiner:'Keiner von denen. Jemand, der nur so aussieht.',zuwenig:'Dafür reichen die Spuren noch nicht.'};
const BRANDT={
 tot:['„{n}? Vor Ihnen? {Er} liegt hier bei uns im Keller. In Fach drei. Legen Sie nicht auf. Geben Sie nichts heraus.“'],
 doppel:['„Moment, ich klingele durch. Ja. {n} ist zu Hause und war gerade beim Zähneputzen. Wer auch immer da vor Ihnen steht: Lassen Sie sich nichts anmerken.“','„Ich habe {nn} auf der anderen Leitung. Zu Hause, im Bett, ziemlich verwirrt. Fragen Sie nicht weiter. Lächeln Sie.“'],
 echt:['„Bei {nn} zu Hause hebt niemand ab. Das passt, {er} steht ja bei Ihnen.“','„Zu Hause geht keiner ran. Also ist {er} das wirklich. Ob {er} auch die Wahrheit sagt, müssen Sie selbst herausfinden.“']};
const BRANDTENDE='Vor dem Fundbüro steht ein Auto mit laufendem Motor. Kommissarin Brandt hat zwei Kaffee dabei. „Ich habe jemanden mit Ihrem Gesicht aus der Tür kommen sehen“, sagt sie. „Er wusste nicht, wie spät es ist. Da habe ich lieber auf Sie gewartet.“';

/* ---------- Doppelgänger: Ort und Tag immer genau, Uhrzeit nie ---------- */
const ZEITLOS={
 blum:['Am {t}. Um {s} Uhr, würde man wohl sagen. Uhren sagen mir nichts mehr.','Es war {t}. Neunzehn Menschen waren in der Nähe. Die Uhrzeit? {S} vielleicht. Sagt man das so?','Am {t}. Die Kirchturmuhr hat geschlagen, aber ich habe nicht verstanden, was sie wollte. {S} Uhr?'],
 kern:['Am {t}, mein Herz. {S} Uhr. Oder war das die Hausnummer?','{T}. Der Mond war zu achtunddreißig Prozent voll. Ich glaube, das heißt {s} Uhr.','Am {t}. An ihrem Arm war eine Uhr. Die steht auf {s} Uhr. Seitdem immer.'],
 nico:['{T}. So {s} Uhr? Sein Handy hat’s gewusst. Ich nicht.','{T} war das. Uhrzeit, puh. {S}? Hell, dunkel, ist doch alles gleich.','Am {t}. Vier Minuten nach. Nach was, weiß ich nicht. {S}?'],
 yildiz:['Am {t}. {S} Uhr. Der Fahrplan hängt noch da, aber ich kann ihn nicht lesen.','{T}. Es waren elftausend Schritte bis dahin. In Uhrzeit? {S} Uhr, sagen wir.','Am {t} um {s} Uhr. Er hat immer auf die Uhr gesehen. Ich weiß nicht, wonach er gesucht hat.'],
 albrecht:['{T}. Puls hundertzweiundvierzig, Temperatur sechsunddreißig vier. Uhrzeit: {s} Uhr. Geschätzt.','Am {t}. {S} Uhr. Im Kittel war eine Uhr. Sie zählt nur, sie sagt nichts.','{T}. Den Zeitpunkt trägt man normalerweise ein. Schreiben Sie {s} Uhr. Es ist mir gleich.'],
 pfeiffer:['Am {t}. {S} Uhr. In seinem Kalender stehen überall Zahlen. Ich habe eine genommen.','{T}. Zwei Anrufe, vier Lügen, ein Kaffee. Und {s} Uhr. Ungefähr. Zeit ist nicht mein Geschäft.','Am {t} um {s} Uhr. Er sagte immer, Zeit sei Geld. Ich habe beides nicht verstanden.'],
 harms:['{T}. Die Flut stand bei zwei Meter neun. Uhrzeit? {S}. Unten schlägt keine Glocke.','Am {t}. Wassertiefe elf Meter vierzig, Sicht null. {S} Uhr vielleicht. Da unten is immer dieselbe.','{T}. Vier Meter zwölf Wellenhöhe. Und {s} Uhr. Oder was die Zeiger da eben machen.'],
 ida:['Am {t}. {S} Uhr. Auf der Seite stand eine Zahl. Ich glaube, das war die Seitenzahl.','{T}. Sie hatte einhundertvierzig Seiten gelesen. In Stunden weiß ich es nicht. {S} Uhr?','Am {t} um {s} Uhr. Die Uhr in der Bibliothek geht seitdem nicht mehr. Also stimmt es bestimmt.'],
 metzger:['Am {t}. {S} Uhr. Es hat genau vier Minuten gedauert. Wann es anfing, weiß ich nicht.','{T}. Um {s} Uhr. Er hat gezählt, nicht ich.']};
for(const w in ZEITLOS)TEXTE[w].genau=ZEITLOS[w];
// Den Inhalt kennen sie bis ins Letzte. Auch, wie er liegt.
const INHALTGENAU={
 blum:['{N}. In dieser Reihenfolge, von links.','{N}. Es riecht darin noch nach ihm.'],
 kern:['{N}, mein Herz. Und zwei Krümel in der Naht.','{N}. Sie hat alles einzeln hineingelegt. Ich habe zugesehen.'],
 nico:['{N}. Und ganz unten ’n Haar von ihm.','{N}. Hat er zuletzt am Dienstag reingeguckt. Danach nicht mehr.'],
 yildiz:['{N}. Es klappert in Linkskurven.','{N}. Zusammen so schwer wie eine Hand.'],
 albrecht:['{N}. Vollständig. Nichts entnommen.','{N}. Alles auf Raumtemperatur. Wie sie.'],
 pfeiffer:['{N}. Ich habe es dreimal inventarisiert.','{N}. Mehr hat er nicht hinterlassen.'],
 harms:['{N}. Alles noch trocken. Noch.','{N}. Liegt links. Von unten gesehen rechts.'],
 ida:['{N}. Sie hat es alphabetisch eingeräumt. Bis auf eins.','{N}. Ich habe es auswendig gelernt.'],
 metzger:['{N}.']};
// Betrüger waren nie dran. Sie weichen aus oder raten, und Raten geht daneben.
const UNWISSEN={
 blum:['Nun, das Übliche. Was man eben so hineintut.','Ist das wichtig? Es war … einiges darin. Oder wenig.'],
 kern:['Ach, da ist so viel drin, das weiß ich doch nicht alles!','Na, Frauensachen. Was fragen Sie denn so?'],
 nico:['Äh. Sachen? So Sachen halt.','Müsste ich nachgucken. Darf ich mal nachgucken?'],
 yildiz:['Dies und das. Sie wissen ja, wie das ist.','Da müsste ich raten. Also, nicht raten. Erinnern!'],
 albrecht:['Das unterliegt der Schweigepflicht.','Diverses.'],
 pfeiffer:['Das ist vertraulich. Streng vertraulich.','Dafür habe ich Personal.'],
 harms:['Kram. Seemannskram. Machst auf, siehst schon.','Och. Das Übliche. Guck halt rein, dann sag ich, ob’s stimmt.'],
 ida:['Ich, ähm. Muss ich das wissen?','Das ist mir jetzt peinlich. Ich habe gar nicht hineingesehen. Früher. Also nie.'],
 metzger:['Weiß ich nicht.']};
/* Die Regeln und Idas Zettel wissen jetzt auch davon */
REGELN.push('Bei Taschen, Koffern und allem zum Aufmachen: <b>Erst nach dem Inhalt fragen, dann hineinsehen.</b> Wer lügt, kann ihn nicht erraten.');
KARTEI.ida.text+=' Trägt immer eine grüne Schleife am Kragen.';
KARTEI.harms.text=KARTEI.harms.text.replace('Ohne seine Mütze geht er nicht aus dem Haus.','Trägt immer seine Mütze.');
FALSCHEHEIDI.splice(0,3,'Hallo! Na, läuft alles? Ich war gerade in der Nähe.','Sie waren so fleißig diese Woche. Machen Sie ruhig früher Schluss, ich übernehme den Rest.','Geben Sie mir nur kurz Ihren Schlüssel, dann schließe ich nachher ab.');
