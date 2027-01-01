/* ELYZAR mod11: arcade elegante (disegni al posto delle emoji) e traduzione delle schermate nuove */
(()=>{
const $=i=>document.getElementById(i),area=$("gxArea");if(!area||window.elyEleg)return;window.elyEleg=1;
stile(`
#gxArea{display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:280px;background:radial-gradient(ellipse at 50% 30%,#14543a,#082a1d 60%,#04150f)!important;border:10px solid #3b1c0d!important;border-radius:130px/60px!important;box-shadow:0 0 0 2px #d8b45a,inset 0 0 0 2px #d8b45a88,inset 0 0 50px #000c,0 18px 40px #000!important}
#gxArea .gxG{width:100%;border-radius:14px}#gxArea:has(.gxG){border-radius:28px!important}
#gxArea .gxG button{background:linear-gradient(145deg,#1d1518,#0b0809)!important;border:1px solid #d8b45a66!important;border-radius:10px!important;font-family:Georgia,serif;color:#e9cd85!important}
#gxArea .gxG button.ok{background:radial-gradient(#1c7a55,#0a3525)!important}#gxArea .gxG button.ko{background:radial-gradient(#9b1230,#3d0411)!important}#gxArea .gxG button.on{background:linear-gradient(#f3d98c,#a8761f)!important;color:#1a0d05!important}
.gxBig{font-family:Georgia,serif;color:#f3d98c;display:flex;gap:16px;justify-content:center}
.gxCard{position:relative;width:96px;height:138px;line-height:138px;font-weight:700;background:linear-gradient(160deg,#fffdf6,#e8dfc8)}.gxCard:before,.gxCard:after{content:attr(data-s);position:absolute;font-size:22px;line-height:1}.gxCard:before{top:7px;left:8px}.gxCard:after{bottom:7px;right:8px;transform:rotate(180deg)}.gxCard.r{color:#b00020}
#gxMsg{font-family:Georgia,serif;font-style:italic}
.ico{width:100px;height:100px;vertical-align:middle}.gxG .ico{width:70%;height:70%}
`);
const svg=c=>`<svg class="ico" viewBox="0 0 100 100"><defs><linearGradient id="eo" x2="1" y2="1"><stop stop-color="#fff3c0"/><stop offset=".5" stop-color="#d8a93f"/><stop offset="1" stop-color="#7a4d05"/></linearGradient></defs>${c}</svg>`;
const moneta=f=>svg(`<circle cx="50" cy="52" r="46" fill="#5c3a04"/><circle cx="50" cy="48" r="46" fill="url(#eo)"/><circle cx="50" cy="48" r="36" fill="none" stroke="#7a4d05" stroke-width="2" stroke-dasharray="3 3"/>${f}`);
const dado=n=>svg(`<rect x="8" y="8" width="84" height="84" rx="18" fill="#a50f2c" stroke="#f3d98c" stroke-width="3"/>`+[[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]][n].map(([a,b])=>`<circle cx="${50+a*23}" cy="${50+b*23}" r="8" fill="#fff"/>`).join(""));
const ICO={
"👑":moneta('<path d="M26 64L22 32L38 46L50 24L62 46L78 32L74 64Z" fill="#6b4304"/>'),
"✖️":moneta('<text x="50" y="66" text-anchor="middle" font-family="Georgia" font-weight="900" font-size="50" fill="#6b4304">E</text>'),
"🪙":moneta('<text x="50" y="64" text-anchor="middle" font-family="Georgia" font-size="44" fill="#6b4304">♠</text>'),
"💎":svg('<path d="M14 38L32 16H68L86 38L50 88Z" fill="#3fd8f5"/><path d="M14 38H86L50 88Z" fill="#0d8fbd"/><path d="M32 16L40 38L50 16L60 38L68 16" fill="#d4f8ff"/>'),
"💣":svg('<circle cx="44" cy="60" r="32" fill="#16161a" stroke="#d8b45a" stroke-width="3"/><path d="M62 36q8-22 24-14" fill="none" stroke="#d8b45a" stroke-width="5"/><circle cx="87" cy="23" r="8" fill="#ff8a00"/><circle cx="33" cy="49" r="7" fill="#fff5"/>'),
"⭐":svg('<path d="M50 8L62 38L94 40L69 60L78 92L50 73L22 92L31 60L6 40L38 38Z" fill="url(#eo)"/>'),
"💀":svg('<path d="M50 12C24 12 14 32 18 52L32 66V84H68V66L82 52C86 32 76 12 50 12Z" fill="#eee6d6"/><circle cx="36" cy="46" r="9" fill="#300"/><circle cx="64" cy="46" r="9" fill="#300"/>'),
"🎁":svg('<rect x="16" y="40" width="68" height="46" rx="5" fill="#7a0a1e"/><rect x="10" y="28" width="80" height="18" rx="4" fill="#a50f2c"/><path d="M44 28h12v58H44Z" fill="url(#eo)"/><path d="M50 28C20 6 20 30 50 28C80 30 80 6 50 28" fill="none" stroke="#d8a93f" stroke-width="6"/>')
};
const chiavi=Object.keys(ICO),re=new RegExp("("+chiavi.join("|")+"|[⚀-⚅])","u");
const vesti=()=>{
 area.querySelectorAll(".gxBig,.gxG button").forEach(e=>{if(e.children.length||!re.test(e.textContent))return;e.innerHTML=e.textContent.split(new RegExp(re,"gu")).map(p=>ICO[p]||(/^[⚀-⚅]$/u.test(p)?dado("⚀⚁⚂⚃⚄⚅".indexOf(p)):p)).join("")});
 area.querySelectorAll(".gxCard:not([data-s])").forEach(c=>{const s="♠♥♦♣"[Math.random()*4|0];c.dataset.s=s;c.classList.add("notranslate");if("♥♦".includes(s))c.classList.add("r")});
};
new MutationObserver(vesti).observe(area,{childList:true,subtree:true});
// schermate nuove in italiano e albanese
const col={it:0,sq:1}[$("language")?.value];if(col===undefined)return;
const D={"Settings":["Impostazioni","Cilësimet"],"⚙️ Settings":["⚙️ Impostazioni","⚙️ Cilësimet"],"Language":["Lingua","Gjuha"],"App sounds":["Suoni app","Tingujt"],"Light theme":["Tema chiaro","Tema e çelët"],"Gold particles":["Particelle oro","Grimcat e arta"],"On":["Sì","Po"],"Off":["No","Jo"],"Daily Bonus":["Bonus del giorno","Bonusi ditor"],"Scratch with your finger":["Gratta con il dito","Gërvisht me gisht"],"No win":["Nessun premio","Pa çmim"],"Not this time. Come back tomorrow.":["Non questa volta. Torna domani.","Jo këtë herë. Kthehu nesër."],"SPIN":["GIRA","RROTULLO"],"GOOD LUCK":["BUONA FORTUNA","FAT I MBARË"],"SPINNING…":["IN GIRO…","PO RROTULLOHET…"],"TRY AGAIN":["RIPROVA","PROVO PËRSËRI"],"TAKE OFF":["DECOLLA","NGRIHU"],"IN FLIGHT":["IN VOLO","NË FLUTURIM"],"Demo points, no value.":["Punti demo, senza valore.","Pikë demo, pa vlerë."]};
const tr=r=>{const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const v=D[n.nodeValue]?.[col];if(v)n.nodeValue=v}};
const segui=e=>{if(!e||e.dataset.tr)return;e.dataset.tr=1;tr(e);new MutationObserver(()=>tr(e)).observe(e,{childList:true,subtree:true,characterData:true})};
["elySet","elySlot","elyAir","elyBonus"].forEach(i=>segui($(i)));
$("mDlg")&&new MutationObserver(()=>tr($("mDlg"))).observe($("mDlg"),{childList:true,subtree:true});
})();
