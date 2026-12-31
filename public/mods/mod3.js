/* ELYZAR mod3: pistola, grafica scura, sigle lingue, traduzione */
stile("#rv{margin:22px 0;padding:12px;border:3px solid #c5a65e;border-radius:18px;background:#120808;box-shadow:0 0 18px 4px #e0102b99;text-align:center;color:#fff}\n#rv canvas{display:block;width:100%;border-radius:14px}\n#rv button,#rv select{margin:8px 3px 0;padding:12px 14px;border:0;border-radius:10px;background:#c5a65e;color:#111;font-weight:bold}\n#rv .sp{background:#e0102b;color:#fff;font-size:20px}\nbody.lb,body{background:#0a0c12!important}.dice-background{display:none!important}\nheader.top{background:#0d1018!important;border-bottom:1px solid #232a3a!important}\n#language{background:#151a25!important;border-color:#232a3a!important;color:#fff;width:auto;font-size:13px;padding:6px 4px}\n.lbBan:first-child{display:block!important;height:auto!important;align-self:flex-start}.lbBan:first-child img{height:auto!important;display:block}.lbBan:first-child div{display:none}.brand{text-decoration:none!important}\n#lbSaldo{background:#151a25!important;border-color:#232a3a!important;color:#fff!important}\n.lbBan,#lbCerca,#lbTab,#lbBack,.lbTit button{background:#151a25!important;border-color:#232a3a!important}\n.lbTit button,#lbBack{color:#dfe4ee!important}.lbArte{border-color:#232a3a!important;aspect-ratio:1/1!important}\n#lbTab button.on{background:linear-gradient(135deg,#f0445f,#c01040)!important}\n#lbNav{background:#0d1018!important;border-color:#232a3a!important;padding:9px 0 calc(12px + env(safe-area-inset-bottom,0px))!important}\n#lbNav button{color:#8b95aa!important;font-size:12px!important}#lbNav button.on{color:#fff!important}\n#lbNav i{margin-inline:auto!important;width:44px;height:30px;border-radius:14px;display:grid!important;place-items:center}\n#lbNav .on i{background:#3a1220!important;color:#ff6b81}\n#lbNav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2}\nbody.lb{padding-bottom:100px!important}\n#rv{background:#121620!important;border:1px solid #232a3a!important;box-shadow:none!important}\n");
(()=>{
const dash=document.getElementById("dashboard");
if(!dash)return;
const vecchio=document.getElementById("rv");if(vecchio){vecchio.remove()}
const box=document.createElement("div");box.id="rv";
box.innerHTML='<h3>🎯 ELYZAR Pistola</h3><canvas width="600" height="420"></canvas><p class="m">Scegli e carica il tamburo</p><select class="bet" aria-label="Puntata"><option>10</option><option>50</option><option>100</option></select><select class="col" aria-label="Colpi"><option value="1">1 colpo</option><option value="2">2 colpi</option><option value="3">3 colpi</option></select><br><button type="button" class="car">CARICA E GIRA</button><button type="button" class="sp" disabled>SPARA AL BERSAGLIO</button><button type="button" class="inc" disabled>INCASSA</button><p>Punti di allenamento: <b class="pt notranslate">1000</b> (senza valore)</p>';
dash.appendChild(box);
const q=s=>box.querySelector(s),c=box.querySelector("canvas"),x=c.getContext("2d"),car=q(".car"),sp=q(".sp"),inc=q(".inc");
let punti=1000,camere=[],i=0,molt=1,puntata=10,attivo=false,occupato=false,ang=0,meta=0,rinculo=0,lampo=0,rosso=0,fori=[],parti=[],audio;
const msg=t=>q(".m").textContent=t;
function suono(f,d,v,tipo="square"){try{audio=audio||new AudioContext();const o=audio.createOscillator(),g=audio.createGain();o.type=tipo;o.frequency.setValueAtTime(f,audio.currentTime);o.frequency.exponentialRampToValueAtTime(f/3,audio.currentTime+d);g.gain.value=v;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch{}}
const tasti=()=>{car.disabled=attivo||occupato;sp.disabled=!attivo||occupato;inc.disabled=!attivo||occupato||molt===1;q(".bet").disabled=q(".col").disabled=attivo;inc.textContent=attivo&&molt>1?"INCASSA "+Math.floor(puntata*molt):"INCASSA"};
car.onclick=()=>{
 puntata=+q(".bet").value;if(punti<puntata)punti=1000;punti-=puntata;q(".pt").textContent=punti;
 camere=[0,0,0,0,0,0];for(let n=+q(".col").value;n;){const k=Math.floor(Math.random()*6);if(!camere[k]){camere[k]=1;n--}}
 i=0;molt=1;attivo=true;occupato=true;fori=[];rosso=0;meta=ang+Math.PI*8;msg("Il tamburo gira...");tasti();
 for(let n=0;n<14;n++)setTimeout(()=>suono(900,.03,.08),n*n*7);
 setTimeout(()=>{occupato=false;msg("Spara al bersaglio");tasti()},1500);
};
sp.onclick=()=>{
 occupato=true;tasti();msg("...");suono(200,.08,.1);
 setTimeout(()=>{
  const piena=camere[i],liberi=6-i,veri=camere.slice(i).reduce((a,b)=>a+b);
  i++;meta+=Math.PI/3;
  if(piena){
   attivo=false;lampo=1;rinculo=1;rosso=1;suono(160,.7,.5,"sawtooth");navigator.vibrate?.(250);
   fori.push({x:505+Math.random()*30-15,y:170+Math.random()*30-15});
   for(let n=0;n<60;n++)parti.push({x:500,y:170,vx:(Math.random()-.5)*14,vy:(Math.random()-.7)*12,v:50,c:n%2?"#c98b4b":"#ffd000"});
   msg("💥 BANG! Puntata persa.");
  }else{
   molt=molt*liberi/(liberi-veri)*(molt===1?.96:1);suono(1400,.05,.2);
   msg("Click! A vuoto. Ora x"+molt.toFixed(2));
   if(6-i<=veri)incassa();
  }
  occupato=false;tasti();
 },700);
};
function incassa(){
 const v=Math.floor(puntata*molt);punti+=v;q(".pt").textContent=punti;attivo=false;msg("Incassati "+v+" punti!");
 [523,659,784,1047].forEach((f,n)=>setTimeout(()=>suono(f,.3,.12,"triangle"),n*100));
 for(let n=0;n<90;n++)parti.push({x:Math.random()*600,y:-Math.random()*150,vx:0,vy:3+Math.random()*4,v:110,c:"#ffd000"});
 tasti();
}
inc.onclick=incassa;
const tondo=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const poli=(f,...p)=>{x.fillStyle=f;x.beginPath();x.moveTo(p[0],p[1]);for(let k=2;k<p.length;k+=2)x.lineTo(p[k],p[k+1]);x.closePath();x.fill()};
function disegna(){
 requestAnimationFrame(disegna);
 if(!box.offsetParent)return;
 ang+=(meta-ang)*.08;rinculo*=.9;lampo*=.82;
 x.save();if(lampo>.05)x.translate((Math.random()-.5)*20*lampo,(Math.random()-.5)*20*lampo);
 const g=x.createRadialGradient(300,180,30,300,210,380);g.addColorStop(0,rosso?"#5a1010":"#3a2a1a");g.addColorStop(1,"#070505");x.fillStyle=g;x.fillRect(-20,-20,640,460);
 [80,64,48,32,16].forEach((r,k)=>tondo(505,170,r,k%2?"#f4ead0":"#c1121f"));
 fori.forEach(f=>{tondo(f.x,f.y,11,"#3a2410");tondo(f.x,f.y,6,"#000")});
 x.save();x.translate(200,215);x.rotate(-rinculo*.3);x.translate(-200-rinculo*28,-215);
 const metallo=(y0,y1)=>{const m=x.createLinearGradient(0,y0,0,y1);[[0,"#2a2e36"],[.18,"#e9edf3"],[.38,"#8a919e"],[.7,"#3d424c"],[.85,"#6b7280"],[1,"#1b1e24"]].forEach(([p,c])=>m.addColorStop(p,c));return m};
 const forma2=(d,f)=>{const p=new Path2D(d);x.shadowColor="#000a";x.shadowBlur=8;x.fillStyle=f;x.fill(p);x.shadowBlur=0;x.strokeStyle="#111";x.lineWidth=2;x.stroke(p)};
 // impugnatura in legno
 const legno=x.createLinearGradient(50,220,150,330);legno.addColorStop(0,"#9a5a2c");legno.addColorStop(.5,"#6b3415");legno.addColorStop(1,"#2e1406");
 forma2("M112 188 C100 215 74 236 62 270 C52 300 38 318 46 340 C62 356 100 358 112 344 C118 312 128 270 160 236 L170 200 Z",legno);
 x.strokeStyle="#2e140688";x.lineWidth=1;for(let k=0;k<7;k++){x.beginPath();x.moveTo(108-k*5,212+k*8);x.bezierCurveTo(98-k*3,250+k*6,78-k,295,62+k*6,340);x.stroke()}
 tondo(100,262,8,"#c5a65e");tondo(100,262,3,"#5a4310");
 // grilletto e guardia
 x.strokeStyle="#777f8d";x.lineWidth=8;x.beginPath();x.moveTo(152,214);x.bezierCurveTo(146,262,224,268,228,206);x.stroke();
 x.strokeStyle="#c9ced8";x.lineWidth=7;x.lineCap="round";x.beginPath();x.moveTo(184,206);x.quadraticCurveTo(180,230,195+(occupato?-9:0),244);x.stroke();x.lineCap="butt";
 // canna, mirino e bacchetta
 forma2("M246 142 L398 142 L400 147 L400 178 L246 178 Z",metallo(142,178));
 forma2("M246 178 L360 178 L372 184 L366 194 L246 194 Z",metallo(178,194));
 forma2("M372 142 L386 126 L394 142 Z","#3d424c");
 x.fillStyle="#0007";for(let k=0;k<4;k++)x.fillRect(268+k*26,147,17,5);
 tondo(398,162,6,"#050505");
 // cane: si arma mentre spari
 x.save();x.translate(128,158);x.rotate(occupato?-.6:0);forma2("M0 6 C-8 -8 -22 -24 -40 -24 L-38 -15 C-26 -14 -20 -4 -18 10 Z",metallo(-24,10));x.restore();
 // castello
 forma2("M112 150 C126 134 146 132 160 134 L250 134 L254 206 L228 214 L152 216 C132 214 118 206 110 190 Z",metallo(132,216));
 // tamburo con scanalature che ruotano
 forma2("M164 138 L242 138 Q250 170 242 204 L164 204 Q156 170 164 138 Z",metallo(138,204));
 x.save();x.beginPath();x.rect(162,140,82,62);x.clip();const giro=(ang*30+i*22)%22;
 for(let k=-1;k<4;k++){const y=146+k*22+giro;x.fillStyle="#14171dcc";x.beginPath();x.roundRect(192,y,50,9,5);x.fill();x.fillStyle="#fff5";x.fillRect(196,y+9,42,1.5)}
 x.restore();
 [[134,170],[146,200],[232,208]].forEach(([a,b])=>{tondo(a,b,4,"#c9ced8");x.fillStyle="#333";x.fillRect(a-3,b-1,6,1.5)});
 x.fillStyle="#ffd76a";x.font="italic 900 15px Georgia";x.textAlign="left";x.fillText("ELYZAR .38",292,170);
 x.restore();
 if(lampo>.05){const r=90*lampo;x.globalAlpha=Math.min(1,lampo*2);poli("#ff9d00",400,162,400+r,162-r*.6,400+r*.7,162,400+r*1.3,162+r*.1,400+r*.8,162+r*.5);tondo(410,162,26*lampo,"#fff7c0");x.globalAlpha=1}
 // tamburo ingrandito
 tondo(505,335,70,"#555c6b");tondo(505,335,64,"#2b2f38");
 for(let k=0;k<6;k++){const a=-Math.PI/2+k*Math.PI/3+i*Math.PI/3-ang,px=505+Math.cos(a)*42,py=335+Math.sin(a)*42;tondo(px,py,17,"#0a0a0a");
  const vista=k<i||(!attivo&&camere.length&&i);if(vista)tondo(px,py,12,camere[k]?"#ffd000":"#3a3f4a")}
 tondo(505,335,10,"#c5a65e");poli("#e0102b",290,252,310,252,505,268);
 x.fillStyle="#fff";x.font="900 44px Arial";x.textAlign="left";if(attivo||molt>1)x.fillText("x"+molt.toFixed(2),20,60);x.textAlign="start";
 parti=parti.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.15;x.fillStyle=p.c;x.fillRect(p.x,p.y,6,8);return --p.v>0});
 x.restore();
}
disegna();
})();
(()=>{
const dash=document.getElementById("dashboard"),righe=document.getElementById("lbRighe"),pist=document.getElementById("rv");
if(dash&&righe&&pist){
 const apri=()=>{[...dash.children].forEach(e=>e.classList.toggle("mostra",e===pist||e.id==="lbBack"));scrollTo(0,0)};
 const aggiungi=()=>{
  if(righe.querySelector(".lbPist"))return;
  const tab=[...document.querySelectorAll("#lbTab button")].findIndex(b=>b.classList.contains("on"));
  const q=document.getElementById("lbCerca").value.trim().toLowerCase();
  if(q?!"pistola revolver".includes(q):![0,2].includes(tab))return;
  const r=righe.querySelector(".lbScorri,.lbGriglia");if(!r)return;
  if(q&&!r.querySelector(".lbCard"))r.textContent="";
  const c=document.createElement("div");c.className="lbCard lbPist";
  c.innerHTML='<button type="button" class="lbArte" style="background:linear-gradient(145deg,#8d0f1e,#080808)">🔫</button><b>Pistola</b><span>Elyzar</span>';
  c.querySelector("button").onclick=apri;r.prepend(c);
 };
 new MutationObserver(aggiungi).observe(righe,{childList:true,subtree:true});aggiungi();
}
const ic=['<path d="M4 20V5l8-2 8 2v15M8 20v-6h8v6"/>','<circle cx="12" cy="12" r="2"/><path d="M7 7a7 7 0 000 10M17 7a7 7 0 010 10"/>','<rect x="3" y="7" width="13" height="13" rx="3"/><path d="M8 4h9a3 3 0 013 3v9"/>','<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C8 7 7 3 9 3s3 4 3 4 1-4 3-4 1 4-3 4"/>','<path d="M4 7h16M4 12h16M4 17h16"/>'];
document.querySelectorAll("#lbNav i").forEach((e,i)=>e.innerHTML='<svg viewBox="0 0 24 24">'+ic[i]+'</svg>');
document.querySelectorAll("#language option").forEach(o=>{const f=o.textContent.trim().split(" ")[0];o.textContent=f+" "+(o.value==="sq"?"AL":o.value.toUpperCase())});
if(!document.querySelector('script[src^="/traduci.js"]')){const t=document.createElement("script");t.src="/traduci.js";document.body.appendChild(t)}
})();