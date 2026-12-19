const $=id=>document.getElementById(id);
let fort={};try{fort=JSON.parse(localStorage.getItem("pixelverse-fortschritt"))||{}}catch(e){}
const sichern=()=>{try{localStorage.setItem("pixelverse-fortschritt",JSON.stringify(fort))}catch(e){}};

document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".tab").forEach(x=>{const an=x===b;x.setAttribute("aria-selected",an);$(x.dataset.t).hidden=!an});
});

function liste(){
  $("academy").innerHTML=`<h2>Fotoschule</h2><p class="sub">${Object.keys(fort).length} von ${LEKT.length} Lektionen geschafft</p><div style="margin-top:12px">`+
  LEKT.map((l,i)=>`<button class="lekt" data-i="${i}"><span><h3>${i+1}. ${l.t}</h3><small>${l.min} · ${l.q.length} Quizfragen</small></span><span class="haken">${fort[i]?"✓":"›"}</span></button>`).join("")+"</div>";
}
$("academy").onclick=e=>{const b=e.target.closest(".lekt");if(b)oeffne(+b.dataset.i);if(e.target.closest(".zurueck"))liste()};

function oeffne(i){
  const l=LEKT[i],ok=new Set();
  $("academy").innerHTML=`<button class="zurueck">‹ Alle Lektionen</button><h2>${l.t}</h2>`+l.txt.map(t=>`<p>${t}</p>`).join("")+(l.sim?simHTML():"")+`<h2>Quiz</h2><div id="quiz"></div><p class="urteil" id="fertig"></p>`;
  if(l.sim)simStart();
  $("quiz").innerHTML=l.q.map((q,n)=>`<div class="frage">${q.f}</div>`+q.a.map((a,k)=>`<button class="antw" data-n="${n}" data-k="${k}">${a}</button>`).join("")+`<p class="erkl" id="e${n}"></p>`).join("");
  $("quiz").onclick=e=>{
    const b=e.target.closest(".antw");if(!b||ok.has(+b.dataset.n))return;
    const n=+b.dataset.n,q=l.q[n];
    if(+b.dataset.k===q.r){b.classList.add("richtig");ok.add(n);$("e"+n).textContent=q.e;
      if(ok.size===l.q.length){fort[i]=true;sichern();$("fertig").textContent="Lektion geschafft ✓";$("fertig").className="urteil gut"}}
    else{b.classList.add("falsch");$("e"+n).textContent="Nicht ganz, versuch es nochmal."}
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
    const st=Math.log2(iso/100)+12-Math.log2(N*N*den); // helle Szene (EV 12)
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
liste();
