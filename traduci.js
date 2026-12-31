// Traduttore unico: glossario scritto a mano (EN, AL) + servizio gratuito di Google senza widget.
(()=>{
const sel=document.getElementById("language");
if(!sel)return;
// il vecchio widget lasciava un cookie: va cancellato
for(const d of ["",";domain="+location.hostname,";domain=."+location.hostname])document.cookie="googtrans=;max-age=0;path=/"+d;
sel.addEventListener("change",()=>location.reload());
let l="en";try{l=localStorage.getItem("elyzar_language")||"en"}catch{}
sel.value=l;
if(l==="it")return;
const G={
"Cerca un gioco":["Search for a game","Kërko një lojë"],
"🏠 Lobby":["🏠 Lobby","🏠 Lobi"],
"🔥 Popolari":["🔥 Popular","🔥 Popullore"],
"🍒 Slot":["🍒 Slots","🍒 Slot"],
"♠ Tavoli":["♠ Tables","♠ Tavolina"],
"🎱 Sfide":["🎱 Challenges","🎱 Sfida"],
"Vedi tutto":["See all","Shiko të gjitha"],
"Risultati":["Results","Rezultatet"],
"Corsa cavalli":["Horse racing","Gara me kuaj"],
"Biliardo":["Pool","Bilardo"],
"Tamburo":["Drum","Daullja"],
"Gratta e Ruota":["Scratch & Wheel","Gërvisht dhe Rrotullo"],
"Casinò":["Casino","Kazino"],
"Storico":["History","Historiku"],
"Wallet":["Wallet","Portofoli"],
"Menu":["Menu","Menuja"],
"← Torna alla lobby":["← Back to lobby","← Kthehu në lobi"],
"🔞 18+ · Gioca con responsabilità":["🔞 18+ · Play responsibly","🔞 18+ · Luaj me përgjegjësi"],
"Termini e condizioni":["Terms and conditions","Kushtet dhe afatet"],
"Gioco responsabile":["Responsible gaming","Lojë e përgjegjshme"],
"Contatti":["Contact","Kontakt"],
"Chiudi":["Close","Mbyll"],
"Puntata":["Bet","Basti"],
"Gira":["Spin","Rrotullo"],
"Gioca":["Play","Luaj"],
"Carta":["Hit","Letër"],
"Stai":["Stand","Qëndro"],
"Hai vinto":["You won","Fituat"],
"Hai perso":["You lost","Humbët"],
"Pareggio":["Draw","Barazim"],
"Vedi tutti":["See all","Shiko të gjitha"],
"⭐ Novità":["⭐ New","⭐ Të reja"],
"Corse":["Races","Garat"],
"Corse TV":["TV Races","Garat TV"],
"Bonus":["Bonus","Bonus"],
"Gratta e vinci":["Scratch cards","Gërvisht dhe fito"],
"Ruota":["Wheel","Rrota"],
"Preferiti":["Favourites","Të preferuarat"],
"♡ Preferiti":["♡ Favourites","♡ Të preferuarat"],
"PIÙ ALTA":["HIGHER","MË E LARTË"],
"INCASSA":["CASH OUT","TËRHIQ"],
"LANCIA":["DROP","LËSHO"],
"ESTRAI":["DRAW","HIDH"],
"SCALA":["CLIMB","NGJITU"],
"Punti demo, senza valore.":["Demo points, no value.","Pikë demo, pa vlerë."]
};
const col=l==="en"?0:l==="sq"?1:-1;
const noto=s=>col<0?null:(Object.prototype.hasOwnProperty.call(G,s)?G[s][col]:null);
window.ELYZAR_T=noto;
const codice={he:"iw",zh:"zh-CN"}[l]||l;
let memo={};try{memo=JSON.parse(localStorage.getItem("elyzar_tr_"+l))||{}}catch{}
let t;const salva=()=>{clearTimeout(t);t=setTimeout(()=>{try{localStorage.setItem("elyzar_tr_"+l,JSON.stringify(memo))}catch{}},800)};
const attese={},fatti=new WeakMap();
const salta="script,style,select,textarea,canvas,.notranslate:not(#tv):not(#s7):not(#air):not(#extra):not(#gameView):not(#mDlg):not(dialog),#welcomeName,#balance,#mSaldo,.cards,.brand,#sal,[data-i18n]";
function chiedi(s){
 if(noto(s))return Promise.resolve(noto(s));
 if(memo[s])return Promise.resolve(memo[s]);
 return attese[s]||(attese[s]=fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=it&tl="+codice+"&dt=t&q="+encodeURIComponent(s))
  .then(r=>r.json()).then(j=>{salva();return memo[s]=j[0].map(v=>v[0]).join("")}).finally(()=>delete attese[s]));
}
function testo(n){
 const o=n.nodeValue,s=o.trim();
 if(!/\p{L}{2}/u.test(s)||fatti.get(n)===o||!n.parentElement||n.parentElement.closest(salta))return;
 fatti.set(n,o);
 const metti=x=>{if(n.nodeValue!==o)return;const v=o.replace(s,()=>x);fatti.set(n,v);n.nodeValue=v};
 const subito=noto(s)||memo[s];
 if(subito)metti(subito);else chiedi(s).then(metti).catch(()=>fatti.delete(n));
}
function passa(r){
 if(r.nodeType===3)return testo(r);
 if(r.nodeType!==1)return;
 const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))testo(n);
 [r,...r.querySelectorAll("[placeholder]")].forEach(e=>{
  const p=e.getAttribute?.("placeholder");
  if(!p||e.hasAttribute("data-i18n-placeholder")||e.dataset.tr===p)return;
  chiedi(p).then(x=>{e.dataset.tr=x;e.placeholder=x}).catch(()=>{});
 });
}
new MutationObserver(m=>m.forEach(r=>r.type==="characterData"?testo(r.target):r.addedNodes.forEach(passa)))
 .observe(document.body,{childList:true,subtree:true,characterData:true});
passa(document.body);
})();