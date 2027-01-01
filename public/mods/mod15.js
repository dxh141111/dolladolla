/* ELYZAR mod15: Texas Hold'em */
(()=>{
const E=window.ely;if(!E||window.elyPoker)return;const{el,btn,vista}=E,$=i=>document.getElementById(i);
stile(`
#pkT{position:relative;max-width:390px;margin:auto;padding:12px 6px;border:12px solid #3b1c0d;border-radius:150px/110px;background:radial-gradient(#1b7a52,#0a3a27 60%,#062015);box-shadow:0 0 0 2px #d8b45a,inset 0 0 0 2px #d8b45a88,inset 0 0 50px #000a,0 20px 40px #000}
#pkB{display:flex;justify-content:space-around}.pkG{width:31%;font-size:11px;padding:5px 2px;border-radius:12px;border:2px solid transparent}.pkG.turno{border-color:#ffd75e;box-shadow:0 0 16px #ffd75e}.pkG.out{opacity:.35}.pkG b{display:block;font:700 13px Georgia;color:#f3d98c}
.pkC{display:inline-flex;flex-direction:column;justify-content:center;width:42px;height:60px;margin:2px;border-radius:7px;background:linear-gradient(160deg,#fff,#e9e2cc);color:#111;font:700 19px/1.1 Georgia;box-shadow:0 3px 8px #000a;animation:pkIn .35s}.pkC.r{color:#c0001f}.pkC.d{background:repeating-linear-gradient(45deg,#7a0a1e 0 5px,#a8152f 5px 10px);border:2px solid #f3d98c;box-sizing:border-box}
.pkC.v{outline:3px solid #ffd75e;transform:translateY(-4px)}@keyframes pkIn{from{opacity:0;transform:translateY(-24px) rotateY(90deg)}}
#pkM .pkC{width:52px;height:76px;font-size:23px}#pkM{min-height:82px;margin:14px 0 4px}#pkP{font:900 20px Georgia;color:#ffd75e}#pkI{min-height:44px;font:italic 15px Georgia;margin:6px}
`);
const V=vista("elyPk","Texas Hold'em");
V.c.innerHTML='<div id="pkT"><div id="pkB"></div><div id="pkM"></div><div id="pkP"></div><div id="pkI"></div><div id="pkH"></div><div id="pkY"></div></div><div id="pkA"></div><p style="color:#a99;font-size:12px">Blinds 10 / 20 · buy-in 1000 · you play against computer opponents</p>';
const NOMI=["High card","Pair","Two pair","Three of a kind","Straight","Flush","Full house","Four of a kind","Straight flush"];
const cinque=c=>{const v=c.map(k=>k%13+2).sort((a,b)=>b-a),conta={};v.forEach(a=>conta[a]=(conta[a]||0)+1);
 const g=Object.keys(conta).map(Number).sort((a,b)=>conta[b]-conta[a]||b-a),colore=c.every(k=>(k/13|0)===(c[0]/13|0));
 let scala=g.length===5&&(v[0]-v[4]===4?v[0]:v[0]===14&&v[1]===5?5:0);
 const n=conta[g[0]],cat=scala&&colore?8:n===4?7:n===3&&g.length===2?6:colore?5:scala?4:n===3?3:n===2&&g.length===3?2:n===2?1:0;
 const ord=scala?[scala]:g;let s=cat;for(let i=0;i<5;i++)s=s*15+(ord[i]||0);return s};
const migliore=c=>{if(c.length<5)return null;let top={s:-1};const scegli=(i,m)=>{if(m.length===5){const s=cinque(m);if(s>top.s)top={s,m};return}for(let j=i;j<c.length;j++)scegli(j+1,[...m,c[j]])};scegli(0,[]);top.nome=top.s>=8*15**5+14*15**4?"Royal flush":NOMI[top.s/15**5|0];return top};
const G=["You","Marco","Sofia","Viktor"].map(n=>({n,stack:0,carte:[],bet:0,tot:0}));const io=G[0];
let comuni=[],piatto=0,mazziere=0,giro=0,attesa=null,turno=null,inCorso=false,scopri=false,vincenti=[];
const carta=(k,coperta)=>{if(coperta)return'<span class="pkC d"></span>';const s=k/13|0,v=k%13+2;return`<span class="pkC ${s===1||s===2?"r":""} ${vincenti.includes(k)?"v":""}">${({11:"J",12:"Q",13:"K",14:"A"})[v]||v}<br>${"♠♥♦♣"[s]}</span>`};
const salva=()=>E.set("elyzar_poker",io.stack);
const disegna=()=>{
 $("pkB").innerHTML=G.slice(1).map((p,i)=>`<div class="pkG ${turno===p?"turno":""} ${p.fold?"out":""}"><b>${p.n}${mazziere===i+1?" Ⓓ":""}</b>💰 ${p.stack}<br>${p.carte.map(k=>carta(k,!scopri||p.fold)).join("")}<br>${p.detto||"&nbsp;"}</div>`).join("");
 $("pkM").innerHTML=comuni.map(k=>carta(k)).join("");$("pkP").textContent="POT "+piatto;
 $("pkH").innerHTML=io.carte.map(k=>carta(k)).join("");const m=io.carte.length&&migliore([...io.carte,...comuni]);
 $("pkY").innerHTML=`<b style="color:#f3d98c">You${mazziere===0?" Ⓓ":""} · 💰 ${io.stack}</b> ${m?"<br>"+m.nome:""}`;
 V.extra.textContent="⭐ "+window.punti;
};
const dici=t=>$("pkI").textContent=t;
const pausa=ms=>new Promise(r=>setTimeout(r,ms));
const metti=(p,q)=>{q=Math.min(q,p.stack);p.stack-=q;p.bet+=q;p.tot+=q;piatto+=q;if(p===io)salva()};
const forza=p=>{if(comuni.length){const m=migliore([...p.carte,...comuni]),c=m.s/15**5|0;return Math.min(1,[.15,.45,.68,.8,.86,.9,.95,.98,1][c])}
 const[a,b]=p.carte.map(k=>k%13+2).sort((x,y)=>y-x);return Math.min(1,(a+b)/40+(a===b?.35:0)+((p.carte[0]/13|0)===(p.carte[1]/13|0)?.08:0))};
function bot(p,cur,min){const f=forza(p)+(Math.random()-.5)*.25,serve=cur-p.bet,costo=serve/(p.stack+1);
 if(f>.78&&p.stack>serve+min)return{a:"raise",q:serve+Math.max(min,Math.round(piatto*(f>.9?1:.5)))};
 if(!serve)return{a:"call"};
 return f<.35+costo*.5&&Math.random()>.08?{a:"fold"}:{a:"call"}}
function chiedi(cur,min){return new Promise(ok=>{attesa=ok;const serve=Math.min(cur-io.bet,io.stack),su=io.stack>serve;
 const b=[btn("Fold",()=>ok({a:"fold"})),btn(serve?"Call "+serve:"Check",()=>ok({a:"call"}),"go")];
 if(su){const meta=serve+Math.max(min,Math.round(piatto/2)),tutto=serve+Math.max(min,piatto);[["½ Pot",meta],["Pot",tutto]].forEach(([t,q])=>{if(q<io.stack)b.push(btn("Raise "+t,()=>ok({a:"raise",q})))});b.push(btn("All-in "+io.stack,()=>ok({a:"raise",q:io.stack})))}
 $("pkA").replaceChildren(...b)}).then(r=>{$("pkA").replaceChildren();attesa=null;return r})}
async function puntate(da,cur,g){
 let min=20;G.forEach(p=>p.fatto=false);
 for(let i=da,fermi=0;fermi<4;i=(i+1)%4){
  const vivi=G.filter(p=>!p.fold);if(vivi.length<2)break;
  const liberi=vivi.filter(p=>p.stack>0);if(liberi.length<2&&liberi.every(p=>p.bet>=cur))break;
  const p=G[i];if(p.fold||!p.stack||(p.fatto&&p.bet>=cur)){fermi++;continue}fermi=0;
  turno=p;disegna();let m;
  if(p===io)m=await chiedi(cur,min);else{await pausa(650);m=bot(p,cur,min)}
  if(g!==giro)return false;p.fatto=true;const serve=cur-p.bet;
  if(m.a==="fold"){p.fold=true;p.detto="Fold"}
  else if(m.a==="call"){metti(p,serve);p.detto=!serve?"Check":p.stack?"Call":"All-in"}
  else{metti(p,m.q);if(p.bet>cur){const salto=p.bet-cur;cur=p.bet;if(salto>=min){min=salto;G.forEach(x=>x.fatto=x===p)}}p.detto=p.stack?"Raise "+p.bet:"All-in"}
  dici(p.n+": "+p.detto);
 }
 turno=null;G.forEach(p=>p.bet=0);disegna();return true}
async function mano(){
 if(inCorso)return;if(io.stack<20){if(!siedi())return}
 inCorso=true;const g=++giro;$("pkA").replaceChildren();
 const mazzo=[...Array(52).keys()];for(let i=51;i;i--){const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1);[mazzo[i],mazzo[j]]=[mazzo[j],mazzo[i]]}
 mazziere=(mazziere+1)%4;comuni=[];piatto=0;scopri=false;vincenti=[];
 G.forEach(p=>{if(p!==io&&p.stack<20)p.stack=1000;Object.assign(p,{carte:[mazzo.pop(),mazzo.pop()],bet:0,tot:0,fold:false,detto:""})});
 metti(G[(mazziere+1)%4],10);metti(G[(mazziere+2)%4],20);dici("New hand");disegna();
 let da=(mazziere+3)%4,cur=20;
 for(const n of [0,3,1,1]){
  if(G.filter(p=>!p.fold).length<2)break;
  if(n){await pausa(600);if(g!==giro)return;for(let i=0;i<n;i++)comuni.push(mazzo.pop());G.forEach(p=>{if(!p.fold&&p.stack)p.detto=""});da=(mazziere+1)%4;cur=0;disegna()}
  if(!await puntate(da,cur,g))return}
 const vivi=G.filter(p=>!p.fold);scopri=vivi.length>1;
 const val=new Map(vivi.map(p=>[p,scopri?migliore([...p.carte,...comuni]):{s:0}]));
 const livelli=[...new Set(vivi.map(p=>p.tot))].sort((a,b)=>a-b),vinto=new Map;let prima=0,dato=0,ultimi;
 livelli.forEach(l=>{const q=G.reduce((s,p)=>s+Math.min(p.tot,l)-Math.min(p.tot,prima),0),in_=vivi.filter(p=>p.tot>=l),top=Math.max(...in_.map(p=>val.get(p).s));ultimi=in_.filter(p=>val.get(p).s===top);
  ultimi.forEach((p,i)=>vinto.set(p,(vinto.get(p)||0)+Math.floor(q/ultimi.length)+(i?0:q%ultimi.length)));prima=l;dato+=q});
 if(piatto>dato)vinto.set(ultimi[0],vinto.get(ultimi[0])+piatto-dato);
 vinto.forEach((q,p)=>p.stack+=q);salva();
 const re=[...vinto.keys()].sort((a,b)=>val.get(b).s-val.get(a).s)[0];if(scopri)vincenti=val.get(re).m;
 dici([...vinto].map(([p,q])=>p.n+(p===io?" win ":" wins ")+q).join(" · ")+(scopri?" — "+val.get(re).nome:""));
 inCorso=false;disegna();if((vinto.get(io)||0)>io.tot)E.festa?.();
 $("pkA").replaceChildren(btn("Next hand",mano,"go"))}
function siedi(){const posta=Math.min(1000,Math.floor(window.punti));if(posta+io.stack<20){dici("Not enough credits");return false}
 window.punti=window.punti-posta;io.stack+=posta;salva();return true}
function alzati(){giro++;inCorso=false;turno=null;attesa=null;if(io.stack)window.punti=window.punti+io.stack;io.stack=0;salva()}
V.chiuso=alzati;
// credits left on the table if the page was closed
const resto=+E.get("elyzar_poker",0);if(resto>0){E.set("elyzar_poker",0);window.punti=window.punti+resto}
const apri=()=>{V.apri();G.forEach(p=>{p.carte=[];p.stack=p===io?0:1000;p.detto=""});comuni=[];piatto=0;dici("Take a seat");disegna();$("pkA").replaceChildren(btn("Sit down & deal",mano,"go"))};
const b=btn("",apri,"notranslate");b.style.background="linear-gradient(145deg,#0f5c3f,#04150f)";b.innerHTML="<i>🃏</i>Texas Hold'em";$("gxList")?.prepend(b);
const grande=btn("♠ TEXAS HOLD'EM POKER ♥",apri,"elyExtra notranslate");grande.style.cssText="padding:20px;font:900 18px Georgia;color:#f3d98c;border:2px solid #d8b45a;background:radial-gradient(#1b7a52,#062015)";$("lobby")?.querySelector(".lbScorri")?.after(grande);
window.elyPoker={apri,migliore,G,get piatto(){return piatto}};
})();
if(!document.querySelector('script[src^="/multiplayer/poker-online.js"]')){const s=document.createElement("script");s.async=false;s.src="/multiplayer/poker-online.js?v="+Date.now();s.onerror=()=>s.remove();document.body.appendChild(s)}
// copertine dei giochi
(()=>{
const F={"Corse TV":"horse-racing","Elyzar 777":"elyzar-777","Blackjack 21":"blackjack","Biliardo":"billiards","Gratta e vinci":"scratch-cards","Texas Hold'em":"texas-holdem","Coin Flip":"coin-flip","Dragon Tiger":"dragon-tiger","Mines":"mines","Tower":"tower","Keno":"keno","Mystery Boxes":"mystery-box","Hi-Lo":"hi-lo","Plinko":"plinko","Penalty":"penalty","Baccarat":"baccarat","Color Game":"color-game"};
stile(`.lbArte.cop,#gxList button.cop{background-size:cover!important;background-position:center!important;font-size:0!important;aspect-ratio:1/1!important;padding:0!important}.cop i,.cop:before{display:none!important}`);
const metti=(e,f)=>{if(!f||e.classList.contains("cop"))return;e.classList.add("cop");e.style.setProperty("background-image",`url("/covers/${f}.jpg")`,"important")};
const applica=()=>{
 document.querySelectorAll("#lbRighe .lbArte").forEach(b=>metti(b,F[b.getAttribute("aria-label")]));
 document.querySelectorAll("#gxList button").forEach(b=>{const t=[...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join("").trim();metti(b,F[t])});
};
const r=document.getElementById("lbRighe");if(r)new MutationObserver(applica).observe(r,{childList:true,subtree:true});applica();
document.querySelectorAll("#lobby .lbScorri h3").forEach(h=>{if(h.textContent==="Plinko")h.closest(".lbBan").firstElementChild.style.backgroundImage='url("/covers/plinko.jpg")'});
})();