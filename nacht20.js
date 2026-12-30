/* Nächte 11 bis 20 und alles, was dazugehört (29.12.2026). Der Ablauf steckt in spiel.js, hier stehen Texte und Pläne.
   Geister    = echte Tote. Harmlos. Wissen die Uhrzeit genau, aber weder Ort noch Tag. Bekommen sie ihr Stück, sind sie erlöst:
                Ihr Gesicht kann danach keiner mehr tragen. Weist man sie ab, verbrennen sie.
   Gestaltwandler = genau umgekehrt: Ort, Tag und Inhalt stimmen, die Uhrzeit nie.
   Nachsprecher = redet Wort für Wort (und mit der Stimme) wie der Kunde vor ihm.
   Begleiter  = steht hinter einem Ehrlichen und kommt mit jeder Frage näher. Bei der fünften nimmt er ihn mit.
   S.ziel     = wie oft man bei Gestaltwandlern danebenlag. Bei 2 kommt die letzte Warnung (und sie ist ernst gemeint), bei 3 ist es vorbei. */

/* ---------- Wer kommt wann? m = Gestaltwandler, g = Geister, e = Nachsprecher, b = Begleiter ---------- */
const GASTPLAN={8:{g:1},10:{g:.5},11:{m:.4,g:1},12:{m:1,g:1},13:{g:1,e:1},14:{m:1,g:.5,b:1},15:{m:1,e:1,b:1},16:{g:2,b:1},17:{m:2,e:1},18:{m:1,g:1,b:1},19:{m:1,g:1,e:1},20:{m:1,g:1,b:1}};

/* ---------- Geister ---------- */
const GEISTORT=['Es war überall Nebel. Oder es war ein Zimmer.','Den Ort weiß ich nicht mehr. Es roch nach Regen.','Da, wo jetzt nichts mehr ist.','Ich glaube, am Meer. Aber hier gibt es gar kein Meer.','Da war ein langer Flur. Am Ende stand jemand.'];
const GEISTZEIT=['Welcher Tag? Das hat aufgehört. Aber es war {s} Uhr. Auf die Minute.','Um {s} Uhr. Den Tag weiß ich nicht. Seitdem ist es immer {s} Uhr.','{S} Uhr. Da ist meine Uhr stehen geblieben. Der Tag ist mir weggerutscht.','Um {s} Uhr. Das weiß ich genau. Es ist das Einzige, was ich noch genau weiß.'];
const GEISTPLAUSCH=['Das weiß ich nicht mehr. War das wichtig?','Ich glaube, darüber habe ich früher gern geredet.','Fragen Sie mich das bitte noch mal. Ich vergesse gerade, wie es anfängt.'];
const GEIST={
 blum:{h:'Guten Abend. Verzeihen Sie, ist es noch Abend? Ich gehe schon so lange um den Block.',d:'Vielen Dank. Jetzt weiß ich auch wieder, wer am Zug war. Ich.',v:'Aber ich habe doch höflich gefragt. Es ist so heiß hier. Bitte.'},
 kern:{h:'Huhu? Mich grüßt gar keiner mehr zurück. Sie sehen mich doch, mein Herz?',d:'Ach, mein Herz. Jetzt kann ich endlich nach Hause. Der Kuchen ist bestimmt längst fertig.',v:'Mein Herz? Warum brennt das so? Ich wollte doch nur … mein Herz?'},
 nico:{h:'Yo. Alle laufen durch mich durch. Weird, oder?',d:'Danke, Bro. Ich bin auf einmal gar nicht mehr müde. Das ist neu.',v:'Bro, was? Mach das aus. Mach das aus! Ich hab doch gar nichts gemacht!'},
 yildiz:{h:'Guten Abend. Ich warte auf meinen eigenen Bus. Er kommt einfach nicht.',d:'Da ist er ja, mein Bus. Vorne ist Licht an. Danke, mein Freund. Endstation.',v:'Bitte, mein Freund, die Tür. Machen Sie die Tür auf. Es brennt!'},
 albrecht:{h:'Guten Abend. Ich suche seit Tagen meinen Puls. Kindisch, nicht wahr?',d:'Danke. Zeitpunkt festgestellt. Jetzt darf ich schlafen.',v:'Verbrennung dritten Grades. Das ist … hören Sie auf. Bitte hören Sie auf.'},
 pfeiffer:{h:'Niemand geht mehr ran. Ich habe neunhundert Anrufe gemacht. Niemand geht ran.',d:'Danke. Ich habe jetzt keine Termine mehr. Das ist … schön. Füttern Sie die Enten?',v:'Nein. Nein! Ich muss doch noch anrufen! Ich habe eine Tochter!'},
 harms:{h:'Moin. Ich steh wohl schon ’ne Weile hier. Der Nebel will nich weg.',d:'Danke dir. Da vorn ist auf einmal ganz klares Wasser. Na denn. Ahoi.',v:'Feuer an Bord! Junge, warum? Ich hab dir doch nix getan!'},
 ida:{h:'E-Entschuldigung. Können Sie mich hören? Es hört mich sonst keiner. Also noch weniger als früher.',d:'Danke. Ich … ich stottere gar nicht mehr. Haben Sie das gehört?',v:'Entschuldigung! Entschuldigung! Was habe ich denn falsch gemacht?'},
 niklas:{h:'Hey. Mein Bildschirm ist an, aber meine Finger gehen durch die Tasten.',d:'Danke. Weißt du was? Es ist fertig. Zum ersten Mal ist etwas fertig.',v:'Nein, warte, ich hab nicht gespeichert, ich hab noch nicht …'},
 kowalski:{h:'N’Abend. Ich hab an jede Tür geklopft. Kein Ton. Dat is doch nich normal.',d:'Danke, Jung. Hömma: Da hinten klemmt keine Tür mehr. Dat is ’ne schöne Sache.',v:'Hömma! Dat brennt! Wo is der Löscher? Wo is denn der Löscher?'},
 nguyen:{h:'Guten Abend. Meine Blumen verwelken, wenn ich sie anfasse. Das haben sie nie getan.',d:'Danke. Riechen Sie das auch? Es riecht nach Regen auf Flieder.',v:'Bitte nicht. Bitte, es ist so trocken, es ist so …'},
 anselm:{h:'Guten Abend. Ich habe gebetet, und zum ersten Mal hat nichts geantwortet. Nicht mal die Stille.',d:'Danke, mein Kind. Ich hatte also recht. Die ganze Zeit. Wie schön.',v:'Herr, warum hier? Warum durch dich, mein Kind?'},
 lauenstein:{h:'Man hat mir nicht die Tür aufgehalten. Man hat nicht einmal hergesehen.',d:'Sehr freundlich. Man hält mir gerade eine Tür auf. Na endlich.',v:'Wissen Sie denn nicht, wer ich … nein … bitte. Bitte.'},
 rosalba:{h:'Herzchen. Ich habe meine eigene Karte gezogen. Ich habe sie dreimal zurückgelegt.',d:'Danke, Herzchen. Weißt du, was auf der letzten Karte steht? Dein Name. Mit viel Licht drumherum.',v:'Das habe ich gesehen. Genau das. Ich dachte nur nicht, dass du es bist.'},
 fridolin:{h:'Guten Abend! Der große Fridolin ist verschwunden! Und findet nicht mehr zurück.',d:'Meine Damen und Herren: der letzte Trick. Und diesmal geht wirklich nichts kaputt.',v:'Das gehört nicht zur Nummer! Das gehört nicht zur Nummer!'},
 haeberle:{h:'Grüß Gott. I han dahoim putzt, aber der Dreck bleibt. I krieg den Lappa net z’fassa.',d:'Vergelt’s Gott. Jetzt isch alles sauber. Jetzt derf i mi au mol hinsetza.',v:'Ha noi! Des brennt! I han doch nix due!'},
 huber:{h:'Grüß Gott. I fahr und fahr, und koana steigt ei.',d:'Vergelt’s Gott. Schau, da vorn is grea. De ganze Straß is grea. Pfiat di.',v:'Herrschaftszeiten, hör auf! Des brennt! Hör doch auf!'},
 mira:{h:'Hey. Ich singe die ganze Zeit. Hörst du was? Ich nämlich nicht.',d:'Oh. Da ist er. Der Ton, der mir immer gefehlt hat. Danke.',v:'Nein, nein, nein, ich hab doch noch ein Lied, nur noch eins …'},
 kevin:{h:'Hey. Ich krieg die Hantel nicht mehr hoch. Nicht mal die leichte. Nicht mal ’ne Feder.',d:'Danke, Maschine. Letzter Satz geschafft. Jetzt ist Pause. Richtig Pause.',v:'Was machst du? Das zieht! Das zieht nicht, das brennt! Hilf mir!'}};
// Einem Geist darf man sagen, dass er tot ist. Es hilft ihm sogar.
const GEISTWORT={s:['Tot. Ach so. Darum antwortet mir keiner. Danke, dass Sie es gesagt haben.','Ja. Ja, das erklärt vieles. Dann muss ich ja gar nicht mehr suchen.'],d:['Tot. Ach so. Darum antwortet mir keiner. Danke, dass du es gesagt hast.','Ja. Ja, das erklärt vieles. Dann muss ich ja gar nicht mehr suchen.']};
const GEISTFORT=['Es wird warm im Büro. Wo {er} stand, liegt helles Licht auf dem Boden und geht ganz langsam weg. Das war richtig.','{Er} wird heller, bis man durch {ihn} hindurchsehen kann. Dann ist da nur noch ein Geruch nach Sommer. Sie haben gerade jemandem geholfen.','Für einen Moment brennt die Lampe doppelt so hell. Dann ist der Platz vor dem Tresen leer, und es fühlt sich zum ersten Mal nicht unheimlich an.'];
const GEISTBRAND=['Es riecht nach verbranntem Papier. {Er} hat sich nicht gewehrt. {Er} hat nicht einmal gewusst, wofür das war.','Auf dem Tresen ist ein Fleck in Form einer Hand. Sie hat sich festgehalten, nicht nach Ihnen gegriffen.','Dann ist es still. {Er} wollte nichts von Ihnen. Nur {sein} Eigentum.'];
const GEISTFALSCH=['Das gehört mir nicht. Ich warte draußen. Ich habe ja Zeit.','Nein, das ist von jemand anderem. Ich komme wieder. Ich komme immer wieder.'];

/* ---------- Nachsprecher ---------- */
const ECHO={weg:['Tut mir leid. Das gehört Ihnen nicht.','Haben wir nicht. Haben wir nicht. Haben wir nicht.','Nein. Nein. Nein. So machen Sie das doch.'],durch:['Aushändigen. Aushändigen. Danke. Aushändigen.','Gern geschehen. Einen schönen Abend noch. Das sagen Sie immer.'],tot:'Sie sind tot. Sie sind tot. Sie sind tot.',
 danach:['Erst jetzt fällt es Ihnen auf: Jedes Wort war von {vor}. Sogar die Stimme.','Den ganzen Abend über hat es zugehört. Jetzt übt es Ihre Sätze.']};

/* ---------- Begleiter ---------- */
const BEGLEITER=['','','Hinter {ihm} steht noch jemand. {Er} hat es nicht gemerkt.','Der hinter {ihm} hat sich vorgebeugt. Noch eine Frage, höchstens zwei.','Auf {seiner} Schulter liegt eine Hand. Entscheiden Sie sich. Jetzt.'];
const BEGLEITERNIMMT=['Mitten im Satz wird es dunkel. Als die Lampe wieder angeht, stehen nur noch zwei Schuhe vor dem Tresen.','{Er} hat zu lange dagestanden. Sie haben {ihn} zu lange dastehen lassen.'];

/* ---------- Die Warnungen. Stufe 1 ist nur ein Blick. Stufe 2 heißt: Der nächste Fehler ist der letzte. ---------- */
const ZIEL={eins:['Eins.','Ich merke mir Ihr Gesicht. Eins.'],
 zwei:['Zwei. Beim nächsten Mal nehme ich nicht das Fundstück. Beim nächsten Mal nehme ich Sie.','Zwei. Ich probiere Ihr Gesicht schon an. Noch ein Fehler, und es gehört mir.','Zwei. Einmal dürfen Sie sich noch irren. Nein. Falsch. Keinmal mehr.'],
 gut:['Als er geht, wirkt er kleiner. Als hätte er etwas zurückgeben müssen, das Ihnen gehört.'],
 merk:'Er zählt mit. Er ist bei zwei. Noch ein Fehler bei einem von ihnen, und ich bin der Nächste.'};
Object.assign(ENDEN,{
 gezeichnet:{t:'Drei',x:['„Drei“, sagt er. Es klingt nicht böse. Es klingt wie Kassieren.','Am nächsten Abend steht jemand hinter dem Tresen, der genauso aussieht wie Sie. Er ist sehr freundlich. Er macht keine Fehler.'],k:'Er hat Sie gewarnt: Nach dem zweiten Fehler ist der dritte der letzte. Wer einen von ihnen mit der falschen Uhrzeit überführt, macht einen Fehler wieder gut.'},
 vogt:{t:'Der Letzte, der Bescheid wusste',x:['Er hat Ihnen geschrieben, wonach Sie fragen müssen. Er hat es sogar unterstrichen.','Vogts Mantel hängt jetzt an Ihrem Haken. Darin steckt jemand, der die Uhr nicht lesen kann.'],k:'Fragen Sie ihn nach der Uhrzeit. Und hören Sie genau hin.'},
 zwanzig:{gut:1,t:'Zwanzig Nächte',x:['Draußen wird es hell. Richtig hell, zum ersten Mal seit Langem. Sie sind müde, Sie leben, und in der Schublade ist es still.','Im Briefkasten liegt ein Zettel von Heidi: „Ich habe Ihnen etwas zu sagen. Aber nicht am Telefon.“'],k:'Fortsetzung folgt. Das richtige Ende kommt noch.'}});
ENDEN.truhe.k='Wenn sich in der Schublade etwas bewegt: Hände weg, bis es wieder still ist.';
ENDEN.truhe.x[0]='Sie hat Sie gewarnt. Trotzdem haben Sie wieder hineingegriffen, und diesmal hat eine sehr lange Hand Sie am Ärmel genommen. Nicht grob. Eher so, wie man etwas zurücklegt.';
Object.assign(TRUHE,['','In der Schublade bewegt sich etwas. Lieber nicht hineingreifen, bis es still ist.','In der Schublade kratzt es. Letztes Mal hat sie nur das Stück genommen.']);
// Nacht 10 ist nicht mehr das Ende, sondern die Hälfte.
delete ENDEN.feierabend;
const HALBZEIT='Er hat die Schürze ordentlich gefaltet und ist gegangen. „Schade. Sie wären bequem gewesen.“ Heidi schreibt, ob Sie noch zehn Nächte dranhängen könnten.';

/* ---------- Das Kreuz. Es wirkt nur um den Hals. Das sagt einem niemand direkt. ---------- */
const KREUZTEXT={an:'Sie hängen es sich um. Es ist kalt und wird langsam warm.',ab:'Sie legen es zurück in die Dose. Dort ist es nur ein Stück Metall.',
 rettet:['Etwas greift nach Ihnen und zuckt zurück. Auf Ihrer Brust wird es heiß. Es riecht nach verbranntem Haar.','Er kommt bis auf eine Handbreit heran. Dann sieht er auf Ihren Hals und wird sehr still.'],rest:['Das Kreuz ist in zwei Teile zerbrochen.','Das Kreuz hat einen tiefen Riss. Einmal hält es vielleicht noch.','Das Kreuz hat einen feinen Riss.']};
const KREUZBILD='<svg viewBox="0 0 100 100"><path d="M20 6Q50 40 80 6" fill="none" stroke="#8d8a86" stroke-width="4" stroke-dasharray="5 3"/><path d="M43 26H57V42H74V56H57V92H43V56H26V42H43Z" fill="#d9b13b" stroke="#1f1a2e" stroke-width="5" stroke-linejoin="round"/><path d="M47 31V87" stroke="#fff3b0" stroke-width="3" opacity=".7"/></svg>';

/* ---------- Vogt am Ende von Nacht 20 ---------- */
const VOGT={auftritt:['Guten Abend. Vogt. Wir haben uns geschrieben.','Ich habe meine Taschenuhr verloren. Ausgerechnet ich.'],
 fragen:{uhr:['Wie viel Uhr war es?',{m:'Mitten am Tag. Die Sonne stand hoch. Gegen drei Uhr nachts.',g:'Um 3 Uhr 12. Auf die Minute. Seitdem ist es immer 3 Uhr 12.'}],
  wo:['Wo haben Sie sie verloren?',{m:'Auf der Brücke, dritter Pfeiler von links. Es lag genau eine Münze daneben. Ich habe Zeit gehabt, das zu zählen.',g:'Da war Nebel. Und ein langer Flur. Ich habe so viele Leute dort hingebracht, und jetzt finde ich ihn nicht mehr.'}],
  tag:['An welchem Tag?',{m:'Am Freitag. Das weiß ich ganz genau. Es war der letzte Freitag, an dem er noch gegrüßt hat.',g:'Der Tag ist mir weggerutscht. Entschuldigen Sie. Das hätte ich Ihnen ja selbst erklären können.'}],
  satz:['Was haben Sie mir geschrieben?',{m:'Dass Sie mir vertrauen sollen. Und dass ich die Uhr brauche.',g:'Dass Sie mich nach der Uhrzeit fragen sollen. Also fragen Sie schon.'}]},
 gutG:['Danke. Dann war es also gestern Nacht. Ich hatte es mir fast gedacht.','Lassen Sie die Lampe an. Einer muss die Lampe anlassen.'],
 gutM:['Schade. Er hat Ihnen so viel beigebracht.','Dann bis bald. Es sind ja nicht mehr viele übrig.'],
 brand:['Ich habe Ihnen doch … geschrieben … woran Sie es …','Es war Vogt. Es war wirklich Vogt. Er hat die Uhrzeit gewusst, und Sie haben ihn trotzdem brennen lassen.'],
 fertig:'Auf dem Tresen liegt nur noch sein Hut. Es wird hell.'};

/* ---------- Post ---------- */
const VO='R. Vogt';
Object.assign(MAILS,{
11:[{v:'Heidi Heller',b:'Sie sind ein Schatz!',t:'<p>Sie machen weiter! Das freut mich so sehr, dass ich eben ein bisschen geweint habe. Vor Freude, glaube ich.</p><p>Bitte wundern Sie sich nicht, falls es ruhiger wird. <b>Viele Stammkunden sind gerade verreist.</b> Alle auf einmal. Schon komisch.</p><p>Heidi</p>'},
    {v:VO,b:'Falsche Adresse?',t:'<p>Guten Tag. Sie kennen mich nicht.</p><p>Ich gehe seit dreißig Jahren den Leuten hinterher, die nicht wissen, dass sie gehen müssten. Ihre Adresse taucht in letzter Zeit sehr oft auf.</p><p>Ich schreibe Ihnen morgen ausführlich. Bis dahin nur so viel: <b>Nicht jeder Tote, der bei Ihnen steht, ist derselbe.</b></p><p>R. Vogt</p>'}],
12:[{v:'Heidi Heller',b:'Kleine Bitte',t:'<p>Hat bei Ihnen gestern jemand Kerzen angezündet? Olga sagt, das Büro hätte heute früh so hell ausgesehen.</p><p>Bitte denken Sie an den Brandschutz!</p><p>Heidi</p>'}],
13:[{v:'Stadtwerke',b:'Ihre Rückmeldung',t:'<p>Sehr geehrte Kundin, sehr geehrter Kunde,</p><p>vielen Dank für Ihren Anruf von heute früh, 4:10 Uhr. Leider haben Sie nur unsere eigene Ansage wiederholt.</p><p>Bitte rufen Sie erneut an, wenn Sie ein Anliegen haben.</p>'},
    {v:VO,b:'Etwas, das nur nachspricht',t:'<p>Mir ist etwas Neues untergekommen. Es hat kein eigenes Wort im Mund.</p><p><b>Es steht draußen, hört dem Kunden vor sich zu und sagt drinnen dasselbe noch einmal.</b> Gleicher Satz, gleiche Stimme, anderes Gesicht. Nichts davon passt zu dem Stück, das es haben will.</p><p>Es hat keine Geduld. Schicken Sie es einfach weg.</p><p>R. Vogt</p>'}],
14:[{v:'Olga (Reinigung)',b:'Ich komme nicht mehr',t:'<p>Hallo, hier ist Olga.</p><p>Auf dem Boden vor dem Tresen sind jeden Morgen Fußspuren. Immer zwei Paar. <b>Das hintere Paar steht zu nah am vorderen.</b></p><p>Putzen Sie bitte selbst. Es tut mir leid.</p><p>Olga</p>'},
    {v:VO,b:'Fassen Sie sich kurz',t:'<p>Wenn hinter einem Kunden noch jemand steht, dann gehört der nicht dazu. Er hängt sich an Leute, die zu lange irgendwo herumstehen.</p><p><b>Drei, höchstens vier Fragen.</b> Dann müssen Sie sich entscheiden, sonst nimmt er den Kunden mit. Der Kunde kann nichts dafür.</p><p>R. Vogt</p>'}],
15:[{v:'Heidi Heller',b:'Es werden wieder mehr!',t:'<p>Ab heute kommen <b>fünf Leute pro Nacht</b>. Das ist doch schön, dass es uns noch gibt, obwohl draußen so wenig los ist.</p><p>Ich habe übrigens neulich nachts Licht bei uns gesehen und wollte winken. Sie haben schon gewinkt. Mit beiden Händen. Und eine dritte lag auf der Schublade.</p><p>Heidi</p>'},
    {v:'Closed Dows',b:'Ihr Jahresrückblick',t:'<p>In diesem Jahr waren Sie <b>214 Stunden</b> am PC. Davon <b>90 Stunden</b>, während Sie geschlafen haben.</p><p>Ihre meistgesuchte Frage: <u>wie lange lebt man noch danach</u></p>'}],
16:[{v:VO,b:'Heute Nacht nicht erschrecken',t:'<p>Heute ist eine von den Nächten, in denen sie alle unterwegs sind. <b>Es werden mehrere kommen, die nur ihre Sachen wollen.</b></p><p>Seien Sie freundlich. Fragen Sie nach der Uhrzeit. Wer sie genau weiß, tut Ihnen nichts.</p><p>Und schließen Sie trotzdem den Laden. Die anderen wissen auch, was heute für eine Nacht ist.</p><p>R. Vogt</p>'},
    {v:'Hausverwaltung',b:'Klingelschild',t:'<p>Guten Tag,</p><p>an Ihrem Klingelschild wurde ein <b>zweiter Name</b> ergänzt. Es ist Ihrer. Bitte entscheiden Sie sich für einen.</p><p>Ihre Hausverwaltung</p>'}],
17:[{v:'Bäckerei gegenüber',b:'Ihre Kollegen',t:'<p>Guten Morgen,</p><p>heute früh sind bei Ihnen zwei Leute herausgekommen. Gleicher Mantel, gleiches Gesicht, gleicher Schritt. Der eine hat gegrüßt. <b>Der andere hat ihm dabei zugesehen, wie er grüßt.</b></p><p>Brötchen wollten sie keine.</p>'},{v:'Stadtanzeiger',b:'Leserfrage der Woche',t:'<p><b>Warum brennt nachts im alten Fundbüro Licht?</b></p><p>Die Stadt teilt dazu mit: Eine Nachtschicht sei dort nicht bekannt. Man habe aber niemanden gefunden, der nachsehen wolle.</p>'},
    {v:'Heidi Heller',b:'Bitte nicht lesen, was die schreiben',t:'<p>Der Stadtanzeiger hat sich vertan. Natürlich gibt es Sie. Ich überweise Ihnen doch jeden Tag Geld.</p><p>Heute bitte besonders gut aufpassen, ja?</p><p>Heidi</p>'}],
18:[{v:'nachtschicht_fund',b:'(kein Betreff)',t:'<p>du hast heute im schlaf geantwortet. ich habe gefragt, ob ich reinkommen darf.</p><p>du hast nicht nein gesagt.</p>'},
    {v:VO,b:'Ich komme vorbei',t:'<p>Es werden zu viele. Ich mache mich auf den Weg zu Ihnen, in zwei Tagen bin ich da.</p><p>Bis dahin: Hängt das Ding eigentlich um Ihren Hals, oder liegt es noch in der Dose? Fragen Sie nicht, welches Ding.</p><p>R. Vogt</p>'}],
19:[{v:VO,b:'Falls ich morgen vor Ihnen stehe',t:'<p>Ich schreibe im Gehen, entschuldigen Sie die Fehler. Es ist jemand hinter mir, und er geht genau so schnell wie ich.</p><p>Falls ich morgen Nacht vor Ihnen stehe: Glauben Sie mir kein Wort, bevor Sie mich nicht <b><u>nach der Uhrzeit gefragt</u></b> haben.</p><p>Egal wie gut Sie mich leiden können.</p><p>Vogt</p>'},
    {v:'Heidi Heller',b:'Morgen',t:'<p>Morgen ist die zwanzigste Nacht. So weit ist noch nie jemand gekommen.</p><p>Danach müssen wir reden. Es gibt da etwas, das ich Ihnen am ersten Abend hätte sagen sollen.</p><p>Heidi</p>'}],
20:[{v:'Heidi Heller',b:'Die zwanzigste Nacht',t:'<p>Ich bin heute in Gedanken bei Ihnen.</p><p>Zum Schluss hat sich noch jemand angemeldet. <b>Ein Herr Vogt.</b> Er hat seine Taschenuhr verloren. Er klang am Telefon sehr müde.</p><p>Heidi</p>'},
    {v:'Kommissarin Brandt',b:'Vogt',t:'<p>Kennen Sie einen R. Vogt? Hut, langer Mantel. Wir haben heute früh seinen Koffer gefunden. Darin lagen nur Uhren. Alle sind stehen geblieben, jede zu einer anderen Zeit.</p><p>Ihn selbst suchen wir noch.</p><p>Brandt</p>'}]
});
// Vogts lange Mail in Nacht 12. Sie weiß, was man bis dahin getan hat.
const vogtErklaert=(gut,brand)=>({v:VO,b:'Zwei Sorten Tote',t:`<p>Ich mache es kurz, es ist wichtig.</p><p><b>Die einen</b> haben sich ein Gesicht nur geliehen. Sie kennen den Ort, den Tag und jeden Faden am Stück. Nur <b>die Uhrzeit</b> wissen sie nie, denn für sie vergeht keine. Vor denen haben Sie zu Recht Angst.</p><p><b>Die anderen</b> sind wirklich gestorben und haben es nicht gemerkt. Sie wissen kaum noch, wo und wann. Aber <b>die Uhrzeit wissen sie auf die Minute</b>. Es ist die Minute, in der ihre stehen geblieben ist. Die Türglocke klingelt nicht bei ihnen, und im Spiegel ist niemand.</p><p>Geben Sie ihnen ihre Sachen. Dann dürfen sie gehen, <b>und ihr Gesicht kann sich danach keiner mehr leihen</b>. Schickt man sie weg, verbrennen sie. Das tut ihnen sehr weh.</p>${brand?`<p>Bei Ihnen hat es ${brand==1?'einmal':brand+'-mal'} gebrannt. Sie konnten das nicht wissen. Jetzt wissen Sie es.</p>`:''}${gut?`<p>${gut==1?'Einem':gut+' von ihnen'} haben Sie schon geholfen, ohne es zu ahnen. Dafür danke ich Ihnen.</p>`:''}<p>R. Vogt</p>`});
const pfarramt={v:'Pfarramt Sankt Anna',b:'Ein Umschlag für Sie',t:'<p>Guten Tag,</p><p>auf dem Schreibtisch von Pater Anselm lag ein Umschlag mit der Aufschrift „Für die Nachtschicht“. Darin war <b>ein kleines Kreuz an einer Kette</b>. Wir haben es Ihnen in die Blechdose gelegt.</p><p>Auf dem Zettel dazu steht nur: „In der Schublade hilft es keinem.“</p>'};

/* ---------- Alles, was pro Nacht in Listen steht ---------- */
const NACHTWERTE={uhr:['20:18','20:09','20:22','20:01','20:15','20:33','20:05','03:12','20:12','20:20'],
 start:['Willkommen zurück','Zwei Sorten werden sortiert','Eingabe wird wiederholt. Eingabe wird wiederholt','Bitte nicht zu lange stehen bleiben','Fünf Plätze werden gedeckt','Alle Benutzer sind anwesend','Sie werden gesucht','Darf ich reinkommen','Uhr wird gestellt','Letzte Sitzung wird geöffnet'],
 wetter:['klar','nebel','regen','nebel','klar','schnee','gewitter','nebel','regen','schnee'],
 morgen:['Zehn Nächte. Und es geht weiter.','Auf dem Kissen liegt ein bisschen warmes Licht. Vielleicht nur die Sonne.','Alle Uhren in der Wohnung gehen gleich. Das haben sie nie getan.','Der Nachbar grüßt. Dann grüßt er noch einmal, genauso.','Vor der Tür stehen zwei Paar nasse Fußspuren. Eins davon ist von Ihnen.','Sie haben auf dem Heimweg niemanden getroffen. Wirklich niemanden.','Heute war das Treppenhaus voller Kerzen. Alle aus, alle noch warm.','Jemand hat Ihr Bett gemacht. Ordentlicher als Sie.','Sie haben die Tür dreimal abgeschlossen und viermal nachgesehen.','Noch eine Nacht. Dann will Heidi reden.'],
 abend:['Die elfte Nacht. Es fühlt sich an wie die erste, nur stiller.','Der PC piept. Die Post ist da.','Ihr Radio spielt etwas. Sie haben kein Radio.','Im Flur geht das Licht erst an, wenn Sie schon durch sind.','Draußen ist es sehr leer geworden.','Heute brennt in vielen Fenstern eine Kerze.','In der Zeitung steht, dass es Sie nicht gibt.','Sie wachen mit dem Gesicht zur Tür auf. Sie steht offen.','Ihr Wecker zeigt 3:12. Seit einer Weile schon.','Die zwanzigste Nacht. Sie nehmen den Schlüssel vom Haken.']};
UHRZEIT.push(...NACHTWERTE.uhr);STARTTEXT.push(...NACHTWERTE.start);WETTER.push(...NACHTWERTE.wetter);GEDANKEN.morgen.push(...NACHTWERTE.morgen);GEDANKEN.abend.push(...NACHTWERTE.abend);
Object.assign(FUNDPLAN,{12:'erb',14:'finger',16:'erb',18:'knochen',19:'auge'});
ANOMALIEN_PRO_NACHT.push(2,3,3,4,4,4,5,5,4,5);
KNOPFTEXT['b-fragen']='Aufwachen';
FREMDEZEILE.push('du atmest zu laut','zähl nach. es sind mehr als vorhin','ich sitze gern hier. nach dir','er lügt nicht. ich auch nicht','wann hast du zuletzt jemanden angefasst');
POLIZEI.gefunden3={b:'Schon wieder',t:'<p>Wir haben {nn} gefunden. {Er} saß am Küchentisch, der Kaffee war noch warm, {er} nicht mehr.</p><p>Ich schreibe Ihnen inzwischen öfter als meiner Schwester. Passen Sie auf sich auf.</p><p>Brandt</p>'};
BRANDT.geist=['„{n} liegt hier bei uns. Aber hören Sie: Ein gewisser Vogt hat mich angerufen. Fragen Sie {ihn} nach der Uhrzeit. Weiß {er} sie genau, geben Sie {ihm} einfach die Sachen.“'];

const VOGTREGELN=['<b>Vogt:</b> Kennt Ort und Tag, aber nicht die Uhrzeit? Geliehenes Gesicht. Ablehnen.','<b>Vogt:</b> Kennt die Uhrzeit auf die Minute, aber sonst fast nichts? Wirklich tot. Geben Sie die Sachen heraus.'];
FEHLTGRUND.begleiter='Zuletzt gesehen vor Ihrem Tresen. Von dort führen Fußspuren weg. Zwei Paar, sehr dicht hintereinander.';
for(const w of['vogt','vogtuhr']){HALS[w]=.28;for(const q of['denkt','verschraenkt','zuckt','stuetzt','steht','steht_auf','redet','laeuft','seltsam','froh','nervoes','nervoes_auf','ertappt','ertappt_auf','sauer','sauer_auf'])FERTIG.add(w+'_'+q)}

// Rosalbas Geist: Nach der Frage, ob die Nacht ruhig wird, darf man weiterfragen. Alles, was sie sagt, stimmt.
const SEHERIN={fragen:[['w1','Wer von denen lebt nicht mehr?'],['w2','Wer lügt mich heute noch an?'],['w3','Wen holt es als Nächstes?'],['w4','Und was wird aus mir?']],
 nein:'Nein, Herzchen. Früher habe ich geraten und die Kerze geradegerückt. Jetzt sehe ich es wirklich. Frag mich, solange ich noch hier bin.',
 ja:'Ja, Herzchen. Nach mir wird es ruhig. Früher habe ich das nur behauptet, jetzt sehe ich es wirklich. Frag mich, solange ich noch hier bin.',
 boese:['Einer trägt das Gesicht von {x}. Es passt ihm nicht. Frag nach der Uhrzeit, die weiß er nie.','Es sind mehrere. Sie tragen die Gesichter von {x}. Frag nach der Uhrzeit, die wissen sie nie.'],geist:'Und dann sehe ich noch {x}. Da brauchst du keine Angst zu haben. So wie bei mir.',keiner:'Niemand. Nach mir kommen heute nur noch Warme.',
 unsichtbar:'Und einer, den du gar nicht sehen wirst.',zwei:'Und dann stehen zwei vor dir, mit nur einem Gesicht.',spiegel:'Und zum Schluss kommt jemand, der aussieht wie du.',vogt:'Und ganz am Ende klopft der Vogt. Frag ihn, wie spät es ist. Bitte, Herzchen, frag ihn.',
 luege:'Pass auf bei {x}. Da liegt eine Karte unter dem Tisch.',ehrlich:'Nach mir lügt heute keiner mehr. Das kommt selten vor.',
 naechster:'{N}. Bald. Ich habe die Karte dreimal gelegt. Sag es {ihm} nicht, es ändert nichts.',niemand:'Ich lege die Karte, und sie ist leer. Im Moment holt es niemanden.',
 ich:['Noch ein einziger Fehler, Herzchen, dann sitzt du hier drüben neben mir. Und ich habe nur einen Stuhl.','Du hast zu viele hineingelassen. Sie stehen alle noch da draußen und zählen dich.','Ich sehe dich hinter diesem Tresen, {x}. Danach ist da nur noch Licht. Ob es die Lampe ist, kann ich nicht erkennen.']};
