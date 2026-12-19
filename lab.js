const zeile=(k,v)=>v?`<dt>${k}</dt><dd>${v}</dd>`:"";
$("datei").onchange=async ev=>{
  const f=ev.target.files[0];if(!f)return;
  const url=await new Promise(res=>{const r=new FileReader();r.onload=()=>res(r.result);r.readAsDataURL(f)});
  $("ergebnis").hidden=false;
  const bild=$("vorschau");bild.onload=()=>analyse(bild);bild.src=url;
  let x={};
  try{if(typeof exifr!=="undefined")x=await exifr.parse(f,["Make","Model","LensModel","FNumber","ExposureTime","ISO","FocalLength","DateTimeOriginal"])||{}}catch(e){}
  const zeit=x.ExposureTime?(x.ExposureTime<1?"1/"+Math.round(1/x.ExposureTime)+" s":x.ExposureTime+" s"):"";
  const html=zeile("Kamera",[x.Make,x.Model].filter(Boolean).join(" "))+zeile("Objektiv",x.LensModel)+zeile("Blende",x.FNumber?"f/"+x.FNumber:"")+zeile("Verschlusszeit",zeit)+zeile("ISO",x.ISO)+zeile("Brennweite",x.FocalLength?Math.round(x.FocalLength)+" mm":"")+zeile("Aufgenommen",x.DateTimeOriginal?new Date(x.DateTimeOriginal).toLocaleString("de-CH"):"");
  $("exif").innerHTML=html;
  const h=[];
  if(!html)h.push("Keine Aufnahmedaten gefunden. Messenger und soziale Netzwerke entfernen sie oft. Nimm das Originalfoto.");
  if(x.ExposureTime&&x.FocalLength&&x.ExposureTime>1.5/x.FocalLength)h.push("Die Zeit ist länger als 1/Brennweite. Aus der Hand ist Verwackeln wahrscheinlich.");
  if(x.FNumber&&x.FNumber<=2.8)h.push("Offene Blende: geringe Schärfentiefe, der Fokus muss sitzen.");
  if(x.ISO>=3200)h.push("Hoher ISO-Wert: Rauschen in dunklen Bildteilen möglich.");
  $("exifhinweis").textContent=h.join(" ");
};
function analyse(img){
  const w=256,h=Math.max(1,Math.round(w*img.naturalHeight/img.naturalWidth)),c=document.createElement("canvas");
  c.width=w;c.height=h;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(img,0,0,w,h);
  const p=g.getImageData(0,0,w,h).data,R=Array(256).fill(0),G=Array(256).fill(0),B=Array(256).fill(0),L=Array(256).fill(0);
  let sum=0;const n=w*h;
  for(let i=0;i<p.length;i+=4){R[p[i]]++;G[p[i+1]]++;B[p[i+2]]++;const l=Math.round(.2126*p[i]+.7152*p[i+1]+.0722*p[i+2]);L[l]++;sum+=l}
  const cv=$("hist"),x=cv.getContext("2d"),W=cv.width,H=cv.height;
  x.clearRect(0,0,W,H);
  const max=Math.max(...[L,R,G,B].map(a=>Math.max(...a.slice(2,254))),1);
  const kurve=a=>{x.beginPath();x.moveTo(0,H);for(let i=0;i<256;i++)x.lineTo(i/255*W,H-Math.min(1,Math.sqrt(a[i]/max))*(H-8));x.lineTo(W,H)};
  [[R,"rgba(230,57,70,.45)"],[G,"rgba(80,200,120,.45)"],[B,"rgba(70,130,230,.45)"]].forEach(([a,f])=>{kurve(a);x.fillStyle=f;x.fill()});
  kurve(L);x.strokeStyle=getComputedStyle(document.body).color;x.lineWidth=2;x.stroke();
  const mittel=sum/n,dunkel=L.slice(0,6).reduce((a,b)=>a+b)/n*100,hell=L.slice(250).reduce((a,b)=>a+b)/n*100,t=[];
  t.push(mittel<85?"Das Bild ist insgesamt eher dunkel.":mittel>170?"Das Bild ist insgesamt eher hell.":"Die Helligkeit ist ausgewogen.");
  if(dunkel>5)t.push(`${dunkel.toFixed(0)} % der Pixel sind fast schwarz: Details in den Schatten gehen verloren.`);
  if(hell>2)t.push(`${hell.toFixed(0)} % der Pixel sind fast weiss: Die Lichter sind eventuell ausgefressen.`);
  if(dunkel<=5&&hell<=2)t.push("Weder Schatten noch Lichter laufen stark zu.");
  $("analyse").innerHTML="<b>Auswertung</b><p style='margin:6px 0 0'>"+t.join(" ")+"</p><p class='erkl'>Die Linie zeigt die Helligkeit, die Farbflächen Rot, Grün und Blau. Links sind die Schatten, rechts die Lichter.</p>";
}

/* Schärfentiefe-Rechner */
function dof(){
  const f=+$("rf").value,N=+$("rn").value,s=+$("rs").value*1000,c=+$("rc").value;
  if(!(f>0&&N>0&&s>f))return $("rout").textContent="Bitte gültige Werte eingeben.";
  const H=f*f/(N*c)+f,nah=s*(H-f)/(H+s-2*f),fern=s>=H?Infinity:s*(H-f)/(H-s);
  const m=v=>(v/1000).toFixed(2)+" m";
  $("rout").textContent=`Scharf von ${m(nah)} bis ${fern===Infinity?"unendlich":m(fern)}`+(fern===Infinity?"":` (${((fern-nah)/10).toFixed(0)} cm Schärfentiefe)`);
}
["rf","rn","rs","rc"].forEach(id=>$(id).oninput=dof);dof();

/* Raster, Vergleich, Statistik */
$("gitter1").onchange=e=>$("vpack").classList.toggle("gitter",e.target.checked);
const lies=f=>new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(f)});
const vzeige=()=>{$("vgl").hidden=!($("ia").getAttribute("src")&&$("ib").getAttribute("src"));$("vs").oninput()};
$("va").onchange=async e=>{if(e.target.files[0]){$("ia").src=await lies(e.target.files[0]);vzeige()}};
$("vb").onchange=async e=>{if(e.target.files[0]){$("ib").src=await lies(e.target.files[0]);vzeige()}};
$("vs").oninput=()=>{$("ib").style.clipPath=`inset(0 0 0 ${$("vs").value}%)`};
$("stat").onchange=async ev=>{
  const fs=[...ev.target.files],daten=[];
  for(const f of fs){try{const x=await exifr.parse(f,["FocalLength","FNumber","ISO"]);if(x&&(x.FocalLength||x.FNumber||x.ISO))daten.push(x)}catch(e){}}
  const gr={Brennweite:[x=>x.FocalLength,[[24,"unter 24 mm"],[50,"24 bis 50 mm"],[100,"50 bis 100 mm"],[1e9,"über 100 mm"]]],
    Blende:[x=>x.FNumber,[[2.8,"f/2.8 oder offener"],[5.6,"f/2.8 bis 5.6"],[11,"f/5.6 bis 11"],[1e9,"über f/11"]]],
    ISO:[x=>x.ISO,[[200,"bis 200"],[800,"200 bis 800"],[3200,"800 bis 3200"],[1e9,"über 3200"]]]};
  $("statout").innerHTML=`<p class="erkl">${daten.length} von ${fs.length} Fotos haben Aufnahmedaten.</p>`+Object.entries(gr).map(([k,[get,g]])=>{
    const z=g.map(()=>0);daten.forEach(x=>{const v=get(x);if(v!=null)z[g.findIndex(s=>v<=s[0])]++});const m=Math.max(...z,1);
    return `<h3>${k}</h3>`+g.map((s,i)=>`<div class="balken"><span>${s[1]}</span><i style="width:${z[i]/m*100}%"></i><b>${z[i]}</b></div>`).join("")}).join("");
};

/* Gleichwertige Belichtung */
const gleich=()=>{const N=+$("ga").value,d=+$("gz").value;if(!(N>0&&d>0))return;
  $("gout").innerHTML=[1.4,1.8,2.8,4,5.6,8,11,16].map(n=>{const den=d*(N/n)**2;return `<div class="zeile"><span class="mono">f/${n}</span><b>${den>=1?"1/"+Math.round(den)+" s":(1/den).toFixed(1)+" s"}</b></div>`}).join("")+'<p class="erkl">Alle Paare belichten gleich hell. Du entscheidest, ob dir Schärfentiefe oder Bewegung wichtiger ist.</p>'};
$("ga").oninput=$("gz").oninput=gleich;gleich();
