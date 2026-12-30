/* Stromausfall. Nacht 8: die ganze Nacht dunkel, aber harmlos. Nacht 16: wieder kein Strom, und diesmal kommt etwas durchs Dunkle.
   Es mag kein Licht. Sieht man Augen, leuchtet man hin, bevor sie nah sind. */
const STROMNACHT={8:1,16:2};
const STROM={weg:{8:['Klack. Alles aus. Auch draußen.','Nur die Taschenlampe geht noch. Wo die Schubladen sind, wissen Sie hoffentlich.'],16:['Klack. Das ganze Viertel ist weg. Sogar der Mond sieht aus wie ausgeschaltet.','Letztes Mal war es nur dunkel. Heute steht etwas darin.']},
 heim:{8:'Immer noch kein Strom. Im Treppenhaus haben Sie die Stufen gezählt. Es war eine mehr.',16:'Kein Strom. Der Kühlschrank ist still, das Haus auch. Nur oben geht jemand auf und ab.'},abend:'Seit heute Nachmittag ist der Strom weg. Nur der PC läuft noch, auf Akku.',pc:'Der PC bleibt schwarz. Kein Strom.',
 erst:'Da sind Augen. Leuchten Sie hin!',nah:'Es ist fast da. Licht!',gerettet:['Weg. Es hat gezischt.','Es mag das Licht nicht. Gar nicht.','Weg. Fürs Erste.'],
 mail16:[{v:'Stadtwerke',b:'Stromausfall im gesamten Stadtgebiet',t:'<p>Sehr geehrte Kundin, sehr geehrter Kunde,</p><p>seit 16 Uhr ist der Strom weg. <b>Wir haben ihn nicht abgeschaltet.</b> Wir finden auch nicht heraus, wer es war. Die Schalter stehen alle auf „An“.</p><p>Rechnen Sie bis morgen früh mit Dunkelheit. Halten Sie eine Taschenlampe bereit.</p>'},
  {v:VO,b:'Er mag es dunkel',t:'<p>Das war er. Im Dunkeln braucht er kein Gesicht.</p><p>Er wird heute Nacht um Sie herumschleichen, während Sie arbeiten. Sie sehen nur die Augen. <b>Leuchten Sie hin, sofort. Dann muss er zurück.</b> Wer zu lange auf seine Zettel schaut, merkt ihn erst, wenn er atmet.</p><p>Vogt</p>'}]};
ENDEN.dunkel={t:'Kein Strom',x:['Die Augen waren erst klein und weit weg. Dann waren sie groß. Dann waren sie überall.','Um sechs Uhr geht der Strom wieder an. Hinter dem Tresen sitzt jemand und hält sofort die Hand vor die Lampe.'],k:'Im Dunkeln mag es kein Licht. Tauchen Augen auf, leuchten Sie hin, bevor sie nah sind.'};
const WESENBILD='<svg viewBox="0 0 100 50"><g class="lid"><ellipse cx="26" cy="25" rx="13" ry="9" fill="#e9e2c4"/><ellipse cx="74" cy="25" rx="13" ry="9" fill="#e9e2c4"/><ellipse cx="27" cy="25" rx="2.6" ry="7" fill="#07040c"/><ellipse cx="73" cy="25" rx="2.6" ry="7" fill="#07040c"/></g></svg>';
TEILE.push(R=>{const{$,sag,wuerfel}=R;
 R.stromlos=()=>STROMNACHT[R.S.n]||0;
 // Zu Hause: am Morgen nach der dunklen Nacht, beim zweiten Mal schon am Abend davor
 R.heimDunkel=()=>{const S=R.S;return S.phase=='tag'?STROMNACHT[S.n-1]?STROM.heim[S.n-1]:'':STROMNACHT[S.n]==2?STROM.abend:''};
 R.stromMail=()=>R.S.n==16?STROM.mail16:[];
 R.stromWeg=async()=>{const N=R.N,L=R.lauf,n=R.S.n;await R.flackern();if(L!=R.lauf)return;MUSIK.klopf(.3);MUSIK.roehre(false);N.dunkel=true;N.alleAus=1;const d=$('#fenster .draussen');if(d)d.innerHTML=R.himmel(n);R.lampeZeigen();MUSIK.ruhe(R.musikGrund(),3);for(const t of STROM.weg[n]){await sag('Sie',t,170);if(L!=R.lauf)return}$('#blase').hidden=true;if(n==8&&matchMedia('(hover:hover)').matches)N.hinweis='Tasten: S Fundsachen, D Stempel, A Fragen, N Notizen.';if(R.stromlos()>1)schleicht(L)};
 const ORTE_=[[9,24],[30,17],[20,58],[80,30],[91,22]],NAH=[[9,24],[31,20],[18,58],[39,14]];
 function schleicht(L){let w=null,pause=34,mal=0;const weg=()=>{const e=$('#wesen');e?.classList.add('flieht');setTimeout(()=>e?.remove(),300);w=null;pause=Math.max(34,64-mal*3)+Math.floor(Math.random()*46)};
  const hell=()=>{const b=$('#buehne'),q=b?.getBoundingClientRect();if(!q)return false;const x=parseFloat(b.style.getPropertyValue('--x')||56),y=parseFloat(b.style.getPropertyValue('--y')||42);return Math.hypot((x-w.x)/100*q.width,(y-w.y)/100*q.height)<q.width*.12};
  const takt=()=>{if(L!=R.lauf||!R.N||R.N.tot)return $('#wesen')?.remove();setTimeout(takt,250);const K=R.K,dran=K&&K.phase=='verhoer'&&!K.fertig&&!K.gestempelt;
   if(document.hidden||$('#menue')||$('#dreh')?.offsetParent)return;if(!dran){if(w)weg();return}
   if(!w){if(--pause>0)return;const o=($('#buehne').classList.contains('nah')?NAH:ORTE_).filter(([x,y])=>{w={x,y};const h=hell();w=null;return!h}),[x,y]=wuerfel(o);mal++;w={x,y,t:0,s:mal<2?1.6:1};$('#buehne').insertAdjacentHTML('beforeend',`<div id="wesen" style="left:${x}%;top:${y}%">${WESENBILD}</div>`);setTimeout(()=>$('#wesen')?.classList.add('da'),60);MUSIK.knarz(.03);if(mal<2)setTimeout(()=>{if(w&&R.K==K)R.hinweis(STROM.erst)},1800);return}
   if(hell()){const nah=w.t>46*w.s;MUSIK.puff();if(nah){MUSIK.schreck();MUSIK.normal(6)}weg();if(mal<4||nah)R.hinweis(wuerfel(STROM.gerettet));return}
   const t=++w.t/w.s,e=$('#wesen');if(!e)return w=null;if(t>=26&&!e.classList.contains('s2')){e.classList.add('s2');MUSIK.atem((w.x-50)/50,.12);MUSIK.herz(5,.16)}
   if(t>=46&&!e.classList.contains('s3')){e.classList.add('s3');MUSIK.atem((w.x-50)/50,.26);MUSIK.herz(4,.28);MUSIK.grusel(1,1);R.hinweis(STROM.nah)}
   if(t>=62){w=null;e.remove();pause=90;R.gefahr('dunkel')}};takt()}
});
