const db=()=>new Promise((ok,err)=>{const r=indexedDB.open("pixelverse",1);r.onupgradeneeded=()=>r.result.createObjectStore("fotos",{keyPath:"id"});r.onsuccess=()=>ok(r.result);r.onerror=()=>err(r.error)});
const zugriff=async(modus,f)=>{const d=await db();return new Promise((ok,err)=>{const t=d.transaction("fotos",modus),q=f(t.objectStore("fotos"));t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>err(t.error)})};
let fotos=[],offen=null;
async function neuLaden(){
  try{fotos=(await zugriff("readonly",s=>s.getAll())).sort((a,b)=>b.id-a.id)}catch(e){fotos=[]}
  $("galerie").innerHTML=fotos.map((f,i)=>`<button data-i="${i}" aria-label="${f.titel.replace(/"/g,"")}"><img src="${URL.createObjectURL(f.blob)}" alt=""></button>`).join("")||'<p class="sub">Noch leer. Füg dein erstes Foto hinzu.</p>';
}
$("pfoto").onchange=async ev=>{
  for(const f of ev.target.files){
    const bm=await createImageBitmap(f),k=Math.min(1,1600/Math.max(bm.width,bm.height)),c=document.createElement("canvas");
    c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.85));
    await zugriff("readwrite",s=>s.put({id:Date.now()+Math.random(),titel:f.name.replace(/\.[^.]+$/,""),blob}));
  }
  ev.target.value="";neuLaden();
};
$("galerie").onclick=e=>{const b=e.target.closest("button");if(!b)return;offen=fotos[+b.dataset.i];
  $("gross").src=URL.createObjectURL(offen.blob);$("titel").value=offen.titel;$("box").showModal()};
$("titel").onchange=async()=>{offen.titel=$("titel").value;await zugriff("readwrite",s=>s.put(offen));neuLaden()};
$("zu").onclick=()=>$("box").close();
$("loeschen").onclick=async()=>{await zugriff("readwrite",s=>s.delete(offen.id));$("box").close();neuLaden()};
neuLaden();
