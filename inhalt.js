// Was in den Fundsachen steckt. g = Genus, w = Name, k = Größe, m = Müll, s = wird gesucht, b = Beschreibung, z = Nachsatz
const KLEIN={
 bonbon:{g:'n',w:'Bonbon',k:1,f:1,z:'Für Notfälle.'},stempelkarte:{g:'f',w:'Stempelkarte vom Eisladen',k:1,z:'Die ist voll!'},geldschein:{g:'m',w:'Geldschein',k:1,z:'Den hätte ich gern zurück.'},
 zahn:{g:'m',w:'Milchzahn',k:1,z:'Ja, ein Zahn. Lange Geschichte.'},ring:{g:'m',w:'Ring',k:1,s:1,b:'golden, mit einem {d} Stein',z:'Der ist mir wichtig.'},glocke:{g:'n',w:'Glöckchen',k:1,s:1,b:'golden und ziemlich laut',z:'Das hört man beim Schütteln.'},
 ball:{g:'m',w:'Tennisball',k:2,z:'Warum, weiß ich auch nicht mehr.'},kaese:{g:'f',w:'Scheibe Käse',k:1,z:'War als Snack gedacht.'},socke:{g:'f',w:'Socke',k:2,f:1,s:1,b:'{h}, mit einer {d} Spitze',z:'Die zweite ist verschollen.'},
 auto:{g:'n',w:'Spielzeugauto',k:2,f:1,s:1,b:'{h}, mit {d} Fenstern',z:'Noch aus meiner Kindheit.'},schluessel:{g:'m',w:'Schlüssel',k:1,s:1,b:'klein und silbern',z:'Wofür, habe ich vergessen.'},knopf:{g:'m',w:'Knopf',k:1,f:1,z:'Der fehlt an meiner Jacke.'},
 muschel:{g:'f',w:'Muschel',k:1,s:1,b:'beige, mit feinen Rillen',z:'Vom letzten Urlaub.'},murmel:{g:'f',w:'Murmel',k:1,s:1,b:'aus Glas, mit einem {d} Wirbel',z:'Meine beste.'},wuerfel:{g:'m',w:'Würfel',k:1,f:1,s:1,b:'{h}, mit weißen Punkten',z:'Bringt Glück. Meistens.'},
 feder:{g:'f',w:'Feder',k:1,z:'Lag einfach so da.'},muenzen:{g:'p',w:'paar Münzen',k:1,z:'Für den Einkaufswagen.'},kinokarte:{g:'f',w:'Kinokarte',k:1,f:1,z:'Der Film war übrigens gut.'},
 haargummi:{g:'n',w:'Haargummi',k:1,fd:1,z:'Die verschwinden ja ständig.'},pfeife:{g:'f',w:'Trillerpfeife',k:1,f:1,s:1,b:'{h} und furchtbar schrill',z:'Bitte nicht ausprobieren.'},
 papier:{g:'n',w:'Stück zerknülltes Papier',k:1,m:1},apfel:{g:'m',w:'Apfelrest',k:2,m:1},kaugummi:{g:'m',w:'Kaugummi, schon benutzt',k:1,m:1},tuch:{g:'n',w:'gebrauchtes Taschentuch',k:1,m:1}
};
const GROSS={brille:['f','Brille'],uhr:['f','Taschenuhr'],boerse:['f','Geldbörse'],buch:['n','Buch'],kamera:['f','Kamera'],teddy:['m','Teddybär'],kanne:['f','Thermoskanne']};
const FLACH=['stempelkarte','geldschein','kinokarte','feder','kaese','haargummi'],WINZIG=Object.keys(KLEIN).filter(k=>KLEIN[k].k==1&&!KLEIN[k].m),ALLES=Object.keys(KLEIN).filter(k=>!KLEIN[k].m),MUELL=Object.keys(KLEIN).filter(k=>KLEIN[k].m);
// p = was hineinpasst, n = höchstens so viele eigene Sachen, r = Platz im Bild (links, oben, Breite, Höhe in Prozent)
const BEHAELTER={
 tasche:{p:ALLES,gr:['brille','uhr','boerse','buch','kamera'],n:3,r:[19,20,62,60]},
 koffer:{p:ALLES,gr:Object.keys(GROSS),n:4,r:[15,17,70,64]},
 boerse:{p:WINZIG.filter(k=>!['glocke','kaese','feder','muschel'].includes(k)),n:2,r:[14,18,72,64]},
 spieluhr:{p:WINZIG.filter(k=>!['kaese','feder'].includes(k)),n:2,r:[12,20,76,60]},
 buch:{p:FLACH,n:1,r:[22,24,56,52]},
 teddy:{p:['glocke','knopf','murmel','ring','muenzen','bonbon','schluessel','zahn'],n:1,r:[20,29,60,44]},
 trompete:{p:['ball','socke','murmel','bonbon','haargummi'],n:1,r:[27,31,44,44]}
};
const MOTIV={
 uhr:{hund:'ein Foto von einem Hund',katze:'ein Foto von einer Katze',berg:'ein Foto von einer Berghütte',meer:'ein Foto vom Meer'},
 kamera:{ente:'eine Ente, sehr nah',hund:'ein Hund',katze:'eine beleidigte Katze',meer:'ein Sonnenuntergang',torte:'eine Geburtstagstorte',berg:'eine Hütte in den Bergen'},
 schirm:{anker:'ein kleiner Anker',herz:'ein Herz',stern:'ein Stern',krone:'eine Krone'},
 brille:{herz:'drei Herzen',stern:'drei Sterne',punkt:'drei Punkte'},
 kanne:{kakao:'Kakao',himbeer:'Himbeertee',pfeffer:'Pfefferminztee',milch:'warme Milch',kaffee:'Kaffee'}
};
const TRANK={kakao:'#7a4a32',himbeer:'#c23a5a',pfeffer:'#7fae5a',milch:'#fbf6ea',kaffee:'#2e1c14'};
const INHALTFRAGE={schirm:'Was ist in den Griff geritzt?',teddy:'Was steckt im Bauch?',uhr:'Was ist innen im Deckel?',tasche:'Was ist in der Tasche?',kanne:'Was war zuletzt drin?',kamera:'Was zeigt das letzte Foto?',boerse:'Was ist in der Geldbörse?',spieluhr:'Was liegt in der Schublade?',koffer:'Was ist im Koffer?',brille:'Was ist innen auf den Bügel gemalt?',trompete:'Was steckt im Trichter?',buch:'Was benutzen Sie als Lesezeichen?'};
const ENDUNG={n:{m:'er',f:'e',n:'es'},a:{m:'en',f:'e',n:'es'}};
const beugen=(f,g,fall)=>['lila','rosa'].includes(f)?f:(f=='orange'?'orang':f)+ENDUNG[fall][g];
function nennen(t,fall='n',blass){ // {art,farbe} -> „eine rote Socke“
 if(GROSS[t.art]){const[g,w]=GROSS[t.art];return`${{m:fall=='a'?'einen':'ein',f:'eine',n:'ein'}[g]} ${blass?'':beugen(t.farbe.h,g,fall)+' '}${w}`}
 const K=KLEIN[t.art];if(K.g=='p')return'ein '+K.w;const farbe=blass?'':K.f?beugen(t.farbe.h,K.g,fall)+' ':K.fd?beugen(t.farbe.d,K.g,fall)+' ':'';
 return`${{m:fall=='a'?'einen':'ein',f:'eine',n:'ein'}[K.g]} ${farbe}${K.w}`}
const reihe=(l,fall,blass)=>{const x=l.map(t=>nennen(t,fall,blass));return x.length<2?x[0]||'nichts':x.slice(0,-1).join(', ')+' und '+x.at(-1)};
Object.assign(PALETTE,Object.fromEntries(Object.keys(KLEIN).map(k=>[k,{h:['rot','blau','grün','gelb','lila','orange','rosa'],d:['blau','rot','grün','gelb','weiß','türkis']}])));
// Gesuchter Kleinkram verhält sich wie ein Fundstück.
for(const k in KLEIN)if(KLEIN[k].s){const K=KLEIN[k];DINGE['k_'+k]={name:K.w,akk:{m:'meinen ',f:'meine ',n:'mein '}[K.g]+K.w,er:{m:'er',f:'sie',n:'es'}[K.g],makel:[],klein:k}}
const INHALTSATZ={
blum:{drin:['{N}. Mehr nicht.','Wenn mich nicht alles täuscht: {n}.','Sie müssten {a} finden.','Ich hatte {a} hineingetan.','Nun ja, {n}.','{N}, ganz unspektakulär.','Ich gebe es ungern zu: {n}.','Lassen Sie mich nachdenken. {N}.','{N}. Alles andere wäre mir neu.','Das ist schnell aufgezählt: {n}.'],motiv:['{N}. Das weiß ich genau.','Das ist {n}, wenn ich nicht irre.','{N}. Daran hänge ich.','Nun, {n}.','{N}. Ich könnte es Ihnen aufzeichnen.','Sie werden schmunzeln: {n}.'],leer:['Nichts, soweit ich weiß.','Da dürfte nichts drin sein.','Leer. Warum fragen Sie?']},
kern:{drin:['{N}! Lachen Sie nicht.','Na, {n}. Was man so braucht.','Da müssten Sie {a} finden, mein Herz.','Warten Sie: {n}. Oder habe ich was vergessen?','Ich habe extra {a} reingetan.','{N}. Meine Schwester sagt immer, ich hebe zu viel auf.','Ach, nur {n}.','{N}. Und viele Erinnerungen!','Also, {n}. Das habe ich morgens noch gesehen.','{N}, ganz sicher. Ich bin doch nicht verkalkt.'],motiv:['{N}! Ist das nicht hübsch?','Na, {n}. Das kennt doch jeder bei uns.','{N}, mein Herz. Da freue ich mich jedes Mal.','Ach, das ist {n}.','{N}. Das hat eine lange Geschichte.','Gucken Sie mal genau hin: {n}!'],leer:['Nichts! Nur Luft.','Da ist nichts drin, glaube ich.','Leer, mein Herz. Wieso?']},
nico:{drin:['{N}. Das war’s.','Äh, {n}. Frag nicht.','Müsstest {a} finden.','Hab da {a} reingepackt.','Bisschen random, aber {n}.','{N}, safe.','Ok, peinlich: {n}.','Lass überlegen. {N}.','{N}. Mehr passt da eh nicht rein.','Nur {n}, glaub ich.'],motiv:['{N}. Easy.','Das ist {n}.','{N}, hundert Pro.','Haha, {n}. Find ich immer noch gut.','{N}. Kennst du, oder?','Na, {n}.'],leer:['Nix, glaub ich.','Leer. Wieso?','Gar nichts, Bro.']}};
const KLEINWOZU={blum:['Es ist nicht viel wert. Mir schon.','Ich habe es seit vierzig Jahren. So etwas ersetzt man nicht.','Man wird sentimental im Alter.'],kern:['Das hat mir mein Mann geschenkt, beim ersten Rendezvous!','Mein Enkel fragt jeden Tag danach.','Ach, das ist mein Glücksbringer.'],nico:['Ist mein Glücksbringer. Lach nicht.','Gehört eigentlich meiner kleinen Schwester. Die weint schon.','Kein Plan, ich mag’s halt.']};
