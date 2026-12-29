// Dienstbedarf: Preise, neue Anschaffungen, Verbrauchssachen und das große Sparziel. Die Wirkung steht in spiel.js.
for(const[k,p]of Object.entries({tee:30,kamera:45,spiegel:60,riegel:35,salz:45,schild:70}))PERKS[k].preis=p;
PERKS.riegel.heim=true;
Object.assign(PERKS,{
 kaffee:{name:'Kaffeemaschine mit zwei Tassen',preis:85,ab:3,text:'Einmal pro Nacht: Bieten Sie dem Kunden Kaffee an. Er bleibt länger, das sind drei Fragen mehr. Und manche trinken seltsam.'},
 nachtpaket:{name:'Nachtpaket für die Kamera',preis:70,ab:4,braucht:'kamera',text:'Die Überwachungskamera zeigt zwei Kunden pro Nacht statt einem.'},
 thermo:{name:'Raumthermometer',preis:140,ab:7,text:'Zeigt an, wie warm es im Büro ist. Meistens 19 Grad. Es kommt darauf an, wer hereinkommt.'},
 disko:{name:'Diskokugel',preis:130,ab:2,text:'Fürs Büro. Völlig nutzlos. Wunderschön.'},
 heinz:{name:'Heinz, ein Goldfisch',preis:95,ab:5,heim:true,text:'Mit Glas und Burg. Heinz hat ein Gespür dafür, was in der Nacht kommt. Er redet nur nicht gern darüber.'}
});
const FAHRKARTE={name:'Zwei Fahrkarten ans Meer',preis:350,ab:4,text:'Einfache Fahrt. Zurück gibt es keine. Einzeln auch nicht, wir haben gefragt.'};
// stufe = so viel teurer wird es mit jedem Kauf. Was nicht gebraucht wird, ist gesperrt (siehe verbrauch() in spiel.js).
const VERBRAUCH={
 espresso:{name:'Doppelter Espresso',preis:12,stufe:0,ab:2,text:'Nur für die nächste Schicht: eine Frage mehr pro Kunde.',nein:'Schon getrunken'},
 torte:{name:'Torte für Heidi',preis:45,stufe:20,ab:3,text:'Mit Marzipan. Heidi vergisst dafür einen Vorfall mit verschwundenen Sachen.',nein:'Kein Anlass'},
 kerze:{name:'Weiße Kerze',preis:40,stufe:20,ab:8,text:'Am Küchenfenster anzünden. Was Sie sich gemerkt hat, vergisst Sie ein Stück weit.',nein:'Niemand denkt an Sie'},
 politur:{name:'Silberpolitur',preis:90,stufe:30,ab:12,text:'Für ein altes Kreuz. Danach hält es wieder drei Mal.',nein:'Nichts zu polieren'}
};
const VERBRAUCHT={espresso:'Der ist stark. Ihre linke Hand zittert, die rechte schreibt schon.',torte:'Heidi schreibt: „Marzipan! Na gut. Ich habe nichts gesehen.“',kerze:'Die Kerze flackert, obwohl das Fenster zu ist. Dann brennt sie ganz ruhig. Irgendwo draußen dreht sich etwas um und geht.',politur:'Das Kreuz glänzt wieder. In der Spiegelung sieht das Zimmer etwas voller aus, als es ist.'};
const KAFFEE={
 mensch:['{n} nimmt drei Stück Zucker. Man kennt sich, man verurteilt niemanden.','{n} wärmt sich die Hände an der Tasse. „Ach, tut das gut.“','{n} pustet, trinkt und verbrennt sich trotzdem die Zunge.','{n} trinkt die Hälfte und fragt, ob es auch Kekse gibt. Es gibt keine.','{n} lässt den Kaffee stehen. Zu heiß, sagt {er}.'],
 m:['{n} bedankt sich und hält die Tasse genauso wie Sie Ihre. Getrunken wird nichts.','{n} trinkt alles in einem Zug. Der Kaffee war kochend heiß.','{n} lässt den Kaffee stehen. Zu heiß, sagt {er}.'],
 g:['Der Kaffee hört auf zu dampfen, als {er} die Tasse anfasst.','{n} riecht nur daran. Sehr lange. „Daran erinnere ich mich.“'],
 e:['{n} hebt die Tasse erst, als Sie Ihre heben. Und setzt sie ab, als Sie Ihre absetzen.','{n} wartet, bis Sie trinken. Dann trinkt {er} auch, gleich viele Schlucke.']};
const HEINZ={tag:['Heinz schläft mit offenen Augen. Anders kann er es nicht.','Heinz hat gefrühstückt. Er tut so, als hätte er nicht.'],
 abend:[['Heinz dreht seine Runden. Eine ruhige Nacht, sagt er damit. Vermutlich.','Heinz macht Blasen. Er wirkt entspannt.'],['Heinz steht still im Wasser und schaut zur Tür. Mindestens einer heute.','Heinz schwimmt rückwärts. Das macht er, wenn einer dabei ist, der nicht dazugehört.'],['Heinz sitzt in der Burg und kommt nicht heraus. Heute kommen mehrere.','Heinz hat sich eingegraben. Das macht er nicht wegen einem.']]};
ENDEN.meer={gut:1,t:'Ans Meer',x:['Sie legen den Schlüssel unter die Matte und nehmen den Zug um 21:40 Uhr. Hinter jedem Bahnhof wird der Himmel ein bisschen heller, obwohl es Nacht ist.','Auf dem Platz neben Ihnen liegt die zweite Fahrkarte. Kurz vor der Küste kommt der Schaffner, knipst beide und wünscht Ihnen beiden eine gute Reise.'],k:'Sie haben gespart und sind rechtzeitig gegangen. Wer jetzt am Tresen steht, erfahren Sie nie.'};
Object.assign(WARENBILD,{
 kaffee:r(16,14,50,72,'#e2483d',7)+r(26,40,30,34,'#3a2743',4)+p('M33 52H50V68H33Z','#fff6de')+p('M41 40V46','none','stroke="#a8743c" stroke-width="5"')+c(28,26,4,'#8fdc9f')+p('M66 66H84V80Q84 88 75 88T66 80Z','#fff6de')+p('M84 70Q93 70 91 77T83 80')+p('M72 60Q68 54 73 49M79 60Q75 54 80 49','none','stroke="#8fa3a0" stroke-width="3.5"'),
 nachtpaket:p('M8 40L50 30 58 52 16 64Z','#cfd5e0')+c(54,42,6,'#2b1d3a')+p('M34 60V80','none','stroke-width="6"')+p('M46 72L84 62 91 82 53 92Z','#cfd5e0')+c(88,72,6,'#2b1d3a')+p('M78 12A15 15 0 1 0 92 32 12 12 0 0 1 78 12Z','#ffe38a'),
 thermo:r(14,26,72,48,'#fff6de',9)+r(22,34,56,26,'#b9d6b3',4)+p('M32 41V53M32 41H41M41 41V47M32 47H41M41 47V53M52 41H60V47H52ZM60 47V53H52','none','stroke-width="3.5"')+c(69,42,2.6,'none')+c(30,67,2.6,'#e2483d')+c(40,67,2.6,'#3b82c4'),
 disko:p('M50 4V20','none','stroke-width="4"')+c(50,54,33,'#cfd9ea')+p('M18 46H82M18 62H82M24 34H76M25 75H75M50 21V87M36 25Q22 54 36 83M64 25Q78 54 64 83','none','stroke-width="2"')+p('M36 34H50V46H33ZM64 62H80L74 75H66Z','#ff9fb0','stroke-width="2"')+p('M50 46H66V62H50Z','#ffe38a','stroke-width="2"')+p('M22 62H34L37 75H26Z','#8fd4e8','stroke-width="2"'),
 heinz:p('M24 22Q8 40 12 60 18 88 50 88T88 60Q92 40 76 22Z','#cdeaf3')+p('M14 46Q32 40 50 46T86 46Q92 86 50 86T14 46Z','#8fd0e4','stroke="none"')+p('M20 74Q50 66 80 74 72 86 50 86T20 74Z','#e8d09a','stroke="none"')+p('M58 74V58H63V62H67V58H72V62H76V74Z','#b7a0c9','stroke-width="2.5"')+p('M28 56Q40 46 52 57 40 68 28 56ZM29 56L17 48V65Z','#ff8b3d','stroke-width="3"')+c(45,55,1.8,'#2b1d3a')+p('M24 22H76','none','stroke-width="5"'),
 karte:p('M8 30H92V44A7 7 0 0 0 92 58V72H8V58A7 7 0 0 0 8 44Z','#fff1c9')+p('M66 30V72','none','stroke-width="2.5" stroke-dasharray="4 4"')+p('M14 60Q22 52 30 60T46 60 60 60','none','stroke="#3b82c4" stroke-width="4"')+c(44,43,6,'#ffc93c','stroke-width="2.5"')+p('M74 42H84M74 50H84M74 58H80','none','stroke-width="3"'),
 espresso:p('M24 44H70V62Q70 78 54 78H40Q24 78 24 62Z','#fff6de')+p('M70 50Q86 50 84 61T69 67')+p('M28 48H66V53H28Z','#6b4128','stroke="none"')+p('M16 86H80','none','stroke-width="6"')+p('M40 36Q34 28 41 21M54 36Q48 28 55 21','none','stroke="#8fa3a0" stroke-width="4"'),
 torte:p('M14 82H86','none','stroke-width="6"')+r(20,48,60,32,'#ffd9e0',6)+p('M20 58Q28 68 35 58 43 68 50 58 58 68 65 58 73 68 80 58V50Q80 46 74 46H26Q20 46 20 50Z','#fff')+r(47,24,6,20,'#8fd4e8',2)+p('M50 10Q57 17 50 23 43 17 50 10Z','#ffc93c','stroke-width="3"')+c(32,42,4,'#e2483d','stroke-width="3"')+c(68,42,4,'#e2483d','stroke-width="3"'),
 kerze:p('M22 84H78L70 92H30Z','#c9a26a')+r(37,38,26,46,'#fffaf0',4)+p('M37 48Q42 58 44 46','none','stroke-width="3"')+p('M50 38V30','none','stroke-width="3"')+p('M50 6Q62 20 50 31 38 20 50 6Z','#ffc93c'),
 politur:r(24,34,38,52,'#7f9ad0',6)+r(33,20,20,14,'#e9ecf2',3)+r(29,48,28,22,'#fffaf0',3)+p('M43 52V66M37 57H49','none','stroke-width="4"')+p('M78 18V34M70 26H86M80 50V60M75 55H85','none','stroke="#ffc93c" stroke-width="4.5"')});
