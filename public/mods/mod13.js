/* ELYZAR mod13: legal, fluidity, take a break, three table games */
(()=>{
const E=window.ely;if(!E||E.m13)return;E.m13=1;const{el,btn,vista,punti}=E,$=i=>document.getElementById(i);
stile(`
body,body.lb,#gx{background-attachment:scroll!important}
.lbArte:after,#gxList button:after{left:0!important;width:100%!important;height:100%!important;top:0!important;transform:translateX(-130%);animation:brillo 5s infinite!important;will-change:transform}@keyframes brillo{55%,100%{transform:translateX(130%)}}
#gxList,#lbRighe>*{content-visibility:auto;contain-intrinsic-size:auto 300px}
button{touch-action:manipulation}
#elyLegge{text-align:center;padding:10px 14px 110px;color:#a99;font-size:12px}#elyLegge button{background:none;border:0;color:#e9cd85;text-decoration:underline;padding:8px;font-size:13px}
.elyDoc{text-align:left;line-height:1.55;max-width:520px;margin:auto;white-space:pre-line}
#tvE{min-height:170px;margin:auto;max-width:380px;display:flex;flex-direction:column;justify-content:center;border:8px solid #3b1c0d;border-radius:90px/50px;background:radial-gradient(#14543a,#04150f);font:900 30px Georgia;color:#f3d98c;box-shadow:0 0 0 2px #d8b45a}
`);
// crediti virtuali: la dicitura resta solo nel piè di pagina e nei termini
const via=[[/Punti di allenamento/g,"Punti"],[/\s*[·(]?\s*(crediti demo|punti demo|demo points|punti)?,?\s*(senza valore|no value|pa vlerë)(, non toccano il saldo)?\)?\.?/gi,""],[/\bdemo (?=points|credits)/gi,""],[/Crediti demo\.?/g,""]];
const pulisci=r=>{if(r.nodeType===1&&r.closest("#elyLegge,#elyDoc"))return;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n=r.nodeType===3?r:w.nextNode();while(n){let t=n.nodeValue;via.forEach(([a,b])=>t=t.replace(a,b));if(t!==n.nodeValue)n.nodeValue=t;n=r.nodeType===3?null:w.nextNode()}};
new MutationObserver(m=>m.forEach(r=>r.type==="characterData"?pulisci(r.target):r.addedNodes.forEach(pulisci))).observe(document.body,{childList:true,subtree:true,characterData:true});pulisci(document.body);
const D=vista("elyDoc","");const testo=el("div","elyDoc");D.c.append(testo);
const DOC={
"18+":"Elyzar 777 is for adults only. You must be at least 18 years old (or the legal age in your country, if higher) to register and play.",
"Terms":"Elyzar 777 is a platform under development.\n\nGame credits are virtual. They have no cash value, cannot be bought, withdrawn, exchanged or transferred, and no real-money prizes are awarded.\n\nOne account per person. Keep your password private. Cheating, automation and abuse of other users may lead to account closure.\n\nThe service may change or be interrupted at any time.",
"Privacy Policy":"Data we process: username, email, password (stored only in protected form), your follows, messages and game activity.\n\nPurpose: to run your account and the service. Data is hosted by our technical providers. We do not sell it.\n\nYour device stores preferences such as language, sounds, favourites and credits.\n\nYou may ask to access, correct or delete your data by contacting support.",
"Responsible play":"Play for fun. Set yourself a time limit and stop when you reach it. Never chase losses.\n\nUse the button below to lock the games for 24 hours."};
const apri=k=>{D.v.querySelector("header span").textContent=k;testo.textContent=DOC[k];if(k==="Responsible play")testo.append(el("br"),btn("Take a 24h break",()=>{E.set("elyzar_pausa",Date.now()+864e5);testo.textContent="Games are locked for 24 hours."},"go"));D.apri()};
const piede=el("div","notranslate");piede.id="elyLegge";piede.append(el("div","","🔞 18+ · Virtual credits, no cash value"),...Object.keys(DOC).map(k=>btn(k,()=>apri(k))));document.body.append(piede);
addEventListener("click",e=>{if(+E.get("elyzar_pausa",0)>Date.now()&&e.target.closest?.(".lbArte,#gxList button,#lbNav button:first-child,.lbBan")){e.stopImmediatePropagation();e.preventDefault();apri("Responsible play");testo.textContent="You are on a break. Games are locked for now."}},true);
// tre giochi da tavolo
const T=vista("elyTav","");T.c.innerHTML='<div id="tvE"></div><p id="tvM" style="font:italic 700 20px Georgia;min-height:28px"></p><div id="tvB"></div>';
let occ=false;const carta=()=>Math.random()*13|0,val=c=>c<9?c+1:0;
const GIOCHI={
"Baccarat":["🎴",["Player x2","Banker x1.95","Tie x9"],s=>{const m=()=>{const a=[carta(),carta()];if((val(a[0])+val(a[1]))%10<6)a.push(carta());return a.reduce((t,c)=>t+val(c),0)%10},p=m(),b=m(),w=p>b?0:b>p?1:2;return["Player "+p+" · Banker "+b,w===s?[2,1.95,9][s]:w===2?1:0]}],
"Penalty":["⚽",["◀ Left","Center","Right ▶"],s=>{const k=Math.random()*3|0;return[k===s?"🧤 Saved":"⚽ GOAL!",k===s?0:1.45]}],
"Color Game":["🎨",["🔴 x2.9","🟢 x2.9","🔵 x2.9"],s=>{const k=Math.random()*3|0;return[["🔴","🟢","🔵"][k],k===s?2.9:0]}]};
const gioca=(n)=>{const[i,scelte,f]=GIOCHI[n];T.v.querySelector("header span").textContent=n;$("tvE").textContent=i;$("tvM").textContent="Bet 50";T.extra.textContent="⭐ "+punti();
 $("tvB").replaceChildren(...scelte.map((t,s)=>btn(t,()=>{if(occ)return;if(punti()<50){$("tvM").textContent="Not enough credits";return}occ=true;punti(-50);$("tvE").textContent="…";setTimeout(()=>{const[r,m]=f(s),v=Math.floor(50*m);punti(v);$("tvE").textContent=r;$("tvM").textContent=v>50?"You won "+v:v?"Stake returned":"You lost";if(v>50)E.festa?.();T.extra.textContent="⭐ "+punti();occ=false},800)},"go")));T.apri()};
const lista=$("gxList");Object.entries(GIOCHI).forEach(([n,[i]])=>{const b=btn("",()=>gioca(n),"notranslate");b.style.background="linear-gradient(145deg,#5e1023,#0d0809)";b.innerHTML=`<i>${i}</i>${n}`;lista?.append(b)});
})();
