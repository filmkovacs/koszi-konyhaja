(function(){
"use strict";
const FOODS=window.FOODS, BASE=window.RECIPES, ART=window.ART;
let ALL=BASE.slice(), byId={};
const CATS=[["reggeli","Reggeli"],["csirke","Csirke"],["teszta","Tészta és gnocchi"],["gyros","Gyros és utcai kaják"],["indiai","Indiai"],["tenger","Tenger gyümölcsei"],["edes","Édes, de fehérjés"],["csalad","Családi"]];
const SRCH=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`;
// Kevésbé ismert hozzávalók rövid magyarázata (a hozzávalólistában jelenik meg)
const GLOSS=[[/skyr/i,"Izlandi sűrű joghurt, nagyon sok fehérjével. A tejespultnál, a joghurtok között találod."],[/cottage/i,"Szemcsés, enyhe friss sajt, sok fehérjével."],[/passata/i,"Áttört, sűrű paradicsomlé üvegben, a paradicsomkonzervek mellett."],[/pankó/i,"Japán zsemlemorzsa, nagyobb pelyhekkel, ropogósabb bundát ad."],[/edamame/i,"Zöld szójabab, a fagyasztott zöldségek között találod."],[/bulgur/i,"Előfőzött, tört búza. Csak le kell önteni forró vízzel."],[/orzo/i,"Rizsszem alakú tészta."],[/garam masala/i,"Indiai fűszerkeverék (kömény, koriander, fahéj, kardamom). Fűszerboltban vagy a nagyobb boltokban kapható."],[/sriracha/i,"Csípős thai chiliszósz, a világkonyhás polcon."],[/salsa/i,"Mexikói paradicsomos-chilis mártogatós, üvegben kapható."],[/currypaszta/i,"Fűszerpaszta curryhez, üvegben, az ázsiai polcon."],[/tandoori/i,"Indiai fűszerkeverék grillezett húsokhoz."],[/teriyaki/i,"Édeskés japán szójás szósz, üvegben kapható."],[/juharszirup/i,"Kanadai édesítőszirup, a mézek mellett."],[/zabliszt/i,"Ledarált zabpehely. Otthon aprítóban 1 perc alatt elkészül."],[/kókusztej/i,"Konzerv kókusztej, a light változat kevesebb zsírral."],[/lecsópaprika/i,"Sárga, vékony húsú magyar paprika."]];
const LILA=()=>store.get("accent","")==="lila";
function applyAccent(){const d=document.documentElement;if(LILA())d.dataset.accent="lila";else delete d.dataset.accent;const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=LILA()?"#a46ad9":"#ff7a00"}
const CATNAME=Object.fromEntries(CATS);
// Az ajándék fűszerek (Fűszerbár)
const SPICES=[["gulyas","Gulyás Cuvée","Mesterkeverék gulyáshoz, pörkölthöz, paprikás ételekhez"],["fokhagymas","Extra fokhagymás","Ínyenc fokhagymás keverék csirkéhez, garnélához, gyroshoz"],["steak","Pecsenye-grill-steak","Steakhez, darált húshoz, grillhez"],["nagymama","Nagymama Grill","Tepsis csirkéhez, krumplihoz, sütős fogásokhoz"],["chili","Chilipehely maggal","Csípősség a felnőttek adagjába: tésztához, curryhez, wokhoz"]];
const SPNAME=Object.fromEntries(SPICES.map(x=>[x[0],x[1]]));
const jar=c=>`<svg viewBox="0 0 40 48" aria-hidden="true"><rect x="9" y="4" width="22" height="8" rx="2" fill="#111"/><path d="M7 14 H33 V40 Q33 44 29 44 H11 Q7 44 7 40 Z" fill="${c}" stroke="#111" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="22" width="16" height="12" rx="2" fill="#fff" stroke="#111" stroke-width="2"/></svg>`;
const JARC={gulyas:"#e0442b",fokhagymas:"#f3e7c4",steak:"#8a5a3c",nagymama:"#ffb020",chili:"#d81e1e"};
const SHORT={reggeli:"Reggeli",csirke:"Csirke",teszta:"Tészta",gyros:"Gyros",indiai:"Indiai",tenger:"Tenger",edes:"Édes",csalad:"Családi"};
const WEEK1=new Date(2026,11,21); // 2026. december 21., hétfő: az első heti új adag (az átadás dec. 16.)
const DAY=864e5;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---- tárolás ---- */
const store={get(k,d){try{const v=localStorage.getItem("koszi:"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("koszi:"+k,JSON.stringify(v))}catch(e){}}};
let favs=new Set(store.get("favs",[]));
let shop=store.get("shop",[]); // {id, txt, from, done}
let cooked=store.get("cooked",{}); // id -> darab
let servings=store.get("servings",{});

/* ---- receptek, makrók, heti feloldás ---- */
function today(){const q=new URLSearchParams(location.search).get("nap");const d=q?new Date(q):new Date();return isNaN(d)?new Date():d}
function weekNo(){return Math.floor((today()-WEEK1)/(7*DAY))+1} // dec. 14. előtt <= 0
function unlocked(r){return !r.w||r.w<=weekNo()}
function unlockDate(w){return new Date(WEEK1.getTime()+(w-1)*7*DAY)}
const fmtDate=d=>d.toLocaleDateString("hu-HU",{month:"long",day:"numeric"});
const SUF=["","jén","án","án","én","én","án","én","án","én","én","én","én","án","én","én","án","én","án","én","án","én","én","án","én","én","án","én","án","én","án","én"];
const onDate=d=>d.toLocaleDateString("hu-HU",{month:"long"})+" "+d.getDate()+"-"+SUF[d.getDate()];
for(const r of ALL){
  let t=[0,0,0,0];
  for(const [f,g] of r.i){const v=FOODS[f];if(v)for(let j=0;j<4;j++)t[j]+=v[j]*g/100}
  r.mac=t.map(x=>Math.round(x/r.n));
  r.bomb=r.mac[1]>=35;
}
/* saját receptek: a telefonon tárolva */
let own=[];try{own=JSON.parse(localStorage.getItem("koszi:own")||"[]")}catch(e){}
function prepOwn(r){r.own=1;r.mac=(r.mk&&r.mk.some(x=>x!==""&&x>0))?r.mk.map(x=>x===""?"?":Math.round(+x)):null;r.bomb=!!(r.mac&&r.mac[1]>=35);r.s=r.s||"Saját recept, a saját kezed munkája.";return r}
function rebuild(){ALL=BASE.concat(own.map(prepOwn));byId=Object.fromEntries(ALL.map(r=>[r.id,r]))}
function saveOwn(){try{localStorage.setItem("koszi:own",JSON.stringify(own.map(({mac,bomb,...r})=>r)))}catch(e){toast("Nem sikerült menteni")}rebuild()}
rebuild();
const live=()=>ALL.filter(unlocked);
function weeklyNew(){
  const w=weekNo();
  if(w<1)return {title:"A hét receptjei",sub:`Az első heti új adag ${onDate(WEEK1)} érkezik.`,list:["butter-chicken","kremes-paradicsomos-gnocchi","csirkegyros-tal"].map(id=>byId[id])};
  const max=Math.max(...ALL.filter(r=>r.w&&r.w<=w).map(r=>r.w));
  const list=ALL.filter(r=>r.w===max);
  return {title:max===w?"A hét újdonságai":"A legutóbbi újdonságok",sub:max===w?"Hétfőn érkezett 3 új recept.":"Ennyi volt a csomagban. Mostantól minden a tiéd!",list,isNew:max===w};
}
function nextDrop(){const w=Math.max(weekNo()+1,1);const left=ALL.filter(r=>r.w&&r.w>=w);return left.length?{date:unlockDate(w),count:ALL.filter(r=>r.w===w).length,left:left.length}:null}

/* ---- mennyiségek átszámolása ---- */
function fmtNum(v,unit){
  if(/^(g|ml|dkg|kg|l)\b/.test(unit))return String(v>=50?Math.round(v/5)*5:Math.round(v));
  const h=Math.round(v*2)/2;if(h<=0)return "1/4";
  if(h===0.5)return "1/2";
  return String(h).replace(".",",");
}
function scaleTxt(t,k){
  if(k===1)return t;
  const m=t.match(/^(\d+(?:,\d+)?)(?:\/(\d+))?(\s*)(.*)$/);
  if(!m)return t;
  let v=parseFloat(m[1].replace(",","."));if(m[2])v=v/+m[2];
  return fmtNum(v*k,m[4])+m[3]+m[4];
}

/* ---- humor ---- */
const RANKS=[[0,"Konyhai mugli"],[1,"Kuktajelölt"],[3,"Kukta"],[6,"Serpenyőhuszár"],[10,"Fakanálbajnok"],[16,"Séfgyakornok"],[25,"Sous-chef"],[40,"Újpesti konyhafőnök"],[60,"Koszi, a legenda"]];
const QUOTES=["A legjobb edzés után a legjobb vacsora jön.","No pain, no gnocchi.","Ma is guggolj. Legalább a hűtő elé.","Fehérje nélkül az izom csak álom.","A bicepsz a konyhában készül. Meg az edzőteremben, de főleg itt.","Aki klopfol, az nem téved.","Egy jó szósz többet ér, mint egy rossz szett.","Pihenőnap? A sütő nem ismeri.","Minden séf egyszer odaégetett valamit. Folytasd!","A makró nemcsak az Excelben létezik.","Előbb a bemelegítés: kapcsold be a sütőt.","Edzés utáni kaja: nem cheat meal, hanem flex.","Főzni chill. Mosogatni kevésbé.","Muglibarát szűrő: ami nem kell, eltűnik a tányérról. Varázspálca nélkül.","Ma még mugli, holnap konyhafőnök.","Lila-fehér szív, narancssárga kötény.","Újpesttől Dunakesziig mindenhol jólesik egy jó vacsora.","Hajrá, Lilák! A serpenyő is drukkol."];
const total=()=>Object.values(cooked).reduce((a,b)=>a+b,0);
function rank(){const n=total();let cur=RANKS[0],next=null;for(let i=0;i<RANKS.length;i++){if(n>=RANKS[i][0]){cur=RANKS[i];next=RANKS[i+1]||null}}return {name:cur[1],next,n}}
function greet(){const h=today().getHours();return h<5?"Éjféli nasi, Koszi?":h<10?"Jó reggelt, Koszi!":h<14?"Szia, Koszi!":h<18?"Jó délutánt, Koszi!":"Jó estét, Koszi!"}
function dayIx(){const d=today();return d.getFullYear()*372+d.getMonth()*31+d.getDate()}
function quote(){const d=today();return QUOTES[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%QUOTES.length]}

/* ---- komponensek ---- */
const BRAND=`<a class="brand" href="#/" aria-label="Koszi konyhája, kezdőlap"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 20 H30 Q30 32 18 32 Q6 32 6 20 Z" fill="#fff" stroke="#111" stroke-width="3" stroke-linejoin="round"/><path d="M30 22 H37" stroke="#111" stroke-width="3" stroke-linecap="round"/><path d="M13 14 q3 -4 0 -8 M20 14 q3 -4 0 -8" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/></svg>Koszi konyhája</a>`;
const heartSvg='<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
function card(r,opt={}){
  if(!unlocked(r))return `<div class="rc locked"><div class="pic">${ART.lock}</div><span class="tag">${fmtDate(unlockDate(r.w))}</span><h3>Titkos recept</h3><div class="meta">${esc(SHORT[r.c])} · hamarosan</div></div>`;
  return `<a class="rc c-${r.c}" href="#/r/${r.id}"><div class="pic">${ART[r.c]}</div>
  <button class="heart${favs.has(r.id)?" on":""}" data-fav="${r.id}" aria-label="Kedvenc">${heartSvg}</button>
  ${opt.isNew?'<span class="tag new">ÚJ</span> ':""}${r.bomb?'<span class="tag">Fehérjebomba</span>':""}
  <h3>${esc(r.t)}</h3><div class="meta"><span>${r.m} perc</span>${r.mac?`<span>${r.mac[0]} kcal</span><span><b>${r.mac[1]} g</b> fehérje</span>`:""}${r.own?"<span>Saját</span>":""}</div></a>`;
}
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove("show"),2200)}
function badge(){const n=shop.filter(x=>!x.done).length;const b=$("#listBadge");b.hidden=!n;b.textContent=n}

/* ---- nézetek ---- */
function home(){
  const wk=weeklyNew(),nd=nextDrop(),rk=rank();
  const favList=[...favs].map(id=>byId[id]).filter(Boolean).filter(unlocked);
  return `<header class="top">${BRAND}<div class="hello"><div><h1>${greet()}</h1><p>Ma mit edzünk a konyhában?</p>
   <div class="rank">Rang: <b>${esc(rk.name)}</b>${rk.next?` <i>· még ${rk.next[0]-rk.n} főzés a szintlépésig</i>`:""}</div></div>
   <div class="art">${ART.squat}</div></div></header>
  <div class="pad">
  <div class="fan top1"><span class="sw" aria-hidden="true"></span><div style="flex:1;min-width:0"><b>${LILA()?"Hajrá, Lilák!":"Szurkolói mód"}</b><p>${LILA()?"Lila-fehérben főz a konyha. Újpestről szeretettel.":"Kapcsold lila-fehérre az egész appot."}</p></div><button class="btn ghost" id="accent">${LILA()?"Narancs":"Lila-fehér"}</button></div>
  <form class="hsearch" id="hsearch" role="search"><input type="search" id="hq" placeholder="Keresés: csirke, gnocchi…" autocomplete="off" enterkeyhint="search"><button type="submit" aria-label="Keresés">${SRCH}</button></form>
  <a class="hadv" href="#/receptek" id="hadv">Szűrés kalóriára, fehérjére, alapanyagra →</a>
  <section><button class="dice" id="dice">${ART.dice}<div><strong>Mit egyek ma?</strong><span>Dobj egyet, a kocka választ helyetted.</span></div></button></section>
  <section><div class="sh"><h2>${wk.title}</h2></div><p class="small" style="margin:-6px 0 10px">${esc(wk.sub)}</p>
   <div class="row">${wk.list.map(r=>card(r,{isNew:wk.isNew})).join("")}</div></section>
  ${nd?`<section><div class="tip"><b>Következő adag: ${fmtDate(nd.date)}, hétfő.</b> ${nd.count} új recept érkezik, összesen még ${nd.left} vár feloldásra.</div></section>`:""}
  <section><div class="sh"><h2>Reggelire</h2><a href="#/receptek/reggeli">Mind →</a></div>
   <div class="row">${(()=>{const l=live().filter(r=>r.c==="reggeli"||r.rg);const s=(dayIx()*3)%l.length;return l.concat(l).slice(s,s+3)})().map(r=>card(r)).join("")}</div></section>
  <section><div class="sh"><h2>Kategóriák</h2><a href="#/receptek">Mind a ${live().length} →</a></div>
   <div class="cats">${CATS.map(([k,n])=>`<a class="cat c-${k}" href="#/receptek/${k}">${ART[k]}${esc(SHORT[k])}</a>`).join("")}</div></section>
  <section><div class="sh"><h2>Fehérjebombák</h2><a href="#/receptek/bomba">Mind →</a></div>
   <div class="row">${live().filter(r=>r.bomb&&r.c!=="edes").sort((a,b)=>b.mac[1]-a.mac[1]).slice(0,6).map(r=>card(r)).join("")}</div></section>
  <section><div class="sh"><h2>A fűszerpolcod</h2></div><p class="small" style="margin:-6px 0 10px">Receptek az ajándék fűszereidhez. Koppints egy üvegre!</p>
   <div class="spices">${SPICES.map(([k,n])=>`<a class="spice" href="#/receptek/f-${k}">${jar(JARC[k])}<span>${esc(n)}</span><small>${ALL.filter(r=>unlocked(r)&&(r.fsz||[]).includes(k)).length} recept</small></a>`).join("")}</div></section>
  <section><div class="sh"><h2>Családi vacsorák</h2><a href="#/receptek/csalad">Mind →</a></div><p class="small" style="margin:-6px 0 10px">4 főre: 2 felnőtt, 2 gyerek. Nem csíp, mindenki szereti.</p>
   <div class="row">${live().filter(r=>r.c==="csalad").slice(0,3).concat(live().filter(r=>r.fam&&r.c!=="edes").sort(()=>0).filter((r,i)=>i%5===dayIx()%5).slice(0,3)).map(r=>card(r)).join("")}</div></section>
  <section><div class="sh"><h2>Édes a gyerekekkel</h2><a href="#/receptek/gyerek">Mind →</a></div><p class="small" style="margin:-6px 0 10px">Sütik, palacsinták, gofri, muffin. A kicsik keverhetnek, díszíthetnek.</p>
   <div class="row">${(()=>{const l=live().filter(r=>r.c==="edes"&&r.fam);const s=(dayIx()*3)%Math.max(1,l.length);return l.concat(l).slice(s,s+3)})().map(r=>card(r)).join("")}</div></section>
  ${favList.length?`<section><div class="sh"><h2>Kedvenceid</h2><a href="#/kedvencek">Mind →</a></div><div class="row">${favList.slice(0,6).map(r=>card(r)).join("")}</div></section>`:""}
  <section><div class="sh"><h2>Saját receptjeid</h2>${own.length?`<a href="#/receptek/sajat">Mind →</a>`:""}</div>
   ${own.length?`<div class="row">${ALL.filter(r=>r.own).slice(-6).reverse().map(r=>card(r)).join("")}</div>`:`<div class="tip">Van egy bevált kajád? Írd be, és itt lesz a többi mellett, főző móddal és bevásárlólistával együtt.</div>`}
   <a class="btn dark addBtn" href="#/uj">+ Saját recept hozzáadása</a></section>
  <p class="quote">„${esc(quote())}”</p>
  <p class="foot">Koszi konyhája · ${ALL.length} recept · Dunakeszin főzve, Újpestért drukkolva · szeretettel a kollégáidtól</p></div>`;
}
const MUG=[["paradicsom","Paradicsom",/paradicsom|passata|salsa|kecsap/],["gomba","Gomba",/gomba/],["hagyma","Hagyma",/(^|[^k])hagyma/],["hal","Hal és tenger gyümölcsei",/garnéla|lazac|tonhal|tőkehal/],["tojas","Tojás",/tojás/],["csipos","Csípős",/chili|sriracha|csípős|currypaszta/],["dio","Dió, mogyoró",/mogyoró|kesudió|dió/],["sajt","Sajt",/sajt|mozzarella|parmezán|cheddar|feta/],["tejfol","Tejszín, tejföl",/tejszín|tejföl/],["avokado","Avokádó",/avokádó/],["spenot","Spenót",/spenót/],["koriander","Koriander",/koriander/]];
const FDEF={mug:[],q:"",kmax:0,pmin:0,tmax:0,inc:"",exc:"",cats:[],fam:false,bomb:false,fav:false,own:false,sort:""};
let FL=Object.assign({},FDEF,store.get("filters",{}));
function activeCount(){let n=0;for(const k of ["kmax","pmin","tmax"])if(FL[k])n++;if(FL.inc)n++;if(FL.exc)n++;n+=FL.cats.length;n+=(FL.mug||[]).length;for(const k of ["fam","bomb","fav","own"])if(FL[k])n++;return n}
function list(cat){
  const chips=[["","Mind"],["sajat","Saját"],["bomba","Fehérjebomba"],["gyors","20 perc alatt"],["mugli","Muglibarát szűrő"],...CATS.map(([k])=>[k,SHORT[k]])];
  const sp=(cat||"").startsWith("f-")?SPICES.find(x=>x[0]===cat.slice(2)):cat==="gyerek"?["gyerek","Édes a gyerekekkel","Gyerekbarát sütik és édességek. Könnyen elkészíthetők, a kicsik is segíthetnek."]:cat==="mugli"?["mugli","Muglibarát szűrő","Jelöld be, mi maradjon ki, és eltűnnek azok a receptek. Varázspálca nem kell hozzá."]:null;
  const n=activeCount();
  const tog=(k,l)=>`<label class="tg"><input type="checkbox" data-f="${k}" ${FL[k]?"checked":""}><span>${l}</span></label>`;
  return `<header class="top">${BRAND}<h1>${sp?esc(sp[1]):"Receptek"}</h1><p>${sp?esc(sp[2]):`${live().length} recept feloldva, ${ALL.length-live().length} még titkos.`}</p></header>
  <div class="pad"><a class="btn dark addBtn" href="#/uj">+ Saját recept hozzáadása</a>
  <input class="search" id="q" type="search" enterkeyhint="search" placeholder="Keresés névre vagy alapanyagra…" value="${esc(FL.q)}" autocomplete="off">
  <div class="chips">${chips.map(([k,nm])=>`<a class="chip${(cat||"")===k?" on":""}" href="#/receptek${k?"/"+k:""}">${esc(nm)}</a>`).join("")}</div>
  <details class="filters" id="fbox" ${store.get("fopen",false)||cat==="mugli"?"open":""}><summary><span>Szűrők${n?` <b class="fn">${n}</b>`:""}</span><span class="small">kalória, fehérje, alapanyag, idő…</span></summary>
   <div class="fgrid">
    <label class="rng">Még ennyi kcal fér bele (1 adag)<output id="okmax">${FL.kmax?FL.kmax+" kcal":"bármennyi"}</output><input type="range" id="fkmax" min="0" max="1000" step="50" value="${FL.kmax}"></label>
    <label class="rng">Legalább ennyi fehérje<output id="opmin">${FL.pmin?FL.pmin+" g":"bármennyi"}</output><input type="range" id="fpmin" min="0" max="70" step="5" value="${FL.pmin}"></label>
    <label class="rng">Legfeljebb ennyi idő<output id="otmax">${FL.tmax?FL.tmax+" perc":"bármennyi"}</output><input type="range" id="ftmax" min="0" max="60" step="5" value="${FL.tmax}"></label>
    <label class="txt">Legyen benne<input id="finc" value="${esc(FL.inc)}" placeholder="pl. csirke, rizs"></label>
    <label class="txt">Ne legyen benne<input id="fexc" value="${esc(FL.exc)}" placeholder="pl. gomba, garnéla"></label>
   </div>
   <div class="fsub" id="mugsec">Muglibarát szűrő <small>· ami ne legyen benne</small></div>
   <div class="tgs">${MUG.map(([k,l])=>`<label class="tg"><input type="checkbox" data-mug="${k}" ${(FL.mug||[]).includes(k)?"checked":""}><span>${esc(l)}</span></label>`).join("")}</div>
   <div class="fsub">Kategóriák</div>
   <div class="tgs">${CATS.map(([k])=>`<label class="tg"><input type="checkbox" data-cat="${k}" ${FL.cats.includes(k)?"checked":""}><span>${esc(SHORT[k])}</span></label>`).join("")}</div>
   <div class="fsub">Csak ezek</div>
   <div class="tgs">${tog("bomba","Fehérjebomba")}${tog("fam","Családbarát")}${tog("fav","Kedvencek")}${tog("own","Saját")}</div>
   <div class="fsub">Sorrend</div>
   <select id="fsort" class="fsel"><option value="">Alapértelmezett</option><option value="p"${FL.sort==="p"?" selected":""}>Legtöbb fehérje</option><option value="k"${FL.sort==="k"?" selected":""}>Legkevesebb kcal</option><option value="pk"${FL.sort==="pk"?" selected":""}>Legjobb fehérje/kalória arány</option><option value="t"${FL.sort==="t"?" selected":""}>Leggyorsabb</option></select>
   <button class="btn ghost" id="freset" type="button" style="margin-top:12px">Szűrők törlése</button>
  </details>
  <p class="count" id="count"></p>
  <div class="grid" id="results"></div></div>`;
}
const terms=s=>s.toLowerCase().split(/[,;]+/).map(x=>x.trim()).filter(Boolean);
function filterList(cat){
  store.set("filters",FL);
  let rs=ALL.slice();
  if(cat==="bomba")rs=rs.filter(r=>r.bomb);else if(cat==="gyors")rs=rs.filter(r=>r.m<=20);else if(cat==="sajat")rs=rs.filter(r=>r.own);else if(cat.startsWith("f-"))rs=rs.filter(r=>(r.fsz||[]).includes(cat.slice(2)));else if(cat==="csalad")rs=rs.filter(r=>r.c==="csalad"||r.fam);else if(cat==="mugli"){}else if(cat==="gyerek")rs=rs.filter(r=>r.c==="edes"&&r.fam);else if(cat==="reggeli")rs=rs.filter(r=>r.c==="reggeli"||r.rg);else if(cat)rs=rs.filter(r=>r.c===cat);
  const any=activeCount()||FL.q;
  if(any)rs=rs.filter(unlocked);
  const q=FL.q.trim().toLowerCase();
  const txt=r=>(r.t+" "+r.s+" "+r.i.map(x=>x[2]).join(" ")).toLowerCase();
  const ing=r=>r.i.map(x=>x[2]).join(" ").toLowerCase();
  if(q)rs=rs.filter(r=>txt(r).includes(q));
  if(FL.kmax)rs=rs.filter(r=>r.mac&&+r.mac[0]<=FL.kmax);
  if(FL.pmin)rs=rs.filter(r=>r.mac&&+r.mac[1]>=FL.pmin);
  if(FL.tmax)rs=rs.filter(r=>r.m<=FL.tmax);
  const inc=terms(FL.inc),exc=terms(FL.exc);
  if(inc.length)rs=rs.filter(r=>inc.every(t=>ing(r).includes(t)||r.t.toLowerCase().includes(t)));
  if(exc.length)rs=rs.filter(r=>!exc.some(t=>ing(r).includes(t)||r.t.toLowerCase().includes(t)));
  if((FL.mug||[]).length){const res=MUG.filter(m=>FL.mug.includes(m[0])).map(m=>m[2]);rs=rs.filter(r=>{const t=r.i.map(x=>x[0]+" "+x[2]).join(" ").toLowerCase();return !res.some(re=>re.test(t))})}
  if(FL.cats.length)rs=rs.filter(r=>FL.cats.includes(r.c)||(FL.cats.includes("csalad")&&r.fam)||(FL.cats.includes("reggeli")&&r.rg));
  if(FL.bomb)rs=rs.filter(r=>r.bomb);
  if(FL.fam)rs=rs.filter(r=>r.fam||r.c==="csalad");
  if(FL.fav)rs=rs.filter(r=>favs.has(r.id));
  if(FL.own)rs=rs.filter(r=>r.own);
  const P=r=>r.mac?+r.mac[1]||0:0,K=r=>r.mac?+r.mac[0]||9999:9999;
  const S={p:(a,b)=>P(b)-P(a),k:(a,b)=>K(a)-K(b),pk:(a,b)=>P(b)/K(b)-P(a)/K(a),t:(a,b)=>a.m-b.m};
  rs.sort((a,b)=>(unlocked(b)-unlocked(a))||(S[FL.sort]?S[FL.sort](a,b):((a.w||0)-(b.w||0))));
  const nl=rs.filter(unlocked).length;
  $("#count").textContent=any?`${nl} találat`+(FL.kmax?` · legfeljebb ${FL.kmax} kcal`:"")+(FL.pmin?` · legalább ${FL.pmin} g fehérje`:""):"";
  $("#results").innerHTML=rs.length?rs.map(r=>card(r)).join(""):`<div class="empty" style="grid-column:1/-1">${ART.fence}<h2>Nincs ilyen recept</h2><p>Lazíts egy kicsit a szűrőkön, például engedj több kalóriát vagy kevesebb fehérjét.</p></div>`;
}
function wireFilters(cat){
  const run=()=>filterList(cat);
  const badge=()=>{const s=$("#fbox summary span");const n=activeCount();s.innerHTML="Szűrők"+(n?` <b class="fn">${n}</b>`:"")};
  $("#q").oninput=e=>{FL.q=e.target.value;run()};
  const rng=(id,key,unit)=>{const el=$("#f"+id);el.oninput=()=>{FL[key]=+el.value;$("#o"+id).textContent=FL[key]?FL[key]+unit:"bármennyi";badge();run()}};
  rng("kmax","kmax"," kcal");rng("pmin","pmin"," g");rng("tmax","tmax"," perc");
  $("#finc").oninput=e=>{FL.inc=e.target.value;badge();run()};
  $("#fexc").oninput=e=>{FL.exc=e.target.value;badge();run()};
  document.querySelectorAll("[data-cat]").forEach(c=>c.onchange=()=>{const k=c.dataset.cat;FL.cats=c.checked?[...new Set([...FL.cats,k])]:FL.cats.filter(x=>x!==k);badge();run()});
  document.querySelectorAll("[data-mug]").forEach(c=>c.onchange=()=>{const k=c.dataset.mug;FL.mug=c.checked?[...new Set([...(FL.mug||[]),k])]:(FL.mug||[]).filter(x=>x!==k);badge();run()});
  document.querySelectorAll("[data-f]").forEach(c=>c.onchange=()=>{FL[c.dataset.f]=c.checked;badge();run()});
  $("#fsort").onchange=e=>{FL.sort=e.target.value;run()};
  $("#freset").onclick=()=>{FL=Object.assign({},FDEF,{cats:[]});store.set("filters",FL);route()};
  $("#fbox").ontoggle=()=>store.set("fopen",$("#fbox").open);
  run();
}
function recipe(id){
  const r=byId[id];
  if(!r||!unlocked(r))return `<div class="pad empty" style="padding-top:60px">${ART.fence}<h2>Ez a recept még titok</h2><p>Várj hétfőig!</p><a class="btn" href="#/">Vissza a kezdőre</a></div>`;
  const n=servings[id]||r.n,k=n/r.n;
  const yname=`Koszi: ${r.t}`;
  return `<div class="hero c-${r.c}"><a class="back" href="#/receptek" aria-label="Vissza">←</a>
   <button class="heart${favs.has(r.id)?" on":""}" data-fav="${r.id}" aria-label="Kedvenc">${heartSvg}</button>
   <div class="pic">${ART[r.c]}</div><span class="brandsm">Koszi konyhája</span></div>
  <div class="pad"><div class="rtitle"><span class="tag">${esc(CATNAME[r.c])}</span> ${r.bomb?'<span class="tag new">Fehérjebomba</span>':""} ${r.fam?'<span class="tag fam">Családbarát</span>':""} ${r.own?'<span class="tag own">Saját recept</span>':""}
   <h1>${esc(r.t)}</h1><p>${esc(r.s)}</p></div>
   <div class="meta" style="margin-top:10px"><span>${r.m} perc</span><span>${r.n} adag</span><span>${r.p.length} lépés</span>${cooked[id]?`<span>Megfőzted: ${cooked[id]}×</span>`:""}</div>
   ${r.mac?`<div class="macros"><div><strong>${r.mac[0]}</strong>kcal</div><div class="p"><strong>${r.mac[1]} g</strong>fehérje</div><div><strong>${r.mac[2]} g</strong>szénhidrát</div><div><strong>${r.mac[3]} g</strong>zsír</div></div>
   <p class="small" style="margin:6px 0 0">1 adagra számolva, a recept 1/${r.n} része.${r.own?" Saját megadás.":""}</p>`:""}
   ${r.own?`<div class="btns2"><a class="btn ghost" href="#/szerk/${r.id}">Szerkesztés</a><button class="btn ghost" id="delOwn">Törlés</button></div>`:""}
   <div class="btns"><a class="btn dark" href="#/f/${r.id}">Főzés indítása: ${r.p.length} szett</a></div>
   <section><div class="serv"><h2 style="font-size:22px;font-weight:800">Hozzávalók</h2>
    <div class="step"><button data-sv="-1" aria-label="Kevesebb adag">−</button><output>${n} adag</output><button data-sv="1" aria-label="Több adag">+</button></div></div>
    ${r.fam&&n!==4?`<button class="btn ghost famBtn" data-set="4">Családi adag: 4 főre (2 felnőtt, 2 gyerek)</button>`:""}
    ${k!==1?`<p class="scale">Átszámolva ${n} adagra (az eredeti recept ${r.n} adagos).</p>`:""}
    ${r.c==="csalad"?`<p class="small">Családi recept: 4 adag = 2 felnőtt + 2 gyerek. A makrók egy átlagos adagra szólnak, egy nagyobb felnőtt adag kb. 1,3-szorosa.</p>`:""}
    <ul class="ing">${(()=>{const seen=new Set();return r.i.map(x=>{const g=GLOSS.find(([re,w])=>!seen.has(w)&&re.test(x[2]));if(g)seen.add(g[1]);return `<li><span>${esc(scaleTxt(x[2],k))}${g?`<small class="gl">${esc(g[1])}</small>`:""}</span></li>`}).join("")})()}</ul>
    <div class="btns2"><button class="btn ghost" id="toShop">Bevásárlólistára</button><button class="btn ghost" id="print">Nyomtatás</button></div><button class="btn ghost" id="share" style="margin-top:10px">Megosztás</button></section>
   <section><h2 style="font-size:22px;font-weight:800">Elkészítés</h2><ol class="steps">${r.p.map(s=>`<li><span>${esc(s)}</span></li>`).join("")}</ol></section>
   ${r.tip?`<section><div class="tip"><b>Séftipp:</b> ${esc(r.tip)}</div></section>`:""}
   ${(r.fsz||[]).length?`<section><div class="spicetip">${jar(JARC[r.fsz[0]])}<div><b>A fűszerpolcodról:</b> ${r.fsz.map(k=>esc(SPNAME[k])).join(", ")}. ${r.fsz.includes("chili")&&r.fsz.length===1?"Szórd a felnőttek adagjára a végén, ízlés szerint.":"Bátran használd a receptben szereplő fűszerek helyett vagy mellett."}</div></div></section>`:""}
   ${r.mac?`<div class="yazio"><h2>Yazio-kártya</h2><p class="small" style="margin:4px 0 0">Egyszer vidd fel saját receptként, utána egy koppintással naplózhatod.</p>
    <div class="name"><span>${esc(yname)}</span><button data-copy="${esc(yname)}">Másolás</button></div>
    <div class="macros"><div><strong>${r.mac[0]}</strong>kcal</div><div class="p"><strong>${r.mac[1]} g</strong>fehérje</div><div><strong>${r.mac[2]} g</strong>szénh.</div><div><strong>${r.mac[3]} g</strong>zsír</div></div>
    <ol><li>Yazio Napló: koppints a + gombra az étkezésnél.</li><li>Jobb felül a három pont: válaszd az étel létrehozását.</li><li>Név: másold be fentről. Adag: 1 adag. Írd be a 4 számot.</li><li>Legközelebb a keresőben, a „Saját” fülön egy koppintással megtalálod.</li></ol></div>`:""}
   <div class="printonly"><div id="qr"></div><p><b>Koszi konyhája</b><br>Olvasd be a telefonoddal, és megnyílik ez a recept.</p></div>
   <p class="foot">A makrók tápanyagtáblázatok alapján becsült értékek.</p></div>`;
}
function shopView(){
  if(!shop.length)return `<header class="top">${BRAND}<h1>Bevásárlólista</h1><p>Mit kell venni a következő edzéshez?</p></header><div class="pad empty">${ART.bench}<h2>Üres a lista</h2><p>Egy recept oldalán a „Bevásárlólistára” gomb ide pakolja a hozzávalókat.</p><a class="btn" href="#/receptek">Receptek böngészése</a></div>`;
  const left=shop.filter(x=>!x.done).length;
  return `<header class="top">${BRAND}<h1>Bevásárlólista</h1><p>${left} tétel van még hátra.</p></header><div class="pad">
  <ul class="shop">${shop.map((x,i)=>`<li class="${x.done?"done":""}"><input type="checkbox" id="s${i}" data-i="${i}" ${x.done?"checked":""}><label for="s${i}"><span>${esc(x.txt)}</span><span class="from">${esc(x.from)}</span></label></li>`).join("")}</ul>
  <div class="btns2"><button class="btn ghost" id="clrDone">Kipipáltak törlése</button><button class="btn ghost" id="clrAll">Teljes lista törlése</button></div></div>`;
}
function favView(){
  const l=[...favs].map(id=>byId[id]).filter(Boolean);
  return `<header class="top">${BRAND}<h1>Kedvencek</h1><p>${l.length?l.length+" recept, amit újra megcsinálnál.":"A szívvel jelölt receptek ide kerülnek."}</p></header><div class="pad">
  ${l.length?`<div class="grid" style="margin-top:16px">${l.map(r=>card(r)).join("")}</div>`:`<div class="empty">${ART.fence}<h2>Még nincs kedvenc</h2><p>Koppints a szívre egy recepten. A csirkecomb is szereti, ha kedvelik.</p><a class="btn" href="#/receptek">Receptek böngészése</a></div>`}</div>`;
}


/* ---- saját recept űrlap ---- */
function formView(id){
  const r=id?own.find(x=>x.id===id):null;
  if(id&&!r)return `<div class="pad empty" style="padding-top:60px"><h2>Nincs ilyen saját recept</h2><a class="btn" href="#/receptek/sajat">Saját receptek</a></div>`;
  const v=r||{t:"",s:"",c:"csirke",m:30,n:2,i:[],p:[],tip:"",mk:["","","",""]};
  const mk=v.mk||["","","",""];
  return `<header class="top">${BRAND}<h1>${r?"Recept szerkesztése":"Új saját recept"}</h1><p>Írd be a saját kedvencedet. A telefonodon marad.</p></header>
  <form class="pad own" id="ownForm" autocomplete="off">
   <label>Recept neve *<input id="fT" required maxlength="80" value="${esc(v.t)}" placeholder="pl. Anyós-féle rántott csirke"></label>
   <label>Rövid leírás<input id="fS" maxlength="140" value="${esc(v.s)}" placeholder="pl. Vasárnapi klasszikus, rizibizivel"></label>
   <div class="two"><label>Kategória<select id="fC">${CATS.map(([k,n])=>`<option value="${k}"${v.c===k?" selected":""}>${esc(n)}</option>`).join("")}</select></label>
   <label>Idő (perc)<input id="fM" type="number" inputmode="numeric" min="1" max="600" value="${v.m}"></label></div>
   <label>Hány adag?<input id="fN" type="number" inputmode="numeric" min="1" max="20" value="${v.n}"></label>
   <label>Hozzávalók * <small>soronként egy, pl. „400 g csirkemell”</small><textarea id="fI" rows="7" required placeholder="400 g csirkemell&#10;2 tojás&#10;1 ek olaj">${esc(v.i.map(x=>x[2]).join("\n"))}</textarea></label>
   <label>Elkészítés * <small>soronként egy lépés. Ha egy lépésbe beírod, hogy „(10 perc)”, a főző mód időzítőt ad hozzá.</small><textarea id="fP" rows="7" required placeholder="Süsd meg a csirkét (8 perc).&#10;Tálald rizzsel.">${esc(v.p.join("\n"))}</textarea></label>
   <fieldset><legend>Makrók 1 adagra <small>(nem kötelező, a Yazióból is kinézheted)</small></legend>
    <div class="four">${["kcal","fehérje g","szénhidrát g","zsír g"].map((l,j)=>`<label>${l}<input id="fK${j}" type="number" inputmode="decimal" min="0" max="5000" value="${esc(mk[j]??"")}"></label>`).join("")}</div></fieldset>
   <label>Saját tipp<input id="fTip" maxlength="200" value="${esc(v.tip||"")}" placeholder="pl. Több fokhagymával még jobb"></label>
   <button class="btn" type="submit">${r?"Mentés":"Recept hozzáadása"}</button>
   <a class="btn ghost" href="${r?"#/r/"+r.id:"#/receptek"}" style="margin-top:10px">Mégse</a>
   <p class="small" style="margin-top:12px">A saját receptek ezen a telefonon tárolódnak. Ha törlöd a Safari adatait, elvesznek.</p>
  </form>`;
}
function wireForm(id){
  const f=$("#ownForm");if(!f)return;
  f.onsubmit=e=>{
    e.preventDefault();
    const lines=s=>s.split("\n").map(x=>x.trim()).filter(Boolean);
    const t=$("#fT").value.trim(),ing=lines($("#fI").value),st=lines($("#fP").value);
    if(!t||!ing.length||!st.length){toast("Add meg a nevet, a hozzávalókat és a lépéseket");return}
    const rec={id:id||("sajat-"+Date.now().toString(36)),c:$("#fC").value,t,s:$("#fS").value.trim(),
      m:Math.max(1,+$("#fM").value||30),n:Math.max(1,Math.min(20,+$("#fN").value||2)),
      i:ing.map(x=>[null,0,x]),p:st,tip:$("#fTip").value.trim(),mk:[0,1,2,3].map(j=>$("#fK"+j).value===""?"":+$("#fK"+j).value)};
    const ix=own.findIndex(x=>x.id===rec.id);if(ix>=0)own[ix]=rec;else own.push(rec);
    saveOwn();toast(ix>=0?"Mentve":"Új recept a gyűjteményben!");location.hash="#/r/"+rec.id;
  };
}

/* ---- főző mód ---- */
let cookState=null,tick=null;
function cookView(id){
  const r=byId[id];if(!r||!unlocked(r)){location.hash="#/";return ""}
  cookState={r,i:0,timer:null};
  return `<div class="cook" id="cook"></div>`;
}
function renderCook(){
  const {r,i}=cookState,el=$("#cook");if(!el)return;
  if(i>=r.p.length){
    cooked[r.id]=(cooked[r.id]||0)+1;store.set("cooked",cooked);
    const rk=rank();
    el.innerHTML=`<div class="bar"><span class="set">Edzés vége</span><button class="x" id="cx" aria-label="Bezárás">✕</button></div>
    <div class="body finish">${[ART.squat,ART.fence,ART.bench][total()%3]}<h2>Szép munka, Koszi!</h2>${r.mac?`<div class="big">+${r.mac[1]} g fehérje</div><p>adagonként.</p>`:""}
    <p>Rangod: <b>${esc(rk.name)}</b>${rk.next?`, még ${rk.next[0]-rk.n} főzés a következőig.`:"."}</p>
    ${r.mac?`<p class="small">Ne felejtsd el beírni a Yazióba: ${r.mac[0]} kcal, ${r.mac[1]} g fehérje, ${r.mac[2]} g szénhidrát, ${r.mac[3]} g zsír.</p>`:""}</div>
    <div class="nav" style="grid-template-columns:1fr"><a class="btn" href="#/r/${r.id}">Vissza a recepthez</a></div>`;
    $("#cx").onclick=()=>{location.hash="#/r/"+r.id};
    return;
  }
  const s=r.p[i],m=s.match(/\((\d+)\s*perc\)/);
  el.innerHTML=`<div class="bar"><span class="set">${i+1}. szett / ${r.p.length}</span><button class="x" id="cx" aria-label="Kilépés">✕</button></div>
  <div class="prog"><i style="width:${(i/r.p.length)*100}%"></i></div>
  <div class="body"><p class="small" style="margin:0">${esc(r.t)}</p><div class="txt">${esc(s)}</div>
  ${m?`<div class="timer" id="tm"><span class="t" id="tt">${m[1]}:00</span><button id="tb">Időzítő indítása</button></div>`:""}</div>
  <div class="nav"><button class="btn ghost" id="cp" ${i?"":"disabled style=\"opacity:.4\""}>Vissza</button><button class="btn" id="cn">${i===r.p.length-1?"Kész vagyok!":"Következő szett"}</button></div>`;
  $("#cx").onclick=()=>{stopTimer();location.hash="#/r/"+r.id};
  $("#cp").onclick=()=>{if(cookState.i>0){stopTimer();cookState.i--;renderCook()}};
  $("#cn").onclick=()=>{stopTimer();cookState.i++;renderCook()};
  if(m)$("#tb").onclick=()=>startTimer(+m[1]*60);
}
function stopTimer(){clearInterval(tick);tick=null}
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=880;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.25,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+.3);o.start(a.currentTime+t);o.stop(a.currentTime+t+.3)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}}
function startTimer(sec){
  stopTimer();const end=Date.now()+sec*1000,tt=$("#tt"),tb=$("#tb"),tm=$("#tm");
  tb.textContent="Leállítás";tb.onclick=()=>{stopTimer();tt.textContent=Math.floor(sec/60)+":00";tb.textContent="Újraindítás";tb.onclick=()=>startTimer(sec)};
  const f=()=>{const l=Math.max(0,Math.round((end-Date.now())/1000));tt.textContent=Math.floor(l/60)+":"+String(l%60).padStart(2,"0");if(!l){stopTimer();tm.classList.add("done");tt.textContent="Kész!";beep()}};
  f();tick=setInterval(f,500);
}


/* ---- üdvözlés és kezdőképernyőre tétel ---- */
let installEvt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvt=e;const b=$("#wInstall");if(b)b.hidden=false});
function standalone(){try{return navigator.standalone||matchMedia("(display-mode: standalone)").matches}catch(e){return false}}
function welcome(force){
  if(!force&&(standalone()||store.get("welcomed",false)||sessionStorage.getItem?.("koszi:later")))return;
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  const share='<svg class="ico" viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8"/></svg>';
  const plus='<svg class="ico" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>';
  const el=document.createElement("div");el.className="welcome";el.setAttribute("role","dialog");el.setAttribute("aria-label","Üdvözlés");
  el.innerHTML=`<div class="wbox">${BRAND}<div class="wart">${ART.squat}</div>
  <h2>Szia, Koszi! Ez a te konyhád.</h2><p>Tedd ki a telefonod kezdőképernyőjére, így igazi appként nyílik meg, és internet nélkül is működik.</p>
  ${ios?`<ol class="wsteps"><li><span class="n">1</span><span>${/CriOS/.test(navigator.userAgent)?`Koppints a címsor jobb oldalán a <b>Megosztás</b> ${share} ikonra.`:`Koppints a Safari <b>Megosztás</b> gombjára ${share}. Ha nem látod, előbb koppints a <b>⋯</b> gombra.`}</span></li>
  <li><span class="n">2</span><span>Görgess le, és válaszd: <b>Főképernyőhöz adás</b> ${plus}</span></li>
  <li><span class="n">3</span><span>Jobb fent: <b>Hozzáadás</b>. Kész!</span></li></ol>`:`<button class="btn" id="wInstall" ${installEvt?"":"hidden"}>Telepítés a kezdőképernyőre</button><p class="small">Ha nem látod a gombot: a böngésző menüjében válaszd a „Hozzáadás a kezdőképernyőhöz” lehetőséget.</p>`}
  <div class="btns2"><button class="btn ghost" id="wLater">Később</button><button class="btn" id="wDone">Megvan!</button></div></div>
  ${ios?'<div class="warrow" aria-hidden="true">↓</div>':""}`;
  document.body.appendChild(el);
  const close=()=>el.remove();
  $("#wDone").onclick=()=>{store.set("welcomed",true);close()};
  $("#wLater").onclick=()=>{try{sessionStorage.setItem("koszi:later","1")}catch(e){};close()};
  const wi=$("#wInstall");if(wi)wi.onclick=async()=>{if(!installEvt)return;installEvt.prompt();try{const r=await installEvt.userChoice;if(r.outcome==="accepted"){store.set("welcomed",true);close()}}catch(e){}};
}

/* ---- útválasztás ---- */
function route(){
  stopTimer();
  const h=location.hash.replace(/^#\/?/,"").split("/");
  const v=$("#view");let tab="home",html="";
  if(h[0]==="receptek"){tab="receptek";html=list(h[1]||"")}
  else if(h[0]==="r"){tab="receptek";html=recipe(h[1])}
  else if(h[0]==="f"){tab="receptek";html=cookView(h[1])}
  else if(h[0]==="lista"){tab="lista";html=shopView()}
  else if(h[0]==="kedvencek"){tab="kedvencek";html=favView()}
  else if(h[0]==="uj"||h[0]==="szerk"){tab="receptek";html=formView(h[1])}
  else html=home();
  v.innerHTML=html;
  document.querySelectorAll(".tabs a").forEach(a=>a.classList.toggle("on",a.dataset.tab===tab));
  if(h[0]==="receptek"){wireFilters(h[1]||"");if(h[1]==="mugli")setTimeout(()=>{const m=$("#mugsec");if(m)m.scrollIntoView({block:"center"})},60)}
  const ac=$("#accent");if(ac)ac.onclick=()=>{store.set("accent",LILA()?"":"lila");applyAccent();route();toast(LILA()?"Hajrá, Lilák! 💜":"Vissza a narancshoz")};
  const hs=$("#hsearch");if(hs){hs.onsubmit=e=>{e.preventDefault();FL.q=$("#hq").value.trim();store.set("filters",FL);location.hash="#/receptek"};$("#hadv").onclick=()=>store.set("fopen",true)}
  if(h[0]==="f"&&cookState)renderCook();
  if(h[0]==="r"&&byId[h[1]])wireRecipe(byId[h[1]]);
  if(h[0]==="uj"||h[0]==="szerk")wireForm(h[1]);
  if(h[0]!=="f")window.scrollTo(0,0);
  badge();
}
function wireRecipe(r){
  document.querySelectorAll("[data-sv]").forEach(b=>b.onclick=()=>{const n=Math.min(8,Math.max(1,(servings[r.id]||r.n)+(+b.dataset.sv)));servings[r.id]=n;store.set("servings",servings);const y=scrollY;route();scrollTo(0,y)});
  const ts=$("#toShop");if(ts)ts.onclick=()=>{
    const n=servings[r.id]||r.n,k=n/r.n;
    for(const x of r.i){shop.push({id:r.id,txt:scaleTxt(x[2],k),from:r.t+(k!==1?` (${n} adag)`:""),done:false})}
    store.set("shop",shop);badge();toast(`${r.i.length} tétel a listán. Irány a bolt!`);
  };
  document.querySelectorAll("[data-set]").forEach(b=>b.onclick=()=>{servings[r.id]=+b.dataset.set;store.set("servings",servings);const y=scrollY;route();scrollTo(0,y);toast("Átszámolva 4 főre")});
  const dl=$("#delOwn");if(dl)dl.onclick=()=>{if(dl.dataset.sure){own=own.filter(x=>x.id!==r.id);saveOwn();toast("Recept törölve");location.hash="#/receptek/sajat"}else{dl.dataset.sure=1;dl.textContent="Biztosan? Koppints újra"}};
  const pr=$("#print");if(pr)pr.onclick=()=>{try{window.print()}catch(e){}};
  const qd=$("#qr");if(qd&&window.qrcode){try{const q=qrcode(0,"M");q.addData(location.href.split("#")[0].split("?")[0]+"#/r/"+r.id);q.make();qd.innerHTML=q.createSvgTag({cellSize:3,margin:0,scalable:true})}catch(e){}}
  const sh=$("#share");if(sh)sh.onclick=async()=>{const url=location.href.split("#")[0]+"#/r/"+r.id;try{if(navigator.share){await navigator.share({title:r.t,text:r.s,url});return}await navigator.clipboard.writeText(url);toast("Link másolva")}catch(e){}};
  document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=async e=>{e.preventDefault();try{await navigator.clipboard.writeText(b.dataset.copy);toast("Név másolva, mehet a Yazióba")}catch(err){toast("Nem sikerült másolni, írd be kézzel")}});
}
document.addEventListener("click",e=>{
  const f=e.target.closest("[data-fav]");
  if(f){e.preventDefault();e.stopPropagation();const id=f.dataset.fav;if(favs.has(id)){favs.delete(id);toast("Kivetted a kedvencekből")}else{favs.add(id);toast("Kedvenc lett! ❤")}store.set("favs",[...favs]);f.classList.toggle("on",favs.has(id));if(location.hash.startsWith("#/kedvencek"))route();return}
  if(e.target.id==="dice"||e.target.closest("#dice")){const d=$("#dice");d.classList.remove("roll");void d.offsetWidth;d.classList.add("roll");const l=live().filter(r=>r.c!=="edes");const r=l[Math.floor(Math.random()*l.length)];setTimeout(()=>{location.hash="#/r/"+r.id},550);return}
  if(e.target.id==="clrDone"){shop=shop.filter(x=>!x.done);store.set("shop",shop);route()}
  if(e.target.id==="clrAll"){shop=[];store.set("shop",shop);route()}
});
document.addEventListener("change",e=>{const i=e.target.dataset?.i;if(i!==undefined){shop[+i].done=e.target.checked;store.set("shop",shop);e.target.closest("li").classList.toggle("done",e.target.checked);badge()}});
window.addEventListener("hashchange",route);
applyAccent();route();
welcome(new URLSearchParams(location.search).has("udv"));
if("serviceWorker" in navigator&&location.protocol==="https:"){navigator.serviceWorker.register("sw.js").catch(()=>{})}
})();
