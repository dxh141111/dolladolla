/* ELYZAR mod17: nuova slot e copertine */
document.head.appendChild(document.createElement('style')).textContent="#s7{display:none!important}\n#ez7{position:fixed;inset:0;z-index:2147483647;background:#050102}\n#ez7 iframe{width:100%;height:100%;border:0}\n#ez7 button{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));right:8px;width:40px;height:40px;border-radius:50%;border:2px solid #d9ac52;background:#1a0208;color:#ffe9ad;font-size:20px}";
/* Nuova slot ELYZAR 777: intercetta i click prima delle vecchie versioni */
addEventListener("click",e=>{
 const b=e.target.closest?.("#lbNav button, .lbArte, #gxList button");if(!b)return;
 let pausa=0;try{pausa=+localStorage.getItem("elyzar_pausa")}catch{}
 if(pausa>Date.now())return;
 const nome=b.getAttribute("aria-label")||b.textContent.replace(/[^a-z0-9 ]/gi,"").trim();
 const page=nome==="Penalty"?"elyzar-penalty":nome==="Keno"?"elyzar-keno":nome==="Tower"?"elyzar-tower":nome==="Mines"?"elyzar-mines":nome==="Plinko"?"elyzar-plinko":nome==="Dice"?"elyzar-dice":nome==="Limbo"?"elyzar-limbo":(nome==="Hi-Lo"||nome==="HiLo")?"elyzar-hilo":(nome==="Ruota"||nome==="Wheel")?"elyzar-ruota":nome==="Elyzar Air"?"elyzar-air":nome==="Blackjack 21"?"elyzar-blackjack":nome==="Roulette"?"elyzar-roulette":(nome==="Elyzar 777"||b===document.querySelector("#lbNav button"))?"elyzar-777":null;
 if(!page)return;
 e.stopImmediatePropagation();e.preventDefault();
 const d=document.createElement("div");d.id="ez7";
 d.innerHTML='<iframe src="/'+page+'.html" title="ELYZAR" allow="autoplay"></iframe><button aria-label="Chiudi">✕</button>';
 d.querySelector("button").onclick=()=>{d.remove();window.punti=window.punti};
 document.body.appendChild(d);
},true);
/* Copertine dei giochi */
{const M={"elyzar 777":"elyzar-777","elyzar air":"elyzar-air-2","pistola":"russian-roulette","russian roulette":"russian-roulette","roulette":"roulette","murlan":"murlan","limbo":"limbo","dice":"he-says","ruota":"wheel","wheel":"wheel","hi-lo":"hi-lo"};
const url=f=>`url("/covers/${f}.jpg?v=2")`;
const metti=()=>{
 document.querySelectorAll("#lbRighe .lbArte, #gxList button").forEach(b=>{
  const f=M[(b.closest(".lbPist")?"pistola":b.getAttribute("aria-label")||b.textContent).replace(/[^a-z0-9 -]/gi,"").trim().toLowerCase()];
  if(!f||b.style.backgroundImage===url(f))return;b.classList.add("cop","art");
  b.style.setProperty("background-image",url(f),"important");b.style.setProperty("background-size","cover","important");
  b.style.setProperty("font-size","0","important");b.style.setProperty("aspect-ratio","1/1","important");
  b.querySelectorAll("i,svg").forEach(x=>x.style.display="none");
 });
 const r=document.querySelector("#lobby .lbScorri");if(!r)return;
 if(!document.getElementById("ezTop-slot"))[["slot","Slot Machine","Elyzar 777"],["roulette","Roulette","Roulette"]].forEach(([f,nome,gioco])=>{
  const a=document.createElement("button");a.type="button";a.id="ezTop-"+f;a.className="ezTop notranslate";
  a.innerHTML='<div style="background-image:url(/covers/top-'+f+'.jpg)"></div><b>'+nome+'</b>';
  a.onclick=()=>document.querySelector('#lbRighe .lbArte[aria-label="'+gioco+'"]')?.click();
  r.prepend(a);
 });
 r.querySelectorAll(".lbBan").forEach(c=>{if(c.dataset.ez||c.querySelector("h3")?.textContent!=="Elyzar 777")return;c.dataset.ez=1;
  const i=c.firstElementChild;i.textContent="";i.style.background="center/cover "+url("elyzar-777");c.querySelector("p").textContent="Tre rulli, stile casinò."});
};
new MutationObserver(metti).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["style"]});metti();}

{const s=document.head.appendChild(document.createElement("style"));s.textContent="#lobby .lbScorri .lbBan{display:none!important}\n.ezTop{flex:0 0 86%;scroll-snap-align:start;padding:6px;border:3px solid #d9ac52;border-radius:18px;background:linear-gradient(#1c0a0d,#080304);box-shadow:inset 0 0 0 1px #f6dc97,0 0 14px #c7851f66;cursor:pointer}\n.ezTop div{width:100%;aspect-ratio:16/9;border-radius:10px;border:1px solid #d9ac52;background:center/cover}\n.ezTop b{display:block;padding:8px 0 3px;font:400 24px Limelight,serif;color:#ffe29a;text-shadow:0 0 10px #ff9d1f}\n#lobby .lbCard b,#lobby h2,#lobby h3,#lbTab button{font-family:Cinzel,Georgia,serif!important;font-weight:900;color:#ffe29a;letter-spacing:.5px}\n#lbTab button.on{color:#fff}";
const l=document.head.appendChild(document.createElement("link"));l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Cinzel:wght@900&family=Limelight&display=swap";}
