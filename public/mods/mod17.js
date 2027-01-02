/* ELYZAR mod17: nuova slot e copertine */
document.head.appendChild(document.createElement('style')).textContent="#s7{display:none!important}\n#ez7{position:fixed;inset:0;z-index:2147483647;background:#050102}\n#ez7 iframe{width:100%;height:100%;border:0}\n#ez7 button{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));right:8px;width:40px;height:40px;border-radius:50%;border:2px solid #d9ac52;background:#1a0208;color:#ffe9ad;font-size:20px}";
/* Nuova slot ELYZAR 777: intercetta i click prima delle vecchie versioni */
addEventListener("click",e=>{
 const b=e.target.closest?.("#lbNav button, .lbArte, #gxList button");if(!b)return;
 if(!(b.getAttribute("aria-label")==="Elyzar 777"||b===document.querySelector("#lbNav button")||(b.closest("#gxList")&&b.textContent.includes("Elyzar 777"))))return;
 e.stopImmediatePropagation();e.preventDefault();
 const d=document.createElement("div");d.id="ez7";
 d.innerHTML='<iframe src="/elyzar-777.html" title="ELYZAR 777" allow="autoplay"></iframe><button aria-label="Chiudi">✕</button>';
 d.querySelector("button").onclick=()=>{d.remove();window.punti=window.punti};
 document.body.appendChild(d);
},true);
/* Copertine dei giochi */
{const M={"elyzar 777":"elyzar-777","elyzar air":"elyzar-air","roulette":"roulette","murlan":"murlan","limbo":"limbo","dice":"he-says","ruota":"wheel","wheel":"wheel","hi-lo":"hi-lo"};
const url=f=>`url("/covers/${f}.jpg?v=2")`;
const metti=()=>{
 document.querySelectorAll("#lbRighe .lbArte, #gxList button").forEach(b=>{
  const f=M[(b.getAttribute("aria-label")||b.textContent).replace(/[^a-z0-9 -]/gi,"").trim().toLowerCase()];
  if(!f||b.style.backgroundImage===url(f))return;b.classList.add("cop","art");
  b.style.setProperty("background-image",url(f),"important");b.style.setProperty("background-size","cover","important");
  b.style.setProperty("font-size","0","important");b.style.setProperty("aspect-ratio","1/1","important");
  b.querySelectorAll("i,svg").forEach(x=>x.style.display="none");
 });
 const r=document.querySelector("#lobby .lbScorri");if(!r)return;
 if(!document.getElementById("ezAir")){
  const a=document.createElement("button");a.id="ezAir";a.type="button";a.setAttribute("aria-label","Apri Elyzar Air");
  a.style.cssText="flex:0 0 88%;scroll-snap-align:start;aspect-ratio:3/2;align-self:flex-start;padding:0;border:1px solid #c5a65e;border-radius:18px;background:center/cover;background-image:"+url("elyzar-air-banner");
  a.onclick=()=>document.querySelector('#lbRighe .lbArte[aria-label="Elyzar Air"]')?.click();
  r.prepend(a);
 }
 r.querySelectorAll(".lbBan").forEach(c=>{if(c.dataset.ez||c.querySelector("h3")?.textContent!=="Elyzar 777")return;c.dataset.ez=1;
  const i=c.firstElementChild;i.textContent="";i.style.background="center/cover "+url("elyzar-777");c.querySelector("p").textContent="Tre rulli, stile casinò."});
};
new MutationObserver(metti).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["style"]});metti();}
