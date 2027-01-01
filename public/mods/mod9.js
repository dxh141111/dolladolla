/* ELYZAR mod9: settings, theme, wallet, banner, daily scratch */
(()=>{
const $=i=>document.getElementById(i);if(window.ely)return;
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const get=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
stile(`
.elyV{position:fixed;inset:0;z-index:75;overflow:auto;padding:14px 14px 50px;text-align:center;color:#fff;background:radial-gradient(ellipse at 50% 0,#33101a,#08070a 65%);display:none}
.elyV header{display:flex;align-items:center;justify-content:space-between;font:700 20px Georgia,serif;color:#e9cd85;margin-bottom:14px}
.elyV button,.elyV input{border:1px solid #d8b45a88;border-radius:12px;background:#16100f;color:#fff;padding:12px 16px;margin:4px;font-weight:700;font-size:15px}
.elyV button.go{background:linear-gradient(#f3d98c,#a8761f);color:#1a0d05;border-color:#fff3c0}.elyV button.on{box-shadow:0 0 14px #f3d98c;border-color:#f3d98c}.elyV button:disabled{opacity:.4}
.elyR{display:flex;justify-content:space-between;align-items:center;padding:12px 4px;border-bottom:1px solid #d8b45a33}
#gx button,#dashboard #rv button,#dashboard #extra button{font-family:Georgia,serif;letter-spacing:.5px}
#gx button.go{background:linear-gradient(#5e1023,#2c060f)!important;color:#f3d98c!important}
html.chiaro{filter:invert(1) hue-rotate(180deg);background:#000}
html.chiaro :is(img,canvas,video,.art){filter:invert(1) hue-rotate(180deg)}
`);
const vista=(id,titolo)=>{const v=el("div","elyV notranslate");v.id=id;const h=el("header","",`<button type="button">←</button><span>${titolo}</span><b></b>`);v.append(h);const c=el("div");v.append(c);document.body.append(v);
 const o={v,c,extra:h.lastChild,chiuso:()=>{},apri:()=>v.style.display="block"};h.firstChild.onclick=()=>{v.style.display="none";o.chiuso()};return o};
const btn=(t,f,c="")=>{const b=el("button",c,t);b.type="button";b.onclick=f;return b};
const punti=d=>{const p=(+get("elyzar_demo",1000)||1000)+(d||0);if(d)set("elyzar_demo",p);return p};
window.ely={el,btn,vista,punti,get,set,festa:window.ely_festa};
// settings
const S=vista("elySet","Settings");
const riga=(t,n)=>{const r=el("div","elyR");r.append(el("span","",t),n);S.c.append(r)};
const lingua=$("language");
if(lingua){const suono=lingua.previousElementSibling;riga("Language",lingua);if(suono?.tagName==="BUTTON")riga("App sounds",suono)}
const interr=(t,k,def,f)=>{let on=get(k,def)==="1";const b=btn("",()=>{on=!on;set(k,on?"1":"0");fa()});const fa=()=>{b.textContent=on?"On":"Off";f(on)};fa();riga(t,b)};
interr("Light theme","elyzar_chiaro","0",v=>document.documentElement.classList.toggle("chiaro",v));
interr("Gold particles","elyzar_oro","1",v=>{const c=$("elyOro");if(c)c.style.display=v?"":"none"});
$("mBtn")?.addEventListener("click",()=>setTimeout(()=>{const d=$("mDlg");if(!d||d.querySelector(".elyImp"))return;d.append(btn("⚙️ Settings",()=>{d.close?.();S.apri()},"elyImp elyExtra notranslate"))},50));
// wallet 💰
const soldi=()=>{const s=$("lbSaldo");if(s&&s.textContent.includes("👛"))s.textContent=s.textContent.replace("👛","💰")};
if($("lbSaldo"))new MutationObserver(soldi).observe($("lbSaldo"),{childList:true});soldi();
// daily scratch
const B=vista("elyBonus","Daily Bonus");
const carta=el("div","",'<div style="position:relative;max-width:340px;margin:auto;border:3px solid #e9cd85;border-radius:20px;overflow:hidden;box-shadow:0 0 40px #e9cd8566"><div id="scP" style="position:absolute;inset:0;display:grid;place-items:center;font:900 44px Georgia,serif;color:#f3d98c;background:radial-gradient(#5e1023,#15040a)"></div><canvas id="scC" width="340" height="230" style="display:block;width:100%;touch-action:none;position:relative"></canvas></div><p id="scM" style="font:italic 18px Georgia">Scratch with your finger</p>');
B.c.append(carta);const cv=$("scC"),x=cv.getContext("2d");let premio,finita,giu,ultimo,tratti;
const prepara=()=>{
 const prossimo=+get("elyzar_bonus",0)+864e5,attesa=prossimo-Date.now();
 x.globalCompositeOperation="source-over";const g=x.createLinearGradient(0,0,340,230);["#8a5a12","#f8e3a0","#b8862a","#fff3c4","#8a5a12"].forEach((c,i)=>g.addColorStop(i/4,c));x.fillStyle=g;x.fillRect(0,0,340,230);
 x.textAlign="center";x.font="italic 900 58px Georgia,serif";x.fillStyle="#3a0814";x.shadowColor="#fff";x.shadowBlur=10;x.fillText("Elyzar",170,128);x.shadowBlur=0;x.font="700 13px Georgia";x.fillText("♠ ♥  SCRATCH & WIN  ♦ ♣",170,168);
 for(let i=0;i<60;i++){x.fillStyle="#fffa";x.fillText("✦",Math.random()*340,Math.random()*230)}
 finita=attesa>0;tratti=0;$("scP").textContent="";
 if(finita)$("scM").textContent="Next card in "+Math.floor(attesa/36e5)+"h "+Math.ceil(attesa%36e5/6e4)+"m";
 else{premio=null;$("scM").textContent="Touch the card to reveal"}
};
const punto=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*340/r.width,(e.clientY-r.top)*230/r.height]};
let chiesto=false;
cv.onpointerdown=async e=>{if(finita||chiesto)return;if(premio===null){chiesto=true;try{premio=(await api("/api/bonus",{method:"POST"})).prize;$("scM").textContent="Scratch with your finger";$("scP").textContent=premio?"💰 "+premio:"No win"}catch(err){$("scM").textContent=err.message}chiesto=false;return}giu=true;ultimo=punto(e);cv.setPointerCapture(e.pointerId);$("scP").textContent=premio?"💰 "+premio:"No win"};
cv.onpointerup=cv.onpointercancel=()=>giu=false;
cv.onpointermove=e=>{if(!giu||finita)return;const p=punto(e);x.globalCompositeOperation="destination-out";x.lineWidth=34;x.lineCap="round";x.beginPath();x.moveTo(...ultimo);x.lineTo(...p);x.stroke();ultimo=p;
 if(++tratti%8)return;const d=x.getImageData(0,0,340,230).data;let v=0,n=0;for(let i=3;i<d.length;i+=64){n++;if(!d[i])v++}
 if(v/n>.5){finita=true;x.clearRect(0,0,340,230);set("elyzar_bonus",Date.now());if(premio){punti(premio);ely.festa?.()}$("scM").textContent=premio?"You won "+premio+" demo points!":"Not this time. Come back tomorrow."}};
const nav=document.querySelectorAll("#lbNav button");
const prendi=(i,f)=>nav[i]?.addEventListener("click",e=>{e.stopImmediatePropagation();f()},true);
prendi(3,()=>{if(premio===null||premio===undefined||finita)prepara();B.apri()});
// banner: Air slide + autoplay
const scorri=$("lobby")?.querySelector(".lbScorri");
if(scorri){const a=el("div","lbBan notranslate",'<div style="background:linear-gradient(#0b1030,#e0673a);display:grid;place-items:center;font-size:46px">✈️</div><div><h3>Elyzar Air</h3><p>Tap to fly</p></div>');a.onclick=()=>ely.air?.();scorri.append(a);
 let i=0;setInterval(()=>{if(document.hidden||!scorri.offsetParent)return;i=(i+1)%scorri.children.length;scorri.scrollTo({left:scorri.children[i].offsetLeft-scorri.children[0].offsetLeft,behavior:"smooth"})},5000)}
})();
