/* ELYZAR mod10: slot 777 and Elyzar Air */
(()=>{
const E=window.ely,$=i=>document.getElementById(i);if(!E||E.air)return;const{el,btn,vista,punti}=E;
let ac;const suono=(f,d=.1)=>{if(E.get("elyzar_muto")==="1")return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.08,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}};
stile(`
#slM{max-width:390px;margin:auto;padding:12px 10px;border-radius:70px 70px 22px 22px;background:linear-gradient(90deg,#3a0410,#a3122f 18%,#5e0718 50%,#a3122f 82%,#3a0410);border:5px solid #e9cd85;box-shadow:0 0 0 4px #6b4a12,0 0 45px #e0102b99}
#slT{font:900 40px Georgia,serif;color:#fff3c0;text-shadow:0 0 18px #ffb300,0 4px 0 #7a4d05}
.slL{height:10px;margin:6px 20px;background:radial-gradient(circle,#fff6c0 0 3px,transparent 5px) 0/20px 10px;animation:elyL .5s steps(2) infinite}
#slR{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;padding:6px;border-radius:12px;background:linear-gradient(#fff,#777,#eee)}
.slC{height:192px;overflow:hidden;background:linear-gradient(#999,#fff 30% 70%,#999);border-radius:6px}.slC div{height:64px;line-height:64px;font-size:38px;color:#111}.slC .s7{font:900 italic 46px/64px Georgia;color:#d00024;text-shadow:2px 2px #f6c453}.slC .w{background:#ffd54a;animation:slW .4s 6 alternate}@keyframes slW{to{background:#ff3b5c;transform:scale(1.12)}}
#slMsg{margin:10px;padding:9px;border-radius:10px;background:#050505;color:#ffd54a;font:900 20px monospace;border:2px solid #e9cd85}
#airC{width:100%;max-width:420px;border:2px solid #e9cd85;border-radius:18px;display:block;margin:auto}
`);
// ---------- SLOT ----------
const S=vista("elySlot","Elyzar 777");
S.c.innerHTML='<div id="slM"><div id="slT">★ 777 ★</div><div class="slL"></div><div id="slR"></div><div class="slL"></div><div id="slMsg">GOOD LUCK</div><div id="slB"></div></div><p style="color:#a99">5 lines · match 3+ from the left · demo points<br>🍒 6/20/60 · 🍋 8/25/80 · 🔔 12/50/150 · ⭐ 20/80/400 · 💎 40/200/1000 · 7 100/500/2000 (× line bet)</p>';
const SIM=["🍒","🍋","🔔","⭐","💎","7"],PESI=[28,25,20,14,8,5],PAGA=[[6,20,60],[8,25,80],[12,50,150],[20,80,400],[40,200,1000],[100,500,2000]],LINEE=[[1,1,1,1,1],[0,0,0,0,0],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2]];
const caso=()=>{let r=Math.random()*100,i=0;while((r-=PESI[i])>=0)i++;return i};
const cella=s=>`<div class="${s===5?"s7":""}">${SIM[s]}</div>`;
const rulli=Array.from({length:5},()=>{const c=el("div","slC"),d=el("div","",cella(5)+cella(caso())+cella(caso()));c.append(d);$("slR").append(c);return d});
let puntata=50,gira=false,auto=0,turbo=false;
const saldo=()=>S.extra.textContent="⭐ "+punti();
const ferma=()=>{auto=0;bA.textContent="Auto 10"};
function spin(){
 if(gira)return;if(punti()<puntata){$("slMsg").textContent="NOT ENOUGH POINTS";ferma();return}
 gira=true;punti(-puntata);saldo();$("slMsg").textContent="SPINNING…";
 const g=rulli.map(()=>[caso(),caso(),caso()]);
 rulli.forEach((d,i)=>{const h=[...d.children].slice(0,3).map(n=>n.outerHTML).join("");d.innerHTML=g[i].map(cella).join("")+Array.from({length:14+i*5},()=>cella(caso())).join("")+h;
  const a=d.animate([{transform:`translateY(-${(d.children.length-3)*64}px)`},{transform:"translateY(8px)",offset:.93},{transform:"none"}],{duration:(turbo?500:1300)+i*(turbo?100:320),easing:"cubic-bezier(.2,.6,.3,1)"});
  a.onfinish=()=>{suono(220+i*60);if(i===4)esito(g)}});
}
function esito(g){
 let v=0;LINEE.forEach(l=>{const s=g[0][l[0]];let n=1;while(n<5&&g[n][l[n]]===s)n++;if(n>2){v+=PAGA[s][n-3]*puntata/5;for(let i=0;i<n;i++)rulli[i].children[l[i]].classList.add("w")}});
 gira=false;if(v){punti(v);[660,880,1320].forEach((f,i)=>setTimeout(()=>suono(f,.25),i*110));if(v>=puntata*5)E.festa?.()}
 saldo();$("slMsg").textContent=v?(v>=puntata*20?"JACKPOT ":v>=puntata*5?"BIG WIN ":"WIN ")+v:"TRY AGAIN";
 if(auto>0&&--auto)setTimeout(spin,700);else ferma();
}
const chips=[10,50,100,500].map(v=>btn(v,()=>{if(gira||auto)return;puntata=v;chips.forEach(c=>c.classList.toggle("on",+c.textContent===v))},v===50?"on":""));
const bA=btn("Auto 10",()=>{if(auto)return ferma();auto=10;bA.textContent="Stop";spin()});
const bT=btn("Turbo",()=>{turbo=!turbo;bT.classList.toggle("on",turbo)});
$("slB").append(...chips,el("br"),btn("SPIN",spin,"go"),bA,bT);
S.chiuso=ferma;const slot=()=>{saldo();S.apri()};
// ---------- AIR ----------
const A=vista("elyAir","Elyzar Air");
A.c.innerHTML='<p id="airH"></p><canvas id="airC" width="400" height="460"></canvas><p><input id="airP" type="number" value="50" min="10" inputmode="numeric" style="width:90px"> <input id="airA" type="number" step="0.1" placeholder="Auto cash x" inputmode="decimal" style="width:130px"></p><div id="airB"></div><p style="color:#a99">Demo points, no value.</p>';
const x=$("airC").getContext("2d");
const palazzi=Array.from({length:26},(_,i)=>({x:i*34,h:40+Math.random()*150,w:28,f:Math.random()})),stelle=Array.from({length:90},()=>[Math.random()*400,Math.random()*460,Math.random()*2]);
let stato="attesa",t0,m=1,limite,posta=0,storia=[],raf,msg="READY FOR TAKE-OFF";
const R=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const mix=(a,b,k)=>`rgb(${a.map((v,i)=>v+(b[i]-v)*k|0)})`;
function disegna(t){
 const alt=Math.log(m),vola=stato!=="attesa",s=vola?(t-t0)/1000:0,k=Math.min(1,alt/2.5),cam=alt*420,corsa=s*160;
 const g=x.createLinearGradient(0,0,0,460);g.addColorStop(0,mix([50,110,200],[2,2,14],k));g.addColorStop(1,mix([255,170,110],[12,8,40],k));R(g,0,0,400,460);
 x.globalAlpha=Math.max(0,k*1.4-.3);stelle.forEach(([a,b,r])=>R("#fff",a,(b+s*18*r)%460,r,r));x.globalAlpha=1;
 if(alt>2){x.fillStyle="#2b6fd6";x.beginPath();x.arc(200,460+420-Math.min(260,(alt-2)*160),430,0,7);x.fill()}
 x.fillStyle="#fff9";for(let i=0;i<6;i++){const a=((i*137-corsa*.4)%500+500)%500-50,b=cam-150-i*70;if(b>-20&&b<460){x.beginPath();x.ellipse(a,b,34,11,0,0,7);x.ellipse(a+20,b-8,22,12,0,0,7);x.fill()}}
 const suolo=420+cam;
 if(suolo<640){palazzi.forEach(p=>{const a=((p.x-corsa*.6)%880+880)%880-40;R(p.f>.5?"#1c2340":"#2a1f3d",a,suolo-p.h,p.w,p.h);for(let j=8;j<p.h-8;j+=14)for(let i=5;i<22;i+=9)if((i*j+p.x)%5>1)R("#ffd76a",a+i,suolo-p.h+j,4,6)});R("#333",0,suolo,400,60);for(let i=0;i<9;i++)R("#fff",((i*60-corsa*3)%540+540)%540-60,suolo+18,30,5)}
 // aereo
 const su=Math.min(1,Math.max(0,s-1.2)/2.5),px=110+su*80,py=404-su*190+(vola?Math.sin(s*5)*3:0);
 x.save();x.translate(px,py);x.rotate(-.32*Math.min(1,su*2));
 if(stato==="perso"){x.font="70px serif";x.textAlign="center";x.fillText("💥",0,20)}else{
  if(vola)for(let i=0;i<16;i++){x.fillStyle=`rgba(255,${120+i*7},40,${.8-i/20})`;x.beginPath();x.arc(-52-i*9,Math.random()*6-3,8-i*.4,0,7);x.fill()}
  const P=(c,d)=>{x.fillStyle=c;x.fill(new Path2D(d))};
  P("#8b1028","M-48 -6L-62 -36L-44 -36L-24 -8Z");P("#eef2f8","M-55 -8Q0 -18 45 -10Q68 -2 58 6Q20 14 -40 9Z");P("#c9a24a","M-50 2L56 2L54 6L-46 7Z");P("#b9c2d0","M-4 2L-30 34L-12 34L24 3Z");P("#333","M2 14h18v8H2Z");
  x.fillStyle="#1d4ed8";for(let i=0;i<7;i++)x.fillRect(-30+i*9,-7,5,5);P("#1d4ed8","M44 -10L56 -4L44 -2Z");x.fillStyle="#8b1028";x.font="italic 700 9px Georgia";x.fillText("ELYZAR",-14,6)}
 x.restore();
 x.textAlign="center";x.font="900 54px Georgia";x.fillStyle=stato==="perso"?"#ff4560":"#fff3c0";x.fillText(m.toFixed(2)+"x",200,80);x.font="700 16px Georgia";x.fillStyle="#fff";x.fillText(msg,200,108);x.fillText(alt<.7?"CITY":alt<1.6?"CLOUDS":alt<2.5?"STRATOSPHERE":alt<3.5?"SPACE":"∞ DEEP SPACE",200,450);
}
const aggiorna=()=>{A.extra.textContent="⭐ "+punti();$("airH").textContent=storia.map(v=>v.toFixed(2)+"x").join("  ·  ");bV.textContent=stato==="volo"?(posta?"CASH OUT "+Math.floor(posta*m):"IN FLIGHT"):"TAKE OFF";bV.disabled=stato==="volo"&&!posta};
const incassa=a=>{const v=Math.floor(posta*a);posta=0;punti(v);msg="CASHED OUT "+v;suono(990,.4);if(a>=3)E.festa?.();aggiorna()};
function volo(t){
 m=Math.exp(Math.max(0,(t-t0)/1000-1.2)*.16);const auto=+$("airA").value;
 if(posta&&auto>1&&m>=auto&&auto<=limite)incassa(auto);
 if(m>=limite){m=limite;stato="perso";msg=posta?"FLIGHT LOST":msg;posta=0;storia=[limite,...storia].slice(0,7);suono(90,.6);disegna(t);aggiorna();return}
 if(posta)bV.textContent="CASH OUT "+Math.floor(posta*m);disegna(t);raf=requestAnimationFrame(volo)}
const bV=btn("TAKE OFF",()=>{
 if(stato==="volo"){if(posta)incassa(m);return}
 const p=Math.floor(+$("airP").value);if(!(p>=10)||p>punti()){msg="CHECK YOUR BET";disegna(0);return}
 punti(-p);posta=p;stato="volo";msg="";m=1;limite=Math.max(1,.96/(1-Math.random()));t0=performance.now();aggiorna();raf=requestAnimationFrame(volo)},"go");
$("airB").append(bV);
E.air=()=>{if(stato!=="volo"){stato="attesa";m=1;msg="READY FOR TAKE-OFF";disegna(0)}aggiorna();A.apri()};
// closing mid-flight cashes the bet out at the current multiplier
A.chiuso=()=>{if(stato==="volo"){if(posta)incassa(m);cancelAnimationFrame(raf);stato="attesa"}};
// ---------- collegamenti ----------
$("lbRighe")?.addEventListener("click",e=>{const n=e.target.closest(".lbArte")?.getAttribute("aria-label");const f=n==="Elyzar 777"?slot:n==="Elyzar Air"?E.air:null;if(f){e.stopImmediatePropagation();e.preventDefault();f()}},true);
const primo=document.querySelector("#lbNav button");
if(primo){primo.innerHTML='<i style="font:900 15px Georgia;color:#f3d98c">777</i>Slot';primo.addEventListener("click",e=>{e.stopImmediatePropagation();slot()},true)}
})();
