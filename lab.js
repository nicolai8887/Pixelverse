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
