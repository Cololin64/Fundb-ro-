/* Die Jagd: Bevor der Gestaltwandler jemanden holt, kündigt er es an. Er kann es nicht lassen.
   Zwei Rätsel, ein Anruf. Wer richtig rät, rettet jemanden. Gerettete verreisen, ihr Gesicht hat er trotzdem gesehen. */
const JAGDSPRUCH={
 blum:['heute besuche ich einen, der nie allein verliert und nie allein gewinnt.','er trinkt es süß. zwei stück. ich zähle mit.'],
 kern:['heute gehe ich zu jemandem, der mir alles erzählt, bevor ich frage.','ohne gläser vor den augen hält man mich dort für den enkel.'],
 nico:['heute hole ich einen, der schon halb schläft.','vier prozent. dann ist er ganz dunkel.'],
 yildiz:['heute steige ich ein und nicht mehr aus.','elf minuten hat er. ich brauche nur drei.'],
 albrecht:['heute besuche ich jemanden, der sonst andere am leben hält.','etwas warmes, süßes, wenn keiner hinsieht. ich habe hingesehen.'],
 pfeiffer:['heute nehme ich einen mit, der dafür keine zeit hat.','morgen um sechs wird am teich vergeblich gewartet.'],
 harms:['heute gehe ich zu einem, der sich verrechnen wird.','er sagt, er hat schon größere dunkelheit gesehen. sie war bestimmt kleiner.'],
 ida:['heute hole ich jemanden, den man erst nach drei tagen vermisst.','man wird sich bei mir entschuldigen. dafür, dass ich komme.'],
 niklas:['heute beende ich etwas für einen, der nie etwas beendet.','er wird noch wach sein. er ist immer noch wach.'],
 kowalski:['heute nehme ich die eine tür, zu der er keinen schlüssel hat.','es klopft im rohr. das bin ich.'],
 nguyen:['heute gehe ich zu jemandem, der den kranz schon fertig hat.','dort wird mit denen geredet, die im topf wohnen.'],
 lauenstein:['heute habe ich zweiunddreißig türen zur auswahl.','man wird mir die hand nicht geben. nur den stoff.'],
 rosalba:['heute besuche ich jemanden, der es schon weiß.','halbe stunden werden dort verkauft. ich nehme alle.'],
 fridolin:['heute verschwindet einer, der das angeblich kann.','dieter wird zusehen.'],
 haeberle:['heute mache ich bei jemandem das licht an und lasse es an.','die letzte frage wird sein, was das kostet.'],
 huber:['heute fahre ich mit. hinten rechts.','er wird den himmel beschimpfen, auf seine art.'],
 mira:['heute hole ich eine stimme, die kein bett hat.','danach klingt es unter der straße zweistimmig.'],
 kevin:['heute hole ich einen, der glaubt, er sei stark.','weiche hände. das weiß nur ich.']};
const JAGD={
 v:'nachtschicht_fund',b:['heute','ich sage es dir vorher','rate','du kennst das ja','für dich'],
 rahmen:['ich sage es dir vorher. das ist nur fair. du wirst es trotzdem nicht verstehen.','du hast ein telefon. ich weiß das. ich höre es auch klingeln.','rate. du hast eine nacht.','ich mag es, wenn du nachdenkst. dann siehst du aus wie ich.'],
 hinweis:[['Jemand hat von außen auf die beschlagene Scheibe geschrieben. In Spiegelschrift, damit Sie es lesen können.','Die Schrift läuft langsam herunter.'],['Zwischen den Fundstücken liegt ein Zettel, der vorhin nicht da war.','Es ist Ihre Handschrift.'],['Das alte Radio im Regal geht an. Es hat kein Kabel.','Dann rauscht es nur noch.'],['Auf dem Kassenbon steht heute keine Zahl.','Das Papier ist warm.']],
 frage:'Es ist kurz vor Feierabend. <b>Für einen Anruf reicht die Zeit noch.</b> Er hat gesagt:<br>',
 keinen:'Niemanden anrufen',erst:'<br><small>Wen Sie jetzt warnen, der schläft heute Nacht woanders.</small>',
 geht:['Es klingelt lange. Dann hebt jemand ab. Sie sagen: „Gehen Sie weg da. Sofort. Nehmen Sie nichts mit.“ Stille. Dann eine Tür.','„Jetzt? Um diese Zeit?“ – „Jetzt.“ Es wird aufgelegt. Hoffentlich vom Richtigen.','Sie hören Schritte, einen Schlüssel, ein Treppenhaus. Dann ist die Leitung tot. Mehr können Sie nicht tun.'],
 nichts:'Sie lassen den Hörer liegen. Irgendwo in der Stadt geht ein Licht an. Dann aus.',
 dank:n=>`<p>Ich bin gegangen, als Sie anriefen. Im Schlafanzug. Von der Straße aus habe ich gesehen, wie in meiner Wohnung das Licht anging. <b>Dann stand ich am Fenster und habe mir zugewinkt.</b></p><p>Ich verreise. Weit. Bis das vorbei ist, komme ich nicht zurück. Und falls ich in den nächsten Nächten doch vor Ihnen stehe: <b>Das bin nicht ich.</b></p><p>Ich verdanke Ihnen mein Leben.</p><p>${n}</p>`,
 dankDu:n=>`<p>Ich bin raus, als du angerufen hast. In Socken. Von der Straße aus hab ich gesehen, wie bei mir das Licht anging. <b>Dann stand ich am Fenster und hab mir zugewinkt.</b></p><p>Ich hau erst mal ab. Weit weg. Und falls ich in den nächsten Nächten doch vor dir stehe: <b>Das bin nicht ich.</b></p><p>Danke. Echt jetzt.</p><p>${n}</p>`,
 falsch:n=>`<p>Sie haben mich heute Nacht aus dem Bett geholt. Ich habe drei Stunden im Treppenhaus gesessen. <b>Es kam niemand.</b></p><p>Ich hoffe, es war wichtig.</p><p>${n}</p>`,
 falschDu:n=>`<p>Ich hab wegen dir drei Stunden im Treppenhaus gesessen. <b>Da kam keiner.</b> War das ein Witz?</p><p>${n}</p>`,
 spott:['fast.','du hast jemanden geweckt. nur nicht den richtigen.','nah dran. ich war näher.'],
 spur:n=>`Gerettet: ${n}. Verreist, bis es vorbei ist. Wer jetzt noch so aussieht, hat das Gesicht nur gestohlen.`};
const jagdNacht=(n,gesichter,brauchbar)=>n==7||n==9&&gesichter<3||n>10&&n<24&&(n%2==0||brauchbar<3)||n==21||n==23;
TEILE.push(R=>{const{sag,wahl,piep,mische,wuerfel,chance,STAMM,lebt,gefaehrdet,spur,duzt,namn,bild}=R;
 const gesichter=R.gesichter;
 // Wer ist heute dran? Steht am Abend fest, damit die Hinweise stimmen.
 R.jagdPlanen=()=>{const S=R.S;S.verreist??=[];R.schutzStart();if(S.jagd?.n==S.n)return;if(S.n<7){S.jagd=null;return}
  const g=gesichter();if(!jagdNacht(S.n,g.length,g.filter(R.haelt).length)){S.jagd=null;return}
  const da=[S.z?.wer,S.sucher?.wer,...S.aerger.map(a=>a.wer)],l=STAMM.filter(w=>JAGDSPRUCH[w]&&gefaehrdet(w)&&!da.includes(w)),k=l.filter(w=>S.kartei[w]?.besuche),w=S.prophezeit&&l.includes(S.prophezeit)?S.prophezeit:wuerfel(k.length?k:l);S.prophezeit='';
  if(!w){S.jagd=null;return}
  const da_=mische(STAMM.filter(x=>x!=w&&JAGDSPRUCH[x]&&lebt(x))).sort((a,b)=>!!S.kartei[b]?.besuche-!!S.kartei[a]?.besuche).slice(0,5);S.jagd={n:S.n,w,wahl:mische([w,...da_]),art:S.n%JAGD.hinweis.length,zwei:0}};
 R.jagdMail=()=>{const S=R.S,J=S.jagd;return J?.n==S.n?[{jagd:1,v:JAGD.v,b:JAGD.b[S.n%JAGD.b.length],t:`<p>${JAGDSPRUCH[J.w][0]}</p><p>${JAGD.rahmen[S.n%JAGD.rahmen.length]}</p><p><button class="melden" data-auf="schutz">Im Schutzplan ansehen</button></p>`}]:[]};
 R.jagdHinweis=async()=>{const S=R.S,J=S.jagd,L=R.lauf;if(J?.n!=S.n||J.zwei)return;J.zwei=1;const H=JAGD.hinweis[J.art];MUSIK.grusel(.7,2);DUNKELTON.fern();if(J.art==2)MUSIK.platte(.8);
  await sag('Sie',H[0],170,'Lesen');if(L!=R.lauf)return;await wahl(['Merken'],`<b>„${JAGDSPRUCH[J.w][1]}“</b><br>${H[1]}`);if(L!=R.lauf)return;spur('jagd'+S.n,`Er hat es angekündigt: „${JAGDSPRUCH[J.w].join('“ und „')}“`);R.$('#blase').hidden=true;MUSIK.normal(5)};
 // Kurz vor Feierabend: ein Anruf. Ob es der richtige war, erfährt man erst am nächsten Abend.
 R.jagdAnruf=async()=>{const S=R.S,J=S.jagd,L=R.lauf;if(J?.n!=S.n||!lebt(J.w))return;MUSIK.grusel(.6,3);R.$('#blase').hidden=true;
  const l=J.wahl.filter(lebt),i=await wahl([...l.map(w=>PERSONEN[w].name),JAGD.keinen],JAGD.frage+JAGDSPRUCH[J.w].map(x=>`„${x}“`).join('<br>')+(S.angerufen?'':JAGD.erst)+(R.STAMM.some(w=>R.tickt(w)&&lebt(w))?`<br><small>Ein Wecker tickt bei: ${R.STAMM.filter(w=>R.tickt(w)&&lebt(w)).map(w=>PERSONEN[w].name).join(', ')}</small>`:''));if(L!=R.lauf)return;
  J.ruf=l[i]||'';S.angerufen=1;if(J.ruf){for(let k=0;k<3;k++)[0,130].forEach(t=>setTimeout(()=>piep(440,.5,.03,'sine'),k*900+t));await R.warte(R.ruhig?100:1900);if(L!=R.lauf)return}
  await sag('Sie',J.ruf?R.zieh(JAGD.geht):JAGD.nichts,170);R.$('#blase').hidden=true;MUSIK.normal(5)};
 // Feierabend: Ging der Anruf an den Richtigen?
 R.jagdEnde=()=>{const S=R.S,J=S.jagd;if(J?.n!=S.n)return false;const w=J.w,ok=J.ruf==w&&lebt(w);S.jagd=null;if(!ok&&R.schutz(w)){if(J.ruf&&J.ruf!=w){const x=J.ruf;S.post.push({n:S.n+1,v:PERSONEN[x].name,b:'Ihr Anruf',t:(duzt(x)?JAGD.falschDu:JAGD.falsch)(PERSONEN[x].name)})}return true}
  if(ok){S.verreist.push(w);S.gerettet=(S.gerettet||0)+1;S.maske[w]=S.n;if(S.z?.wer==w)S.z=null;if(S.sucher?.wer==w)S.sucher=null;S.aerger=S.aerger.filter(a=>a.wer!=w);S.post.push({n:S.n+1,v:PERSONEN[w].name,b:'Sie hatten recht',t:(duzt(w)?JAGD.dankDu:JAGD.dank)(PERSONEN[w].name)});spur('rettung_'+w,JAGD.spur(PERSONEN[w].name));return true}
  if(!lebt(w)||!gefaehrdet(w))return false;R.verschwinden(w,'ohne');if(J.ruf){const x=J.ruf;S.post.push({n:S.n+1,v:PERSONEN[x].name,b:'Ihr Anruf',t:(duzt(x)?JAGD.falschDu:JAGD.falsch)(PERSONEN[x].name)})}S.post.push({n:S.n+1,v:JAGD.v,b:JAGD.spott[S.n%3],t:`<p>${J.ruf?JAGD.spott[1]:'du hättest anrufen können.'}</p>`});return true};
});
