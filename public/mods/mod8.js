/* ELYZAR mod8: accesso corretto + atmosfera da salon di Monaco */
(()=>{
const $=i=>document.getElementById(i),q=s=>document.querySelector(s);if($("elyOro"))return;
// accesso: il modulo esce dal riquadro dei dadi che lo tagliava
const av=$("authView");
av?.querySelectorAll(".dice-background>.hero,.dice-background>.logo-box,.dice-background>.hero-logo,.dice-background>.panel").forEach(e=>av.appendChild(e));
const lingua=$("language")?.value;
if(lingua==="sq"){const p=av?.querySelector('input[type="password"]');if(p)p.placeholder="Shkruaj fjalëkalimin"}
const lob=$("lobby");
stile(`
#authView{height:auto!important;min-height:0!important;overflow:visible!important;padding:8px 0 24px!important}
#authView .dice-background,#authView .fx{display:none!important}
#authView .logo-box{margin:12px 0 18px!important}
#authView .panel.auth{margin:0 14px!important;height:auto!important;border:1px solid #d8b45a!important;border-radius:24px!important;background:linear-gradient(160deg,#1c1015,#0d0a0c)!important;box-shadow:0 0 0 4px #0d0a0c,0 0 0 5px #d8b45a66,0 18px 50px #000!important}
#authView h2{font-family:Georgia,serif;color:#f3d588}
body,body.lb{background:radial-gradient(ellipse at 50% -10%,#5a0d22,#1a060d 38%,#08070a 75%) fixed!important}
.elyLuci{display:none}
header.top{border-bottom:1px solid #d8b45a!important;box-shadow:0 8px 26px #000c!important}
.lbBan,.lbBan:first-child{height:auto!important;aspect-ratio:1400/435;align-self:flex-start!important;box-shadow:none!important;border:1px solid #d8b45a!important}
.lbBan:first-child img{height:100%!important;object-fit:cover}
.lbBan:not(:first-child){grid-template-columns:30% 1fr}.lbBan:not(:first-child)>*:first-child{height:100%!important;font-size:40px}.lbBan:not(:first-child) p,.lbBan:not(:first-child) small{display:none}
#elyVip{margin:12px 0;padding:14px;border-radius:18px;border:1px solid #d8b45a88;background:linear-gradient(120deg,#2a0b14,#120d0f);text-align:left;font:700 15px Georgia,serif;color:#f3d588}
#elyVip div{height:7px;margin-top:9px;border-radius:9px;background:#0008}#elyVip i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#a8741a,#fff0b0)}
#elyOro{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45;opacity:.55}
#elyCro{position:fixed;left:50%;top:76px;transform:translateX(-50%);z-index:92;white-space:nowrap;padding:10px 22px;border-radius:30px;border:1px solid #d8b45a;background:#120a0def;color:#f3d588;font:italic 700 17px Georgia,serif;pointer-events:none;animation:elyT 1.8s forwards}
@keyframes elyT{0%{opacity:0;margin-top:-12px}15%,80%{opacity:1;margin-top:0}100%{opacity:0}}
#elySip{position:fixed;inset:0;z-index:99;pointer-events:none;display:grid;place-items:center;animation:elyF 2.4s forwards}
#elySip i{position:absolute;top:0;bottom:0;width:51%;background:repeating-linear-gradient(90deg,#3d0412 0 14px,#8e0f2c 30px,#3d0412 46px);animation:elySx 1.3s .9s forwards cubic-bezier(.6,0,.3,1)}
#elySip i:first-child{left:0}#elySip i:nth-child(2){right:0;animation-name:elyDx}
#elySip b{position:relative;font:900 34px Georgia,serif;color:#f3d588;text-align:center;text-shadow:0 3px 12px #000;animation:elyF 1.5s forwards}
#elySip small{display:block;font-size:14px;letter-spacing:6px}
@keyframes elySx{to{transform:translateX(-101%)}}@keyframes elyDx{to{transform:translateX(101%)}}@keyframes elyF{75%{opacity:1}100%{opacity:0;visibility:hidden}}
`);
// sipario d'ingresso, una volta per visita
let visto=false;try{visto=sessionStorage.getItem("elyzar_sipario");sessionStorage.setItem("elyzar_sipario","1")}catch{}
if(!visto){const s=document.createElement("div");s.id="elySip";s.className="notranslate";s.innerHTML="<i></i><i></i><b style=\"font-size:72px\">777<small style=\"font-size:24px\">ELYZAR</small></b>";document.body.appendChild(s);setTimeout(()=>s.remove(),2500)}
// croupier
let ultimo=0;
const croupier=t=>{$("elyCro")?.remove();const c=document.createElement("div");c.id="elyCro";c.className="notranslate";c.textContent=t;document.body.appendChild(c);setTimeout(()=>c.remove(),1800)};
// livelli VIP (solo estetici)
let giocate=0;try{giocate=+localStorage.getItem("elyzar_giocate")||0}catch{}
const LIV=[["♣ Bronzo",0],["♦ Argento",50],["♥ Oro",200],["♠ Diamante",600]];
const vip=document.createElement("div");vip.id="elyVip";
const disegna=()=>{const i=LIV.filter(l=>giocate>=l[1]).length-1,n=LIV[i+1];vip.innerHTML=`Club VIP · ${LIV[i][0]}<div><i style="width:${n?(giocate-LIV[i][1])/(n[1]-LIV[i][1])*100:100}%"></i></div>`};
disegna();lob?.querySelector(".lbScorri")?.after(vip);
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.matches(".lbArte,#gxList button")){croupier("Faites vos jeux");return}
 if(b.matches("#gxC button.go,#rv .car,#rv .sp")||/^(gira|spin|partenza|decolla|lancia|estrai)/i.test(b.textContent.trim())){
  if(Date.now()-ultimo<900)return;ultimo=Date.now();giocate++;try{localStorage.setItem("elyzar_giocate",giocate)}catch{}disegna();croupier("Rien ne va plus")}},true);
// polvere d'oro
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const c=document.createElement("canvas");c.id="elyOro";document.body.appendChild(c);const x=c.getContext("2d");
const P=Array.from({length:35},()=>({x:Math.random(),y:Math.random(),r:.5+Math.random()*1.8,v:.0003+Math.random()*.0007,f:Math.random()*7}));
let prima=0;
(function giro(t=0){requestAnimationFrame(giro);if(document.hidden||t-prima<50)return;prima=t;
 if(c.width!==innerWidth||c.height!==innerHeight){c.width=innerWidth;c.height=innerHeight}
 x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.y-=p.v;if(p.y<0)p.y=1;p.f+=.08;x.globalAlpha=.3+.6*Math.abs(Math.sin(p.f));x.fillStyle="#ffe9a0";x.beginPath();x.arc(p.x*c.width,p.y*c.height,p.r,0,7);x.fill()})})();
})();
