(()=>{"use strict";
const D=window.ATHAR_ASPECTS,KB=window.ATHAR_KB,$=s=>document.querySelector(s);
let type="all",q="",act="all",last=null;
const en=()=>localStorage.getItem("athar_lang")==="en"?1:0;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const S={ey:["لعبة الجوانب البيئية","Environmental aspect game"],h:["اكتب الجانب البيئي… وأنا أقولك الآثار والهدف","Type an environmental aspect — I'll reveal its impacts and objective"],
p:["اكتب أي جانب بيئي من نشاطك (مثل: استهلاك الكهرباء، تصريف مياه الصرف، مخلفات المعمل) وشوف النتيجة.","Type any environmental aspect of your activity (e.g. electricity use, wastewater discharge, lab waste) and see the result."],
ph:["مثال: تسريب غاز التبريد","e.g. refrigerant leakage"],go:["اكتشف ▶","Reveal ▶"],rnd:["🎲 جانب عشوائي","🎲 Random aspect"],try:["جرّب:","Try:"],
f:(n,t)=>en()?`🏆 You discovered ${n} of ${t} aspects`:`🏆 اكتشفت ${n} من ${t} جانبًا`,
s1:["1 · الآثار البيئية ونوع كل أثر","1 · Environmental impacts and the type of each"],s2:["2 · نوع الأثر","2 · Impact type"],s3:["2 · الهدف البيئي","2 · Environmental objective"],
pos:["إيجابي","Positive"],neg:["سلبي","Negative"],none:["ما لقيتش جانب مطابق. جرّب كلمات أبسط أو اختر من الاقتراحات:","No matching aspect found. Try simpler words or pick a suggestion:"],
rel:["جوانب مرتبطة:","Related aspects:"],matched:["الجانب البيئي المطابق","Matched environmental aspect"],
reg:["السجل الكامل: الأنشطة والجوانب والآثار","Full register: activities, aspects and impacts"],q:["ابحث في السجل","Search the register"],all:["الكل","All"],
allA:["كل الأنشطة","All activities"],imp:["أثرًا","impacts"],asp:["الجانب البيئي","Environmental aspect"],im:["الأثر البيئي","Environmental impact"],ty:["نوع الأثر","Impact type"],ob:["الهدف البيئي","Environmental objective"],
note:["أمثلة استرشادية عامة؛ عدّل الأهداف حسب ظروف مؤسستك وسنة الأساس.","General illustrative examples; adjust objectives to your institution and baseline year."]};
const t=k=>S[k][en()];
const norm=s=>String(s).toLowerCase().replace(/[\u064B-\u065F\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^\u0600-\u06FFa-z0-9\s]/g," ");
const toks=s=>norm(s).split(/\s+/).filter(Boolean).map(w=>w.length>4&&w.startsWith("ال")?w.slice(2):w);
const kwc=KB.map(e=>[...new Set(toks(e[1]+" "+e[2]+" "+e[3]))]);
function find(text){const it=toks(text);if(!it.length)return[];
return KB.map((e,i)=>{let sc=0;it.forEach(w=>{if(w.length<3)return;if(kwc[i].some(k=>k.length>=3&&(k===w||(w.length>=4&&k.startsWith(w))||(k.length>=4&&w.startsWith(k)))))sc+=w.length});return[i,sc]}).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1])}
let found=new Set();try{found=new Set(JSON.parse(localStorage.getItem("athar_found")||"[]"))}catch(e){}
const save=()=>{try{localStorage.setItem("athar_found",JSON.stringify([...found]))}catch(e){}};
const chip=(i)=>`<button type="button" class="gm-chip" data-i="${i}">${KB[i][0]} ${esc(KB[i][2+en()])}</button>`;
const sc=()=>{$("#gmScore").textContent=S.f(found.size,KB.length)};
function ui(){$("#gmEy").textContent=t("ey");$("#gmH").textContent=t("h");$("#gmP").textContent=t("p");$("#gmIn").placeholder=t("ph");$("#gmGo").textContent=t("go");
const ids=[0,5,7,14,10,13];$("#gmChips").innerHTML=`<span>${t("try")}</span>`+ids.map(chip).join("")+`<button type="button" class="gm-chip rnd" id="gmRnd">${t("rnd")}</button>`;
sc()}
S.f=(n,tt)=>en()?`🏆 You discovered ${n} of ${tt} aspects`:`🏆 اكتشفت ${n} من ${tt} جانبًا`;

function show(i,rel){const e=KB[i];found.add(i);save();sc();last=i;
const imps=e[4].map((m,j)=>`<li style="--d:${.15+j*.12}s"><span>${esc(m[en()])}</span><b class="tg ${m[2]==="+"?"pos":"neg"}">${m[2]==="+"?t("pos"):t("neg")}</b></li>`).join("");
$("#gmOut").innerHTML=`<div class="gm-res"><div class="gm-title">${e[0]} <small>${t("matched")}</small><h2>${esc(e[2+en()])}</h2></div>
<div class="gm-step" style="--d:.05s"><h3>${t("s1")}</h3><ul>${imps}</ul></div>
<div class="gm-step gm-obj" style="--d:${.3+e[4].length*.12}s"><h3>🎯 ${t("s3")}</h3><p>${esc(e[5+en()])}</p></div>
${rel.length?`<div class="gm-rel">${t("rel")} ${rel.slice(0,3).map(chip).join("")}</div>`:""}</div>`;
$("#gmOut").scrollIntoView({behavior:"smooth",block:"nearest"})}
function run(text){const r=find(text);if(!r.length){$("#gmOut").innerHTML=`<div class="gm-res"><p class="empty">${t("none")}</p><div class="gm-rel">${[0,3,5,7,10,13].map(chip).join("")}</div></div>`;return}
show(r[0][0],r.slice(1).map(x=>x[0]))}
document.addEventListener("click",e=>{const c=e.target.closest(".gm-chip");if(!c)return;if(c.id==="gmRnd"){const i=Math.floor(Math.random()*KB.length);$("#gmIn").value=KB[i][2+en()];show(i,[]);return}
const i=+c.dataset.i;$("#gmIn").value=KB[i][2+en()];show(i,[])});
$("#gmGo").addEventListener("click",()=>run($("#gmIn").value));
$("#gmIn").addEventListener("keydown",e=>{if(e.key==="Enter")run(e.target.value)});
// register
function render(){const E=en(),box=$("#aspBox");let n=0,pos=0,neg=0,h="";
D.forEach((a,i)=>{if(act!=="all"&&+act!==i)return;let rows="",cnt=0;
a[2].forEach(s=>{const imps=s[2].filter(m=>!(type!=="all"&&m[2]!==type)&&(!q||(m.join(" ")+s.slice(0,2).join(" ")+a[0]+a[1]).toLowerCase().includes(q)));
imps.forEach((m,j)=>{cnt++;n++;m[2]==="+"?pos++:neg++;
rows+=`<tr>${j?"":`<td rowspan="${imps.length}" class="asp">${esc(s[E])}</td>`}<td>${esc(m[E])}</td><td><span class="tg ${m[2]==="+"?"pos":"neg"}">${m[2]==="+"?t("pos"):t("neg")}</span></td><td>${esc(m[3+E])}</td></tr>`})});
if(cnt)h+=`<section class="act"><h2>${esc(a[E])}</h2><div class="tbl"><table><thead><tr><th>${t("asp")}</th><th>${t("im")}</th><th>${t("ty")}</th><th>${t("ob")}</th></tr></thead><tbody>${rows}</tbody></table></div></section>`});
box.innerHTML=(h||`<p class="empty">—</p>`)+`<p class="asp-note">${t("note")}</p>`;
$("#aspCount").textContent=n;$("#aspPos").textContent=pos;$("#aspNeg").textContent=neg;
$("#regSum").textContent=t("reg");$("#aspQ").placeholder=t("q");
const bs=document.querySelectorAll(".asp-f");bs[0].textContent=t("all");bs[1].textContent=t("neg");bs[2].textContent=t("pos");
document.querySelectorAll("[data-k]").forEach(x=>x.textContent=t(x.dataset.k));
$("#aspAct").innerHTML=`<option value="all">${t("allA")}</option>`+D.map((a,i)=>`<option value="${i}"${act!=="all"&&+act===i?" selected":""}>${esc(a[E])}</option>`).join("")}
$("#regBox").setAttribute("data-noi18n","");
$("#aspQ").addEventListener("input",e=>{q=e.target.value.trim().toLowerCase();render()});
$("#aspAct").addEventListener("change",e=>{act=e.target.value;render()});
document.querySelectorAll(".asp-f").forEach(b=>b.addEventListener("click",()=>{type=b.dataset.t;document.querySelectorAll(".asp-f").forEach(x=>x.classList.toggle("on",x===b));render()}));
function all(){ui();sc();render();if(last!==null)show(last,[])}
window.addEventListener("athar-lang",all);all();
})();
