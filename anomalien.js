/* Anomalien: Der Raum selbst stimmt nicht mehr. Nichts davon tut weh, nichts wird erklärt. Der Ablauf steckt in spiel.js (anomalieSchritt).
   ab = erste Nacht. Es hat nie etwas damit zu tun, wer gerade vor einem steht. */
const ANOMALIE={uhr:{ab:3},regal:{ab:3},fenster:{ab:4},notiz:{ab:5},bild:{ab:5},schatten:{ab:5},kopfzeile:{ab:6},plakat:{ab:7},lampe:{ab:7},knopf:{ab:8}};
const ANOMALIEN_PRO_NACHT=[0,0,0,1,1,2,2,3,3,4,4];
// Was aus dem Regal verschwinden kann: [links, oben, Breite, Höhe] in Prozent des Büros
const REGALDINGE={
 teddy:{p:[73.83,24.02,4.3,7.32],weg:'Zwischen den Gläsern saß doch ein Teddy. Da ist nur noch der Abdruck im Staub.',da:'Das ist der Teddy aus dem Regal hinter Ihnen. Er ist warm, als hätte ihn eben noch jemand gehalten.'},
 hut:{p:[78.58,38.28,7.55,6.15],weg:'Im Regal fehlt der Hut. Sie haben ihn nicht angefasst.',da:'Der Hut aus dem Regal. Innen im Band steht Ihr Name. In Ihrer Schrift.'},
 vase:{p:[90.56,25.2,3.26,6.25],weg:'Da stand eine Vase. Da stand ganz sicher eine Vase.',da:'Die Vase aus dem Regal. Sie ist voll. Es ist kein Wasser.'},
 globus:{p:[83.85,8.79,4.88,9.77],weg:'Der Globus ist weg. Auf dem Brett ist ein Kreis ohne Staub.',da:'Der Globus aus dem Regal. Er dreht sich noch. Ihre Stadt ist nicht mehr drauf.'}};
const ANOTEXT={uhr:['Sie sehen zur Uhr. Sie geht ganz normal. Jetzt, wo Sie hinsehen.','Eben war es später. Da sind Sie sich fast sicher.'],lampe:['Die Lampe steht wieder richtig herum. Sie haben kein Geräusch gehört.'],fenster:['Gegenüber ist in allen Fenstern Licht. Gleichzeitig. In jedem steht jemand.']};
// Zeilen im eigenen Notizblock, die man nicht geschrieben hat
const FREMDEZEILE=['dreh dich nicht um','der stift ist warm. merkst du das','du fragst immer das falsche','ich habe auch mal hier gearbeitet','frag mich','noch sieben. dann du','warum schreibst du mit links'];
const KOPFZEILE=n=>[`Nacht ${n} von ${n}`,'Nacht 0','Bleiben Sie','Ihre letzte Nacht'];
const KNOPFTEXT={'b-nein':'Hereinlassen','b-nicht':'Hinter Ihnen','b-truhe':'Hineinlegen','b-stempel':'Nicht öffnen','b-ja':'Sich ausliefern'};
// Das Bild an der Wand. Es zeigt dieses Büro, von hinten. Jede Nacht dreht sich die Person ein Stück weiter um. Am Ende ist der Stuhl leer.
const WANDBILD=s=>{const k=['',p('M34 40Q34 24 50 24Q66 24 66 40V52Q58 60 50 60Q42 60 34 52Z','#2f2440'),
  p('M34 40Q34 24 50 24Q66 24 66 40V52Q58 60 50 60Q42 60 34 52Z','#2f2440')+p('M66 38Q72 40 68 50Q64 56 60 57Q58 46 66 38Z','#e3c3ae'),
  p('M34 40Q34 24 50 24Q66 24 66 40V52Q58 60 50 60Q42 60 34 52Z','#2f2440')+p('M52 32Q68 32 67 46Q64 58 54 60Q48 50 52 32Z','#e3c3ae')+c(61,43,3.4,'#fff','stroke-width="1.6"')+c(61.600,43,1.300,INK),
  p('M34 40Q34 24 50 24Q66 24 66 40V52Q58 60 50 60Q42 60 34 52Z','#2f2440')+p('M38 36Q50 30 62 36Q64 52 50 60Q36 52 38 36Z','#e3c3ae')+c(44,42,4,'#fff','stroke-width="1.6"')+c(56,42,4,'#fff','stroke-width="1.6"')+c(44,42,1.200,INK)+c(56,42,1.200,INK)+p('M42 50Q50 58 58 50Q50 54 42 50Z','#fff','stroke-width="1.6"')][Math.min(s,4)]||'';
 return svg(100,100,r(3,3,94,94,'#c9963c',3)+r(11,11,78,78,'#1f3a30',1)+r(11,58,78,31,'#5f3423',0)+r(16,16,20,26,'#1c2550',1)+r(64,14,20,36,'#3a2418',1)+p('M64 26H84M64 38H84','none','stroke-width="1.6"')+c(76,64,9,'#ffe38a','stroke="none" opacity=".35"')+p('M70 62Q76 54 82 62Z','#3f9b5c','stroke-width="1.800"')+(s<5?p('M22 90Q22 66 40 60H60Q78 66 78 90Z','#46526e')+k:p('M32 90V52Q50 46 68 52V90M32 66H68','none','stroke="#8a5a34" stroke-width="5"')))};
const BILDTEXT=['','Ein Bild. Es zeigt dieses Büro, und Sie, von hinten. Es hing gestern noch nicht hier.','Auf dem Bild haben Sie den Kopf ein wenig gedreht. Vielleicht war das schon immer so.','Auf dem Bild sieht man jetzt ein Auge.','Auf dem Bild lächeln Sie. Sie lächeln gerade nicht.','Auf dem Bild ist der Stuhl leer.'];
