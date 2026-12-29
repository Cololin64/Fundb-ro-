/* Die Regel hinter allem (29.12.2026): Gestaltwandler können nur Tote nachmachen.
   Wer tot ist, kommt nie wieder selbst. Bekommt einer von ihnen etwas ausgehändigt, findet er darüber den Besitzer.
   Sicher ablehnen geht nur, wenn man ihn vorher bei der Uhrzeit erwischt hat. Der Ablauf steckt in spiel.js. */

/* ---------- Wer schwindelt? 0 = nie, 1 = selten, 3 = oft ----------
   Ziel bei 20 Leuten: 10 nie, 5 selten, 5 oft. Auch wer oft schwindelt, hat manchmal wirklich etwas verloren. */
const LUEGT={blum:0,kern:1,nico:3,yildiz:0,albrecht:0,pfeiffer:3,harms:1,ida:0,niklas:1,metzger:0};
// Wie viele Betrüger pro Nacht. Gestaltwandler kommen ab Nacht 5 extra dazu.
const BETRUEGER=n=>n==1?1+(Math.random()<.5):n<5?1+(Math.random()<.45):n<8?1+(Math.random()<.35):1+(Math.random()<.5);

/* ---------- Echte Leute dürfen jetzt auch verschwinden ---------- */
OPFER.niklas={m:['Kam immer erst nach Mitternacht.','Fing tausend Sachen an und brachte keine zu Ende.','Trug zuletzt ein weites Hemd und eine braune Anzughose.'],geruecht:'Gegenüber leuchtet seit Nächten ein Bildschirm. Da steht drauf: Änderungen speichern? Und keiner drückt.'};
MAKABER.erb_niklas={g:'m',w:'verbogener USB-Stick',k:1,mk:1,fund:'Auf dem Aufkleber steht „fertig“. Das Wort ist durchgestrichen. Er riecht nach kaltem Kaffee.',spur:'Ein verbogener USB-Stick. Auf dem Aufkleber ist das Wort „fertig“ durchgestrichen.'};
KLEIN.erb_niklas=MAKABER.erb_niklas;PALETTE.erb_niklas={h:['rot'],d:['blau']};WERT.erb_niklas=10;
KRAMBILD.erb_niklas=`<g transform="rotate(-28 50 50)">${r(28,34,38,58,'#3b82c4',7)}${r(33,46,28,28,'#fff6de',2)}${p('M37 56H57M37 63H51','none','stroke-width="2.4"')}${p('M35 60L59 58','none','stroke="#a02c30" stroke-width="2.6"')}${p('M34 34L31 12L55 8L60 34Z','#cfd5e0')}${p('M38 20L44 19M48 18L53 17','none','stroke-width="4"')}${p('M30 84Q46 78 64 87','none','stroke="#5b3520" stroke-width="3" opacity=".6"')}</g>`;
PLATZ.klein_erb_niklas=()=>svg(100,100,KRAMBILD.erb_niklas);

/* ---------- Ablehnen, aber falsch ---------- */
const ZORN={
 luege:['Doch. Es liegt in Ihrer Truhe. Ich kann es von hier hören.','Sie lügen. Ich weiß genau, wie das klingt.','Nicht da? Ich habe vorhin noch hineingesehen.'],
 grund:['Nein? Sie haben mir gar keinen Grund genannt.','Warum nicht? Es hat doch alles gestimmt.','Nein ist kein Grund. Nein ist nur ein Geräusch.'],
 folgt:['{Er} geht hinaus und biegt ab. In die Richtung, in der Sie wohnen.','Draußen bleibt {er} kurz stehen. Dann nimmt {er} Ihren Heimweg.','{Er} geht. Unter der Laterne dreht {er} sich um und winkt. Dann geht {er} zu Ihrer Straße.']};
// Die Uhrzeit war falsch, das ist ein Grund. An Regeln halten sie sich.
const ERWISCHT=['Die falsche Uhrzeit. Dagegen fällt {ihm} nichts ein. {Er} geht einfach.','{Er} sieht zur Wanduhr, als stünde da etwas in einer fremden Sprache. Dann geht {er}.'];
// Einem Toten sagt man nicht, dass er tot ist.
const TABU=['Als Sie wieder atmen, ist der Platz vor dem Tresen leer. Ihre Hände zittern. Heute stellen Sie eine Frage weniger.','Noch einmal überleben Sie das nicht.'];
const HANDSCHLAG={ja:'Die Hand geben',nein:'Lieber nicht',danach:['Sie behalten Ihre Hand bei sich. {Er} sieht sie noch lange an.','{Er} wartet. Dann nimmt {er} die Hand wieder herunter. Sie knackt dabei.']};
delete TOTGESAGT.noch;

/* ---------- Was andere über die Toten erzählen ---------- */
BUSFUNK.weg=['Komisch. {name} stand eben am Straßenrand. Dabei habe ich {ihn} seit Tagen nicht mehr gefahren. {Er} hat nicht mal geblinzelt, als ich vorbeifuhr.','Ich habe eben für {nn} angehalten. {Er} ist nicht eingestiegen. {Er} hat nur gefragt, ob das hier noch die Welt ist. Ich bin weitergefahren.'];
ANRUF.weg=['„Hier ist der Anrufbeantworter von {name}. Ich bin gerade nicht da.“ Dann atmet jemand. Es hat aber hier bei Ihnen geklingelt.','„Guten Abend, wir suchen {nn}. Seit Tagen meldet {er} sich nirgends. Falls {er} bei Ihnen vorbeikommt …“ Die Leitung bricht ab.'];
BRANDT.tot=['„{n}? Vor Ihnen? {Er} liegt hier bei uns im Keller. In Fach drei. Legen Sie nicht auf. Geben Sie nichts heraus. Und sagen Sie es {ihm} nicht.“'];
BRANDT.weg=['„Bei {nn} macht seit Tagen niemand auf. Wir waren eben noch mal dort. Wer auch immer da vor Ihnen steht: Fragen Sie nach der Uhrzeit.“'];
delete BRANDT.doppel;
ANGST.niklas=['Hey. Mach zu. Da draußen läuft einer rum, den hab ich doch auf so einem Aushang gesehen.',ANGST.niklas[1]];
WARNUNG.blum='Draußen wartet noch jemand. Ich habe gegrüßt und lange hingesehen. Geblinzelt hat da niemand.';

/* ---------- Post ---------- */
for(const k of['gefunden','selbst'])POLIZEI[k].t=POLIZEI[k].t.replace('<p>Brandt</p>','<p><b>Und falls {er} vor Ihnen steht: Sagen Sie {ihm} auf keinen Fall, dass {er} tot ist.</b> Einer der Zeugen hat das getan. Er redet seitdem nicht mehr.</p><p>Brandt</p>');
POLIZEI.selbst2.t='<p>Es handelt sich um <b>{nn}</b>. Falls {er} bei Ihnen auftaucht: Sie wissen ja Bescheid. Kein Wort zu {ihm}.</p><p>Brandt</p>';
POLIZEI.zweiterfall={b:'Noch jemand fehlt',t:'<p>Seit gestern fehlt schon wieder jemand. {ma} {mb}</p><p>{grund}</p><p>Brandt</p>'};
const FEHLTGRUND={saege:'Das Werkzeug wurde vermutlich kürzlich in einem Fundbüro abgeholt. Sie wissen da nicht zufällig etwas?',sache:'In der Wohnung ist nichts aufgebrochen. Jemand hat geklingelt und gesagt, er bringe etwas zurück. Die Nachbarin sagt, es war {was}.',ohne:'In der Wohnung ist nichts aufgebrochen. Auf dem Tisch stehen zwei Tassen.'};
POLIZEI.kuehl={b:'Fleischerei Kruse',t:'<p>Frau Kruse hat uns heute in die Kühlkammer gelassen. Ganz hinten hing jemand, den sie kannte. Seit mindestens sechs Nächten.</p><p>Trotzdem haben Sie ihn vorletzte Nacht noch am Tresen gehabt. Ich glaube Ihnen das sogar. Ich weiß nur nicht, was ich in den Bericht schreiben soll.</p><p>Brandt</p>'};
const FRAUKRUSE={
 weg:{v:'Hannelore Kruse',b:'Wo ist mein Mann?',t:'<p>Guten Tag,</p><p>mein Mann ist seit Sonntag nicht mehr nach Hause gekommen. Und jetzt höre ich im Büro, <b>er hätte gestern Nacht bei Ihnen seine Säge abgeholt.</b></p><p>Wie sah er aus? Hat er etwas gesagt? Und warum kommt er dann nicht heim?</p><p>Hannelore Kruse, Fleischerei Kruse</p>'},
 da:{v:'Hannelore Kruse',b:'Wo ist mein Mann?',t:'<p>Guten Tag,</p><p>mein Mann ist seit Sonntag nicht mehr nach Hause gekommen. Eine Nachbarin schwört, <b>er sei gestern Nacht bei Ihnen gewesen</b>, wegen seiner Säge.</p><p>Das kann nicht sein. Seine Schuhe stehen hier. Alle.</p><p>Hannelore Kruse, Fleischerei Kruse</p>'},
 lebt:{v:'Fleischerei Kruse',b:'Meine Säge',t:'<p>Tach,</p><p>Sie haben mich gestern weggeschickt. Ich nehm’s nicht krumm, bei der Schürze. Aber ich brauche die Säge wirklich und <b>komme heute Nacht noch mal rum</b>.</p><p>Ich bring auch Wurst mit.<br>Kruse</p>'}};
REGELN.push('Wer bei der <b>Uhrzeit um viele Stunden</b> danebenliegt, geht leer aus. Diesen Grund versteht wirklich jeder.');

/* ---------- Enden ---------- */
ENDEN.totgesagt={t:'Er wusste es noch nicht',x:['Sie haben es laut gesagt. Einen Moment lang war es ganz still, und dann hat etwas durch dieses Gesicht hindurch nach Ihnen gegriffen.','Am nächsten Abend steht jemand Neues hinter dem Tresen. Der erste Kunde hat Ihre Augenringe und sucht einen Kugelschreiber.'],k:'Sagen Sie einem Toten nie, dass er tot ist. Fragen Sie nach der Uhrzeit und lehnen Sie dann ab.'};
ENDEN.verlaengert.k='Es sind zu viele Gestaltwandler durchgekommen. Mit weniger endet es anders.';
ENDEN.eingetauscht.k=ENDEN.eingetauscht.k.replace('ein Doppelgänger','ein Gestaltwandler');
ENDEN.totengast.k='Man konnte wissen, wer tot ist: der Aushang, die Mails, das Fundstück. Und Kommissarin Brandt hat es geschrieben: nicht die Hand geben.';
