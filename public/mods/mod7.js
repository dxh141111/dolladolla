/* ELYZAR mod7: amici e chat, menu in alto, accesso */
(()=>{
const $=i=>document.getElementById(i);if($("am"))return;
stile(`
header.top .brand,body.lb header.top .brand{display:none!important}
header.top #mBtn,body.lb header.top #mBtn{display:block!important;order:-3}
#am{position:fixed;inset:0;z-index:70;display:none;flex-direction:column;background:radial-gradient(ellipse at 50% 0,#4a0a1e,#0b060a 60%);color:#fff;padding:12px}
#am header{display:flex;gap:10px;align-items:center;font:900 20px Georgia,serif;color:#f6c453}
#am input{flex:1;min-width:0;padding:14px;border-radius:14px;border:1px solid #f6c45377;background:#151a25;color:#fff;font-size:16px}
#am button{border:1px solid #f6c45377;border-radius:12px;background:#1b2130;color:#fff;padding:11px 14px;font-weight:800}
#am button.r{background:linear-gradient(#ff4560,#a80c28)}
#amL{flex:1;overflow:auto;margin:10px 0}
.amR{display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid #fff2}.amR b{flex:1;overflow:hidden;text-overflow:ellipsis}
.amR i{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font:900 18px system-ui;background:linear-gradient(#f6c453,#a8741a);color:#111}
.amM{max-width:80%;margin:6px 0;padding:10px 13px;border-radius:16px;background:#232a3a;white-space:pre-wrap;overflow-wrap:anywhere}.amM.io{margin-left:auto;background:#8d0f2b}
#amF{display:flex;gap:8px}
.elyExtra{width:100%;margin-top:10px;padding:13px;border-radius:12px;border:1px solid #c5a65e66;background:#151a25;color:#fff;font-weight:800}
.elyOcchio{background:none;border:0;color:#f6c453;padding:6px 0;font-weight:700}
`);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const btn=(t,f,c="")=>{const b=el("button",c,t);b.type="button";b.onclick=f;return b};
const am=el("div");am.id="am";am.innerHTML='<header></header><div id="amS" style="display:flex;margin-top:10px"><input id="amQ" placeholder="Cerca un utente" maxlength="24"></div><p id="amE" role="alert"></p><div id="amL"></div><div id="amF"><input id="amT" placeholder="Scrivi un messaggio" maxlength="500"></div>';
document.body.appendChild(am);
const testa=am.querySelector("header"),L=$("amL"),E=$("amE");
let chi=null,timer,giro=0;
const err=e=>E.textContent=e.message;
const chiudi=()=>{am.style.display="none";clearInterval(timer);chi=null;giro++};
const riga=u=>{const r=el("div","amR"),n=el("b","notranslate",u.username);r.append(el("i","notranslate",u.username[0].toUpperCase()),n,btn("💬",()=>chat(u.username)),btn(u.following?"Seguito ✓":"Segui",async()=>{try{await api("/api/follow",{method:"POST",body:JSON.stringify({username:u.username,follow:!u.following})});amici()}catch(e){err(e)}},u.following?"":"r"));return r};
async function amici(){
 clearInterval(timer);chi=null;const g=++giro,q=$("amQ").value.trim();E.textContent="";
 testa.replaceChildren(btn("←",chiudi),el("span","","Amici"),btn("📩",posta));$("amS").style.display="flex";$("amF").style.display="none";
 try{const d=await api("/api/users?q="+encodeURIComponent(q));if(g!==giro)return;
  L.replaceChildren(el("p","",q?"Risultati":"Ti seguono: "+d.followers+" · Segui: "+d.users.length),...d.users.map(riga));
  if(!d.users.length)L.append(el("p","",q?"Nessun utente trovato.":"Cerca un nome utente per iniziare."))}catch(e){err(e)}
}
async function posta(){
 const g=++giro;E.textContent="";testa.replaceChildren(btn("←",amici),el("span","","Messaggi ricevuti"));$("amS").style.display="none";L.replaceChildren();
 try{const d=await api("/api/messages");if(g!==giro)return;const visti=new Set;
  d.messages.forEach(m=>{if(visti.has(m.sender))return;visti.add(m.sender);const r=el("div","amR"),t=el("b","notranslate",m.sender+": "+m.body);r.append(el("i","notranslate",m.sender[0].toUpperCase()),t,btn("Apri",()=>chat(m.sender),"r"));L.append(r)});
  if(!visti.size)L.append(el("p","","Nessun messaggio."))}catch(e){err(e)}
}
function chat(nome){
 clearInterval(timer);chi=nome;const g=++giro;let prima="";E.textContent="";L.replaceChildren();
 testa.replaceChildren(btn("←",amici),el("span","notranslate",nome));$("amS").style.display="none";$("amF").style.display="flex";
 const aggiorna=async()=>{try{const d=await api("/api/chat/"+encodeURIComponent(nome));if(g!==giro)return;const k=JSON.stringify(d.messages);if(k===prima)return;prima=k;
  L.replaceChildren(...d.messages.map(m=>el("div","amM notranslate"+(m.mine?" io":""),m.body)));L.scrollTop=L.scrollHeight}catch(e){err(e)}};
 aggiorna();timer=setInterval(()=>{if(!document.hidden)aggiorna()},5000);
}
let invio=false;
const manda=async()=>{const t=$("amT").value.trim(),a=chi;if(!t||!a||invio)return;invio=true;try{await api("/api/messages",{method:"POST",body:JSON.stringify({to:a,body:t})});$("amT").value="";chat(a)}catch(e){err(e)}invio=false};
$("amF").append(btn("Invia",manda,"r"));$("amT").onkeydown=e=>{if(e.key==="Enter")manda()};
let att;$("amQ").oninput=()=>{clearTimeout(att);att=setTimeout(amici,400)};
const apri=()=>{am.style.display="flex";$("amQ").value="";amici()};
const voce=btn("👥 Amici e chat",apri,"elyExtra");const lob=$("lobby");lob?.querySelector("#lbCerca")?.before(voce);
$("logoutBtn")?.addEventListener("click",chiudi);
// accesso
const form=$("authForm");if(!form)return;
const pw=form.querySelector('input[type="password"]');
if(pw){const o=btn("👁 Mostra password",()=>{const s=pw.type==="password";pw.type=s?"text":"password";o.textContent=s?"🙈 Nascondi password":"👁 Mostra password"},"elyOcchio");pw.after(o)}
const avviso=el("p");avviso.setAttribute("role","status");
form.after(btn("Password dimenticata?",()=>avviso.textContent="Il recupero via email non è ancora attivo. Contatta l'assistenza.","elyExtra"),btn("G  Continua con Google",()=>avviso.textContent="Accesso e registrazione con Google in configurazione.","elyExtra"),avviso);
})();
