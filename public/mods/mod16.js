/* ELYZAR mod16: Murlan */
(()=>{
const E=window.ely;if(!E||window.elyMurlan)return;window.elyMurlan=1;const{el,btn,vista}=E;
stile(`#muT{max-width:420px;margin:auto;padding:10px;border:8px solid #3b1c0d;border-radius:34px;background:radial-gradient(#1b7a52,#062015 85%);box-shadow:0 0 0 2px #d8b45a,0 16px 36px #000;text-align:center;color:#f5f1e8}
#muT.boom{animation:muB .6s}@keyframes muB{20%,60%{transform:translateX(-10px) rotate(-2deg);box-shadow:0 0 50px 20px #ff5a00}40%,80%{transform:translateX(10px) rotate(2deg)}}
.muP{display:flex;gap:6px;justify-content:center}.muP div{flex:1;font-size:12px;padding:6px;border-radius:12px;background:#0006;border:2px solid transparent}.muP .on{border-color:#ffd75e;animation:muG 1s infinite alternate}@keyframes muG{to{box-shadow:0 0 16px #ffd75e}}
#muM{min-height:130px;display:flex;align-items:center;justify-content:center;flex-wrap:wrap}#muH{display:flex;flex-wrap:wrap;justify-content:center;padding-top:14px}
.muC{width:44px;height:66px;margin:2px;padding:0;border-radius:8px;border:1px solid #999;background:#f6f1e2;color:#111;font:700 17px/1.2 Georgia;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;transition:transform .15s;animation:muI .35s backwards}
.muC.r{color:#c1121f}.muC.sel{transform:translateY(-14px);box-shadow:0 0 12px 3px #ffd75e}@keyframes muI{from{opacity:0;transform:translateY(-70px) rotate(25deg) scale(1.4)}}
#muT button.go,#muO button{margin:5px;padding:11px 16px;border-radius:10px;border:1px solid #d8b45a;background:#5e1023;color:#fff;font-weight:800}
#muO{text-align:center;color:#f5f1e8}#muO select{display:block;width:90%;max-width:320px;margin:4px auto 10px;padding:10px;border-radius:10px;background:#14060c;color:#fff;border:1px solid #d8b45a}
#muX{font:900 30px Georgia;color:#ffd75e;text-shadow:0 0 14px #ff2038;min-height:38px;animation:muI .4s}`);
const V=vista("elyMurlan","Murlan 🇦🇱"),box=el("div","notranslate");V.c.append(box);
const NOMI={11:"J",12:"Q",13:"K",14:"A",15:"2",16:"🃏",17:"🃏"},SEMI="♠♣♦♥";
let O={umani:1,tot:4,liv:2,meta:21,scala:1,bomba:1,scambio:1,suono:1},P=[],turno,tavolo,ultimo,passati,arrivi,sel=new Set,giro=0,audio,primo;
const suona=(f,d=.08)=>{if(!O.suono)return;try{audio=audio||new AudioContext;const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.value=.06;o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch{}};
// riconosce la combinazione
function tipo(c){const n=c.length,r=c.map(x=>x.r).sort((a,b)=>a-b);if(!n)return null;
 if(r.every(x=>x===r[0])&&n<=4)return{t:n===4&&O.bomba?"bomba":"g"+n,v:r[0],n};
 if(O.scala&&n>=5&&r[n-1]<16)for(const basso of[0,1]){const s=r.map(x=>basso&&x>13?x-13:x).sort((a,b)=>a-b);if((basso||r[n-1]<15)&&s.every((x,i)=>!i||x===s[i-1]+1))return{t:"scala",v:s[n-1],n}}
 return null}
const batte=(a,b)=>!b||(a.t==="bomba"?b.t!=="bomba"||a.v>b.v:a.t===b.t&&a.n===b.n&&a.v>b.v);
function mosse(h){const g={},out=[];h.forEach(c=>(g[c.r]=g[c.r]||[]).push(c));
 Object.values(g).forEach(a=>{for(let n=1;n<=a.length;n++)out.push(a.slice(0,n))});
 if(O.scala)for(let s=1;s<=10;s++){const run=[];for(let v=s;v<=14;v++){const a=g[v<3?v+13:v];if(!a)break;run.push(a[0]);if(run.length>=5)out.push([...run])}}
 return out.filter(m=>{const t=tipo(m);return t&&batte(t,tavolo&&tavolo.k)})}
function scegli(p){const m=mosse(p.h);if(!m.length)return null;
 if(O.liv===1)return tavolo&&Math.random()<.25?null:m[Math.random()*m.length|0];
 const quanti=r=>p.h.filter(c=>c.r===r).length,pericolo=P.some(q=>q!==p&&q.h.length&&q.h.length<=3);
 const costo=c=>{const k=tipo(c);let s=k.v-c.length*(tavolo?1:4);
  if(c.length===p.h.length)return-999;
  if(k.t!=="scala"&&c.length<quanti(c[0].r))s+=quanti(c[0].r)===4?30:8;
  if(O.liv===3){if(k.t==="scala")s-=8;if(k.t==="bomba")s+=pericolo?-5:40;else if(k.v>=15)s+=pericolo?-12:12;if(pericolo&&c.length===1&&P.some(q=>q!==p&&q.h.length===1))s+=30-k.v*2}
  else if(k.t==="bomba")s+=15;return s};
 m.sort((a,b)=>costo(a)-costo(b));
 return O.liv===3&&tavolo&&!pericolo&&p.h.length>6&&costo(m[0])>22?null:m[0]}
function menu(){giro++;box.innerHTML="";const d=el("div","");d.id="muO";
 const scelta=(nome,k,v)=>{d.append(el("div","",nome));const s=el("select","");v.forEach(([a,t])=>s.add(new Option(t,a,false,O[k]===a)));s.onchange=()=>O[k]=+s.value;d.append(s)};
 scelta("Giocatori al tavolo","tot",[[2,"2"],[3,"3"],[4,"4"]]);
 scelta("Amici (stesso telefono)","umani",[[1,"Solo io contro i bot"],[2,"2 amici"],[3,"3 amici"],[4,"4 amici"]]);
 scelta("Difficoltà bot","liv",[[1,"Facile"],[2,"Medio"],[3,"Difficile"]]);
 scelta("Punti per vincere","meta",[[11,"11"],[21,"21"],[31,"31"]]);
 scelta("Scale (5+ carte)","scala",[[1,"Sì"],[0,"No"]]);
 scelta("Bomba (4 uguali) batte tutto","bomba",[[1,"Sì"],[0,"No"]]);
 scelta("Scambio carte tra le mani","scambio",[[1,"Sì"],[0,"No"]]);
 scelta("Suoni","suono",[[1,"Sì"],[0,"No"]]);
 d.append(btn("▶ GIOCA",()=>{const u=Math.min(O.umani,O.tot);P=Array.from({length:O.tot},(_,i)=>({nome:i<u?(u>1?"Amico "+(i+1):"Tu"):"Bot "+(i-u+1),bot:i>=u,pt:0,h:[]}));arrivi=[];smazza()}));
 box.append(d)}
function smazza(){const m=[];for(let r=3;r<=15;r++)for(let s=0;s<4;s++)m.push({r,s});m.push({r:16,s:0},{r:17,s:3});
 for(let i=m.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[m[i],m[j]]=[m[j],m[i]]}
 P.forEach(p=>p.h=[]);m.forEach((c,i)=>P[i%P.length].h.push(c));
 let msg="Buona fortuna!";primo=!arrivi.length;
 if(arrivi.length&&O.scambio){const w=arrivi[0],l=arrivi[arrivi.length-1],ord=p=>p.h.sort((a,b)=>a.r-b.r);ord(w);ord(l);const su=l.h.pop(),giu=w.h.shift();w.h.push(su);l.h.push(giu);msg="🔁 "+l.nome+" e "+w.nome+" si scambiano una carta"}
 P.forEach(p=>p.h.sort((a,b)=>a.r-b.r||a.s-b.s));
 turno=primo?P.findIndex(p=>p.h.some(c=>c.r===3&&c.s===0)):P.indexOf(arrivi[arrivi.length-1]);
 arrivi=[];tavolo=null;passati=new Set;sel.clear();avanti(msg)}
const carta=(c,i)=>{const b=el("button","muC"+(c.s>1?" r":""),(NOMI[c.r]||c.r)+"<br>"+(c.r>15?(c.r>16?"★":"☆"):SEMI[c.s]));b.type="button";b.style.animationDelay=i*.03+"s";return b};
function disegna(msg,coperto){box.innerHTML="";const t=el("div","");t.id="muT";const p=P[turno];
 const top=el("div","muP");P.forEach(q=>top.append(el("div",q===p?"on":"",q.nome+"<br>🂠 "+q.h.length+" · "+q.pt+" pt"+(passati.has(q)?"<br>passo":""))));
 const x=el("div","",msg||"");x.id="muX";x.style.fontSize="17px";const m=el("div","");m.id="muM";
 if(tavolo)tavolo.c.forEach((c,i)=>m.append(carta(c,i)));else m.textContent="Tavolo libero";
 t.append(top,x,m);const h=el("div","");h.id="muH";t.append(h);box.append(t);
 if(coperto){h.append(btn("📱 Passa il telefono a "+p.nome+" e tocca qui",()=>disegna(msg),"go"));return}
 const vis=p.bot?P.find(q=>!q.bot):p;
 if(p.bot&&P.filter(q=>!q.bot).length>1){h.textContent="🤖 "+p.nome+" sta pensando…";return}
 vis.h.forEach((c,i)=>{const b=carta(c,i);b.style.animation="none";if(sel.has(c))b.classList.add("sel");b.onclick=()=>{if(p.bot)return;sel.has(c)?sel.delete(c):sel.add(c);b.classList.toggle("sel");suona(500,.03)};h.append(b)});
 if(!p.bot)t.append(btn("GIOCA",()=>{const c=[...sel],k=tipo(c);
   if(!k||!batte(k,tavolo&&tavolo.k))x.textContent="❌ Combinazione non valida";
   else if(primo&&!c.some(a=>a.r===3&&a.s===0))x.textContent="La prima giocata deve avere il 3♠";else gioca(c)},"go"),
  btn("PASSO",()=>tavolo&&passa(),"go"),btn("💡 Aiuto",()=>{const l=O.liv;O.liv=2;let c=primo?mosse(p.h).find(a=>a.some(z=>z.r===3&&z.s===0)):scegli(p);O.liv=l;sel=new Set(c||[]);disegna(c?"":"Meglio passare")},"go"))}
function avanti(msg){const p=P[turno],g=giro;sel.clear();disegna(msg,!p.bot&&P.filter(q=>!q.bot).length>1);
 if(p.bot)setTimeout(()=>{if(g!==giro)return;const c=primo?mosse(p.h).filter(a=>a.some(z=>z.r===3&&z.s===0)).pop():scegli(p);c?gioca(c):passa()},1100)}
function prossimo(msg){for(let i=1;i<=P.length;i++){const j=(turno+i)%P.length,q=P[j];
  if(tavolo&&q===ultimo){if(q.h.length){turno=j;tavolo=null;passati.clear();return avanti("👑 "+q.nome+" comanda")}tavolo=null;passati.clear();turno=j;return prossimo("Tavolo libero")}
  if(q.h.length&&!passati.has(q)){turno=j;return avanti(msg)}}}
function passa(){passati.add(P[turno]);suona(180);prossimo(P[turno].nome+" passa")}
function gioca(c){const p=P[turno],k=tipo(c);primo=false;p.h=p.h.filter(a=>!c.includes(a));tavolo={c:c.sort((a,b)=>a.r-b.r),k};ultimo=p;
 suona(k.t==="bomba"?90:660,k.t==="bomba"?.5:.08);
 if(!p.h.length){arrivi.push(p);p.pt+=P.length-arrivi.length;suona(990,.3);
  if(arrivi.length===P.length-1){arrivi.push(P.find(q=>q.h.length));return fine()}}
 prossimo(k.t==="bomba"?"💥 BOMBA! 💥":k.t==="scala"?"⚡ SCALA!":!p.h.length?"🏁 "+p.nome+" ha finito!":p.nome+" gioca");
 if(k.t==="bomba")document.getElementById("muT")?.classList.add("boom")}
function fine(){const w=[...P].sort((a,b)=>b.pt-a.pt),vinto=w[0].pt>=O.meta&&w[0].pt>w[1].pt;box.innerHTML="";const d=el("div","");d.id="muO";
 d.innerHTML='<div id="muX">'+(vinto?"🏆 "+w[0].nome+" VINCE!":"🎉 Mano a "+arrivi[0].nome)+"</div>"+w.map(q=>"<p>"+q.nome+": "+q.pt+" punti</p>").join("");
 d.append(vinto?btn("NUOVA PARTITA",menu):btn("PROSSIMA MANO",smazza),btn("Menu",menu));box.append(d);
 for(let i=0;i<50;i++){const s=el("i","",["🎉","♠","♥","🪙"][i%4]);s.style.cssText="position:fixed;top:-30px;left:"+Math.random()*100+"vw;z-index:9999;pointer-events:none;font-size:22px;color:#ffd75e";document.body.append(s);s.animate([{transform:"none"},{transform:"translateY(110vh) rotate(720deg)"}],{duration:1500+Math.random()*1500,delay:Math.random()*600}).onfinish=()=>s.remove()}}
V.chiuso=()=>giro++;
const apri=()=>{V.apri();menu()};
const a=btn("",apri,"notranslate");a.style.background="linear-gradient(145deg,#8d0f1e,#14060c)";a.innerHTML="<i>🦅</i>Murlan";document.getElementById("gxList")?.prepend(a);
const g=btn("🦅 MURLAN 🇦🇱 · Gioca ora",apri,"elyExtra notranslate");g.style.cssText="padding:20px;font:900 18px Georgia;color:#fff;border:2px solid #d8b45a;background:linear-gradient(145deg,#b1102f,#14060c)";document.getElementById("lobby")?.querySelector(".lbScorri")?.after(g);
})();