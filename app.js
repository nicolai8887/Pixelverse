const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const laden=(k,d)=>{try{return JSON.parse(localStorage.getItem("pixelverse-"+k))||d}catch(e){return d}};
const sichere=(k,v)=>{try{localStorage.setItem("pixelverse-"+k,JSON.stringify(v))}catch(e){}};
let fort=laden("fortschritt",{}),aufg=laden("aufgaben",{}),stats=laden("stats",{ja:0,nein:0}),anzFotos=0;

$("iris").innerHTML=[0,1,2,3,4,5].map(i=>`<path transform="rotate(${i*60})" d="M-18 -96 A96 96 0 0 1 52 -81 L20 -14 Z"/>`).join("");

function gehe(t){
  document.querySelectorAll("#menue button").forEach(b=>b.setAttribute("aria-selected",b.dataset.t===t));
  ["start","academy","lab","portfolio","profil"].forEach(s=>$(s).hidden=s!==t);
  if(t==="start")start();if(t==="profil")profil();if(t==="academy")liste();
  scrollTo(0,0);
}
$("menue").onclick=e=>{const b=e.target.closest("button");if(b)gehe(b.dataset.t)};
$("kacheln").onclick=e=>{const b=e.target.closest(".kachel");if(b)gehe(b.dataset.t)};

function start(){
  const n=LEKT.length,f=Object.keys(fort).length,next=LEKT.findIndex((_,i)=>!fort[i]);
  $("weiter").textContent=next<0?"Alle Lektionen geschafft ✓":(f?"Weiter lernen: ":"Jetzt starten: ")+LEKT[next].t;
  $("weiter").onclick=()=>{gehe("academy");oeffne(next<0?0:next)};
  $("kacheln").innerHTML=[["academy","01","Academy",`${f} von ${n} Lektionen`],["lab","02","Frame Lab","EXIF, Histogramm, Schärfentiefe"],["portfolio","03","Portfolio",`${anzFotos} Fotos`],["profil","04","Profil","Fortschritt und Statistik"]]
    .map(([t,z,h,s])=>`<button class="kachel" data-t="${t}"><span class="mono">${z}</span><h3>${h}</h3><small>${s}</small></button>`).join("");
}

function profil(){
  const f=Object.keys(fort).length,a=Object.keys(aufg).length,tot=stats.ja+stats.nein;
  const z=(v,l)=>`<div class="zahl"><b>${v}</b><small>${l}</small></div>`;
  $("profil").innerHTML=`<h2>Dein Profil</h2><div class="zahlen">${z(f+"/"+LEKT.length,"Lektionen")}${z(a+"/"+LEKT.length,"Fotoaufgaben")}${z(tot?Math.round(100*stats.ja/tot)+" %":"–","Quiz richtig")}${z(anzFotos,"Portfolio-Fotos")}</div><h2>Lektionen</h2>`+
  LEKT.map((l,i)=>`<div class="zeile"><span>${i+1}. ${l.t}</span><span class="mono">${fort[i]?"Quiz ✓":"Quiz –"} · ${aufg[i]?"Aufgabe ✓":"Aufgabe –"}</span></div>`).join("");
}

function liste(){
  $("academy").innerHTML=`<h2>Academy</h2><p class="sub">${Object.keys(fort).length} von ${LEKT.length} Lektionen geschafft</p><div style="margin-top:14px">`+
  LEKT.map((l,i)=>`<button class="lekt" data-i="${i}"><span><h3>${i+1}. ${l.t}</h3><small>${l.min} · ${l.q.length} Quizfragen · 1 Fotoaufgabe</small></span><span class="haken">${fort[i]?"✓":"›"}</span></button>`).join("")+"</div>";
}
$("academy").onclick=e=>{const b=e.target.closest(".lekt");if(b)oeffne(+b.dataset.i);if(e.target.closest(".zurueck"))liste()};

function oeffne(i){
  const l=LEKT[i],ok=new Set();
  $("academy").innerHTML=`<button class="zurueck">‹ Alle Lektionen</button><h2>${l.t}</h2>`+l.txt.map(t=>`<p>${t}</p>`).join("")+(l.sim?simHTML():"")+
  `<h2>Quiz</h2><div id="quiz"></div><p class="urteil" id="fertig"></p><h2>Fotoaufgabe</h2><label class="aufgabe"><input type="checkbox" id="aufg" ${aufg[i]?"checked":""}><span>${l.aufgabe}</span></label>`;
  $("aufg").onchange=e=>{if(e.target.checked)aufg[i]=true;else delete aufg[i];sichere("aufgaben",aufg)};
  if(l.sim)simStart();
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
start();
