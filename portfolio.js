const db=()=>new Promise((ok,err)=>{const r=indexedDB.open("pixelverse",1);r.onupgradeneeded=()=>r.result.createObjectStore("fotos",{keyPath:"id"});r.onsuccess=()=>ok(r.result);r.onerror=()=>err(r.error)});
const zugriff=async(modus,f)=>{const d=await db();return new Promise((ok,err)=>{const t=d.transaction("fotos",modus),q=f(t.objectStore("fotos"));t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>err(t.error)})};
let fotos=[],sicht=[],offen=null,album="",si=0,timer=null;

async function neuLaden(){
  try{fotos=(await zugriff("readonly",s=>s.getAll())).sort((a,b)=>b.id-a.id)}catch(e){fotos=[]}
  anzFotos=fotos.length;start();
  const namen=[...new Set(fotos.map(f=>f.album).filter(Boolean))].sort();
  if(album&&!namen.includes(album))album="";
  $("chips").innerHTML=namen.length?[["","Alle"],...namen.map(n=>[n,n])].map(([w,t])=>`<button data-a="${esc(w)}" aria-pressed="${w===album}">${esc(t)}</button>`).join(""):"";
  $("albumliste").innerHTML=namen.map(n=>`<option value="${esc(n)}">`).join("");
  sicht=fotos.filter(f=>!album||f.album===album);
  $("galerie").innerHTML=sicht.map((f,i)=>`<button data-i="${i}"><img src="${URL.createObjectURL(f.blob)}" alt="${esc(f.titel)}"><span>${esc(f.titel)}</span></button>`).join("")||'<p class="sub">Noch leer. Füg dein erstes Foto hinzu.</p>';
}
$("chips").onclick=e=>{const b=e.target.closest("button");if(b){album=b.dataset.a;neuLaden()}};
$("pfoto").onchange=async ev=>{
  for(const f of ev.target.files){
    const bm=await createImageBitmap(f),k=Math.min(1,1600/Math.max(bm.width,bm.height)),c=document.createElement("canvas");
    c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.85));
    await zugriff("readwrite",s=>s.put({id:Date.now()+Math.random(),titel:f.name.replace(/\.[^.]+$/,""),album,text:"",blob}));
  }
  ev.target.value="";neuLaden();
};
$("galerie").onclick=e=>{const b=e.target.closest("button");if(!b)return;offen=sicht[+b.dataset.i];
  $("gross").src=URL.createObjectURL(offen.blob);$("titel").value=offen.titel;$("albumfeld").value=offen.album||"";$("beschr").value=offen.text||"";$("box").showModal()};
const speichern=async()=>{offen.titel=$("titel").value;offen.album=$("albumfeld").value.trim();offen.text=$("beschr").value;await zugriff("readwrite",s=>s.put(offen));neuLaden()};
["titel","albumfeld","beschr"].forEach(id=>$(id).onchange=speichern);
$("zu").onclick=()=>$("box").close();
$("loeschen").onclick=async()=>{await zugriff("readwrite",s=>s.delete(offen.id));$("box").close();neuLaden()};

/* Diashow */
const zeige=()=>{const f=sicht[si];$("sbild").src=URL.createObjectURL(f.blob);$("sinfo").textContent=f.titel+(f.text?" – "+f.text:"")};
function auto(an){clearInterval(timer);timer=null;$("sp").textContent=an?"⏸":"▶";if(an&&sicht.length>1)timer=setInterval(()=>{si=(si+1)%sicht.length;zeige()},4000)}
$("diashow").onclick=()=>{if(!sicht.length)return;si=0;zeige();$("show").showModal();auto(true)};
$("sz").onclick=()=>{si=(si-1+sicht.length)%sicht.length;zeige()};
$("sw").onclick=()=>{si=(si+1)%sicht.length;zeige()};
$("sp").onclick=()=>auto(!timer);$("sx").onclick=()=>$("show").close();$("show").onclose=()=>auto(false);
$("show").onkeydown=e=>{if(e.key==="ArrowRight")$("sw").click();if(e.key==="ArrowLeft")$("sz").click()};
neuLaden();
