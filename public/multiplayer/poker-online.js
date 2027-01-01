/* ELYZAR mod16: poker online */
(()=>{
const E=window.ely;if(!E||window.elyOnline)return;window.elyOnline=1;const{el,btn,vista}=E,$=i=>document.getElementById(i);
stile(`
#onT{display:none;max-width:390px;margin:auto;padding:12px 6px;border:10px solid #3b1c0d;border-radius:46px;background:radial-gradient(#1b7a52,#062015 80%);box-shadow:0 0 0 2px #d8b45a,0 18px 40px #000}
#onP{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}.onG{font-size:11px;border:2px solid transparent;border-radius:12px;padding:4px 0}.onG.t{border-color:#ffd75e;box-shadow:0 0 14px #ffd75e}.onG.o{opacity:.4}.onG b{display:block;font:700 13px Georgia;color:#f3d98c}.onG.io{background:#0006}
#onT .pkC{width:38px;height:54px;font-size:17px;margin:1px}#onB{min-height:60px;margin:12px 0 4px}#onK{font:900 30px monospace;letter-spacing:6px;color:#ffd75e}
`);
const V=vista("elyOn","Poker online");
V.c.innerHTML='<div id="onL"><p>Play Hold\'em with your friends (2–6).</p><div id="onC"></div><p><input id="onI" maxlength="6" placeholder="ROOM CODE" style="text-align:center;text-transform:uppercase"></p><div id="onJ"></div></div><div id="onT"><div id="onK"></div><div id="onP"></div><div id="onB"></div><div id="onM" style="font:900 19px Georgia;color:#ffd75e"></div><p id="onS"></p></div><div id="onA"></div><p id="onE" role="alert" style="color:#ff8095"></p><p style="color:#a99;font-size:12px">Table chips are virtual and stay at the table. Blinds 10 / 20 · 45 s per turn.</p>';
let code="",timer,versione=0,ultima="",occupato=false;
const carta=k=>{if(k<0)return'<span class="pkC d"></span>';const s=k/13|0,v=k%13+2;return`<span class="pkC ${s===1||s===2?"r":""}">${({11:"J",12:"Q",13:"K",14:"A"})[v]||v}<br>${"♠♥♦♣"[s]}</span>`};
const chiama=(path,body)=>api("/api/poker"+path,body===undefined?{}:{method:"POST",body:JSON.stringify(body)});
const errore=e=>$("onE").textContent=e.message;
function mostra(d){
 code=d.code;E.set("elyzar_stanza",code);$("onL").style.display="none";$("onT").style.display="block";
 const chiave=JSON.stringify({...d,seconds:0});
 $("onS").textContent=d.playing?(d.players.find(p=>p.turn)?.n||"")+" · "+d.seconds+"s":d.msg||"Share the code with your friends";
 if(chiave===ultima)return;ultima=chiave;
 $("onK").textContent=d.code;$("onM").textContent="POT "+d.pot;$("onB").innerHTML=d.board.map(carta).join("");
 $("onP").replaceChildren(...d.players.map(p=>{const e=el("div","onG"+(p.turn?" t":"")+(p.fold||p.left?" o":"")+(p.me?" io":"")),n=el("b");n.textContent=p.n+(p.dealer?" Ⓓ":"");e.append(n);e.insertAdjacentHTML("beforeend",`💰 ${p.stack}<br>${p.cards.map(carta).join("")}<br>${p.bet?"bet "+p.bet:"&nbsp;"}`);return e}));
 const a=$("onA"),me=d.players.find(p=>p.me);a.replaceChildren();
 const invia=(t,mossa,c="")=>a.append(btn(t,()=>esegui("/act",mossa),c));
 if(d.playing&&me.turn){const serve=Math.min(d.cur-me.bet,me.stack),max=me.bet+me.stack;
  invia("Fold",{a:"fold"});invia(serve?"Call "+serve:"Check",{a:"call"},"go");
  if(max>d.cur){const min=Math.min(max,d.cur+d.min),pot=Math.min(max,Math.max(min,d.cur+d.pot));invia("Raise to "+min,{a:"raise",to:min});if(pot>min)invia("Pot "+pot,{a:"raise",to:pot});invia("All-in",{a:"raise",to:max})}}
 else if(!d.playing){if(d.host)a.append(btn("Deal cards",()=>esegui("/start",{}),"go"));else a.append(el("span","","Waiting for the host…"))}
 a.append(btn("Leave table",lascia))
}
async function esegui(p,body){if(occupato)return;occupato=true;const v=++versione;$("onE").textContent="";try{const d=await chiama("/"+code+p,body);if(v===versione)mostra(d)}catch(e){errore(e);ultima=""}occupato=false}
async function aggiorna(){if(document.hidden||occupato||!code)return;const v=versione;try{const d=await chiama("/"+code);if(v===versione&&!occupato)mostra(d)}catch(e){errore(e);if(/Stanza non trovata|Non sei/.test(e.message))casa()}}
const ascolta=()=>{clearInterval(timer);timer=setInterval(aggiorna,2000)};
const casa=()=>{clearInterval(timer);code="";ultima="";versione++;E.set("elyzar_stanza","");$("onT").style.display="none";$("onL").style.display="block";$("onA").replaceChildren()};
async function lascia(){const c=code;casa();try{await chiama("/"+c+"/leave",{})}catch(e){errore(e)}}
async function entra(c){$("onE").textContent="";try{mostra(await chiama(c?"/"+c+"/join":"",{}));ascolta()}catch(e){errore(e)}}
$("onC").append(btn("Create a room",()=>entra(""),"go"));
$("onJ").append(btn("Join room",()=>{const c=$("onI").value.trim().toUpperCase();if(/^[A-F0-9]{6}$/.test(c))entra(c);else errore(new Error("The code has 6 characters."))}));
V.chiuso=()=>clearInterval(timer);
const apri=()=>{V.apri();$("onE").textContent="";if(code){ascolta();aggiorna()}else{const c=E.get("elyzar_stanza","");if(c)entra(c)}};
$("logoutBtn")?.addEventListener("click",casa);
const b=btn("🌐 POKER ONLINE · PLAY WITH FRIENDS",apri,"elyExtra notranslate");b.style.cssText="padding:18px;font:900 16px Georgia;color:#fff;border:2px solid #6fd8ff;background:linear-gradient(120deg,#0e3a5c,#07101c)";$("lobby")?.querySelector(".lbScorri")?.after(b);
})();
