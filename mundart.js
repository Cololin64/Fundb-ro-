/* Eigene Sprechweisen (29.12.2026): Nico redet in Anglizismen, Kern ein bisschen rheinisch, der Metzger wie hinter der Theke, Yildiz wie eine Durchsage.
   Nur für Leute ohne Tonaufnahmen, deren Texte dürfen sich frei ändern. */
Object.assign(TEXTE.nico,{
 hallo:['Yo. Late-Night-Shift, hm? Respect.','Hey. Low-key creepy hier drin. Aber nice.','Yo, what’s up? Hab kurz ’ne Mission.','Hi. Bruh, ist das still hier. Voll der Horror-Vibe.','Ey, sorry, bin so lost heute.','Hey. Random Frage, habt ihr noch open?','Moin. Quick one, versprochen.','Yo. Du bist die ganze Nacht hier? Crazy.','Hey. Ich bin on a budget und off schedule. Frag nicht.'],
 suche:['Bro, {mein} ist gone. Einfach gone.','Ich brauch {meinen} back, asap.','Kannst du mal checken, ob ihr {meinen} habt? Wär huge.','Worst case ever: Ich hab {meinen} verloren.','Real talk: Ich such {meinen}, und meine Mum killt mich.','Plot-Twist: {Mein} ist weg.','Hat wer {meinen} gedroppt? Also, bei euch?','No joke, ich hab {meinen} irgendwo liegen lassen. Classic me.','Ich hab {meinen} verloren. Biggest fail der Woche.'],
 look:['{X}. Basic, aber nice.','{X}. Voll mein Style.','Easy. {X}.','{X}. Bisschen random, I know.','Äh, {x}. That’s it.','{X}. Kennst du, wenn du’s siehst. Trust me.','{X}. Clean, oder?','{X}. Kein Designer-Piece, just my vibe.'],
 ort:['{O}, safe.','{O}. War am Phone, hab null aufgepasst.','{O}. Hab ’nen Podcast gehört und komplett ausgezoned.','{O}. Hundred percent.','{O}, I guess. Doch, {o}.','Wir haben {o} gechillt. Danach war {er} gone.','{O}. War Movie-Night mit den Jungs. Sort of.','Lemme think. {O}.'],
 zeit:['Am {t}, so around {s} Uhr.','{T}. {S} Uhr, sagt mein Chat.','{T}, {s} Uhr oder so. Mein Akku war auf two percent.','Am {t} gegen {s} Uhr. Ich war noch im Sleep-Mode.','{T}. {S} Uhr, plus minus ein Reel.','Das war {t}. {S} Uhr, da hatte ich Practice.','{T} um {s} Uhr. Hab ich sogar getrackt.'],
 makel:['Yep, {m}. My bad.','{M}. Long story.','{M}, aber sonst mint condition.','Jo, {m}. War ’ne dumme Challenge.','{M}. Wollte ich fixen, never happened.','{M}. Nenn es used look.','Ja man, {m}. Voll der Fail.'],
 keine:['Nope. Alles clean.','Nee, fast brand-new. {f}','Not that I know.','Kein Plan. Warum, ist was damit?','Nah, Bro. Looks perfect.','Damage? Nee. {f}'],
 danke:['Yes! Du bist ein Legend!','Bro, thank you. For real.','Let’s go! Danke dir!','Boah, happy ending. Danke!','Ehrenmove. Fünf Sterne, would recommend.','No way, ihr habt’s! Danke, Mann.','You made my day. Night. Whatever.'],
 neu:['Hä? What? Das war vorher nicht da.','Bro, das ist brand-new. War ich nicht.','Nee, no way. So hab ich’s nicht verloren.','Oh no. Wer macht denn so was?'],
 nie:['Wait, what? Nie gesehen.','Echt? Never noticed.','Krass, du hast ja Zoom in den Augen.','Hm, no idea. Okay, good to know.'],
 alt:['Ach das. Old news.','Jaja, vintage.','That’s always been there.','Voll old, das zählt nicht.'],
 nicht:['Nope. Dann ist das nicht {meins}.','Hä, nee. Wrong item.','Was? Definitely not.'],
 vage:['{O} or {n}. Fifty-fifty.','Boah. {O}? Oder {n}. Mein Brain laggt.','{O}. Wait. Oder {n}?'],
 wieder:['Round two, Bro.','Hey, ich again. Diesmal mit Proof.','Plot-Twist: Ich hab was gefunden, das hilft.'],
 beweis:['Here you go. Screenshot, Datum, alles.','Guck, Selfie. Case closed.','Hab ’ne Stunde zurückgescrollt. Worth it.'],
 ohne:['Proof? Wer hat so was dabei?','Phone is dead, sorry.','Nee. Trust me, Bro.'],
 weg2:['Wait. You gave it away? My stuff?','Nee, oder? Bad joke, Mann.','What? Das lag doch gestern noch hier!'],
 falsch:['Nah, wrong one. Das ist nicht {meins}.','Bro, das gehört somebody else.','Close, but no.'],
 noch:['Hey, quick update? Schon was da?','Yo. Any news?']});
EHRLICHWEG.nico=['Echt jetzt? Okay. Sad.','Uff. That hurts.','Bro, for real?','Ja gut. Next time.','Wow. Okay. Cool cool cool.','Damn. Umsonst hergelaufen.'];
Object.assign(INHALTSATZ.nico,{drin:['{N}. That’s it.','Bisschen random, aber {n}.','{N}, safe.','Okay, cringe: {n}.','{N}. Basic Starter-Pack.','Lemme think. {N}.','Just {n}, glaub ich.'],leer:['Empty, glaub ich.','Nothing, Bro.','Leer. Why?']});
LUECKE.nico=['And something else. Kein Plan.','Rest weiß ich nicht mehr, sorry.','Da war noch was. Whatever.'];
NICHTDA.nico=['Damn. Trotzdem thanks fürs Checken.','Okay, sad. Danke dir.','Hm, dann liegt {er} somewhere else. Trotzdem nice von dir.'];
TEXTE.kern.hallo.push('Tach, Liebelein. Et is kalt draußen!','Huhu! Ich bin et nur, die Frau Kern.');TEXTE.kern.danke.push('Et hätt noch immer jot jejange! Danke, mein Herz.','Sie sind ene Schatz, Liebelein.');TEXTE.kern.suche.push('Liebelein, ich werd noch jeck. {Mein} is weg!');
TEXTE.yildiz.hallo.push('Nächster Halt: Fundbüro Sonnenschein. Ausstieg in Fahrtrichtung Tresen.');TEXTE.yildiz.danke.push('Bitte zurücktreten, ein glücklicher Mann fährt ab! Danke!');
Object.assign(TEXTE.metzger,{hallo:['Tach! Kruse, Fleischerei Kruse. Wer ist der Nächste? Ach so. Ich.','N’Abend! Nicht erschrecken wegen der Schürze, das ist nur Rind.','Tach auch. Darf’s ein bisschen Licht mehr sein?'],
 danke:['Prima! Kommen Sie mal vorbei, Sie kriegen eine Scheibe Wurst. Auf die Hand.','Wunderbar! Darf’s sonst noch was sein? Nein, das frage ja sonst ich.','Dank Ihnen! Und keine Angst, die beißt nur bei der Arbeit.'],
 look:['{X}. Gutes Werkzeug, von meinem Vater.','{X}. Zwei Kilo am Stück.','{X}. Liegt schwer in der Hand.'],ohne:['Beweis? Fragen Sie die Schweine.','Hab ich nicht. Ich kann Ihnen ein Kotelett zeigen.']});
AERGER.metzger={fehlt:['Tach noch mal. {N}. Das hat gefehlt. Ich wiege immer nach.','Da war weniger drin als vorher. {N}. So was mach ich mit meinen Kunden nicht.'],zurueck:['Na bitte. Jetzt stimmt das Gewicht.','Gut. Schwamm drüber. Und Senf.'],da:['Meine Frau guckt immer in die Trödelbucht. Da stand {n}. Meins!'],wer:['Nachtschicht Fund. Da brauch ich keine Lupe.'],gut:['Na gut. Ehrlich währt am längsten. Fast so lang wie Salami.'],nein:['Dann red ich mit der Frau Heller. Die kauft bei mir.']};
