/* ELYZAR mod4: 10 giochi demo (punti senza valore, non toccano il saldo) */
(()=>{
const lob=document.getElementById("lobby");if(!lob||document.getElementById("gx"))return;
stile(`
#gxList{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#gxList button{border:1px solid #232a3a;border-radius:16px;aspect-ratio:1/1;color:#fff;font-weight:800;font-size:15px}
#gxList i{display:block;font-style:normal;font-size:52px;margin-bottom:8px}
#gx{position:fixed;inset:0;z-index:60;background:#0a0c12;color:#fff;overflow:auto;padding:14px 14px 40px;text-align:center;display:none}
#gx header{display:flex;justify-content:space-between;align-items:center;gap:8px}
#gx button,#gx select{border:1px solid #232a3a;border-radius:12px;background:#1b2130;color:#fff;padding:13px 16px;font-weight:800;margin:4px;font-size:15px}
#gx button.go{background:linear-gradient(135deg,#f0445f,#c01040)}#gx button.cash{background:#f2b646;color:#111}#gx button:disabled{opacity:.4}
#gxArea{margin:18px auto;max-width:420px;min-height:220px;padding:16px;border-radius:20px;background:radial-gradient(#202a44,#121620);border:1px solid #232a3a}
.gxG{display:grid;gap:7px}.gxG button{margin:0!important;padding:0!important;aspect-ratio:1/1;transition:transform .2s}.gxG button.on{background:#2563eb}
.gxG button.ok{background:#0f9d6a;transform:scale(1.06)}.gxG button.ko{background:#c01040}
.gxBig{font-size:74px;font-weight:900;margin:18px 0}.gxSpin{animation:gxs .8s ease-in-out}@keyframes gxs{50%{transform:rotateY(540deg) scale(1.35)}}
.gxCard{display:inline-block;background:#fff;color:#111;border-radius:12px;width:92px;line-height:130px;font-size:42px;margin:8px}
#gxMsg{font-size:19px;font-weight:800;min-height:28px}canvas.gxP{width:100%}
`);
const $=(s,r=document)=>r.querySelector(s),box=document.createElement("div");box.id="gx";
box.innerHTML='<header><button id="gxX">←</button><b id="gxT"></b><b id="gxP"></b></header><div id="gxArea"></div><p id="gxMsg"></p><select id="gxB" aria-label="Puntata"><option>10</option><option>50</option><option>100</option></select><div id="gxC"></div><p style="color:#7f889c">Punti demo, senza valore.</p>';
document.body.appendChild(box);
const A=$("#gxArea",box),C=$("#gxC",box),M=$("#gxMsg",box),B=$("#gxB",box);
let p=1000,occupato=false,vivo=0;try{p=+localStorage.getItem("elyzar_demo")||1000}catch{}
const rnd=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n,caso=()=>rnd(1e6)/1e6;
const segna=()=>{$("#gxP",box).textContent="⭐ "+Math.floor(p);try{localStorage.setItem("elyzar_demo",p)}catch{}};
const punta=()=>{if(p<+B.value){p=1000;M.textContent="Punti ricaricati a 1000"}p-=+B.value;segna();return +B.value};
const paga=(v,t)=>{p+=v;segna();M.textContent=t||(v?"Vinci "+Math.floor(v):"Perso");M.style.color=v?"#34d399":"#ff6b81"};
const btn=(t,f,c="go",dove=C)=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.className=c;b.onclick=f;dove.appendChild(b);return b};
const dopo=(ms,f)=>{const g=vivo;setTimeout(()=>{if(g===vivo)f()},ms)};
const blocca=v=>{occupato=v;B.disabled=v;C.querySelectorAll("button").forEach(b=>b.disabled=v)};
const carta=n=>'<span class="gxCard">'+(["A",2,3,4,5,6,7,8,9,10,"J","Q","K"][n-1])+'</span>';
const griglia=(n,col,f)=>{A.innerHTML="";const g=document.createElement("div");g.className="gxG";g.style.gridTemplateColumns=`repeat(${col},1fr)`;A.appendChild(g);return Array.from({length:n},(_,i)=>{const b=btn(f.t?f.t(i):"",()=>f(i,b),"",g);return b})};
// gioco a colpo singolo: scelte, animazione, esito
const colpo=(scelte,esito)=>scelte.forEach(([t,k])=>btn(t,()=>{if(occupato)return;const s=punta();blocca(true);M.textContent="";const [html,m,msg]=esito(k);A.innerHTML='<div class="gxBig gxSpin">❔</div>';dopo(800,()=>{A.innerHTML=html;paga(s*m,msg);blocca(false)})}));
const big=t=>'<div class="gxBig">'+t+'</div>';
const GIOCHI={
"Coin Flip":["🪙",()=>{A.innerHTML=big("🪙");colpo([["TESTA","👑"],["CROCE","✖️"]],k=>{const r=rnd(2)?"👑":"✖️";return[big(r),r===k?1.94:0]})}],
"Dice":["🎲",()=>{A.innerHTML=big("🎲🎲");colpo([["2-6 (x2.3)",0],["7 (x5.8)",1],["8-12 (x2.3)",2]],k=>{const a=rnd(6),b=rnd(6),t=a+b+2,z=t<7?0:t===7?1:2;return[big("⚀⚁⚂⚃⚄⚅"[a]+"⚀⚁⚂⚃⚄⚅"[b])+"<h2>"+t+"</h2>",z===k?(k===1?5.8:2.33):0]})}],
"Limbo":["🚀",()=>{A.innerHTML=big("1.00x");colpo([1.5,2,5,10,50].map(v=>["x"+v,v]),k=>{const r=Math.max(1,.97/(1-caso()));return[big(r.toFixed(2)+"x"),r>=k?k:0]})}],
"Dragon Tiger":["🐉",()=>{A.innerHTML=big("🐉 🐅");colpo([["DRAGO x2","d"],["PARI x12","p"],["TIGRE x2","t"]],k=>{const d=rnd(13)+1,t=rnd(13)+1,r=d>t?"d":t>d?"t":"p";return["<p>🐉 &nbsp; 🐅</p>"+carta(d)+carta(t),r===k?(k==="p"?12:2):r==="p"?.5:0]})}],
"Mystery Boxes":["🎁",()=>{const via=()=>{let preso=false;const premi=[0,0,.5,1,1.5,2.8].sort(()=>caso()-.5);const bs=griglia(6,3,(i)=>{if(preso)return;preso=true;const s=punta();bs.forEach((b,j)=>b.textContent="x"+premi[j]);bs[i].className=premi[i]?"ok":"ko";paga(s*premi[i])});bs.forEach(b=>b.textContent="🎁")};via();btn("NUOVE SCATOLE",()=>{M.textContent="";via()})}],
"Hi-Lo":["🃏",()=>{let c=rnd(13)+1,m=0,s=0;const mostra=()=>A.innerHTML=carta(c)+"<h2>x"+(m||1).toFixed(2)+"</h2>";const gioca=su=>{const q=(su?13-c:c-1)/13;if(!q){M.textContent="Scelta impossibile";return}if(!m){s=punta();m=1;B.disabled=true}const n=rnd(13)+1,ok=su?n>c:n<c;c=n;if(ok){m*=.97/q;M.textContent="Giusto!"}else{m=0;B.disabled=false;paga(0)}mostra()};mostra();btn("▲ PIÙ ALTA",()=>gioca(1));btn("▼ PIÙ BASSA",()=>gioca(0));btn("INCASSA",()=>{if(m){paga(s*m);m=0;B.disabled=false;mostra()}},"cash")}],
"Mines":["💣",()=>{let m=0,s=0,k=0,bombe,bs;const fine=v=>{bs.forEach((b,i)=>{if(bombe.has(i))b.textContent="💣"});paga(v);m=0;B.disabled=false};const nuovo=()=>{bs=griglia(25,5,(i,b)=>{if(!m||b.className)return;if(bombe.has(i)){b.className="ko";fine(0);return}b.className="ok";b.textContent="💎";m*=(25-k)/(22-k);k++;M.textContent="x"+m.toFixed(2);if(k===22)fine(s*m)})};nuovo();btn("INIZIA (3 mine)",()=>{if(m)return;s=punta();m=.97;k=0;B.disabled=true;bombe=new Set;while(bombe.size<3)bombe.add(rnd(25));nuovo();M.textContent=""});btn("INCASSA",()=>{if(m&&k)fine(s*m)},"cash")}],
"Tower":["🗼",()=>{let liv=-1,s=0,bs,bombe;const molt=()=>.97*1.5**liv;const fine=v=>{bs.forEach((b,i)=>{if(i%3===bombe[i/3|0])b.textContent="💀"});paga(v);liv=-1;B.disabled=false};const nuovo=()=>{bs=griglia(24,3,(i,b)=>{const riga=i/3|0;if(liv<0||riga!==7-liv)return;if(i%3===bombe[riga]){b.className="ko";fine(0);return}b.className="ok";b.textContent="⭐";liv++;M.textContent="x"+molt().toFixed(2);if(liv===8)fine(s*molt())});bs.forEach(b=>b.style.aspectRatio="2.6/1")};nuovo();btn("SCALA",()=>{if(liv>=0)return;s=punta();liv=0;B.disabled=true;bombe=Array.from({length:8},()=>rnd(3));nuovo();M.textContent="Parti dal basso"});btn("INCASSA",()=>{if(liv>0)fine(s*molt())},"cash")}],
"Keno":["🔢",()=>{const sel=new Set;const bs=griglia(40,8,(i,b)=>{if(occupato)return;bs.forEach(x=>x.classList.remove("ok","ko"));if(sel.delete(i))b.className="";else if(sel.size<5){sel.add(i);b.className="on"}});bs.forEach((b,i)=>b.textContent=i+1);M.textContent="Scegli 5 numeri. 2=x1 3=x5 4=x20 5=x200";btn("ESTRAI",()=>{if(occupato||sel.size<5){M.textContent="Scegli 5 numeri";return}const s=punta();blocca(true);bs.forEach((b,i)=>b.className=sel.has(i)?"on":"");const e=new Set;while(e.size<10)e.add(rnd(40));let n=0,h=0;[...e].forEach(i=>dopo(150*++n,()=>{if(sel.has(i))h++;bs[i].className=sel.has(i)?"ok":"ko"}));dopo(1700,()=>{paga(s*[0,0,1,5,20,200][h],h+" presi"+(h>1?": vinci "+s*[0,0,1,5,20,200][h]:""));blocca(false)})})}],
"Plinko":["🔵",()=>{const mm=[10,3,1.3,.7,.4,.7,1.3,3,10];A.innerHTML='<canvas class="gxP" width="360" height="360"></canvas>';const x=$("canvas",A).getContext("2d");const disegna=(bx,by)=>{x.clearRect(0,0,360,360);x.fillStyle="#8b95aa";for(let r=0;r<8;r++)for(let i=0;i<=r;i++){x.beginPath();x.arc(180+(i-r/2)*38,40+r*34,4,0,7);x.fill()}x.font="bold 13px system-ui";x.textAlign="center";mm.forEach((v,i)=>{x.fillStyle=v>1?"#c01040":"#2b3348";x.fillRect(10+i*38,316,36,30);x.fillStyle="#fff";x.fillText("x"+v,28+i*38,336)});if(by){x.fillStyle="#f2b646";x.beginPath();x.arc(bx,by,9,0,7);x.fill()}};disegna();btn("LANCIA",()=>{if(occupato)return;const s=punta(),via=Array.from({length:8},()=>rnd(2));blocca(true);M.textContent="";let t=0;const passo=()=>{t+=.12;const r=Math.min(8,t|0),f=t-(t|0),d=via.slice(0,r).reduce((a,v)=>a+(v?19:-19),0),n=r<8?(via[r]?19:-19):0;disegna(180+d+n*f,14+t*34-Math.sin(f*Math.PI)*12);if(t<8.6)dopo(16,passo);else{paga(s*mm[via.reduce((a,v)=>a+v,0)]);blocca(false)}};passo()})}]
};
const lista=document.createElement("div");
lista.innerHTML='<div class="lbTit"><h2>🎮 Arcade</h2></div><div id="gxList"></div>';lob.appendChild(lista);
Object.entries(GIOCHI).forEach(([n,[i,f]],k)=>{const b=document.createElement("button");b.type="button";b.style.background=`linear-gradient(145deg,hsl(${k*36} 60% 28%),#0d1018)`;b.innerHTML="<i>"+i+"</i>"+n;
 b.onclick=()=>{vivo++;occupato=false;B.disabled=false;A.innerHTML=C.innerHTML=M.textContent="";M.style.color="#fff";$("#gxT",box).textContent=n;box.style.display="block";try{p=+localStorage.getItem("elyzar_demo")||1000}catch{}segna();f()};$("#gxList",lista).appendChild(b)});
$("#gxX",box).onclick=()=>{vivo++;box.style.display="none"};
})();