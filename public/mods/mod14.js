/* ELYZAR mod14: saldo unico, ultime 50 giocate, codice, amici nel menu, Plinko */
(()=>{
const E=window.ely;if(!E||E.m14)return;E.m14=1;const{el,btn,vista}=E,$=i=>document.getElementById(i),q=s=>document.querySelector(s);
stile(`
#lbCerca{padding-right:46px!important;background:#151a25 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ctext y='19' font-size='18'%3E%F0%9F%94%8D%3C/text%3E%3C/svg%3E") no-repeat right 14px center!important}
#elyGem{order:-2;font-size:22px;padding:8px 11px;border-radius:13px;border:1px solid #6fd8ff;background:radial-gradient(#12405e,#07131f);box-shadow:0 0 14px #38bdf888;margin-left:6px}
.elyG{max-width:360px;margin:20px auto;padding:26px 18px;border-radius:26px;border:2px solid #6fd8ff;background:radial-gradient(ellipse at top,#16496b,#07101c 70%);box-shadow:0 0 40px #38bdf866}
.elyG b{display:block;font-size:70px;filter:drop-shadow(0 0 18px #7de3ff)}.elyG input{width:100%;box-sizing:border-box;text-align:center;text-transform:uppercase;letter-spacing:2px;margin:12px 0}
#elyUlt,.elyH{text-align:left}.elyH{display:flex;justify-content:space-between;gap:8px;padding:10px 12px;margin:6px 0;border-radius:12px;border:1px solid #d8b45a44;background:#120c0e;color:#fff;font-size:13px}.elyH small{display:block;color:#99a}.elyH strong{white-space:nowrap;color:#ff6b81}.elyH strong.v{color:#34d399}
body.elyCoperto #elyOro{display:none}
`);
const leggi=()=>{try{return JSON.parse(localStorage.getItem("elyzar_storia"))||[]}catch{return[]}};
const salva=l=>E.set("elyzar_storia",JSON.stringify(l.slice(0,50)));
const titolo=()=>{const v=[...document.querySelectorAll(".elyV")].find(e=>e.style.display==="block");if(v)return v.querySelector("header span").textContent;
 if($("gx")?.style.display==="block")return $("gxT").textContent;
 const m=q("#dashboard>.mostra:not(#lbBack)");return{rv:"Pistola",tv:"Horse Race",extra:"Scratch / Wheel",air:"Elyzar Air",gameView:"Table game"}[m?.id]||"Elyzar"};
// ogni movimento di crediti passa da qui
const scrivi=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){
 if(k!=="elyzar_demo"||this!==localStorage)return scrivi.call(this,k,v);
 const prima=window.punti;scrivi.call(this,k,v);const d=Math.round(+v-prima);if(!d)return;
 const l=leggi(),n=titolo(),u=l[0];
 if(d>0&&u&&u.g===n&&u.p&&Date.now()-u.t<90000){u.v+=d;u.s=+v}else l.unshift({t:Date.now(),g:n,p:d<0?-d:0,v:d>0?d:0,s:+v});
 salva(l);disegna()};
const riga=r=>{const netto=r.v-r.p,e=el("div","elyH notranslate"),a=el("div"),quando=new Date(r.t);
 a.append(el("span","",r.g),el("small","",quando.toLocaleDateString("en",{weekday:"short",day:"2-digit",month:"short",year:"numeric"})+" · "+quando.toLocaleTimeString("it")),el("small","",`Bet ${r.p} · Won ${r.v} · Balance ${Math.floor(r.s)}`));
 e.append(a,el("strong",netto>0?"v":"",(netto>0?"+":"")+netto));return e};
const H=vista("elyAtt","Activity");
const box=el("div","notranslate");box.id="elyUlt";
const tutte=()=>{const l=leggi();H.c.replaceChildren(el("p","","The last 50 plays are saved on this device. Older ones are deleted automatically."),...l.map(riga));if(!l.length)H.c.append(el("p","","No plays yet."));H.apri()};
function disegna(){box.replaceChildren(el("h3","","🕘 Last plays"),...leggi().slice(0,3).map(riga),btn("See all activity",tutte,"elyExtra"))}
disegna();$("lobby")?.append(box);
const vecchio=$("historyList")?.closest(".panel");if(vecchio){vecchio.style.display="none";const t=vecchio.previousElementSibling;if(t?.classList.contains("section-title"))t.style.display="none"}
// saldo nel portafoglio: crediti di gioco; ai tavoli del server, il saldo del server
const mostraSaldo=()=>{const s=$("lbSaldo");if(!s)return;const tavolo=$("gameView")?.classList.contains("mostra");const t="💰 "+(tavolo?$("balance").textContent:Math.floor(window.punti).toLocaleString("en"));if(s.textContent!==t)s.textContent=t};
setInterval(()=>{if(document.hidden)return;mostraSaldo();document.body.classList.toggle("elyCoperto",$("gx")?.style.display==="block"||[...document.querySelectorAll(".elyV")].some(e=>e.style.display==="block"))},400);
// 💎 codice regalo
const G=vista("elyCod","Diamond Club");
G.c.innerHTML='<div class="elyG"><b>💎</b><p>Enter your gift code</p><input id="codT" maxlength="30" autocomplete="off" placeholder="CODE"><div id="codB"></div><p id="codM" role="status"></p></div>';
$("codB").append(btn("REDEEM",()=>{const c=$("codT").value.trim().toUpperCase(),m=$("codM");
 if(c!=="BROTHERS4LIFE"){m.textContent="Invalid code";return}
 if(E.get("elyzar_codice")){m.textContent="Code already used on this device";return}
 E.set("elyzar_codice","1");window.punti=window.punti+10000;m.textContent="+10,000 credits";E.festa?.()},"go"));
const gem=btn("💎",()=>{if(!q("#dashboard:not(.hidden)"))return;G.apri()},"notranslate");gem.id="elyGem";$("mBtn")?.after(gem);
// amici nel menu
const voce=[...document.querySelectorAll("button.elyExtra")].find(b=>b.textContent.includes("👥"));
if(voce){voce.style.display="none";$("mBtn")?.addEventListener("click",()=>setTimeout(()=>{const d=$("mDlg");if(d&&!d.querySelector(".elyAm"))d.append(btn("👥 Friends & chat",()=>{d.close?.();voce.click()},"elyAm elyExtra notranslate"))},50))}
// seconda slide: Plinko
const s=q("#lobby .lbScorri"),vec=s?.children[1];
if(vec&&window.elyArte){const a=el("div","lbBan notranslate",'<div></div><div><h3>Plinko</h3><p>Drop the ball</p></div>');a.firstChild.style.cssText="background:center/cover;height:100%";a.firstChild.style.backgroundImage=elyArte("Plinko");a.onclick=()=>[...document.querySelectorAll("#gxList button")].find(b=>b.textContent==="Plinko")?.click();vec.replaceWith(a)}
})();
// moduli successivi, se la pagina si ferma al 14
if(!document.querySelector('script[src^="/mods/mod15.js"]')){const s=document.createElement("script");s.async=false;s.src="/mods/mod15.js?v="+Date.now();s.onerror=()=>s.remove();document.body.appendChild(s)}
