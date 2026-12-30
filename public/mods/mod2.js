/* Layout lobby: banner, ricerca, categorie, righe di giochi, barra in basso */
(()=>{
const dash=document.getElementById("dashboard");
if(!dash||document.getElementById("lobby"))return;
const $q=(s,r=document)=>r.querySelector(s);
// id, nome, icona, colore, categorie, apertura
const G=[
 ["s7","Elyzar 777","7️⃣","#8d0f1e","pop slot",()=>"#s7"],
 ["air","Elyzar Air","✈️","#1b2a6b","pop",()=>"#air"],
 ["roulette","Roulette","🎡","#0b6b3a","pop tavoli",()=>(openGame("roulette"),"#gameView")],
 ["blackjack","Blackjack 21","🃏","#12503a","pop tavoli",()=>(openGame("blackjack"),"#gameView")],
 ["tv","Corse TV","🏇","#6b4321","new live",()=>"#tv"],
 ["gratta","Gratta e vinci","🎟️","#7a5a12","new slot",()=>extra("gratta")],
 ["ruota","Ruota","🎯","#5b145f","new",()=>extra("ruota")],
 ["biliardo","Biliardo","🎱","#14532d","new tavoli",()=>extra("biliardo")]
];
const extra=n=>{$q('#extra [data-x="'+n+'"]').click();return "#extra"};
let fav=[];try{fav=JSON.parse(localStorage.getItem("elyzar_preferiti"))||[]}catch{}
let cat="lobby";

stile(`
body.lb{padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))}
body.lb .top .brand{display:flex!important;align-items:center;gap:10px}body.lb .top .brand::after{content:"ELYZAR";color:#f5f1e8;font-weight:900;font-size:20px}
body.lb #mBtn,body.lb #apiStatus,body:not(.lb) #lbNav,body:not(.lb) #lbSaldo{display:none!important}
#lbSaldo{margin-left:auto;padding:10px 14px;border-radius:14px;border:1px solid #c5a65e;background:#111;color:#ffd76a;font-weight:bold}
#dashboard>*:not(.mostra){display:none!important}
#lbBack{width:100%;padding:12px;margin:6px 0;border-radius:12px;border:1px solid #302719;background:#111;color:#ffd76a;font-weight:bold}
.lbScorri{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x proximity}
.lbBan{flex:0 0 88%;scroll-snap-align:start;display:grid;grid-template-columns:42% 1fr;height:150px;overflow:hidden;border-radius:18px;border:1px solid #302719;background:#111;color:#f5f1e8}
.lbBan>*:first-child{width:100%;height:150px;object-fit:cover;display:grid;place-items:center;font-size:56px}
.lbBan div:last-child{padding:14px;align-self:center}.lbBan h3{margin:8px 0 4px}.lbBan p{margin:0;color:#aaa397;font-size:14px}
.lbBan small{background:#e9bd55;color:#111;padding:4px 8px;border-radius:7px;font-weight:bold}
#lbCerca{width:100%;box-sizing:border-box;margin:16px 0;padding:16px;border-radius:14px;border:1px solid #302719;background:#111;color:#f5f1e8;font-size:16px}
#lbTab{padding:6px;border-radius:16px;border:1px solid #302719;background:#111;gap:4px}
#lbTab button{flex:none;padding:12px 16px;border:0;border-radius:12px;background:none;color:#aaa397;font-weight:bold}
#lbTab button.on{background:#e0102b;color:#fff}
.lbTit{display:flex;justify-content:space-between;align-items:center;margin:22px 0 10px}.lbTit h2{margin:0;font-size:22px}
.lbTit button{padding:10px 14px;border:0;border-radius:12px;background:#111;color:#ffd76a;font-weight:bold}
.lbCard{flex:0 0 42%;max-width:190px;position:relative;scroll-snap-align:start}
.lbGriglia{display:grid;grid-template-columns:1fr 1fr;gap:12px}.lbGriglia .lbCard{max-width:none}
.lbArte{width:100%;aspect-ratio:4/3;border-radius:16px;border:1px solid #c5a65e;font-size:54px}
.lbCuore{position:absolute;top:8px;right:8px;width:38px;height:38px;border:0;border-radius:50%;background:#0009;color:#fff;font-size:20px}
.lbCard b{display:block;margin-top:8px;color:#f5f1e8}.lbCard span{color:#aaa397;font-size:13px}
#lbNav{position:fixed;left:0;right:0;bottom:0;z-index:50;display:grid;grid-template-columns:repeat(5,1fr);padding:8px 0 calc(8px + env(safe-area-inset-bottom,0px));background:#0b0b0b;border-top:1px solid #302719}
#lbNav button{border:0;background:none;color:#aaa397;font-size:11px}
#lbNav i{display:block;font-style:normal;font-size:22px;margin-bottom:2px}
#lbNav button.on{color:#ffd76a}#lbNav button.on i{background:#e0102b44;border-radius:20px;margin-inline:10px}
`);

const lobby=document.createElement("div");lobby.id="lobby";
lobby.innerHTML=`<div class="lbScorri">
<div class="lbBan"><img src="/elyzar-banner.jpg" alt=""><div><small>UN SOLO WALLET</small><h3>Elyzar Casino</h3><p>Tutti i giochi in un unico posto.</p></div></div>
<div class="lbBan"><div style="background:#8d0f1e">7️⃣</div><div><small>CREDITI DEMO</small><h3>Elyzar 777</h3><p>Cinque rulli e giri gratis.</p></div></div></div>
<input id="lbCerca" type="search" placeholder="Cerca un gioco" aria-label="Cerca un gioco">
<div id="lbTab" class="lbScorri"></div><div id="lbRighe"></div>`;
dash.prepend(lobby);
const back=document.createElement("button");back.id="lbBack";back.type="button";back.textContent="← Torna alla lobby";dash.prepend(back);
const storico=[$q("#historyList")?.closest("#dashboard>*"),$q("#refreshHistory")?.closest("#dashboard>*")];

const inMano=()=>blackjackSession||blackjackBusy;
function vista(...els){[...dash.children].forEach(e=>e.classList.toggle("mostra",els.includes(e)))}
function home(c="lobby"){
 if(inMano())return setMessage("gameMessage","Termina la mano prima di uscire.",true);
 if(currentGame)closeGame();
 cat=c;vista(lobby,...storico);righe();scrollTo(0,0);
 nav(c==="live"?1:c==="new"?3:2);
}
function apri(g){
 const el=$q(g[5]());vista(back,el);scrollTo(0,0);
}
function carta(g){
 const d=document.createElement("div");d.className="lbCard";
 d.innerHTML=`<button type="button" class="lbArte" style="background:linear-gradient(145deg,${g[3]},#080808)" aria-label="${g[1]}">${g[2]}</button><button type="button" class="lbCuore" aria-label="Preferito">${fav.includes(g[0])?"❤️":"♡"}</button><b>${g[1]}</b><span>Elyzar</span>`;
 $q(".lbArte",d).onclick=()=>apri(g);
 $q(".lbCuore",d).onclick=()=>{fav=fav.includes(g[0])?fav.filter(i=>i!==g[0]):[...fav,g[0]];try{localStorage.setItem("elyzar_preferiti",JSON.stringify(fav))}catch{}righe()};
 return d;
}
const TAB=[["lobby","🏠 Lobby"],["new","⭐ Novità"],["pop","🔥 Popolari"],["slot","🍒 Slot"],["tavoli","♠ Tavoli"],["fav","♡ Preferiti"]];
function righe(){
 const tab=$q("#lbTab"),box=$q("#lbRighe"),cerca=$q("#lbCerca").value.trim().toLowerCase();
 tab.innerHTML="";box.innerHTML="";
 TAB.forEach(([k,t])=>{const b=document.createElement("button");b.type="button";b.textContent=t;if(k===cat)b.className="on";b.onclick=()=>{cat=k;righe()};tab.appendChild(b)});
 const riga=(titolo,lista,classe,tutti)=>{
  const h=document.createElement("div");h.className="lbTit";h.innerHTML=`<h2>${titolo}</h2>`;
  if(tutti){const b=document.createElement("button");b.type="button";b.textContent="Vedi tutti";b.onclick=()=>{cat=tutti;righe()};h.appendChild(b)}
  const r=document.createElement("div");r.className=classe;lista.forEach(g=>r.appendChild(carta(g)));
  if(!lista.length)r.textContent="Nessun gioco.";
  box.append(h,r);
 };
 const con=k=>G.filter(g=>g[4].includes(k));
 if(cerca)riga("Risultati",G.filter(g=>g[1].toLowerCase().includes(cerca)),"lbGriglia");
 else if(cat==="lobby"){riga("🔥 Popolari",con("pop"),"lbScorri","pop");riga("⭐ Novità",con("new"),"lbScorri","new")}
 else riga(TAB.find(t=>t[0]===cat)?.[1]||"📡 Live",cat==="fav"?G.filter(g=>fav.includes(g[0])):con(cat),"lbGriglia");
}

const barra=document.createElement("nav");barra.id="lbNav";document.body.appendChild(barra);
[["🏇","Corse",()=>!inMano()&&(apri(G[4]),nav(0))],["📡","Live",()=>home("live")],["🎲","Casino",()=>home()],["🎁","Bonus",()=>home("new")],["☰","Menu",()=>$q("#mBtn").click()]].forEach(([i,t,f])=>{
 const b=document.createElement("button");b.type="button";b.innerHTML=`<i>${i}</i>${t}`;b.onclick=f;barra.appendChild(b)});
function nav(n){[...barra.children].forEach((b,i)=>b.classList.toggle("on",i===n))}

const top_=$q("header.top"),saldo=document.createElement("button");saldo.type="button";saldo.id="lbSaldo";top_.appendChild(saldo);
const segna=()=>saldo.textContent="👛 "+document.getElementById("balance").textContent;
new MutationObserver(segna).observe(document.getElementById("balance"),{childList:true,characterData:true,subtree:true});segna();
saldo.onclick=()=>{$q("#mBtn").click();$q('#mDlg [data-v="wallet"]')?.click()};

$q("#lbCerca").oninput=righe;
back.onclick=()=>home();
$q("#backGames").addEventListener("click",()=>home());
let dentro=false;
function stato(){
 const ora=!dash.classList.contains("hidden");document.body.classList.toggle("lb",ora);
 if(ora&&!dentro){dentro=true;home()}else if(!ora)dentro=false;
}
new MutationObserver(stato).observe(dash,{attributes:true,attributeFilter:["class"]});stato();
})();