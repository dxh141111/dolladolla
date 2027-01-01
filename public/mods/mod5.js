/* ELYZAR mod5: stile casinò, fiches, suoni, pioggia di monete su tutti i giochi */
(()=>{
const dash=document.getElementById("dashboard"),lob=document.getElementById("lobby"),gx=document.getElementById("gx");
if(!dash||!lob||window.elyCasino)return;window.elyCasino=1;
const G="#f6c453",stanze="#rv,#s7,#air,#tv,#extra,#gameView,#gxArea";
stile(`
body,body.lb,#gx{background:radial-gradient(ellipse at 50% 0,#4a0a1e 0,#14060c 45%,#07060a 100%) fixed!important}
header.top{background:linear-gradient(#24070f,#100509)!important;border-bottom:2px solid ${G}!important;box-shadow:0 4px 22px #e0102b66}
body.lb .top .brand::after{display:none}
.lbBan:first-child{flex-basis:100%!important;border:2px solid ${G}!important;box-shadow:0 0 24px #e0102b88;align-self:flex-start!important;height:auto!important;min-height:0}
.lbBan:first-child img{width:100%!important;height:auto!important;aspect-ratio:1400/435}
.elyLuci{height:10px;margin:10px 0;background:radial-gradient(circle,#fff3b0 0 3px,${G}55 4px,transparent 6px) 0 0/18px 10px repeat-x;animation:elyL .7s steps(2) infinite}@keyframes elyL{to{background-position:18px 0}}
.lbTit h2,#gxT,#gx h2{font-family:Georgia,serif;letter-spacing:1px;background:linear-gradient(#fff6c8,${G},#a8741a);-webkit-background-clip:text;background-clip:text;color:transparent}
.lbArte,#gxList button{position:relative;overflow:hidden;border:2px solid ${G}!important;box-shadow:inset 0 0 0 4px #0008,inset 0 0 0 5px ${G}77,inset 0 -30px 40px #000a,0 6px 16px #000c;text-shadow:0 6px 10px #000}
.lbArte:before,#gxList button:before{content:"♠ ♥ ♣ ♦";position:absolute;inset:auto 0 8px;font-size:12px;letter-spacing:4px;color:${G};text-align:center}
.lbArte:after,#gxList button:after{content:"";position:absolute;top:-60%;left:-80%;width:40%;height:220%;background:linear-gradient(90deg,transparent,#fff5,transparent);transform:rotate(25deg);animation:elyS 4s infinite}@keyframes elyS{60%,100%{left:160%}}
${stanze}{border:3px solid ${G}!important;border-radius:22px!important;box-shadow:0 0 0 4px #3a0a14,0 0 0 6px ${G}88,0 0 34px #e0102b77!important}
#gxArea,#rv,#extra,#gameView{background:radial-gradient(ellipse at top,#11663f,#06301e 75%)!important}
#dashboard button:not(.lbArte,.lbCuore,.gc),#gx button{box-shadow:inset 0 2px 0 #fff4,inset 0 -4px 0 #0005,0 4px 10px #0008;transition:transform .08s,filter .2s}
#dashboard button:active,#gx button:active{transform:translateY(3px) scale(.97);filter:brightness(1.25)}
#gx button.go,#lbTab button.on{background:linear-gradient(#ff4560,#a80c28)!important;border:1px solid ${G}!important}
.gxG button{background:linear-gradient(145deg,#8d0f2b,#3b0613)!important;border:1px solid ${G}88!important}.gxG button.ok{background:linear-gradient(#22c58b,#08724c)!important}.gxG button.ko{background:linear-gradient(#ff2d4d,#70000f)!important}.gxG button.on{background:linear-gradient(#f6c453,#a8741a)!important}
.gxCard{font-family:Georgia,serif;border:3px solid ${G};box-shadow:0 8px 18px #000a;animation:elyC .45s}@keyframes elyC{from{transform:rotateY(90deg) translateY(-20px)}}
.gxBig{text-shadow:0 0 22px ${G}}
.elyChips{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin:10px 0}
.elyChips button{width:56px;height:56px;border-radius:50%!important;border:5px dashed #fff!important;padding:0!important;margin:0!important;color:#fff!important;font-weight:900;background:#1d4ed8!important;font-size:14px!important}
.elyChips button:nth-child(2){background:#b91c1c!important}.elyChips button:nth-child(3){background:#111!important}
.elyChips button.on{outline:3px solid ${G};transform:translateY(-6px);box-shadow:0 0 18px ${G}!important}
#elyStoria{display:flex;gap:6px;justify-content:center;min-height:28px}#elyStoria b{padding:5px 9px;border-radius:14px;font-size:12px;background:#7f1024}#elyStoria b.v{background:#0f9d6a}
#elyFx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90}
#elyWin{position:fixed;left:0;right:0;top:34%;z-index:91;text-align:center;pointer-events:none;font:900 52px Georgia,serif;color:${G};text-shadow:0 0 20px #e0102b,0 4px 0 #6b3d00;animation:elyW 2s forwards}@keyframes elyW{0%{transform:scale(.2);opacity:0}20%{transform:scale(1.15);opacity:1}80%{opacity:1}100%{opacity:0;transform:scale(1)}}
#backGames{display:none!important}
`);
let muto=false;try{muto=localStorage.getItem("elyzar_muto")==="1"}catch{}
let ac;
const nota=(f,t=0,d=.12,tipo="triangle",v=.12)=>{if(muto)return;try{ac=ac||new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d)}catch{}};
const cv=document.createElement("canvas");cv.id="elyFx";document.body.appendChild(cv);
let ultima=0;
function festa(){
 if(Date.now()-ultima<2200)return;ultima=Date.now();
 [523,659,784,1047,784,1047].forEach((f,i)=>nota(f,i*.09,.22));navigator.vibrate?.([60,40,120]);
 const w=document.createElement("div");w.id="elyWin";w.className="notranslate";w.textContent="★ WIN ★";document.body.appendChild(w);setTimeout(()=>w.remove(),2000);
 const x=cv.getContext("2d");cv.width=innerWidth;cv.height=innerHeight;
 const m=Array.from({length:70},()=>({x:Math.random()*cv.width,y:-Math.random()*cv.height*.7,v:2+Math.random()*4,f:Math.random()*7}));
 const fine=Date.now()+2200;
 (function giro(){x.clearRect(0,0,cv.width,cv.height);if(Date.now()>fine)return;
  m.forEach(c=>{c.y+=c.v;c.v+=.12;c.f+=.2;x.fillStyle="#f6c453";x.strokeStyle="#8a5a0a";x.lineWidth=2;x.beginPath();x.ellipse(c.x,c.y,Math.abs(Math.cos(c.f))*9+1,9,0,0,7);x.fill();x.stroke()});requestAnimationFrame(giro)})();
}
window.ely_festa=festa;
const perde=()=>{nota(180,0,.25,"sawtooth",.07);nota(120,.12,.3,"sawtooth",.07)};
// esiti: letti dai messaggi dei giochi
const vinto=/(hai vinto|vinci \d|you wins? |you won|wins? \d|fituat|fiton \d|incassat[oi] \d|tris!)/i,perso=/(^perso$|^lost$|puntata persa|bet lost|hai perso|you lost|peccato|nessuna vincita)/i;
const gia=new WeakMap();
const leggi=n=>{const e=n.nodeType===3?n.parentElement:n;if(!e||e.closest(".elyChips,#elyStoria,small,.notice,#lobby"))return;const t=(e.textContent||"").trim();if(t.length>90||gia.get(e)===t)return;gia.set(e,t);const v=vinto.test(t),p=perso.test(t);if(!v&&!p)return;v?festa():perde();
 if(e.id==="gxMsg"){const h=document.getElementById("elyStoria"),b=document.createElement("b");b.className=v?"v notranslate":"notranslate";b.textContent=v?"✔":"✖";h.prepend(b);while(h.children.length>8)h.lastChild.remove()}};
const occhio=new MutationObserver(m=>m.forEach(r=>r.type==="characterData"?leggi(r.target):r.addedNodes.forEach(leggi)));
[dash,gx].forEach(e=>e&&occhio.observe(e,{childList:true,subtree:true,characterData:true}));
document.addEventListener("click",e=>{if(e.target.closest("button"))nota(880,0,.05,"square",.04)},true);
// fiches al posto dei menu di puntata
document.querySelectorAll(stanze+",#gx").forEach(r=>r.querySelectorAll("select").forEach(s=>{
 const o=[...s.options];if(s.id==="language"||o.length<2||o.length>5||!o.every(k=>/^\d+$/.test(k.textContent.trim())))return;
 const d=document.createElement("div");d.className="elyChips notranslate";
 o.forEach(k=>{const b=document.createElement("button");b.type="button";b.textContent=k.textContent;b.onclick=()=>{if(s.disabled)return;s.value=k.value;s.dispatchEvent(new Event("change",{bubbles:true}));segna()};d.appendChild(b)});
 const segna=()=>[...d.children].forEach((b,i)=>b.classList.toggle("on",o[i].value===s.value));
 s.style.display="none";s.after(d);segna();
}));
if(gx){const h=document.createElement("div");h.id="elyStoria";document.getElementById("gxArea").before(h);document.getElementById("gxX").addEventListener("click",()=>h.textContent="");const l=document.createElement("div");l.className="elyLuci";h.before(l)}
const luci=document.createElement("div");luci.className="elyLuci";lob.querySelector(".lbScorri").after(luci);
const audio=document.createElement("button");audio.type="button";audio.className="notranslate";audio.style.cssText="background:none;border:0;font-size:20px;padding:6px";
const icona=()=>audio.textContent=muto?"🔇":"🔊";icona();audio.onclick=()=>{muto=!muto;try{localStorage.setItem("elyzar_muto",muto?"1":"0")}catch{}icona()};
document.getElementById("language")?.before(audio);
})();
