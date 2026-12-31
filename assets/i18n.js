(()=>{"use strict";
const D={
"أثر أخضر":"Athar Green","منصة الإدارة والرصد البيئي للمؤسسات":"Environmental management & monitoring platform","أثر أخضر | منصة الإدارة والرصد البيئي للمؤسسات":"Athar Green | Environmental Management & Monitoring Platform",
"الرئيسية":"Home","المجالات البيئية":"Environmental areas","محاضرات":"Lectures","المحاضرات":"Lectures","التشريعات البيئية":"Environmental legislation","الأنشطة والجوانب البيئية":"Environmental activities & aspects","خريطة القراءات البيئية":"Environmental readings map","البصمة الكربونية":"Carbon footprint",
"افتح خريطة القراءات":"Open readings map","خريطة القراءات":"Readings map","العودة للأعلى":"Back to top","فتح القائمة":"Open menu","القائمة الرئيسية":"Main menu","العودة إلى أعلى الصفحة":"Back to top of page",
"منصة لإدارة الأداء البيئي ومتابعة القراءات والمراجع والتقارير.":"A platform for environmental performance, readings, references and reports.","مراسلة المطوّر عبر Gmail":"Email the developer",
"الإدارة البيئية للمؤسسات والمنشآت":"Environmental management for institutions & facilities","إدارة بيئية":"Clearer,","أوضح وأسهل.":"easier environmental management.",
"سجّل قراءاتك واستهلاكاتك، واحسب بصمتك الكربونية، وراجع القيم المرجعية والتشريعات في مكان واحد. وكل رقم تراه يفتح لك مصدره.":"Log your readings and consumption, calculate your carbon footprint, and review reference values and legislation in one place. Every number opens its source.",
"ابدأ تسجيل القراءات":"Start logging readings","احسب بصمتك الكربونية":"Calculate your carbon footprint","مراجع قابلة للفتح":"Openable references","بياناتك على جهازك":"Your data stays on your device","تقارير PDF وExcel":"PDF & Excel reports",
"مجموعة بيئية":"environmental groups","مؤشرًا فنيًا":"technical indicators","قيدًا مرجعيًا":"reference limits","مصدرًا موثقًا":"documented sources",
"أدوات المنصة":"Platform tools","ثلاث أدوات،":"Three tools,","منظومة واحدة.":"one system.","من القياس إلى البصمة إلى التشريع، كل أداة تفتح مصدر كل رقم أو نص فيها.":"From measurement to footprint to legislation, every tool opens the source of each figure or text.",
"01 · الرصد":"01 · Monitoring","02 · البصمة":"02 · Footprint","03 · التشريع":"03 · Legislation","خريطة القراءات البيئية ":"Environmental readings map",
"سجّل قراءات المؤسسة على 109 مؤشرات، وقارنها بقيم مرجعية موثقة دون أحكام تلقائية.":"Log your institution's readings on 109 indicators and compare them with documented reference values, without automatic verdicts.",
"تسجيل سريع وكروت مؤشرات غنية":"Quick logging and rich indicator cards","مواعيد متابعة وتنبيهات مرجعية":"Follow-up dates and reference alerts","تقارير للطباعة وملف Excel":"Printable reports and Excel file","افتح الخريطة ←":"Open the map ←",
"أدخل الكهرباء والوقود وغاز التبريد، وتظهر بصمتك فورًا مع خطوات الحساب كاملة.":"Enter electricity, fuel and refrigerant data and see your footprint instantly with full calculation steps.",
"كل معامل بمرجعه وجدوله ورابطه":"Each factor with its source, table and link","منحنى شهري ونسخة احتياطية":"Monthly curve and backup","تقرير PDF بالمعاملات المستخدمة":"PDF report with the factors used","احسب بصمتك ←":"Calculate your footprint ←",
"سجل بحثي للقوانين واللوائح والقرارات المصرية والاتفاقيات والمعايير الدولية.":"A research register of Egyptian laws, regulations, decrees, conventions and international standards.","121 مستندًا ومرجعًا":"121 documents and references","بيانات الإصدار والتعديلات":"Issue and amendment details","روابط المصادر الرسمية":"Official source links","تصفح التشريعات ←":"Browse legislation ←",
"كيف تبدأ":"How to start","ثلاث خطوات":"Three steps","وتبدأ المتابعة.":"and you are tracking.","أنشئ ملف مؤسستك":"Create your institution profile","أضف اسم المؤسسة ونشاطها. يُحفظ الملف على جهازك فقط.":"Add the institution's name and activity. The file is stored on your device only.",
"سجّل قراءاتك واستهلاكاتك":"Log readings and consumption","اختر المؤشر أو نوع الاستهلاك، واكتب القيمة والتاريخ.":"Choose the indicator or consumption type, then enter the value and date.","تابع وصدّر التقرير":"Track and export the report","راجع الاكتمال والتنبيهات والتطور الشهري، ثم اطبع التقرير.":"Review completeness, alerts and monthly progress, then print the report.",
"لماذا تثق بالأرقام":"Why trust the numbers","كل رقم":"Every number","له مرجع.":"has a reference.","أربع عائلات":"Four families","تنظم المراجعة.":"to organise your review.",
"هواء وضوضاء":"Air & noise","مياه":"Water","مخلفات وتربة":"Waste & soil","بيئة العمل والطاقة":"Work environment & energy","استعرض ←":"Explore ←",
"ابدأ بقراءة واحدة،":"Start with one reading,","وسترى الصورة تكتمل.":"and watch the picture complete.",
"مركز المعرفة البيئية":"Environmental Knowledge Center","محاضرات تفاعلية في نظام الإدارة البيئية ISO 14001:2026، تُفتح مباشرة داخل المتصفح.":"Interactive lectures on the ISO 14001:2026 environmental management system, opening directly in the browser.",
"محاضرات":"Lectures","محاضرتان":"2 lectures","محاضرات ":"lectures","شريحة + محاضرة مكتوبة":"slides + 1 written lecture","عربي + English":"Arabic + English","محتوى تعليمي":"Learning content","محاضرات ISO 14001:2026":"ISO 14001:2026 lectures",
"اختر المحاضرة لفتح العرض التفاعلي في تبويب متصفح مستقل.":"Choose a lecture to open it in a separate browser tab.","المحاضرة الأولى":"Lecture 1","المحاضرة الثانية":"Lecture 2","المحاضرة الثالثة":"Lecture 3",
"المدخل والبنية والبنود 4 إلى 7":"Introduction, structure and clauses 4–7","التشغيل وتقييم الأداء والتحسين":"Operation, performance evaluation and improvement","البصمة الكربونية: المفهوم والقياس والخفض":"Carbon footprint: concept, measurement and reduction",
"75 شريحة":"75 slides","محاضرة مكتوبة":"Written lecture","تصفح المحاضرة":"Open lecture","تحميل HTML":"Download HTML","عرض تفاعلي":"Interactive","دراسة وتطبيق":"Case & practice","نص مع صور وجداول":"Text with images and tables",
"مدخل إلى الإدارة البيئية، بنية المواصفة ودورة PDCA، سياق المؤسسة والقيادة، التخطيط، والدعم.":"Introduction to environmental management, the standard's structure and PDCA, context and leadership, planning and support.",
"التشغيل والاستعداد للطوارئ، المراقبة والقياس وتقييم الامتثال والتدقيق، التحسين، ودراسة حالة ونماذج واختبار.":"Operation and emergency preparedness, monitoring, compliance evaluation and audit, improvement, a case study, templates and a quiz.",
"مفهوم البصمة الكربونية وأنواعها ومصادر الانبعاثات، النطاقات الثلاثة، طرق الحساب، الآثار، استراتيجيات الخفض، وتطبيقاتها في المؤسسات التعليمية ومؤشرات الأداء.":"The carbon footprint concept, types and emission sources, the three scopes, calculation methods, impacts, reduction strategies, and applications and KPIs in educational institutions.",
"الإدارة البيئية":"Environmental management","السياق والقيادة":"Context & leadership","التخطيط":"Planning","الدعم":"Support","التشغيل":"Operation","تقييم الأداء":"Performance evaluation","التحسين":"Improvement","دراسة حالة":"Case study","النطاقات 1-2-3":"Scopes 1-2-3","طرق الحساب":"Calculation methods","استراتيجيات الخفض":"Reduction strategies","مؤشرات الأداء":"KPIs",
"العرضان ملفا HTML تفاعليان؛ لا يحتاجان إلى تثبيت برنامج عرض شرائح.":"Both presentations are interactive HTML files; no slide software is needed.",
"الإدارة البيئية · ISO 14001":"Environmental management · ISO 14001","الأنشطة والجوانب البيئية":"Environmental activities & aspects",
"لكل نشاط جوانبه البيئية، ولكل جانب آثاره المحددة. نبيّن نوع الأثر (إيجابي أو سلبي) والهدف البيئي المرتبط به، لتبدأ منها سجل الجوانب والآثار في مؤسستك.":"Every activity has its environmental aspects, and every aspect its specific impacts. We show the impact type (positive or negative) and the related environmental objective, as a starting point for your aspects and impacts register.",
"أثرًا":"impacts","إيجابي":"Positive","سلبي":"Negative","الكل":"All","ابحث في الأنشطة والجوانب والآثار":"Search activities, aspects and impacts","أمثلة استرشادية عامة؛ تُعدَّل الأهداف وفق ظروف كل مؤسسة وسنة الأساس الخاصة بها.":"General illustrative examples; objectives should be adjusted to each institution and its baseline year.",
"محتويات المحاضرة":"Lecture contents","← المحاضرات":"← Lectures","أثر أخضر · محاضرة البصمة الكربونية":"Athar Green · Carbon Footprint Lecture","البصمة الكربونية | محاضرة | أثر أخضر":"Carbon Footprint | Lecture | Athar Green","الأنشطة والجوانب البيئية | أثر أخضر":"Environmental Activities & Aspects | Athar Green","المحاضرات | أثر أخضر":"Lectures | Athar Green",
"العربية":"العربية"};
Object.assign(D,window.ATHAR_I18N_X||{},window.ATHAR_I18N_X2||{},window.ATHAR_I18N_X3||{});
const NAV={"الرئيسية":"Home","المجالات البيئية":"Areas","محاضرات":"Lectures","التشريعات البيئية":"Legislation","الأنشطة والجوانب البيئية":"Aspects","خريطة القراءات البيئية":"Readings","البصمة الكربونية":"Carbon"};
const LAT=/^[\x00-\x7F\u2080-\u209F\u00B5\u00B3\u2082\s]+$/;
const RU=[[/^(\d+) مؤشرًا( في المصفوفة)?$/,"$1 indicators"],[/^(\d+) مجموعات$/,"$1 groups"],[/^(\d+) مجموعة$/,"$1 groups"],[/^مجموعتان$/,"2 groups"],[/^المجموعة (\d+)$/,"Group $1"],[/^(\d+) قيدًا مرجعيًا( مدرجًا)?$/,"$1 reference limits"],[/^(\d+) صفحة$/,"$1 pages"],[/^(\d+) مستندًا$/,"$1 documents"]];
const AR=/[\u0600-\u06FF]/,MO={"يناير": "January", "فبراير": "February", "مارس": "March", "أبريل": "April", "إبريل": "April", "مايو": "May", "يونيو": "June", "يوليو": "July", "أغسطس": "August", "سبتمبر": "September", "أكتوبر": "October", "نوفمبر": "November", "ديسمبر": "December"};
const TPL=[[/^([\d,]+) منها طُوبقت أو وُثّقت مصادرها$/,"$1 of them matched or have documented sources"],[/^([\d,]+) منها لها تعديلات أو ارتباطات$/,"$1 of them have amendments or links"],[/^بتاريخ (\d{4}-\d{2}-\d{2})$/,"as of $1"],[/^المصفوفة ([\d.]+)$/,"Matrix $1"],[/^([\d,]+) من ([\d,]+)$/,"$1 of $2"],[/^اعتماد مراجع دولية محددة النطاق \((\d+) قيدًا فعّالًا للمقارنة، و(\d+) للسياق فقط\) مع بقاء المراجع الدولية غير حكم امتثال مصري\.$/,"Adopted scope-limited international references ($1 entries active for comparison and $2 for context only); international references remain not an Egyptian compliance verdict."],[/^(هدف المؤسسة|خط أساس الموقع|حد من تصريح المؤسسة): (.+)$/,"$1: $2"],[/^آخر قراءة (.+?) مقابل (.+?) في مرجع أدخلته المؤسسة\. هذا مرجع داخلي وليس حدًا قانونيًا ولا حكم امتثال\.$/,"Latest reading $1 against $2 in a reference entered by the institution. This is an internal reference, not a legal limit or a compliance verdict."],[/^نطاق التقرير: (.+) – (.+) · تاريخ الإصدار (\d{4}-\d{2}-\d{2})$/,"Report scope: $1 – $2 · Issue date $3"],[/^تاريخ الإصدار (\d{4}-\d{2}-\d{2})$/,"Issue date $1"],[/^\+(\d+) قيود أخرى$/,"+$1 more limits"],
[/^(\d+) قراءة$/,"$1 readings"],
[/^(\d+) سجل$/,"$1 records"],
[/^(\d+) ساعة$/,"$1 hours"],
[/^(\d+) قيد مرجعي مرتبط وفق المصفوفة الحالية$/,"$1 linked reference limit(s) in the current matrix"],
[/^(\d+) من (\d+) مؤشرًا بقراءات$/,"$1 of $2 indicators with readings"],
[/^(\d+) (?:مؤشرًا|مؤشر) · (\d+) قراءة$/,"$1 indicators · $2 readings"],
[/^سجل القراءات – (.+)$/,"Readings log – $1"],
[/^سجل القراءات \((\d+)\)$/,"Readings log ($1)"],
[/^معلومات عامة عن (.+)$/,"General information about $1"],
[/^تسجيل قراءة: (.+)$/,"Log a reading: $1"],
[/^القيمة المرجعية: (.+)$/,"Reference value: $1"],
[/^§ القيمة المرجعية \((\d+)\)$/,"§ Reference value ($1)"],
[/^فتح صفحة مجموعة (.+)$/,"Open the $1 group page"],
[/^(.+) – صورة توضيحية للمجال البيئي$/,"$1 – illustrative image of the environmental area"],
[/^استعراض (.+)، ومراجعة المؤشرات ووحداتها وسياق القياس والقيم المرجعية ومصادرها كما وردت في المصفوفة الفنية المعتمدة\.$/,"Browse $1 — review the indicators, their units, measurement context, and reference values and sources as listed in the approved technical matrix."],
[/^(\d{1,2}) (يناير|فبراير|مارس|أبريل|إبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر) (\d{4})$/,"$1 $2 $3"]];
function trpart(c){return MO[c]||(AR.test(c)?(tr(c)||c):c)}
function tpl(k){for(const [r,t] of TPL){const m=k.match(r);if(m)return t.replace(/\$(\d)/g,(_,i)=>trpart(m[i]))}return null}
const SP={"؛ ":"; "};function seg(k){if(!/ · | – | — |؛ | \| /.test(k))return null;const ps=k.split(/( · | – | — |؛ | \| )/);let hit=0,miss=0;const o=ps.map((p,i)=>{if(i%2)return SP[p]||p;const q=p.trim();if(!q||!AR.test(q))return p;const v=tr(q);if(v){hit++;return p.replace(q,v)}miss++;return p});return hit&&!miss?o.join(""):null}
function tr(k){if(D[k])return D[k];const t0=tpl(k);if(t0)return t0;for(const [r,v] of RU)if(r.test(k))return k.replace(r,v);let m=k.match(/^(.+?) \((\d+)\)$/);if(m&&D[m[1]])return D[m[1]]+" ("+m[2]+")";m=k.match(/^المجموعة (\d+) · (.+)$/);if(m&&D[m[2]])return "Group "+m[1]+" · "+D[m[2]];m=k.match(/^(.+?) [–-] (.+)$/);if(m&&LAT.test(m[1])&&/[\u0600-\u06FF]/.test(m[2]))return m[1];return seg(k)}
const AT=["placeholder","title","aria-label","alt"],orig=new WeakMap(),oa=new WeakMap();try{const q=new URLSearchParams(location.search).get("lang");if(q==="ar"||q==="en")localStorage.setItem("athar_lang",q)}catch(e){}
let lang=localStorage.getItem("athar_lang")==="en"?"en":"ar",busy=0;
const skip=n=>/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode&&n.parentNode.nodeName)||(n.parentNode&&n.parentNode.closest&&n.parentNode.closest("[data-noi18n]"));
function tx(n){if(skip(n))return;let o=orig.get(n);if(o===undefined){o=n.nodeValue;orig.set(n,o)}
const k=o.trim(),v=lang==="en"&&k&&((n.parentNode.closest&&n.parentNode.closest(".primary-nav")&&NAV[k])||tr(k));const w=v?o.replace(k,v):o;if(n.nodeValue!==w)n.nodeValue=w}
function el(e){if(e.closest&&e.closest("[data-noi18n]"))return;AT.forEach(a=>{if(!e.hasAttribute||!e.hasAttribute(a))return;let m=oa.get(e);if(!m)oa.set(e,m={});if(m[a]===undefined)m[a]=e.getAttribute(a);const v=lang==="en"&&tr(m[a].trim());const nv=v||m[a];if(e.getAttribute(a)!==nv)e.setAttribute(a,nv)})}
function walk(r){const t=document.createTreeWalker(r,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let n=t.currentNode;while(n){n.nodeType===3?tx(n):el(n);n=t.nextNode()}}
let ot=document.title0;function apply(){busy=1;const h=document.documentElement;h.lang=lang;h.dir=lang==="en"?"ltr":"rtl";
if(ot===undefined)ot=document.title;document.title=(lang==="en"&&tr(ot))||ot;walk(document.body);
document.querySelectorAll("[data-href-en]").forEach(a=>{if(!a.dataset.hrefAr)a.dataset.hrefAr=a.getAttribute("href");const nh=lang==="en"?a.dataset.hrefEn:a.dataset.hrefAr;if(a.getAttribute("href")!==nh)a.setAttribute("href",nh)});
const alt=lang==="en"&&document.querySelector('link[rel="alternate"][hreflang="en"]');if(alt&&alt.getAttribute("href")&&!/[?&]stay=1/.test(location.search))location.replace(alt.getAttribute("href"));
const b=document.getElementById("atharLang");if(b)b.textContent=lang==="en"?"العربية":"EN";busy=0;
window.dispatchEvent(new Event("athar-lang"))}
function mk(){const css=document.createElement("style");css.textContent="#atharLang{font:inherit;font-weight:700;cursor:pointer;border:1px solid currentColor;background:transparent;color:inherit;border-radius:99px;padding:6px 14px;margin-inline:8px}.site-header #atharLang{color:var(--green-900,#0e5a43);background:#fff;border-color:#cfdcd3}.top #atharLang{color:#fff}html,body{overflow-x:clip;max-width:100%}@media(max-width:1500px){.header-cta{display:none!important}}.header-inner{gap:10px}html[dir=ltr] .primary-nav .nav-link{white-space:nowrap}@media(max-width:700px){#atharLang{padding:4px 10px;margin-inline:2px}.brand-copy small{display:none}}";document.head.appendChild(css);
const host=document.querySelector(".header-inner")||document.querySelector(".top");if(!host)return;
const b=document.createElement("button");b.id="atharLang";b.type="button";b.setAttribute("data-noi18n","");b.setAttribute("aria-label","Language / اللغة");
b.onclick=()=>{lang=lang==="en"?"ar":"en";localStorage.setItem("athar_lang",lang);apply()};
const nv=host.querySelector(".primary-nav");nv?nv.after(b):host.appendChild(b)}
function init(){mk();apply();let tm;new MutationObserver(()=>{if(busy||lang!=="en")return;clearTimeout(tm);tm=setTimeout(()=>{busy=1;walk(document.body);busy=0},60)}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label","alt"]})}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",init):init();
})();
