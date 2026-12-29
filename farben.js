// Farbname: [Farbe, gebeugte Form für „mit einem … Griff“]
const FARBEN={rot:['#d8352b','roten'],blau:['#2f6fd0','blauen'],grün:['#3f9b5c','grünen'],gelb:['#ffc93c','gelben'],lila:['#9a5fc7','lila'],orange:['#ff8b3d','orangen'],türkis:['#2fb5ac','türkisen'],rosa:['#ff9fb0','rosa'],grau:['#8f93a3','grauen'],braun:['#a06a3e','braunen'],weiß:['#f4f1ea','weißen'],schwarz:['#3d3850','schwarzen'],golden:['#ffc93c','goldenen'],silbern:['#cfd5e0','silbernen'],kupfern:['#c8733c','kupfernen']};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// Vorlagen sind rot (Hauptfarbe) und blau (Detail). Nur diese beiden Anteile werden ersetzt,
// Schatten, Konturen, Weiß, Holz und Metall bleiben, wie sie sind.
function umfaerben(bild,haupt,detail){
 const w=bild.naturalWidth||bild.width,h=bild.naturalHeight||bild.height,c=document.createElement('canvas');c.width=w;c.height=h;
 const x=c.getContext('2d');x.drawImage(bild,0,0);const im=x.getImageData(0,0,w,h),p=im.data,H=rgb(haupt),D=rgb(detail);
 for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;const r=p[i],g=p[i+1],b=p[i+2],m=Math.min(r,g,b);
  if(r>g&&r>b){ // Rotanteil; Orange, Gold und Holz (viel mehr Grün als Blau) bleiben stehen
   const ch=r-m,neben=(Math.max(g,b)-m)/ch,echt=ch<12?0:Math.max(0,Math.min(1,(.42-neben)/.14)),a=echt*ch/205;
   if(a>0){const n=echt*ch;p[i]=r-n+a*H[0]*.96;p[i+1]=g-echt*(g-m)+a*H[1]*.96;p[i+2]=b-echt*(b-m)+a*H[2]*.96}
  }else if(b>r&&b>g){
   const ch=b-m,neben=(Math.max(r,g)-m)/ch,echt=ch<12?0:Math.max(0,Math.min(1,(.72-neben)/.16)),a=echt*ch/205;
   // dunkelviolette Konturen haben wenig Sättigung und bleiben dadurch dunkel
   if(a>0&&b>70){const n=echt*ch;p[i]=r-echt*(r-m)+a*D[0]*.96;p[i+1]=g-echt*(g-m)+a*D[1]*.96;p[i+2]=b-n+a*D[2]*.96}
  }}
 x.putImageData(im,0,0);return c}
const hell=(h,f)=>'#'+rgb(h).map(v=>Math.round(f>0?v+(255-v)*f:v*(1+f)).toString(16).padStart(2,'0')).join('');
const AEHNLICH=[['gelb','golden','orange'],['grau','silbern','weiß'],['rosa','lila','rot'],['grün','türkis','blau'],['braun','kupfern','orange'],['schwarz','grau']];
const aehnlich=(a,b)=>a==b||AEHNLICH.some(g=>g.includes(a)&&g.includes(b));
// h = mögliche Hauptfarben, d = Farben für das Detail, t = Beschreibung des Details, hx/dx = Farben im Platzhalterbild
const PALETTE={
 schirm:{h:['rot','grün','gelb','lila','rosa','weiß'],d:['braun','schwarz','weiß','rot'],t:'mit einem {d} Griff',hx:['#ffc93c'],dx:['#8a5a34']},
 teddy:{h:['braun','weiß','grau','rosa','blau','gelb'],d:['rot','blau','grün','gelb','lila'],t:'mit einer {d} Schleife um den Hals',hx:['#a86b3c','#c98a54'],dx:['#ff6b5e']},
 uhr:{h:['golden','silbern','kupfern'],d:['weiß','blau','grün','rosa'],t:'mit einem {d} Zifferblatt',hx:['#ffc93c','#d79a1e'],dx:['#fff6de']},
 tasche:{h:['rot','braun','grün','gelb','rosa','blau'],d:['golden','silbern','rot','grün','blau'],t:'mit einer {d} Schnalle',hx:['#ff6b5e','#e2483d','#8c2b3d'],dx:['#ffc93c']},
 kanne:{h:['blau','rot','grün','orange','grau','weiß'],d:['silbern','rot','gelb','schwarz','blau'],t:'mit einem {d} Deckel',hx:['#3b82c4'],dx:['#d5dbe6']},
 kamera:{h:['schwarz','silbern','rot','türkis','braun'],d:['orange','rot','grün','gelb','lila'],t:'mit einem {d} Gurt',hx:['#3d3850'],dx:['#ff8b3d']},
 boerse:{h:['grün','braun','rot','lila','blau','orange'],d:['golden','silbern','weiß','rot'],t:'zum Klappen, mit einem {d} Druckknopf',hx:['#3f9b6c','#5fbf8b'],dx:['#ffc93c']},
 spieluhr:{h:['lila','rosa','blau','grün','rot'],d:['weiß','gelb','rot','türkis'],t:'mit einer Tänzerin im {d} Kleid',hx:['#9a5fc7','#c79be8'],dx:['#ff9fb0']},
 koffer:{h:['orange','grau','blau','rot','grün','braun','gelb'],d:['gelb','weiß','rot','blau'],t:'mit zwei {d} Riemen',hx:['#ff8b3d'],dx:['#ffc93c']},
 brille:{h:['rot','schwarz','grün','golden','lila'],d:['blau','grün','rosa','gelb'],t:'rund, mit {d} Gläsern',hx:['#e2483d'],dx:['#d8f1f7'],zart:1},
 trompete:{h:['golden','silbern','kupfern'],d:['grün','rot','blau','weiß'],t:'mit einer {d} Kordel',hx:['#ffc93c','#d79a1e'],dx:['#3f9b6c']},
 buch:{h:['türkis','rot','blau','grün','grau'],d:['gelb','weiß','rosa'],t:'mit einem {d} Mond vorne drauf',hx:['#2fb5ac'],dx:['#ffe38a']},
 schluessel:{h:['gelb'],d:['silbern'],t:'',hx:[],dx:[]}
};
const aussehen=(k,f)=>`${f.h}, ${PALETTE[k].t.replace('{d}',FARBEN[f.d][1])}`;
