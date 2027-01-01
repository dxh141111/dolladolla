/* ELYZAR mod12: slot cabinet */
(()=>{
const E=window.ely;if(!E||E.cab)return;E.cab=1;const{el,btn,vista,punti}=E,$=i=>document.getElementById(i);
stile(`
#cab{max-width:392px;margin:auto;filter:drop-shadow(0 20px 30px #000)}
.cr{background:linear-gradient(90deg,#5d4210,#fff1b8 8%,#a9781d 16%,#3b0310 17%,#b1102f 50%,#3b0310 83%,#a9781d 84%,#fff1b8 92%,#5d4210)}
#cT{border-radius:50% 50% 0 0/100% 100% 0 0;padding:26px 0 8px;border-top:4px solid #ffe9a0}
#cT h1{margin:0;font:900 italic 40px Georgia,serif;letter-spacing:3px;background:linear-gradient(#fff,#ffd75e 50%,#b9780f);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 #3a1c00)}
.bul{height:12px;margin:0 22px;background:radial-gradient(circle,#fffbe0 0 3px,#ffb300 4px,transparent 6px) 0/19px 12px;animation:bul .6s steps(2) infinite}@keyframes bul{to{background-position:19px 0}}
#cJ{margin:8px 30px;padding:6px;border:2px solid #ffe9a0;border-radius:10px;background:#090204;color:#ffd75e;font:900 13px monospace}#cJ b{display:block;font-size:24px}
#cG{position:relative;padding:10px 12px}#cC{display:block;width:100%;border-radius:10px;border:5px solid #ffe9a0;box-sizing:border-box;box-shadow:0 0 22px #ffb300aa}
#cM{margin:0 24px 8px;padding:10px;border-radius:8px;background:#000;color:#7dffb2;font:900 18px monospace;border:1px solid #ffe9a055}
#cD{padding:12px 8px 14px;border-top:5px solid #ffe9a0;border-radius:0 0 12px 12px;background:linear-gradient(#2b1a1e,#0e0809)}
#elyCab #cD button{padding:10px 12px;margin:3px}#elyCab #cD #cSpin{width:96px;height:96px;border-radius:50%;font:900 22px Georgia;color:#fff;background:radial-gradient(circle at 35% 30%,#ff8a8a,#e0102b 45%,#6d0011);border:6px solid #ffe9a0;box-shadow:0 7px 0 #7a4d05,0 0 26px #ff3b4e;display:block;margin:8px auto}
#elyCab #cD #cSpin:active{transform:translateY(6px);box-shadow:0 1px 0 #7a4d05}
#cY{height:26px;margin:0 36px;border-radius:0 0 40px 40px;background:linear-gradient(#000,#5d4210 60%,#fff1b8);border:3px solid #a9781d;border-top:0}
`);
const V=vista("elyCab","Elyzar 777");
V.c.innerHTML='<div id="cab"><div id="cT" class="cr"><h1>ELYZAR</h1><div class="bul"></div><div id="cJ">TOP PRIZE<b></b></div></div><div class="cr"><div id="cG"><canvas id="cC" width="720" height="456"></canvas></div><div class="bul"></div><br><div id="cM">PLACE YOUR BET</div></div><div id="cD"></div><div id="cY"></div></div><p style="color:#a99;font-size:13px">9 lines · 👑 wild · 3 ★ = 10 free spins<br>Pays × line bet (3/4/5): 🍒 6/15/50 · 🍋 8/20/60 · 🔔 12/30/100 · BAR 14/50/150 · 💎 20/80/300 · 7 40/200/1000</p>';
const W=144,H=152,PESI=[24,22,18,14,10,6,3,3],PAGA=[[6,15,50],[8,20,60],[12,30,100],[14,50,150],[20,80,300],[40,200,1000]];
const LINEE=[[1,1,1,1,1],[0,0,0,0,0],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[0,0,1,2,2],[2,2,1,0,0],[1,0,0,0,1],[1,2,2,2,1]];
// simboli disegnati una volta sola
const SIM=PESI.map((_,k)=>{const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.textAlign="center";x.textBaseline="middle";x.lineJoin="round";
 const gr=(a,b)=>{const g=x.createLinearGradient(0,20,0,132);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 const path=(d,f,s="#3a1c00")=>{const p=new Path2D(d);x.fillStyle=f;x.fill(p);x.strokeStyle=s;x.lineWidth=5;x.stroke(p)};
 const scritta=(t,s,f,y=80)=>{x.font=`italic 900 ${s}px Georgia`;x.lineWidth=10;x.strokeStyle="#3a1c00";x.strokeText(t,72,y);x.fillStyle=f;x.fillText(t,72,y)};
 if(k===0){path("M62 40Q74 78 46 100M62 40Q88 66 100 98","#0000","#2e7d32");[[46,106],[100,104]].forEach(([a,b])=>{path(`M${a-25} ${b}a25 25 0 1 0 50 0a25 25 0 1 0 -50 0`,gr("#ff6b6b","#8b0014"));path(`M${a-14} ${b-9}a6 6 0 1 0 12 0a6 6 0 1 0 -12 0`,"#fff9","#0000")})}
 if(k===1)path("M18 80Q36 30 90 38Q118 44 130 74Q112 124 58 116Q30 110 18 80Z",gr("#fff59d","#e6a700"));
 if(k===2){path("M72 22Q112 30 112 82L128 110H16L32 82Q32 30 72 22Z",gr("#fff3b0","#b9780f"));path("M58 112a14 14 0 0 0 28 0Z","#8a5a0a")}
 if(k===3){path("M12 48H132V106H12Z",gr("#444","#000"),"#ffd75e");scritta("BAR",44,gr("#fff","#ffd75e"))}
 if(k===4){path("M14 60L42 30H102L130 60L72 128Z",gr("#b3f3ff","#0277bd"),"#013a63");path("M14 60H130M42 30L54 60L72 128L90 60L102 30","#0000","#fffc")}
 if(k===5)scritta("7",128,gr("#ff5252","#8b0000"));
 if(k===6){path("M22 96L14 40L46 66L72 24L98 66L130 40L122 96Z",gr("#fff3b0","#c98a12"));scritta("WILD",32,"#fff",118)}
 if(k===7){path("M72 14L89 52L130 56L99 84L108 126L72 104L36 126L45 84L14 56L55 52Z",gr("#ff8adf","#7b1fa2"),"#fff");scritta("FREE",28,"#fff",84)}
 return c});
const caso=()=>{let r=Math.random()*100,i=0;while((r-=PESI[i])>=0)i++;return i};
const x=$("cC").getContext("2d");
let g=Array.from({length:5},()=>[caso(),5,caso()]),moto=null,vinte=[],monete=[],puntata=90,auto=0,turbo=false,gratis=0,raf=0,occupato=false;
let ac;const suono=(f,d=.08,t="triangle")=>{if(E.get("elyzar_muto")==="1")return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),a=ac.createGain();o.type=t;o.frequency.value=f;a.gain.setValueAtTime(.06,ac.currentTime);a.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(a).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}};
function disegna(t){
 x.fillStyle="#fbf6e9";x.fillRect(0,0,720,456);
 for(let i=0;i<5;i++){const m=moto?.[i];
  if(m&&!m.fermo){const k=Math.min(1,(t-m.t0)/m.d),e=1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2),pos=m.n*e,base=Math.floor(pos),f=pos-base,veloce=k<.65;
   for(let r=-1;r<4;r++){const s=m.strip[m.n-base+r];if(s===undefined)continue;const y=(r+f)*H;x.drawImage(SIM[s],i*W,y);if(veloce){x.globalAlpha=.3;x.drawImage(SIM[s],i*W,y-38);x.globalAlpha=1}}
   if(k===1){m.fermo=true;suono(160,.1,"square")}}
  else for(let r=0;r<3;r++){const v=vinte.some(w=>w.celle.some(c=>c[0]===i&&c[1]===r));if(v){x.fillStyle=`rgba(255,193,7,${.45+.35*Math.sin(t/90)})`;x.fillRect(i*W,r*H,W,H)}const z=v?1+.07*Math.sin(t/110):1;x.drawImage(SIM[g[i][r]],i*W+W*(1-z)/2,r*H+H*(1-z)/2,W*z,H*z)}}
 // vetro curvo e separatori
 const v=x.createLinearGradient(0,0,0,456);[[0,.65],[.2,.08],[.5,0],[.8,.08],[1,.65]].forEach(([p,a])=>v.addColorStop(p,`rgba(30,10,0,${a})`));x.fillStyle=v;x.fillRect(0,0,720,456);x.fillStyle="#a9781d";for(let i=1;i<5;i++)x.fillRect(i*W-3,0,6,456);
 if(vinte.length){const w=vinte[Math.floor(t/800)%vinte.length];x.strokeStyle="#ff1744";x.lineWidth=9;x.beginPath();w.linea.forEach((r,i)=>x[i?"lineTo":"moveTo"](i*W+72,r*H+76));x.stroke()}
 monete=monete.filter(c=>c.y<480);monete.forEach(c=>{c.x+=c.vx;c.y+=c.vy;c.vy+=.5;c.a+=.25;x.fillStyle="#ffd54a";x.strokeStyle="#8a5a0a";x.lineWidth=3;x.beginPath();x.ellipse(c.x,c.y,Math.abs(Math.cos(c.a))*15+2,15,0,0,7);x.fill();x.stroke()})
}
function giro(t){disegna(t);if(moto&&moto.every(m=>m.fermo)){moto=null;esito()}raf=V.v.style.display==="block"?requestAnimationFrame(giro):0}
const avvia=()=>{if(!raf)raf=requestAnimationFrame(giro)};
const info=()=>{V.extra.textContent="⭐ "+punti();$("cJ").querySelector("b").textContent=(1000*puntata/9*1|0).toLocaleString("en")};
const ferma=()=>{auto=0;bA.textContent="AUTO"};
function spin(){
 if(occupato)return;if(!gratis){if(punti()<puntata){$("cM").textContent="NOT ENOUGH CREDITS";ferma();return}punti(-puntata)}else gratis--;
 occupato=true;vinte=[];info();$("cM").textContent=gratis?"FREE SPINS "+gratis:"GOOD LUCK";
 const nuovo=Array.from({length:5},()=>[caso(),caso(),caso()]);let stelle=0,attesa=0;
 moto=nuovo.map((col,i)=>{if(stelle>=2)attesa+=900;stelle+=col.filter(s=>s===7).length;const d=(turbo?450:1100)+i*(turbo?90:280)+attesa,n=10+i*4+attesa/100|0;
  const strip=Array.from({length:n+4},caso);col.forEach((s,r)=>strip[r]=s);g[i].forEach((s,r)=>strip[n+r]=s);return{t0:performance.now(),d,n,strip}});
 g=nuovo;avvia()
}
function esito(){
 let v=0;vinte=[];
 LINEE.forEach(l=>{const base=l.map((r,i)=>g[i][r]).find(s=>s!==6)??5;if(base===7)return;let n=0;while(n<5&&(g[n][l[n]]===base||g[n][l[n]]===6))n++;if(n>2){v+=PAGA[base][n-3]*puntata/9;vinte.push({linea:l,celle:Array.from({length:n},(_,i)=>[i,l[i]])})}});
 v=Math.round(v);if(g.flat().filter(s=>s===7).length>=3){gratis+=10;[523,784,1047,1568].forEach((f,i)=>setTimeout(()=>suono(f,.3),i*130))}
 occupato=false;
 if(v){punti(v);const grande=v>=puntata*5;for(let i=0;i<(grande?90:25);i++)monete.push({x:360,y:470,vx:(Math.random()-.5)*18,vy:-10-Math.random()*13,a:Math.random()*7});if(grande)E.festa?.();
  const t0=performance.now(),titolo=v>=puntata*20?"JACKPOT ":grande?"BIG WIN ":"WIN ";(function conta(t){const k=Math.min(1,(t-t0)/900);$("cM").textContent=titolo+Math.round(v*k);if(k<1){if(Math.random()<.3)suono(700+k*800,.05);requestAnimationFrame(conta)}else info()})(t0)}
 else $("cM").textContent=gratis?"FREE SPINS "+gratis:"TRY AGAIN";
 info();if(gratis||(auto&&--auto))setTimeout(()=>{if(V.v.style.display==="block")spin()},v?1600:500);else ferma()
}
const D=$("cD");const chips=[18,45,90,180,450].map(p=>btn(p,()=>{if(occupato||gratis||auto)return;puntata=p;chips.forEach(c=>c.classList.toggle("on",+c.textContent===p));info()},p===90?"on":""));
const bS=btn("SPIN",spin);bS.id="cSpin";const bA=btn("AUTO",()=>{if(auto)return ferma();auto=25;bA.textContent="STOP";spin()});const bT=btn("TURBO",()=>{turbo=!turbo;bT.classList.toggle("on",turbo)});
D.append(...chips,bS,bA,bT);V.chiuso=ferma;
const apri=()=>{info();V.apri();avvia()};
addEventListener("click",e=>{const b=e.target.closest?.("#lbNav button, .lbArte");if(!b)return;if(b.getAttribute("aria-label")==="Elyzar 777"||b===document.querySelector("#lbNav button")){e.stopImmediatePropagation();e.preventDefault();apri()}},true);
})();
