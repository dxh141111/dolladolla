/* ELYZAR mod6: copertine illustrate originali */
(()=>{
const righe=document.getElementById("lbRighe");if(!righe)return;
stile(`.lbArte.art,#gxList button.art{background-size:cover!important;background-position:center!important;font-size:0!important;aspect-ratio:1/1!important}
.lbArte.art:before,#gxList button.art:before{display:none}
#gxList button.art{display:flex;align-items:flex-end;justify-content:center;padding:0 0 9px;font:900 16px Georgia,serif!important;text-shadow:0 2px 4px #000,0 0 10px #000}`);
const R=(x,y,w,h,f,r=0,e="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const C=(x,y,r,f,e="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const P=(d,f,e="")=>`<path d="${d}" fill="${f}" ${e}/>`;
const T=(x,y,t,s,f="#fff",e="")=>`<text x="${x}" y="${y}" font-family="Georgia,serif" font-weight="900" font-size="${s}" text-anchor="middle" fill="${f}" ${e}>${t}</text>`;
const G="url(#o)",bordo='stroke="#7a4d05" stroke-width="3"';
const chip=(x,y,r,f)=>C(x,y+4,r,"#0007")+C(x,y,r,f)+C(x,y,r*.82,"none",`stroke="#fff" stroke-width="${r*.22}" stroke-dasharray="${r*.4} ${r*.35}"`)+C(x,y,r*.5,f,'stroke="#f6c453" stroke-width="2"');
const carta=(x,y,a,v,s)=>`<g transform="translate(${x} ${y}) rotate(${a})">`+R(-27,-39,54,78,"#fff",7,'stroke="#c9a24a" stroke-width="2"')+T(-13,-17,v,19,"♥♦".includes(s)?"#c8102e":"#111")+T(3,22,s,38,"♥♦".includes(s)?"#c8102e":"#111")+"</g>";
const dado=(x,y,a,p)=>`<g transform="translate(${x} ${y}) rotate(${a})">`+R(-27,-23,56,56,"#6d0a1c",11)+R(-30,-30,56,56,"url(#d)",11)+p.map(([i,j])=>C(-2+i*15,-2+j*15,5.5,"#fff")).join("")+"</g>";
const ruota=(x,y,r,col,n)=>C(x,y,r+9,G)+Array.from({length:n},(_,i)=>{const a=i/n*6.283,b=(i+1)/n*6.283;return P(`M${x} ${y}L${x+r*Math.cos(a)} ${y+r*Math.sin(a)}A${r} ${r} 0 0 1 ${x+r*Math.cos(b)} ${y+r*Math.sin(b)}Z`,col[i%col.length])}).join("")+C(x,y,r*.3,G,bordo);
const gemma=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">`+P("M-30-10L-16-28H16L30-10L0 30Z","#38e1ff")+P("M-30-10H30L0 30Z","#0a93c9")+P("M-16-28L-8-10L0-28L8-10L16-28","#c8f7ff")+"</g>";
const dorso=(t,x,y,s)=>T(x,y,t,s,G,bordo);
const ARTE={
"Pistola":[0,P("M28 78H150V66H166V100H112L104 114H88L80 108L66 150Q60 166 42 160L34 154L52 98L28 96Z","url(#m)",'stroke="#111" stroke-width="3"')+P("M66 108L52 156L40 152L54 104Z","#7a3b14")+R(72,78,44,26,"#8b93a3",8,'stroke="#222" stroke-width="2"')+P("M88 104q4 24 24 0","none",'stroke="#cfd5df" stroke-width="4"')+C(176,80,13,"#ffd000")+P("M168 66l8 8 14-10-6 14 16 4-16 5 6 14-14-9","#ff7a00")],
"Elyzar 777":[350,R(20,48,160,100,G,14)+[30,80,130].map(x=>R(x,58,40,80,"#fff",6)+T(x+20,113,"7",52,"#d90429",bordo)).join("")+chip(38,160,18,"#b91c1c")+chip(162,160,18,"#1d4ed8")],
"Elyzar Air":[225,P("M10 170Q90 160 150 80","none",'stroke="#f6c453" stroke-width="6" stroke-dasharray="4 9"')+P("M178 36L150 96L122 112L40 96L54 82L106 80L80 34L96 30L138 66Z","#e11d48",'stroke="#fff" stroke-width="3"')+T(104,150,"x100",38,G,bordo)],
"Roulette":[140,ruota(100,96,66,["#c8102e","#111","#c8102e","#111","#0b8a4a","#111"],18)+C(137,58,8,"#fff")],
"Blackjack 21":[150,carta(72,88,-14,"A","♠")+carta(122,88,12,"K","♥")+chip(52,152,20,"#111")+dorso("21",140,162,42)],
"Corse TV":[30,P("M36 112Q50 82 92 90L124 82L142 48L156 52L172 74L164 82L150 76L142 108L120 122L142 158L130 162L104 128L78 126L58 164L46 160L58 122Q40 130 22 150Q20 120 36 112Z","#b8682c",'stroke="#2b1204" stroke-width="3"')+P("M138 50Q112 60 108 84L124 82Z","#2b1204")+C(110,56,11,"#ffd7b0")+P("M96 66L118 66L112 92L92 88Z","#2563eb")],
"Gratta e vinci":[45,`<g transform="rotate(-10 100 96)">`+R(38,40,124,112,G,12)+R(48,70,104,70,"#b8bfca",6)+P("M50 128L80 76H108L70 138Z","#fff")+T(124,122,"💰",34)+T(100,63,"WIN",24,"#7a0a1e")+"</g>"+C(150,150,17,"url(#m)",bordo)],
"Ruota":[290,ruota(100,100,64,["#c8102e","#f6c453","#1d4ed8","#0b8a4a","#7e22ce"],10)+P("M88 20H112L100 48Z","#fff",bordo)],
"Biliardo":[125,P("M14 178L112 92","none",'stroke="#d9a35b" stroke-width="9" stroke-linecap="round"')+[[132,62,"#111","8"],[106,50,"#f59e0b","1"],[158,48,"#1d4ed8","2"],[146,90,"#c8102e","3"]].map(([x,y,f,n])=>C(x,y,21,f)+C(x,y,10,"#fff")+T(x,y+5,n,14,"#111")+C(x-8,y-9,4,"#fff8")).join("")+C(86,120,15,"#fff")],
"Coin Flip":[40,`<ellipse cx="100" cy="92" rx="62" ry="66" fill="#7a4d05"/>`+C(92,88,62,G,bordo)+C(92,88,48,"none",bordo)+T(92,108,"E",60,"#7a4d05")+P("M168 46q18 40-2 82M22 134q-12-24-4-52","none",'stroke="#fff8" stroke-width="5"')],
"Dice":[345,dado(70,82,-15,[[-1,-1],[0,0],[1,1]])+dado(134,112,18,[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]])],
"Limbo":[260,P("M100 18Q134 52 126 112H74Q66 52 100 18Z","url(#m)")+C(100,66,14,"#38bdf8",bordo)+P("M74 90L52 130L76 118ZM126 90L148 130L124 118Z","#e11d48")+P("M82 116Q100 182 118 116Z","#ff8a00")+P("M90 116Q100 156 110 116Z","#ffe100")],
"Dragon Tiger":[10,R(0,0,100,200,"#1d4ed855")+R(100,0,100,200,"#ea580c66")+T(50,112,"龍",70,"#ffe9a0")+T(150,112,"虎",70,"#ffe9a0")+T(100,156,"VS",34)],
"Mystery Boxes":[280,R(46,88,108,70,"#c8102e",8)+R(38,66,124,28,"#e11d48",7)+R(90,66,20,92,G)+P("M100 66Q60 20 52 48Q54 68 100 66Q140 20 148 48Q146 68 100 66","none",'stroke="#f6c453" stroke-width="9"')+T(40,42,"?",32)+T(166,50,"?",40)],
"Hi-Lo":[190,carta(100,92,0,"Q","♦")+P("M38 40L62 76H14Z","#22c55e")+P("M162 152L186 116H138Z","#ef4444")],
"Mines":[210,C(84,108,48,"url(#m)")+R(100,52,26,20,"#555",3,'transform="rotate(35 113 62)"')+P("M122 52q18-28 36-12","none",'stroke="#d9a35b" stroke-width="5"')+P("M158 26l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1Z","#ffd000")+C(66,90,10,"#fff5")+gemma(148,128,1)],
"Tower":[320,[0,1,2,3].map(i=>R(48+i*9,142-i*32,104-i*18,28,i%2?"#a8741a":G,5,bordo)).join("")+gemma(100,30,.6)],
"Keno":[170,[[58,70,"#c8102e",7],[112,54,"#1d4ed8",23],[150,100,"#f59e0b",11],[70,128,"#7e22ce",38],[122,134,"#0b8a4a",4]].map(([x,y,f,n])=>C(x,y,31,f)+C(x,y,17,"#fff")+T(x,y+7,n,19,"#111")+C(x-13,y-15,6,"#fff7")).join("")],
"Plinko":[245,[0,1,2,3,4].map(r=>Array.from({length:r+2},(_,i)=>C(100+(i-(r+1)/2)*30,36+r*26,5,"#fff")).join("")).join("")+C(115,72,13,G,bordo)+[10,3,1,3,10].map((v,i)=>R(22+i*32,164,28,24,v>2?"#e11d48":"#334155",4)+T(36+i*32,180,v,13)).join("")]
};
const url=n=>{const [h,m]=ARTE[n];return 'url("data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><radialGradient id="b" cy=".4"><stop stop-color="hsl(${h},80%,42%)"/><stop offset="1" stop-color="hsl(${h},85%,7%)"/></radialGradient><linearGradient id="o" x2="0" y2="1"><stop stop-color="#fff3b0"/><stop offset=".5" stop-color="#f6c453"/><stop offset="1" stop-color="#b87d14"/></linearGradient><linearGradient id="m" x2="0" y2="1"><stop stop-color="#eef1f6"/><stop offset="1" stop-color="#454c5a"/></linearGradient><linearGradient id="d" x2="1" y2="1"><stop stop-color="#ff5470"/><stop offset="1" stop-color="#a50f2c"/></linearGradient></defs>`+R(0,0,200,200,"url(#b)")+Array.from({length:12},(_,i)=>P("M100 90L86-90H114Z","#ffffff0d",`transform="rotate(${i*30} 100 90)"`)).join("")+m+[[22,26],[178,20],[186,120],[14,108]].map(([x,y])=>P(`M${x} ${y-9}l3 6 6 3-6 3-3 6-3-6-6-3 6-3Z`,"#fff6c8")).join("")+"</svg>")+'")'};
const vesti=(b,n)=>{if(!ARTE[n]||b.classList.contains("art"))return;b.classList.add("art");b.style.setProperty("background-image",url(n),"important")};
const applica=()=>{righe.querySelectorAll(".lbArte").forEach(b=>vesti(b,b.closest(".lbPist")?"Pistola":b.getAttribute("aria-label")))};
new MutationObserver(applica).observe(righe,{childList:true,subtree:true});applica();
const nomi=["Coin Flip","Dice","Limbo","Dragon Tiger","Mystery Boxes","Hi-Lo","Mines","Tower","Keno","Plinko"];
document.querySelectorAll("#gxList button").forEach((b,i)=>{vesti(b,nomi[i]);b.textContent=nomi[i]});
window.elyArte=url;
})();
