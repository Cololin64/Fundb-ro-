/* Stimmen. Wer hier steht, wird eingesprochen. Aufgenommen wird im Tonstudio, eingebaut mit stimmen.py nach stimmen/.
   Regel für alle Texte dieser Leute: Was sich ändert ({meinen}, {o}, {t}, {s}, {x}, {m}, {n}), steht in einem eigenen kurzen Satz.
   Dann lässt sich jeder Satz einzeln aufnehmen und sauber aneinanderhängen. */
const SPRECHER=['niklas','blum','harms','ida','pfeiffer'];
Object.assign(TEXTE.blum,{
 suche:['Ich vermisse {meinen}. Ist so etwas abgegeben worden?','Es geht um {meinen}. Haben Sie da vielleicht etwas?','Mir ist etwas abhandengekommen, fürchte ich. Es geht um {meinen}.','Ich vermisse {meinen}. Zu Hause habe ich schon alles auf den Kopf gestellt.','Könnten Sie einmal nachsehen? Ich vermisse {meinen}.','Es geht um {meinen}. Ich muss das irgendwo liegen gelassen haben.','Man könnte sagen, ich bin zerstreut. Ich vermisse {meinen}.','Ich frage ungern. Es geht um {meinen}.','Meine Hoffnung ruht auf Ihnen. Es geht um {meinen}.','Es geht um {meinen}. Die Polizei hat mich zu Ihnen geschickt.'],
 look:['{X}. So würde ich es beschreiben.','Lassen Sie mich überlegen. {X}.','{X}. Schlicht, aber schön.','{X}. Wenn ich mich recht entsinne.','{X}. Ein ordentliches Stück.','Das ist schnell gesagt. {X}.','{X}. Nichts Besonderes, aber mir liegt etwas daran.','Ich sehe es vor mir. {X}.','{X}. Das müsste genügen, oder?'],
 ort:['Lassen Sie mich überlegen. {O}. Doch, das war es.','{O}. Da hatte ich es jedenfalls noch.','{O}. Ich bin mir recht sicher.','{O}. Und danach war es weg.','{O}. Ich musste dort eine Weile warten.','Ich habe den Weg noch mal im Kopf abgelaufen. {O}.','{O}. Nein, sicher sogar.','{O}. Dort war ein furchtbares Gedränge.'],
 zeit:['Am {t}. Gegen {s} Uhr. So müsste es gewesen sein.','Am {t}. Gegen {s} Uhr. Die Kirchturmuhr schlug gerade.','Am {t}. Gegen {s} Uhr. Das weiß ich zufällig genau.','Am {t}. Gegen {s} Uhr. Ich hatte einen Termin dort in der Nähe.','Am {t}. Gegen {s} Uhr. Ich bin da eigentlich recht genau.','Lassen Sie mich überlegen. Am {t}. Gegen {s} Uhr.','Am {t}. Gegen {s} Uhr. Danach habe ich es bemerkt.','Am {t}. Gegen {s} Uhr. Es waren einige Leute dort. Zehn vielleicht, ich habe nicht gezählt.'],
 makel:['{M}. Schön ist das nicht.','{M}. Man gewöhnt sich daran.','Wenn Sie so fragen. {M}.','Leider ja. {M}.','{M}. Das ärgert mich bis heute.','Nun ja. {M}. Tadellos ist anders.','{M}. Sie werden es bemerkt haben.','{M}. Ich wollte das längst richten lassen.','{M}. Aber das stört mich nicht.','Gut, dass Sie fragen. {M}.'],
 vage:['{O}. Oder {n}. Ich war viel unterwegs.','Da schwanke ich. {O}. Oder {n}.','{O}. Oder {n}. Das ist schwer zu sagen.'],
 weg2:['Nicht mehr da? Gestern war doch noch alles hier.','Wie bitte? Sie haben es jemand anderem gegeben?','Das ist nicht Ihr Ernst.'],
 neu:['Das war vorher nicht. Ganz sicher.','Bitte? Als ich es zuletzt hatte, war da nichts.','Das ist mir neu. Und es gefällt mir nicht.','Nein, das muss danach passiert sein.','Oh je. Das war ich nicht.'],
 genau:['Am {t}. Gegen {s} Uhr. So würde man wohl sagen. Uhren sagen mir nichts mehr.','Am {t}. Neunzehn Menschen waren in der Nähe. Die Uhrzeit? Gegen {s} Uhr. Sagt man das so?','Am {t}. Die Kirchturmuhr hat geschlagen, aber ich habe nicht verstanden, was sie wollte. Gegen {s} Uhr.']});
Object.assign(TEXTE.harms,{
 suche:['Ich such {meinen}. Is wohl über Bord gegangen.','Ich such {meinen}. Bei dir gestrandet?','Sag mal, is dir was ins Netz gegangen? Ich such {meinen}.','Es geht um {meinen}. Vierzig Jahre auf See nix verloren, und denn das.','Ich such {meinen}. Der Kopf is auch nich mehr seetüchtig.','Es geht um {meinen}. Spurlos weg. Wie die Fähre von vierundsiebzig.','Schau mal in deine Kiste. Ich such {meinen}.','Es geht um {meinen}. Hängt ’ne Geschichte dran.'],
 look:['{X}. Gute Arbeit, hält ewig.','{X}. So was baut heute keiner mehr.','Na, wart mal. {X}.','{X}. Den Anblick vergisst man nich.','{X}. Hab ich in irgendeinem Hafen gekauft.','Lass mich überlegen. {X}. Jo.','{X}. Schlicht und wasserfest.'],
 ort:['{O}. Da war ordentlich Seegang. Also, Leute.','{O}. Hab mich da kurz ausgeruht.','{O}. Wenn der Kompass stimmt.','{O}. Danach war ich noch ’n Fischbrötchen essen.','{O}. Sonst war ich ja nirgends.','{O}. Hab da mit einem geschnackt, und zack.','Lass mich überlegen. {O}.'],
 zeit:['Am {t}. So gegen {s} Uhr. Oder was man an Land so Uhr nennt.','Am {t}. So gegen {s} Uhr. Die Flut stand bestimmt zwei Meter hoch. Ach was, fünf!','Am {t}. So gegen {s} Uhr. Und Wellen wie Kirchtürme.','Am {t}. So gegen {s} Uhr. Kurz nach dem zehnten Kaffee.','Am {t}. So gegen {s} Uhr. Tausend Möwen waren da. Mindestens.','Am {t}. So gegen {s} Uhr. Nebel, so dick, da konntst du ’n Anker reinhängen.','Am {t}. So gegen {s} Uhr. Windstärke zwölf. Na gut, vier. Aber von vorn.','Am {t}. So gegen {s} Uhr. Da hat’s hundert Liter geregnet. Allein auf mich.'],
 makel:['{M}. Das is Leben.','{M}. Narben hat jeder.','{M}. Hab ich selbst verbockt.','{M}. Sieht wüst aus, hält aber dicht.','{M}. Da kann ich dir ’ne Stunde von erzählen.','Klar, da is was. {M}.','{M}. War ’ne stürmische Nacht.'],
 vage:['{O}. Oder {n}. Eins von beiden, ich schwör’s.','{O}. Oder {n}. Der Nebel im Kopf, weißt du.','{O}. Oder {n}. Such dir eins aus.'],
 neu:['Nee. Das is neu. Das war ich nich.','Hoppla. Da is einer gegengefahren.','Das war vorher nich. Da verwett ich meine Mütze drauf.','So hab ich das nich verloren. Schade drum.'],
 genau:['Am {t}. Die Flut stand bei zwei Meter neun. Uhrzeit? Gegen {s} Uhr. Unten schlägt keine Glocke.','Am {t}. Wassertiefe elf Meter vierzig, Sicht null. Gegen {s} Uhr. Da unten is immer dieselbe.','Am {t}. Vier Meter zwölf Wellenhöhe. Und die Uhrzeit? Gegen {s} Uhr. Oder was die Zeiger da eben machen.']});
Object.assign(INHALTSATZ,{
 blum:{drin:['{N}. Mehr nicht.','Wenn mich nicht alles täuscht. {N}.','{N}. Ganz unspektakulär.','Ich gebe es ungern zu. {N}.','Lassen Sie mich nachdenken. {N}.','{N}. Alles andere wäre mir neu.','Das ist schnell aufgezählt. {N}.'],motiv:['{N}. Das weiß ich genau.','{N}. Wenn ich nicht irre.','{N}. Daran hänge ich.','{N}. Ich könnte es Ihnen aufzeichnen.','Sie werden schmunzeln. {N}.'],leer:INHALTSATZ.blum.leer},
 harms:{drin:['{N}. Alles, was man braucht.','{N}. Frag nich.','{N}. Wenn nix rausgespült is.','{N}. Hat alles seinen Grund.','Lass mich überlegen. {N}.','{N}. So wahr ich Harms heiß.'],motiv:['{N}. Fein, ne?','{N}. Weckt Erinnerungen.','{N}. Klarer Fall.','{N}. Da hängt ’ne Geschichte dran.'],leer:INHALTSATZ.harms.leer}});
Object.assign(AERGER.blum,{fehlt:['Guten Abend noch einmal. Zu Hause fiel mir auf, dass etwas fehlt. {N}. Lag das vielleicht noch hier?','Es ist mir unangenehm. Aber es war nicht alles drin. {N}.'],
 da:['Guten Abend. Ich habe in der Trödelbucht gestöbert. {N}. Genau das fehlt mir seit neulich.','Ich will niemanden beschuldigen. {N}. Verkauft in der Trödelbucht, zwei Tage nach meinem Besuch hier?'],wer:['Der Verkäufer nennt sich Nachtschicht Fund. Haben Sie dafür eine Erklärung?','Verkauft von Nachtschicht Fund. Möchten Sie mir etwas sagen?']});
Object.assign(AERGER.harms,{fehlt:['Moin noch mal. Da fehlt was. {N}. Hast du das gesehen?','Sag mal. Ich hab ausgepackt, und da war nich alles dabei. {N}.'],
 da:['Mein Enkel hat mir dieses Internet gezeigt. Trödelbucht. {N}. Meins.','Weißt du, was ich gesehen hab? {N}. Verkauft einer. Und zwar meinen Kram.'],wer:['Nachtschicht Fund, steht da. Klingt nach dir.','Dafür hab ich früher ’ne Woche Netze geflickt.']});
Object.assign(MONSTER.harms,{neu:['Das? Das war der Grund. Der Meeresgrund.','Jo. Da is er mit aufgeschlagen.']});
MONSTER.blum.neu=['Ja. Das ist passiert, als es auf den Boden fiel. Ich stand daneben.',MONSTER.blum.neu[1]];
HAND.blum.m=['Sie haben es gerade umgedreht, nicht wahr?','Bitte mit beiden Händen. Er hat es immer mit beiden Händen gehalten.','Jetzt liegt die linke Seite oben.'];
HAND.harms.m=['Da is ’n Tropfen von mir drauf. Siehst du?','Jetzt hast du’s. Is noch nass, oder?','Halt’s ruhig ’n büschen schräg. Denn läuft’s raus.'];
NICHTDA.blum=['Schade. Trotzdem danke fürs Nachsehen.','Dann muss es woanders liegen. Haben Sie Dank.','Ich hatte es befürchtet. Guten Abend noch.','Nun, einen Versuch war es wert. Danke.'];
NICHTDA.harms=['Na, denn liegt’s noch draußen. Dank dir.','Schade. Aber fein, dass du geguckt hast.','Jo. Kann man nix machen. Halt die Ohren steif.'];
MONSTER.harms.sicht=['{X}. Verdrängt genau siebenhundertelf Milliliter.','{X}. Sinkt mit vierzig Zentimetern in der Sekunde. Hab ich gemessen.'];
GENAUER.harms=MONSTER.harms.sicht;ZEITLOS.blum=TEXTE.blum.genau;ZEITLOS.harms=TEXTE.harms.genau;

// Womit jemand nach seinem Stück fragt und wie er die Uhrzeit nennt. Daraus entstehen die kurzen Bausteine.
const SUCHSATZ={niklas:'Ich such ',blum:'Ich vermisse ',harms:'Ich such ',ida:'Ich suche ',pfeiffer:'Ich suche '},UHRSATZ={niklas:'So gegen ',blum:'Gegen ',harms:'So gegen ',ida:'So gegen ',pfeiffer:'Um '};
Object.assign(TEXTE.ida,{
 suche:['Ich, ähm. Ich suche {meinen}. Falls das geht.','Entschuldigung. Es geht um {meinen}. Wurde da vielleicht etwas abgegeben?','Es geht um {meinen}. Es ist auch nicht schlimm, wenn nicht.','Ich suche {meinen}. Dabei verliere ich nie etwas. Ich sortiere sonst alles.','Ich suche {meinen}. Ich habe schon unter A bis Z nachgesehen.','Könnten Sie einmal schauen? Nur, wenn Sie Zeit haben. Es geht um {meinen}.','Es geht um {meinen}. Das fehlt mir. Sehr sogar.','Ich suche {meinen}. Bitte sagen Sie ja. Oder nein. Was eben stimmt.'],
 look:['{X}. Glaube ich. Doch.','Ähm. {X}.','{X}. Entschuldigung, ich beschreibe so schlecht.','{X}. Ich habe es mir oft angesehen.','{X}. Nicht sehr auffällig. Wie ich.','{X}. Reicht das? Ich kann auch zeichnen.','Also. {X}.'],
 ort:['{O}. Da saß ich in der Ecke.','{O}. Es waren mir zu viele Leute da.','{O}. Glaube ich. Nein, ich weiß es.','{O}. Jemand hat mich angesprochen, da bin ich gegangen. Schnell.','{O}. Ich habe gelesen und die Zeit vergessen.','Ähm. {O}. Ich gehe da sonst nie hin.'],
 zeit:['Am {t}. So gegen {s} Uhr. Ich habe es mir aufgeschrieben.','Am {t}. So gegen {s} Uhr. Entschuldigung, ungefähr.','Am {t}. So gegen {s} Uhr. Da wird es bei uns ruhiger.','Am {t}. So gegen {s} Uhr. Da hatte ich mein Buch durch, daher weiß ich es.','Am {t}. So gegen {s} Uhr. Ist das wichtig? Natürlich ist das wichtig.','Am {t}. So gegen {s} Uhr. Ich habe extra noch mal nachgedacht.'],
 makel:['Ja. {M}. Es tut mir so leid.','{M}. Das war meine Schuld.','Oh. Ja. {M}. Ich wollte es reparieren.','{M}. Ich finde es eigentlich schön.','{M}. Bitte fragen Sie nicht, wie. Doch, dürfen Sie.','Ähm. {M}. Man sieht es leider sofort.','{M}. Ich decke das immer mit der Hand ab.'],
 nicht:['Nein. Da ist nichts. Ganz sicher.','Ähm, nein. Da ist nichts dergleichen.','Nein. Entschuldigung, aber nein.'],
 vage:['{O}. Oder {n}. Oh Gott, ich weiß es nicht mehr.','{O}. Oder {n}. Entschuldigung.','{O}. Oder {n}. Ich war so aufgeregt an dem Tag.'],
 falsch:['Oh. Entschuldigung, das ist nicht meins.','Ähm. Das gehört mir nicht. Tut mir leid.','Das ist schön. Aber es ist nicht meins. Entschuldigung.'],
 genau:['Am {t}. So gegen {s} Uhr. Auf der Seite stand eine Zahl. Ich glaube, das war die Seitenzahl.','Am {t}. Sie hatte einhundertvierzig Seiten gelesen. In Stunden weiß ich es nicht. So gegen {s} Uhr.','Am {t}. So gegen {s} Uhr. Die Uhr in der Bibliothek geht seitdem nicht mehr. Also stimmt es bestimmt.']});
Object.assign(TEXTE.pfeiffer,{
 suche:['Es geht um {meinen}. Verloren gegangen. Nicht durch mich.','Es geht um {meinen}. Ich brauche das zurück. Am besten gestern.','Es geht um {meinen}. Weg. Das ist ein Problem. Lösen Sie es.','Kurz und knapp. Ich suche {meinen}. Haben Sie da was auf Lager?','Ich suche {meinen}. Meine Assistentin hat es nicht. Meine Ex-Assistentin auch nicht.','Man sagte mir, hier landet alles. Ich suche {meinen}.','Ich suche {meinen}. Und bevor Sie fragen: Nein, ich fülle kein Formular aus.','Es geht um {meinen}. Priorität eins. Also zack, zack.'],
 look:['{X}. Ein Klassiker.','{X}. Das war nicht billig, falls das hilft.','{X}. Schreiben Sie das mit?','Die Eckdaten. {X}.','{X}. Mehr Details nur gegen Vertrag. Scherz. Halb.','Also bitte. {X}. Das werden Sie ja wohl finden.','{X}. Alle im Büro wollen jetzt auch so was.'],
 ort:['{O}. Ich war privat dort. Kommt selten vor.','{O}. Zwischen zwei Terminen.','{O}. Danach nur noch Taxi.','{O}. Schlechter Empfang dort, deshalb weiß ich es noch.','{O}. Ich musste jemanden zurückrufen.','{O}. Networking, wenn Sie so wollen.','{O}. Steht sogar in meinem Kalender.'],
 zeit:['Am {t}. Um {s} Uhr. Steht im Kalender.','Am {t}. Um {s} Uhr. Der Termin danach ging schief.','Am {t}. Um {s} Uhr. Ich kann Ihnen eine Einladung schicken.','Am {t}. Um {s} Uhr. Zwischen zwei Anrufen.','Am {t}. Um {s} Uhr. Können wir das beschleunigen?','Am {t}. Um {s} Uhr. Ich hatte ein Brötchen in der Hand, das weiß ich noch.'],
 makel:['{M}. Schlecht verarbeitet, ich habe mich beschwert.','Ja. {M}. Das ist leider aktenkundig.','{M}. Reden wir nicht darüber.','Gut, ja. {M}. Zufrieden?','{M}. Ich wollte es längst ersetzen lassen.','Kleiner Schönheitsfehler. {M}.','{M}. Das bleibt bitte unter uns.'],
 keine:['Nein. Premiumqualität.','Makel? Bei mir? {f}','Nein, und ich finde die Frage unverschämt.','Alles tadellos. {f}','Nicht dass ich wüsste. Weiter.','Nein. Sonst wäre es längst reklamiert.'],
 neu:['Was? Das ist neu. Wer kommt dafür auf?','Nein. Das war vorher nicht. Ich will das schriftlich.','Bitte? So habe ich das nicht abgegeben. Verloren. Sie wissen schon.','Das kostet extra. Also Sie. Nicht mich.'],
 nicht:['Nein. Das gehört nicht dazu.','Da liegen Ihnen falsche Daten vor.','Nein, so etwas hat meins nicht. Definitiv.'],
 vage:['{O}. Oder {n}. An dem Tag hatte ich neun Termine.','{O}. Oder {n}. Ich müsste meine Assistentin fragen. Ach so.','{O}. Oder {n}. Fünfzig zu fünfzig.'],
 weg2:['Wie, weg? An wen? Name, Adresse, Steuernummer!','Sie haben es herausgegeben? Ohne Rücksprache?','Das ist ja wohl ein Witz.'],
 falsch:['Das ist nicht meins. Sehe ich so aus?','Falsches Produkt. Bitte tauschen.','Nein. Meins spielt in einer anderen Liga.'],
 genau:['Am {t}. Um {s} Uhr. In seinem Kalender stehen überall Zahlen. Ich habe eine genommen.','Am {t}. Zwei Anrufe, vier Lügen, ein Kaffee. Und die Uhrzeit? Um {s} Uhr. Zeit ist nicht mein Geschäft.','Am {t}. Um {s} Uhr. Er sagte immer, Zeit sei Geld. Ich habe beides nicht verstanden.']});
Object.assign(INHALTSATZ,{
 ida:{drin:['{N}. Ich habe es alphabetisch eingeräumt.','Ähm. {N}.','{N}. Bitte nicht durcheinanderbringen.','{N}. Glaube ich. Doch.','{N}. Das ist ein bisschen peinlich.','Sie müssten es sehen. {N}. Entschuldigung.','{N}. Das ist mir wichtig.'],motiv:['{N}. Schön, oder?','{N}. Ich gucke es oft an.','Ähm. {N}.','{N}. Das weiß ich ganz sicher.'],leer:INHALTSATZ.ida.leer},
 pfeiffer:{drin:['{N}. Vertraulich.','Inventar. {N}.','{N}. Nicht lachen.','{N}. Die Liste ist kurz, ich weiß.','{N}. Können wir weitermachen?','Meines Wissens. {N}.','{N}. Persönlich eingepackt.'],motiv:['{N}. Geschmack hat man oder nicht.','{N}. Na und?','{N}. Eine Privatangelegenheit.','{N}. Fragen Sie nicht nach dem Preis.'],leer:INHALTSATZ.pfeiffer.leer}});
Object.assign(AERGER.ida,{fehlt:['Entschuldigung. Es ist bestimmt mein Fehler. Aber es fehlt etwas. {N}.','Hallo. Ich, ähm. Da war nicht alles drin. {N}. Vielleicht habe ich mich auch verzählt.'],
 da:['Ich war in der Trödelbucht. Nur zum Gucken. {N}. Das ist meins.','Entschuldigung. {N}. Das verkauft jemand in der Trödelbucht. Ich habe es an der Beschriftung erkannt.'],wer:['Da steht Nachtschicht Fund. Das, ähm. Das sind Sie, oder?','Verkauft von Nachtschicht Fund. Bitte sagen Sie, dass das ein Zufall ist.']});
Object.assign(AERGER.pfeiffer,{fehlt:['Moment. Die Lieferung war unvollständig. {N}. Fehlt.','Reklamation. {N}. War nicht dabei. Ich höre.'],
 da:['Ich habe etwas gefunden. In der Trödelbucht. {N}. Mein Eigentum. Mit Preisschild!','Interessantes Geschäftsmodell. {N}. Erst finden, dann verkaufen.'],wer:['Verkäufer: Nachtschicht Fund. Das ist kein Künstlername, das ist ein Geständnis.','Nachtschicht Fund. Soll ich raten, wer das ist?']});
Object.assign(MONSTER.ida,{sicht:['{X}. Einhundertsechsundachtzig Fäden. Einer ist gerissen.','{X}. Sie hat dreiundzwanzigmal „meins“ dazu gesagt. Leise.']});
Object.assign(MONSTER.pfeiffer,{sicht:['{X}. Restwert: vier Euro elf. Er hat das nie nachgerechnet.','{X}. Er hat es am Tag zweiundsechzigmal angesehen. Seine Tochter zweimal.']});
HAND.ida.m=['Sie halten es sehr vorsichtig. Das hätte ihr gefallen.','Jetzt liegt es neben Ihrer rechten Hand. Neben dem kleinen Finger.','Nicht umdrehen. Unten ist noch etwas von ihr.'];
HAND.pfeiffer.m=['Es liegt gut in der Hand, nicht wahr? In Ihrer.','Sie drücken links etwas zu fest. Das hat er auch getan.','Es wird gerade wärmer. Das hat lange niemand mehr gemacht.'];
HAND.pfeiffer.h=['Und? Ja oder nein? Zeit ist Geld!','Ich höre Sie atmen, aber ich höre keine Ergebnisse.','Haben Sie es? Ich habe in vier Minuten einen Anruf.'];
for(const w of['ida','pfeiffer']){GENAUER[w]=MONSTER[w].sicht;ZEITLOS[w]=TEXTE[w].genau}

// Wer etwas beim Einsprechen anders gesagt hat, sagt es auch im Spiel so.
const WORTWAHL={niklas:[[/meine Geldbörse(?=\.)/g,(m,i,t)=>/Es geht um $/.test(t.slice(0,i))?'mein Portemonnaie':m],[/\b(e)ine Geldbörse(?=[.,]| und |$)/gi,'$1in Portemonnaie'],[/(m)it einem (golden|silbern|gelb|rot)en Rand unter dem Glas/gi,'$1it $2em Rand unterm Glas']]};
const wortwahl=(wer,t)=>(WORTWAHL[wer]||[]).reduce((t,[a,b])=>t.replace(a,b),t);

/* ---------- Der passende Schnipsel zu jedem Satz ---------- */
// Vergleichsform: nur Wörter, klein geschrieben. So stört kein Satzzeichen.
const wortform=t=>t.toLowerCase().replace(/[’'`]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const STIMMLAGE={}; // wer -> {Wortform: [Datei, Beginn, Dauer]}, gefüllt von stimmen/index.js
const TONDATEI={};  // Datei -> Versprechen auf den fertigen Ton
// Zerlegt einen Text in die längsten vorhandenen Schnipsel. Fehlt auch nur einer, bleibt es beim Piepsen.
function schnipsel(wer,text){const T=STIMMLAGE[wer];if(!T)return null;const w=[],luft=[],geht={}; // luft = Pause nach dem Wort, je nach Satzzeichen
 for(const x of text.split(/\s+/)){const f=wortform(x);if(!f)continue;w.push(...f.split(' '));luft[w.length-1]=/[.!?…][“”"]?$/.test(x)?.16:/[,:]$/.test(x)?-.03:0}
 const such=i=>{if(i>=w.length)return[];if(i in geht)return geht[i];for(let j=w.length;j>i;j--){const s=w.slice(i,j).join(' ');if(T[s]){const r=such(j);if(r)return geht[i]=[[...T[s],luft[j-1]||0],...r]}}
  return geht[i]=w[i]=='und'&&i?such(i+1):null};return such(0)}
// Jeder Satz ist ein eigener kleiner Schnipsel (Opus). Alle Schnipsel einer Person stecken in einem Paket: im Einzelfile als Text (#ton-<wer>), sonst als ton/<wer>.bin.
// Schlüssel: "wer:Anfang:Länge" in Byte. So ist jeder Satz in wenigen Millisekunden bereit.
const TONPACK={},tonPaket=w=>{if(!TONPACK[w]&&globalThis.TONEND){const l=Object.keys(TONPACK);if(l.length>=12)delete TONPACK[l[0]]}return tonPaket_(w)},tonPaket_=w=>TONPACK[w]??=(async()=>{const e=document.getElementById('ton-'+w);if(e){const x=e.textContent;e.remove();return x}const r=await fetch('ton/'+w+(globalThis.TONEND||'.bin'));if(!r.ok)throw r.status;return r.arrayBuffer()})().catch(()=>{delete TONPACK[w];return null});
const tonRoh=async d=>{const[w,a,n]=d.split(':'),p=await tonPaket(w),von=+a,bis=von+ +n;if(!p)return null;if(typeof p!='string')return p.slice(von,bis);const v=Math.floor(von/3),s=atob(p.slice(v*4,Math.ceil(bis/3)*4)),o=von-v*3,u=new Uint8Array(+n);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i+o);return u.buffer};
const TONZEIT={},tonLaden=d=>{TONZEIT[d]=performance.now();const alt=Object.keys(TONDATEI);if(!TONDATEI[d]&&alt.length>=70)for(const x of alt.sort((a,b)=>TONZEIT[a]-TONZEIT[b]).slice(0,25))delete TONDATEI[x];
 return TONDATEI[d]??=(async()=>{const b=await tonRoh(d);return b&&AC.decodeAudioData(b)})().catch(()=>{delete TONDATEI[d];return null})};
// Lädt nur die Stücke, in denen die gleich gebrauchten Sätze stecken.
const stimmenVorladen=(wer,texte)=>{if(!AC||!STIMMLAGE[wer])return;const D=new Set();for(const t of texte)for(const x of(typeof t=='string'&&schnipsel(wer,wortwahl(wer,t)))||[])D.add(x[0]);for(const d of[...D].slice(0,40))tonLaden(d)};
// Nur was schon aufgenommen ist. Sonst würde das Piepsen verraten, wer lügt. null = nichts davon ist da.
const vertont=(wer,l,fuell)=>{if(!STIMMLAGE[wer])return l;const m=l.filter(t=>schnipsel(wer,fuell(t)));return m.length?m:null};
let stimmeAus=()=>{};
// Spielt die Schnipsel nacheinander. Gibt Dauer und eine Lautstärke-Anzeige für den Mund zurück, oder null.
// haspler: So verrät sich, wer eine Stimme nur nachmacht. Sie klingt ganz normal, aber an ein, zwei Stellen rutscht sie kurz weg wie im Stimmbruch oder verhakt sich.
const lautBei=(b,t)=>{const d=b.getChannelData(0),i=Math.floor(t*b.sampleRate),n=Math.floor(.03*b.sampleRate);let m=0;for(let k=Math.max(0,i-n);k<Math.min(d.length,i+n);k+=8)m=Math.max(m,Math.abs(d[k]));return m};
async function stimme(wer,text,o={}){const L=AC&&schnipsel(wer,text);if(!L?.length)return null;
 const B=await Promise.all(L.map(x=>tonLaden(x[0])));if(B.some(b=>!b))return null;stimmeAus();
 const v=AC.createGain(),a=AC.createAnalyser(),Q=[],tempo=o.tief?.8:1;v.gain.value=o.laut??1;a.fftSize=512;v.connect(a).connect(AC.destination);let t=AC.currentTime+.02;const t0=t;
 const lang_=L.map((x,i)=>[x[2],i]).filter(([d])=>d>.55).sort(()=>Math.random()-.5).slice(0,o.haspler||0).map(x=>x[1]),wo={};
 for(const i of lang_){let best=null;for(let k=0;k<9;k++){const p=.2+Math.random()*Math.max(.05,L[i][2]-.42),m=lautBei(B[i],Math.max(0,L[i][1]-.01)+p);if(!best||m>best[1])best=[p,m]}if(best[1]>.05)wo[i]=best[0]}
 // Ein Stück der Aufnahme abspielen, Ränder weich
 const stueck_=(b,wann,ab,dauer,rate=tempo)=>{const q=AC.createBufferSource(),g=AC.createGain(),d=dauer/rate;q.buffer=b;q.playbackRate.value=rate;g.gain.setValueAtTime(0,wann);g.gain.linearRampToValueAtTime(1,wann+.008);g.gain.setValueAtTime(1,Math.max(wann+.009,wann+d-.01));g.gain.linearRampToValueAtTime(0,wann+d);q.connect(g).connect(v);q.start(wann,ab,dauer+.02);q.stop(wann+d+.02);Q.push(q);return d};
 L.forEach((x,i)=>{const an=Math.max(0,x[1]-.01),lang=x[2]+.08,b=B[i],st=Math.max(0,t-.01);
  if(wo[i]!=null){const p=wo[i];let w=st;
   if(Math.random()<.62){ // Stimmbruch: Die Stimme kippt für einen Wimpernschlag nach oben, manchmal nach unten
    const q=AC.createBufferSource(),r=q.playbackRate,k=Math.random()<.7?1.42+Math.random()*.22:.7,d=.1+Math.random()*.07,s0=w+p/tempo;q.buffer=b;r.setValueAtTime(tempo,w);r.setValueAtTime(tempo,s0);r.linearRampToValueAtTime(tempo*k,s0+.025);r.setValueAtTime(tempo*k,s0+.025+d);r.linearRampToValueAtTime(tempo*(k>1?.94:1.03),s0+.055+d);r.linearRampToValueAtTime(tempo,s0+.16+d);q.connect(v);q.start(w,an,lang);Q.push(q);t-=(k-1)*(d+.03)}
   else{ // Haspler: Eine Silbe verhakt sich und kommt noch einmal
    const h=.085+Math.random()*.05;w+=stueck_(b,w,an,p)-.008;w+=stueck_(b,w,an+p-h,h)-.004;if(Math.random()<.4){w+=stueck_(b,w,an+p-h,h)-.004;t+=h/tempo}stueck_(b,w,an+p-h,lang-p+h);t+=2*h/tempo-.02}}
  else{const q=AC.createBufferSource();q.buffer=b;q.playbackRate.value=tempo;q.connect(v);q.start(st,an,lang);Q.push(q)}
  t+=x[2]/tempo+(x[3]??.14)});
 const D=new Uint8Array(a.fftSize);const dauer=t-t0-Math.max(0,L.at(-1)[3]??0);MUSIK.leiser(true);const wieder=setTimeout(()=>MUSIK.leiser(false),dauer*1000+250);
 stimmeAus=()=>{clearTimeout(wieder);MUSIK.leiser(false);v.gain.setTargetAtTime(0,AC.currentTime,.012);for(const q of Q)try{q.stop(AC.currentTime+.08)}catch{}stimmeAus=()=>{}};
 return{dauer,pegel:()=>{a.getByteTimeDomainData(D);let m=0;for(const x of D)m=Math.max(m,Math.abs(x-128));return m/128}}}
