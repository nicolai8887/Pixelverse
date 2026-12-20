const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const laden=(k,d)=>{try{return JSON.parse(localStorage.getItem("pixelverse-"+k))||d}catch(e){return d}};
const sichere=(k,v)=>{try{localStorage.setItem("pixelverse-"+k,JSON.stringify(v))}catch(e){}};
let fort=laden("fortschritt",{}),aufg=laden("aufgaben",{}),stats=laden("stats",{ja:0,nein:0}),anzFotos=0;


function gehe(t){
  document.querySelectorAll("#menue button").forEach(b=>b.setAttribute("aria-selected",b.dataset.t===t));
  ["start","academy","lab","challenges","portfolio","glossar","profil"].forEach(s=>$(s).hidden=s!==t);
  if(t==="start")start();if(t==="profil")profil();if(t==="academy")liste();if(t==="challenges")challenges();
  scrollTo(0,0);
}
$("menue").onclick=e=>{const b=e.target.closest("button");if(b)gehe(b.dataset.t)};
$("kacheln").onclick=e=>{const b=e.target.closest(".kachel");if(b)gehe(b.dataset.t)};

function start(){
  const n=LEKT.length,f=Object.keys(fort).length,next=LEKT.findIndex((_,i)=>!fort[i]);
  $("weiter").textContent=next<0?"Alle Lektionen geschafft ✓":(f?"Weiterlernen: ":"Kurs starten: ")+LEKT[next].t;
  $("weiter").onclick=()=>{gehe("academy");oeffne(next<0?0:next)};
  $("fb").style.width=100*f/n+"%";$("ft").textContent=`${f} von ${n} Lektionen abgeschlossen`;
  $("kacheln").innerHTML=[["academy","Academy",`${n} Lektionen mit Quiz, Übungen und Fotoaufgaben`,"Lernen"],["lab","Frame Lab","EXIF, Histogramm, Vergleich und Rechner","Analysieren"],["portfolio","Portfolio",`${anzFotos} Fotos in Alben, mit Diashow`,"Zeigen"],["challenges","Challenges","30 Fotoaufgaben, vom Linien-Motiv bis zum Lieblingsfoto","Üben"],["glossar","Glossar",`${GLOS.length} Begriffe von Blende bis Bokeh`,"Nachschlagen"]]
    .map(([t,h,x,k])=>`<button class="kachel" data-t="${t}"><span class="ikon">${IKON[t]}</span><span class="mono">${k}</span><h3>${h}</h3><p>${x}</p><span class="pfeil">→</span></button>`).join("");
}

function profil(){
  const f=Object.keys(fort).length,a=Object.keys(aufg).length,tot=stats.ja+stats.nein;
  const z=(v,l)=>`<div class="zahl"><b>${v}</b><small>${l}</small></div>`;
  $("profil").innerHTML=`<h2>Dein Profil</h2><div class="zahlen">${z(f+"/"+LEKT.length,"Lektionen")}${z(a+"/"+LEKT.length,"Fotoaufgaben")}${z(tot?Math.round(100*stats.ja/tot)+" %":"–","Quiz richtig")}${z(anzFotos,"Portfolio-Fotos")}${z(Object.keys(chall).length+"/30","Challenges")}${z(stats.best?stats.best+"/10":"–","Bester Abschlusstest")}</div><h2>Lektionen</h2>`+
  LEKT.map((l,i)=>`<div class="zeile"><span>${i+1}. ${l.t}</span><span class="mono">${fort[i]?"Quiz ✓":"Quiz –"} · ${aufg[i]?"Aufgabe ✓":"Aufgabe –"}</span></div>`).join("");
}

const KAPS=["Grundlagen","Genres","Look und Bearbeitung"];
function liste(){
  $("academy").innerHTML=`<h2>Academy</h2><p class="sub">${Object.keys(fort).length} von ${LEKT.length} Lektionen abgeschlossen</p>`+KAPS.map(k=>{
    const ids=LEKT.map((l,i)=>i).filter(i=>LEKT[i].kap===k),d=ids.filter(i=>fort[i]).length;
    return `<div class="kap"><h3>${k}</h3><span class="mono">${d}/${ids.length}</span></div>`+ids.map(i=>{const l=LEKT[i];
      return `<button class="lekt" data-i="${i}"><span class="nr">${String(i+1).padStart(2,"0")}</span><span class="lt"><h4>${l.t}</h4><small>${l.min} · ${l.q.length} Fragen · Fotoaufgabe</small></span><span class="haken">${fort[i]?"✓":"›"}</span></button>`}).join("")}).join("")+
    `<button class="cta" id="pruef" style="margin-top:22px">Abschlusstest starten (10 Fragen)</button>`;
}
$("academy").onclick=e=>{const b=e.target.closest(".lekt");if(b)oeffne(+b.dataset.i);if(e.target.closest("#pruef"))pruefung();const nb=e.target.closest(".lnbtn");if(nb)oeffne(+nb.dataset.i);if(e.target.closest(".zurueck"))liste()};

function oeffne(i){
  const l=LEKT[i],ok=new Set();
  $("academy").innerHTML=`<button class="zurueck">‹ Alle Lektionen</button><p class="mono" style="margin:18px 0 0">${l.kap.toUpperCase()} · LEKTION ${i+1}</p><h2 style="margin-top:6px">${l.t}</h2>`+l.txt.map(t=>`<p>${t}</p>`).join("")+(l.sim?simHTML():"")+(DEMOS[l.demo]?DEMOS[l.demo].html():"")+
  `<h2>Quiz</h2><div id="quiz"></div><p class="urteil" id="fertig"></p><h2>Fotoaufgabe</h2><label class="aufgabe"><input type="checkbox" id="aufg" ${aufg[i]?"checked":""}><span>${l.aufgabe}</span></label><div class="lnav">${i>0?`<button class="lnbtn" data-i="${i-1}">‹ ${LEKT[i-1].t}</button>`:"<span></span>"}${i<LEKT.length-1?`<button class="lnbtn" data-i="${i+1}">${LEKT[i+1].t} ›</button>`:"<span></span>"}</div>`;
  $("aufg").onchange=e=>{if(e.target.checked)aufg[i]=true;else delete aufg[i];sichere("aufgaben",aufg)};
  if(l.sim)simStart();if(DEMOS[l.demo])DEMOS[l.demo].start();
  $("quiz").innerHTML=l.q.map((q,n)=>`<div class="frage">${q.f}</div>`+q.a.map((a,k)=>`<button class="antw" data-n="${n}" data-k="${k}">${a}</button>`).join("")+`<p class="erkl" id="e${n}"></p>`).join("");
  $("quiz").onclick=e=>{
    const b=e.target.closest(".antw");if(!b||ok.has(+b.dataset.n)||b.classList.contains("falsch"))return;
    const n=+b.dataset.n,q=l.q[n];
    if(+b.dataset.k===q.r){b.classList.add("richtig");ok.add(n);stats.ja++;$("e"+n).textContent=q.e;
      if(ok.size===l.q.length){fort[i]=true;sichere("fortschritt",fort);$("fertig").textContent="Quiz geschafft ✓";$("fertig").className="urteil gut"}}
    else{b.classList.add("falsch");stats.nein++;$("e"+n).textContent="Nicht ganz, versuch es nochmal."}
    sichere("stats",stats);
  };
  scrollTo(0,0);
}

const BL=[1.8,2.8,4,5.6,8,11,16],ZT=[1000,500,250,125,60,30,15],IS=[100,200,400,800,1600,3200,6400];
const simHTML=()=>`<h2>Simulator</h2><div class="karte"><div id="szene"><div id="hg"></div><div id="ball"></div><div id="rausch"></div></div>
<div class="regler"><label for="rb">Blende</label><input id="rb" type="range" min="0" max="6" value="3"><b id="vb"></b></div>
<div class="regler"><label for="rz">Zeit</label><input id="rz" type="range" min="0" max="6" value="3"><b id="vz"></b></div>
<div class="regler"><label for="ri">ISO</label><input id="ri" type="range" min="0" max="6" value="0"><b id="vi"></b></div>
<p class="urteil" id="urteil"></p><p class="erkl" id="tipps"></p></div>`;
function simStart(){
  const rechne=()=>{
    const N=BL[+$("rb").value],den=ZT[+$("rz").value],iso=IS[+$("ri").value];
    const st=Math.log2(iso/100)+12-Math.log2(N*N*den);
    $("vb").textContent="f/"+N;$("vz").textContent="1/"+den;$("vi").textContent=iso;
    $("szene").style.filter=`brightness(${Math.min(4,Math.max(.06,2**(st*.7)))})`;
    $("hg").style.filter=`blur(${Math.max(0,(9-N)*.9).toFixed(1)}px)`;
    $("ball").style.filter=`blur(${Math.max(0,(60/den-.3)*3).toFixed(1)}px)`;
    $("rausch").style.opacity=(Math.log2(iso/100)/6*.55).toFixed(2);
    const u=$("urteil");
    if(Math.abs(st)<=.7){u.textContent="Gut belichtet";u.className="urteil gut"}
    else{u.textContent=(st<0?"Zu dunkel: ":"Zu hell: ")+Math.abs(st).toFixed(1)+" Blenden daneben";u.className="urteil schlecht"}
    $("tipps").textContent=`Hintergrund: ${N<=2.8?"stark unscharf":N<=5.6?"leicht unscharf":"fast komplett scharf"}. Bewegung: ${den>=250?"eingefroren":den>=60?"fast scharf":"verwischt"}. Rauschen: ${iso<=400?"kaum":iso<=1600?"sichtbar":"deutlich"}.`;
  };
  ["rb","rz","ri"].forEach(id=>$(id).oninput=rechne);rechne();
}
const szeneSVG=id=>`<svg id="${id}" viewBox="0 0 320 180" role="img" aria-label="Beispielszene"><rect width="320" height="180" fill="#9ccbf0"/><circle cx="250" cy="40" r="16" fill="#ffd166"/><path d="M0 120L70 60L130 110L190 50L260 115L320 80V180H0Z" fill="#6c7a89"/><rect y="120" width="320" height="60" fill="#4c9a5b"/><rect x="60" y="100" width="48" height="36" fill="#d98e5f"/><path d="M54 100L84 78L114 100Z" fill="#a23e2a"/><rect x="152" y="112" width="6" height="26" fill="#5c3b1e"/><circle cx="155" cy="104" r="18" fill="#2f7d3f"/><circle cx="215" cy="126" r="6" fill="#f4c7a1"/><rect x="209" y="132" width="12" height="22" fill="#e63946"/><g id="${id}g" stroke="#fff" stroke-opacity=".8" stroke-width=".8" display="none"><path d="M106.7 0V180M213.3 0V180M0 60H320M0 120H320"/><g fill="#ffb347"><circle cx="106.7" cy="60" r="4"/><circle cx="213.3" cy="60" r="4"/><circle cx="106.7" cy="120" r="4"/><circle cx="213.3" cy="120" r="4"/></g></g><rect id="${id}w" width="320" height="180" fill="#ffa03c" fill-opacity="0"/></svg>`;
const DEMOS={
fov:{html:()=>`<h2>Brennweiten-Vergleich</h2><div class="karte">${szeneSVG("sf")}<div class="regler"><label for="rf2">Brennweite</label><input id="rf2" type="range" min="14" max="200" value="14"><b id="vf2"></b></div><p class="erkl" id="fh"></p></div>`,
 start(){const r=()=>{const f=+$("rf2").value,w=320*14/f,h=180*14/f;$("sf").setAttribute("viewBox",`${160-w/2} ${90-h/2} ${w} ${h}`);$("vf2").textContent=f+" mm";
  $("fh").textContent=f<=24?"Weitwinkel: viel Umgebung, Linien wirken dynamisch.":f<=70?"Normalbereich: ähnlich wie das menschliche Sehen.":"Tele: enger Ausschnitt, Distanzen wirken gedrängt."};$("rf2").oninput=r;r()}},
grid:{html:()=>`<h2>Drittel-Raster</h2><div class="karte">${szeneSVG("sg")}<label class="chk"><input type="checkbox" id="gc"> Raster und Schnittpunkte zeigen</label><p class="erkl">Person und Haus liegen nahe an Schnittpunkten. Das gibt dem Bild Spannung.</p></div>`,
 start(){$("gc").onchange=e=>$("sgg").setAttribute("display",e.target.checked?"inline":"none")}},
wb:{html:()=>`<h2>Farbtemperatur</h2><div class="karte">${szeneSVG("sw")}<div class="regler"><label for="rk">Lichtfarbe</label><input id="rk" type="range" min="2000" max="9000" step="100" value="5500"><b id="vk"></b></div><p class="erkl" id="kh"></p></div>`,
 start(){const r=()=>{const k=+$("rk").value,t=(k-5500)/3500,w=$("sww");w.setAttribute("fill",t<0?"#ffa03c":"#3c78ff");w.setAttribute("fill-opacity",Math.abs(t)*.5);$("vk").textContent=k+" K";
  $("kh").textContent=k<4000?"Warmes Licht (Kerze, Glühlampe): Das Bild wirkt orange.":k<6500?"Neutrales Tageslicht: Farben wirken natürlich.":"Kühles Licht (Schatten, Bewölkung): Das Bild wirkt bläulich."};$("rk").oninput=r;r()}}};
function pruefung(){
  const pool=LEKT.flatMap(l=>l.q).sort(()=>Math.random()-.5).slice(0,10);let ja=0,n=0;
  $("academy").innerHTML=`<button class="zurueck">‹ Alle Lektionen</button><h2>Abschlusstest</h2><p class="sub">${pool.length} Fragen, jede Antwort zählt einmal.</p><div id="quiz"></div><p class="urteil" id="fertig"></p>`;
  $("quiz").innerHTML=pool.map((q,i)=>`<div class="frage">${i+1}. ${q.f}</div>`+q.a.map((a,k)=>`<button class="antw" data-n="${i}" data-k="${k}">${a}</button>`).join("")+`<p class="erkl" id="e${i}"></p>`).join("");
  $("quiz").onclick=e=>{const b=e.target.closest(".antw");if(!b)return;const i=+b.dataset.n,q=pool[i],bl=[...document.querySelectorAll(`[data-n="${i}"]`)];if(bl[0].disabled)return;
    bl.forEach(x=>x.disabled=true);bl[q.r].classList.add("richtig");if(+b.dataset.k===q.r)ja++;else b.classList.add("falsch");$("e"+i).textContent=q.e;
    if(++n===pool.length){stats.best=Math.max(stats.best||0,ja);sichere("stats",stats);$("fertig").textContent=`Ergebnis: ${ja} von ${pool.length} richtig (Bestwert ${stats.best})`;$("fertig").className="urteil "+(ja>=pool.length*.7?"gut":"schlecht")}};
  scrollTo(0,0);
}
const GLOS=[["Autofokus", "Die Kamera stellt automatisch scharf. AF-S für ruhige, AF-C für bewegte Motive."], ["Belichtung", "Die Lichtmenge, die auf den Sensor fällt. Sie hängt von Blende, Zeit und ISO ab."], ["Belichtungskorrektur", "Du machst das Bild bewusst heller oder dunkler als die Kameraautomatik."], ["Blende", "Öffnung im Objektiv. Kleine Zahl (f/1.8) heisst grosse Öffnung, mehr Licht und weniger Schärfentiefe."], ["Blendenstufe", "Eine Verdoppelung oder Halbierung der Lichtmenge. Auch Stop oder EV genannt."], ["Bokeh", "Die Qualität der Unschärfe im Hintergrund."], ["Brennweite", "Abstand in Millimetern, der den Bildwinkel bestimmt. Klein ist weit, gross ist Tele."], ["Crop-Faktor", "Verhältnis der Sensorgrösse zum Vollformat. Er verengt den Bildwinkel."], ["Dynamikumfang", "Der Bereich von dunkel bis hell, den ein Sensor gleichzeitig erfassen kann."], ["Gegenlicht", "Die Lichtquelle steht hinter dem Motiv. Das ergibt Silhouetten oder Lichtkränze."], ["Goldene Stunde", "Die Zeit nach Sonnenaufgang und vor Sonnenuntergang mit weichem, warmem Licht."], ["Histogramm", "Diagramm der Helligkeitsverteilung. Links Schatten, rechts Lichter."], ["Hyperfokaldistanz", "Fokusabstand, bei dem alles von der halben Distanz bis unendlich scharf ist."], ["ISO", "Verstärkung des Sensorsignals. Hohe Werte machen heller, aber körniger."], ["JPEG", "Komprimiertes Bildformat, direkt verwendbar, mit weniger Bearbeitungsspielraum."], ["Mitzieher", "Das Motiv wird mit längerer Zeit begleitet. Es bleibt scharf, der Hintergrund verwischt."], ["RAW", "Rohdatenformat des Sensors mit maximalem Spielraum in der Bearbeitung."], ["Rauschen", "Körnige Störungen im Bild, besonders bei hohem ISO und in Schatten."], ["Schärfentiefe", "Der Bereich vor und hinter dem Fokuspunkt, der noch scharf wirkt."], ["Verschlusszeit", "Dauer, die der Sensor belichtet wird. Kurz friert Bewegung ein, lang verwischt sie."], ["Vignettierung", "Abdunkelung der Bildecken."], ["Weissabgleich", "Anpassung an die Lichtfarbe, damit Weiss neutral erscheint."]].sort((a,b)=>a[0].localeCompare(b[0]));
function glossar(){const q=$("gsuche").value.toLowerCase(),l=GLOS.filter(([b,t])=>(b+t).toLowerCase().includes(q));
  $("gliste").innerHTML=l.map(([b,t])=>`<div class="zeile gl"><b>${b}</b><span>${t}</span></div>`).join("")||'<p class="sub">Nichts gefunden.</p>'}
$("gsuche").oninput=glossar;glossar();
$("theme").onclick=()=>{const d=document.documentElement,dunkel=d.dataset.theme?d.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
  d.dataset.theme=dunkel?"light":"dark";try{localStorage.setItem("pixelverse-theme",d.dataset.theme)}catch(e){}};
try{const th=localStorage.getItem("pixelverse-theme");if(th)document.documentElement.dataset.theme=th}catch(e){}
const IKON={academy:'<svg viewBox="0 0 24 24"><path d="M4 5h6a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-4a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h5z"/></svg>',lab:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>',challenges:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',portfolio:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 6"/></svg>',glossar:'<svg viewBox="0 0 24 24"><path d="M4 20L9 6l5 14M6 15h6M18 9v11"/></svg>'};
const CH=["Linien", "Spiegelung", "Schatten", "Gelb", "Nahaufnahme", "Porträt am Fenster", "Drittel-Regel", "Wasser", "Lächeln", "Texturen", "Goldene Stunde", "Symmetrie", "Mitzieher", "Vogelperspektive", "Froschperspektive", "Rahmen im Bild", "Minimalismus", "Silhouette", "Strassenszene", "Essen", "Architektur", "Natur im Detail", "Gegenlicht", "Schwarzweiss", "Bokeh", "Muster", "Himmel", "Nacht", "Hände", "Dein Lieblingsfoto"];let chall=laden("challenge",{});
function challenges(){const n=Object.keys(chall).length,next=CH.findIndex((_,i)=>!chall[i]);
  $("cinfo").textContent=n>=CH.length?"Geschafft! Alle 30 Themen sind fotografiert.":`${n} von ${CH.length} geschafft. Als Nächstes: Tag ${next+1}, ${CH[next]}.`;
  $("cbar").style.width=100*n/CH.length+"%";
  $("cgrid").innerHTML=CH.map((t,i)=>`<button class="ctag${chall[i]?" fertig":""}" data-i="${i}" aria-pressed="${!!chall[i]}"><span class="mono">TAG ${i+1}</span><b>${chall[i]?"✓ ":""}${t}</b></button>`).join("")}
$("cgrid").onclick=e=>{const b=e.target.closest(".ctag");if(!b)return;const i=+b.dataset.i;if(chall[i])delete chall[i];else chall[i]=true;sichere("challenge",chall);challenges()};
const SP=[["Porträt", "A", "f/1.8–2.8", "1/200", "100–400", "Fokus aufs Auge, weiches Licht"], ["Landschaft", "A", "f/8–11", "1/125", "100", "Horizont auf ein Drittel, Stativ"], ["Sport und Tiere", "S", "offen", "1/1000 oder kürzer", "400–3200", "AF-C und Serienbild"], ["Strasse", "A", "f/5.6–8", "1/250", "200–800", "Voreinstellen und schnell sein"], ["Nacht mit Stativ", "M", "f/2.8–4", "2–15 s", "100–800", "Selbstauslöser gegen Wackeln"], ["Sterne", "M", "offenste", "500er-Regel", "1600–6400", "Manuell auf einen Stern fokussieren"], ["Makro", "A", "f/8–11", "1/200", "100–400", "Stativ, sehr genau fokussieren"], ["Drinnen am Fenster", "A", "f/2–2.8", "1/100", "400–1600", "Nah ans Fenster, Motiv seitlich beleuchten"]];
$("spick").innerHTML="<thead><tr>"+["Situation","Modus","Blende","Zeit","ISO","Tipp"].map(x=>`<th>${x}</th>`).join("")+"</tr></thead><tbody>"+SP.map(r=>"<tr>"+r.map(x=>`<td>${x}</td>`).join("")+"</tr>").join("")+"</tbody>";
const sucheItems=()=>[...LEKT.map((l,i)=>({t:l.t,k:"Lektion",a:()=>{gehe("academy");oeffne(i)}})),...GLOS.map(([b])=>({t:b,k:"Glossar",a:()=>{gehe("glossar");$("gsuche").value=b;glossar()}})),
  ...["Schärfentiefe-Rechner","Histogramm und EXIF","Licht-Planer","Druckgrösse-Rechner","Foto-Vergleich","Gleichwertige Belichtung"].map(t=>({t,k:"Werkzeug",a:()=>gehe("lab")})),
  {t:"Portfolio",k:"Bereich",a:()=>gehe("portfolio")},{t:"30-Tage-Challenge",k:"Bereich",a:()=>gehe("challenges")},{t:"Einstellungen nach Situation",k:"Spickzettel",a:()=>gehe("glossar")}];
function sucheZeigen(){const q=$("sq").value.toLowerCase(),l=sucheItems().filter(x=>x.t.toLowerCase().includes(q)).slice(0,8);
  $("sres").innerHTML=l.map((x,i)=>`<button data-i="${i}"><span>${x.t}</span><small>${x.k}</small></button>`).join("")||'<p class="sub" style="padding:12px">Nichts gefunden.</p>';
  $("sres").onclick=e=>{const b=e.target.closest("button");if(b){$("suchdlg").close();l[+b.dataset.i].a()}}}
$("sbtn").onclick=()=>{$("suchdlg").showModal();$("sq").value="";sucheZeigen();$("sq").focus()};
$("sq").oninput=sucheZeigen;$("sq").onkeydown=e=>{if(e.key==="Enter"){const b=$("sres").querySelector("button");if(b)b.click()}};
addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="k"){e.preventDefault();$("sbtn").click()}});
addEventListener("scroll",()=>{$("lese").style.width=100*scrollY/Math.max(1,document.body.scrollHeight-innerHeight)+"%"});
start();
