/* أثر أخضر – حاسبة البصمة الكربونية المبسطة
 * كل رقم معامل يظهر كزر (.fx) يفتح بطاقة المرجع: القيمة، المصدر، الجدول، الرابط، الحدود.
 * المعاملات الأساسية تأتي من assets/carbon-factors.js (IPCC 2006 / AR6 / AFEX 2023).
 */
(function () {
  'use strict';
  const F = window.ATHAR_CARBON_FACTORS;
  const KEY = 'athar_carbon_simple_v1';
  const $ = id => document.getElementById(id);

  /* ---------- روابط المصادر ---------- */
  const URL_NCV = 'https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_1_Ch1_Introduction.pdf';
  const URL_DENSITY = 'https://verra.org/documents/vmd0014-estimation-of-emissions-from-fossil-fuel-combustion-e-ffc-v1-1';
  const srcUrl = id => (F.sources.find(s => s.id === id) || {}).url || '';

  /* ---------- تعريف أنواع الاستهلاك ---------- */
  // ncv: TJ/Gg (= GJ/طن = MJ/كجم) – IPCC 2006 Vol.2 Table 1.2
  const TYPES = {
    electricity: { label: 'كهرباء', icon: '⚡', scope: 2, units: [{ u: 'kWh', t: 'kWh' }] },
    gas: { label: 'غاز طبيعي', icon: '🔥', scope: 1, ncv: 48.0, stat: 'stationary-natural-gas', mob: 'mobile-natural-gas',
      units: [{ u: 'm3', t: 'متر مكعب (م³)', kg: 0.72, den: 'gas' }, { u: 'GJ', t: 'جيجاجول (GJ)' }] },
    diesel: { label: 'سولار', icon: '🛢️', scope: 1, ncv: 43.0, stat: 'stationary-diesel', mob: 'mobile-diesel-heavy',
      units: [{ u: 'L', t: 'لتر', kg: 0.8439, den: 'diesel' }, { u: 'kg', t: 'كيلوجرام', kg: 1 }, { u: 'GJ', t: 'جيجاجول (GJ)' }] },
    gasoline: { label: 'بنزين', icon: '⛽', scope: 1, ncv: 44.3, stat: 'stationary-gasoline', mob: 'mobile-gasoline-catalyst',
      units: [{ u: 'L', t: 'لتر', kg: 0.7407, den: 'gasoline' }, { u: 'kg', t: 'كيلوجرام', kg: 1 }, { u: 'GJ', t: 'جيجاجول (GJ)' }] },
    lpg: { label: 'غاز مسال (بوتاجاز)', icon: '🧯', scope: 1, ncv: 47.3, stat: 'stationary-lpg', mob: 'mobile-lpg',
      units: [{ u: 'cyl', t: 'أسطوانة 12.5 كجم', kg: 12.5, den: 'cyl' }, { u: 'kg', t: 'كيلوجرام', kg: 1 }, { u: 'GJ', t: 'جيجاجول (GJ)' }] },
    fueloil: { label: 'مازوت', icon: '🏭', scope: 1, ncv: 40.4, stat: 'stationary-fuel-oil',
      units: [{ u: 'ton', t: 'طن', kg: 1000 }, { u: 'kg', t: 'كيلوجرام', kg: 1 }, { u: 'GJ', t: 'جيجاجول (GJ)' }] },
    refrigerant: { label: 'غاز تبريد (تسرب)', icon: '❄️', scope: 1, units: [{ u: 'kg', t: 'كجم متسرب' }] }
  };
  const NCV_NAME = { gas: 'Natural Gas', diesel: 'Gas/Diesel Oil', gasoline: 'Motor Gasoline', lpg: 'Liquefied Petroleum Gases', fueloil: 'Residual Fuel Oil' };

  /* ---------- الحالة ---------- */
  let state = { items: [], gridValue: null, gridSource: '' };
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* تجاهل */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* تجاهل */ } };
  let selected = 'electricity';
  const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const nowM = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
  let curMonth = nowM();
  const monthLabel = m => /^\d{4}-\d{2}$/.test(m || '') ? MONTHS[Number(m.slice(5)) - 1] + ' ' + m.slice(0, 4) : 'بدون تاريخ';
  const nextMonth = m => { let y = Number(m.slice(0, 4)), n = Number(m.slice(5)) + 1; if (n > 12) { n = 1; y++; } return y + '-' + String(n).padStart(2, '0'); };

  /* ---------- أدوات ---------- */
  const fmt = (n, d = 2) => Number(n).toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const fmtT = n => (n === 0 ? '0' : n < 0.01 ? Number(n).toPrecision(2) : fmt(n, 3));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const gwp = g => Number(F.gwp100[g].value);
  const fx = (ref, text) => `<button type="button" class="fx" data-ref="${esc(ref)}">${esc(text)}</button>`;
  const factor = id => F.stationary.concat(F.mobile).find(x => x.id === id);
  const grid = () => {
    const g = F.electricity.egyptAfex2023;
    if (state.gridValue > 0) return { value: Number(state.gridValue), custom: true, source: state.gridSource };
    return { value: g.value, custom: false, source: g.source };
  };

  /* ---------- الحساب ---------- */
  // كل خطوة: عنوان عربي + معادلات LTR منفصلة (حتى لا تتداخل الأرقام مع النص العربي) + ملاحظة
  const UE = { kWh: 'kWh', m3: 'm³', L: 'L', kg: 'kg', ton: 'ton', cyl: 'cylinder (12.5 kg)', GJ: 'GJ' };
  const eq = h => `<div class="eq" dir="ltr">${h}</div>`;
  function compute(it) {
    const T = TYPES[it.type];
    const out = { steps: [], t: 0, scope: T.scope };
    const step = (title, eqs, note) => out.steps.push({ title, eqs, note: note || '' });
    if (it.type === 'electricity') {
      const g = grid(), kg = it.qty * g.value;
      out.t = kg / 1000;
      step('حساب انبعاثات الكهرباء', [eq(`${fmt(it.qty)} kWh × ${fx('grid', fmt(g.value, 4))} kg CO₂/kWh = ${fmt(kg)} kg CO₂`)], 'المعامل الأخضر هو معامل انبعاث شبكة الكهرباء (اضغط عليه لمعرفة مصدره).');
      step('التحويل إلى طن', [eq(`${fmt(kg)} kg ÷ 1000 = <b>${fmtT(out.t)} t CO₂e</b>`)]);
      return out;
    }
    if (it.type === 'refrigerant') {
      const gz = F.refrigerants.find(r => r.id === it.gas), kg = it.qty * gz.gwp;
      out.t = kg / 1000;
      step('تحويل الغاز المتسرب إلى مكافئ CO₂', [eq(`${fmt(it.qty)} kg ${esc(gz.id)} × ${fx('gwp|' + gz.id, fmt(gz.gwp))} (GWP) = ${fmt(kg)} kg CO₂e`)], 'GWP يوضح قوة الغاز في الاحترار مقارنة بثاني أكسيد الكربون.');
      step('التحويل إلى طن', [eq(`${fmt(kg)} kg ÷ 1000 = <b>${fmtT(out.t)} t CO₂e</b>`)]);
      return out;
    }
    const unit = T.units.find(u => u.u === it.unit);
    const fac = factor(it.use === 'mob' && T.mob ? T.mob : T.stat);
    let gj;
    if (unit.u === 'GJ') {
      gj = it.qty;
      step('الطاقة مُدخلة مباشرة', [eq(`<b>${fmt(gj)} GJ</b>`)]);
    } else {
      let kg = it.qty;
      if (unit.u !== 'kg') {
        kg = it.qty * unit.kg;
        step('تحويل الكمية إلى كتلة', [eq(`${fmt(it.qty)} ${UE[unit.u]} × ${fx('den|' + unit.den, fmt(unit.kg, 4))} kg/${UE[unit.u].split(' ')[0]} = ${fmt(kg)} kg`)],
          unit.den === 'gas' || unit.den === 'cyl' ? 'هذا التحويل تقريبي (افتراض). للدقة أدخل الطاقة بالـ GJ من الفاتورة.' : 'الرقم الأخضر هو كثافة الوقود.');
      }
      gj = kg * T.ncv / 1000;
      step('تحويل الكتلة إلى طاقة', [eq(`${fmt(kg)} kg × ${fx('ncv|' + it.type, fmt(T.ncv, 1))} MJ/kg ÷ 1000 = <b>${fmt(gj, 3)} GJ</b>`)], 'الرقم الأخضر هو القيمة الحرارية الصافية للوقود (MJ لكل كجم).');
    }
    const co2 = gj * fac.co2 / 1000, ch4 = gj * fac.ch4 / 1000, n2o = gj * fac.n2o / 1000;
    step('حساب كمية كل غاز ناتج عن الاحتراق', [
      eq(`CO₂ = ${fmt(gj, 3)} GJ × ${fx('ef|' + fac.id + '|co2', fmt(fac.co2, 1))} kg/TJ ÷ 1000 = ${fmt(co2)} kg`),
      eq(`CH₄ = ${fmt(gj, 3)} GJ × ${fx('ef|' + fac.id + '|ch4', fmt(fac.ch4, 1))} kg/TJ ÷ 1000 = ${fmt(ch4, 3)} kg`),
      eq(`N₂O = ${fmt(gj, 3)} GJ × ${fx('ef|' + fac.id + '|n2o', fmt(fac.n2o, 1))} kg/TJ ÷ 1000 = ${fmt(n2o, 3)} kg`)],
      'معاملات الانبعاث بوحدة كجم لكل TJ، ولذلك نقسم على 1000 لأن GJ = 1/1000 TJ.');
    const co2e = co2 + ch4 * gwp('CH4') + n2o * gwp('N2O');
    out.t = co2e / 1000;
    step('تحويل الغازات الثلاثة إلى مكافئ CO₂', [
      eq(`CO₂e = ${fmt(co2)} + (${fmt(ch4, 3)} × ${fx('gwp|CH4', '27')}) + (${fmt(n2o, 3)} × ${fx('gwp|N2O', '273')}) = ${fmt(co2e)} kg`),
      eq(`${fmt(co2e)} kg ÷ 1000 = <b>${fmtT(out.t)} t CO₂e</b>`)],
      'الرقمان 27 و273 هما GWP للميثان وأكسيد النيتروز مقارنة بثاني أكسيد الكربون.');
    return out;
  }

  /* ---------- بطاقة المرجع ---------- */
  function refFor(spec) {
    const p = spec.split('|');
    const kind = p[0];
    if (kind === 'ef') {
      const f = factor(p[1]), g = p[2], stat = f.id.startsWith('stationary');
      return { title: `معامل انبعاث ${g.toUpperCase().replace('2', '₂').replace('4', '₄')} – ${f.label}`, value: `${fmt(f[g], 1)} kg/TJ`,
        what: 'كمية الغاز المنبعثة من حرق كل تيراجول (TJ) من الوقود، محسوبة على القيمة الحرارية الصافية (NCV).',
        source: f.source, table: stat ? 'Table 2.4 (فئة Commercial / Institutional)' : 'Table 3.2.1 (CO₂) و Table 3.2.2 (CH₄ وN₂O)', url: srcUrl(stat ? 'IPCC-STATIONARY-2006' : 'IPCC-MOBILE-2006'),
        status: 'pub', limit: f.limitation };
    }
    if (kind === 'ncv') {
      const t = TYPES[p[1]];
      return { title: `القيمة الحرارية الصافية – ${t.label}`, value: `${fmt(t.ncv, 1)} TJ/Gg (= MJ/كجم)`,
        what: 'كمية الطاقة في كل كيلوجرام من الوقود. نستخدمها لتحويل الكتلة إلى جيجاجول قبل تطبيق معامل الانبعاث.',
        source: `IPCC 2006 Guidelines, Vol. 2, Ch. 1 – ${NCV_NAME[p[1]]}`, table: 'Table 1.2 (Default NCV)', url: URL_NCV, status: 'pub',
        limit: 'قيمة افتراضية عالمية؛ إن توفرت قيمة حرارية من المورد فهي أدق.' };
    }
    if (kind === 'den') {
      const k = p[1];
      if (k === 'gasoline' || k === 'diesel') {
        const v = k === 'gasoline' ? '0.7407' : '0.8439';
        return { title: `كثافة ${k === 'gasoline' ? 'البنزين' : 'السولار'}`, value: `${v} كجم/لتر`,
          what: 'لتحويل اللترات إلى كيلوجرامات.', source: 'IEA Statistics Manual 2004, Table A3.8 – كما وردت في Verra VMD0014 v1.1',
          table: 'Typical density values for selected petroleum products', url: URL_DENSITY, status: 'pub',
          limit: 'قيمة نموذجية؛ تختلف الكثافة قليلًا حسب الدرجة والحرارة.' };
      }
      if (k === 'gas') return { title: 'كثافة الغاز الطبيعي', value: '0.72 كجم/م³', what: 'لتحويل المتر المكعب إلى كيلوجرامات.',
        source: 'افتراض تقريبي لهذه الحاسبة (غير مأخوذ من جدول منشور)', table: '—', url: '', status: 'ass',
        limit: 'تختلف الكثافة حسب تركيب الغاز والضغط ودرجة الحرارة. للدقة استخدم القيمة الحرارية (GJ) من فاتورة شركة الغاز وأدخلها بوحدة GJ.' };
      return { title: 'وزن أسطوانة البوتاجاز', value: '12.5 كجم', what: 'لتحويل عدد الأسطوانات إلى كيلوجرامات.',
        source: 'افتراض تحويل لهذه الحاسبة (الأسطوانة المنزلية القياسية)', table: '—', url: '', status: 'ass',
        limit: 'تأكد من وزن أسطوانتك الفعلي؛ ويمكنك الإدخال بالكيلوجرام مباشرة.' };
    }
    if (kind === 'gwp') {
      const g = p[1], v = g === 'CH4' ? 27 : g === 'N2O' ? 273 : F.gwp100[g].value;
      return { title: `إمكانية الاحترار العالمي GWP100 – ${g}`, value: `${fmt(v)}`,
        what: 'عدد المرات التي يفوق بها تأثير الغاز تأثير CO₂ على مدى 100 سنة؛ نستخدمه للتحويل إلى CO₂e.',
        source: F.gwp100[g].source, table: 'AR6 WGIII Annex II, Table 9', url: srcUrl('IPCC-AR6-GWP'), status: 'pub',
        limit: g === 'CH4' ? 'قيمة CH₄ هنا خاصة بالميثان الأحفوري الناتج عن الاحتراق.' : '' };
    }
    if (kind === 'grid') {
      const g = grid(), a = F.electricity.egyptAfex2023;
      if (g.custom) return { title: 'معامل الكهرباء (أدخلته أنت)', value: `${fmt(g.value, 4)} kg CO₂/kWh`, what: 'معامل انبعاث شبكة الكهرباء.',
        source: g.source || 'لم تذكر مصدرًا', table: '—', url: '', status: 'ass', limit: 'هذا المعامل من إدخالك؛ أضف مصدره في الإعدادات المتقدمة ليظهر في تقاريرك.' };
      return { title: 'معامل انبعاث الكهرباء – مصر', value: `${fmt(a.value, 4)} kg CO₂/kWh`, what: 'كمية CO₂ لكل كيلوواط ساعة من شبكة الكهرباء.',
        source: a.source, table: `Table 19 – ${a.method}`, url: a.url, status: 'pub', limit: a.limitation };
    }
    return { title: 'مرجع غير معروف', value: '', what: '', source: '', table: '', url: '', status: 'ass', limit: '' };
  }

  function openRef(spec) {
    const r = refFor(spec);
    const tag = r.status === 'pub' ? '<span class="cs-tag pub">قيمة منشورة</span>' : '<span class="cs-tag ass">افتراض / إدخال مستخدم</span>';
    const rows = [['الوصف', r.what], ['المصدر', r.source], ['الجدول / القسم', r.table], ['حدود الاستخدام', r.limit]].filter(x => x[1]);
    $('csRefBody').innerHTML = `<h3>${esc(r.title)}</h3><div>${tag}</div><div class="val">${esc(r.value)}</div>
      <dl>${rows.map(x => `<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('')}
      ${r.url ? `<dt>الرابط</dt><dd><a href="${esc(r.url)}" target="_blank" rel="noopener">فتح المصدر الأصلي ↗</a></dd>` : ''}</dl>
      <button class="cs-btn close" type="button" id="csRefClose">إغلاق</button>`;
    const d = $('csRef');
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
    $('csRefClose').onclick = () => d.close();
  }

  /* ---------- الواجهة ---------- */
  function renderChips() {
    $('csChips').innerHTML = Object.keys(TYPES).map(k => `<button type="button" class="cs-chip${k === selected ? ' on' : ''}" data-type="${k}">${TYPES[k].icon} ${TYPES[k].label}</button>`).join('');
  }

  function renderForm() {
    const T = TYPES[selected];
    let h = '';
    if (T.stat) {
      h += `<div class="cs-field"><label for="csUse">استخدام الوقود</label><select id="csUse"><option value="stat">مولدات / غلايات / أفران / تدفئة</option>${T.mob ? '<option value="mob">مركبات المؤسسة</option>' : ''}</select></div>`;
    }
    if (selected === 'refrigerant') {
      h += `<div class="cs-field"><label for="csGas">نوع غاز التبريد</label><select id="csGas">${F.refrigerants.map(r => `<option value="${r.id}">${esc(r.label)}</option>`).join('')}</select></div>`;
    }
    h += `<div class="cs-field"><label for="csMonth">شهر الاستهلاك</label><input id="csMonth" type="month" value="${curMonth}"/></div>`;
    h += `<div class="cs-row"><div class="cs-field"><label for="csQty">الكمية</label><input id="csQty" type="number" min="0" step="any" placeholder="0" inputmode="decimal"/></div>
      <div class="cs-field"><label for="csUnit">الوحدة</label><select id="csUnit">${T.units.map(u => `<option value="${u.u}">${esc(u.t)}</option>`).join('')}</select></div></div>`;
    h += `<div class="cs-field"><label for="csNote">ملاحظة (اختياري، مثال: فاتورة يناير)</label><input id="csNote" type="text"/></div>`;
    if (selected === 'electricity') h += '<p class="cs-hint">يُستخدم معامل شبكة مصر (AFEX 2023) افتراضيًا، ويمكنك تغييره من الإعدادات المتقدمة.</p>';
    if (selected === 'gas') h += '<p class="cs-hint">تحويل المتر المكعب تقريبي. للدقة أدخل الطاقة بالـ GJ من فاتورة شركة الغاز.</p>';
    if (selected === 'refrigerant') h += '<p class="cs-hint">أدخل كمية الغاز التي أُعيدت تعبئتها بعد التسرب أو فُقدت أثناء الصيانة.</p>';
    h += '<button class="cs-btn" id="csAdd" type="button">أضف واحسب</button>';
    $('csForm').innerHTML = h;
    $('csAdd').onclick = addItem;
  }

  function addItem() {
    const qty = parseFloat($('csQty').value);
    if (!(qty > 0)) { $('csQty').focus(); $('csQty').style.borderColor = '#b4443a'; return; }
    const it = { id: Date.now() + '' + Math.floor(Math.random() * 1000), type: selected, qty, unit: $('csUnit').value, note: $('csNote').value.trim(), month: $('csMonth').value || curMonth };
    curMonth = it.month;
    if ($('csUse')) it.use = $('csUse').value;
    if ($('csGas')) it.gas = $('csGas').value;
    state.items.push(it); save(); renderForm(); renderResults();
  }

  function renderResults() {
    const rows = state.items.map(it => ({ it, r: compute(it) }));
    const total = rows.reduce((a, x) => a + x.r.t, 0);
    const s1 = rows.filter(x => x.r.scope === 1).reduce((a, x) => a + x.r.t, 0);
    const s2 = total - s1;
    $('csTotal').textContent = fmtT(total);
    $('csS1').textContent = fmtT(s1);
    $('csS2').textContent = fmtT(s2);

    // التجميع حسب النوع
    const byType = {};
    rows.forEach(x => { byType[x.it.type] = (byType[x.it.type] || 0) + x.r.t; });
    const entries = Object.entries(byType).sort((a, b) => b[1] - a[1]);
    $('csBars').innerHTML = entries.length ? `<div class="cs-bars">${entries.map(([k, v]) => `<div class="cs-bar"><div class="top"><span>${TYPES[k].icon} ${TYPES[k].label}</span><span dir="ltr">${fmtT(v)} t (${fmt(total ? v / total * 100 : 0, 0)}%)</span></div><div class="track"><div class="fill" style="width:${total ? v / total * 100 : 0}%"></div></div></div>`).join('')}</div>`
      : '<div class="cs-empty">أضف أول استهلاك من القائمة، وستظهر هنا نسبة كل مصدر من بصمتك.</div>';

    renderMonthly(rows);
    $('csList').innerHTML = rows.length ? rows.slice().sort((a, b) => String(b.it.month || '').localeCompare(String(a.it.month || '')) || (b.it.id > a.it.id ? 1 : -1)).map(({ it, r }) => {
      const T = TYPES[it.type];
      const u = T.units.find(x => x.u === it.unit);
      const useTxt = it.use === 'mob' ? ' – مركبات' : it.use === 'stat' ? ' – مولدات/غلايات' : '';
      return `<div class="cs-item"><div class="head"><span class="name">${T.icon} ${T.label}${useTxt}</span><span class="res">${fmtT(r.t)} t</span></div>
        <div class="meta">${monthLabel(it.month)} · ${fmt(it.qty)} ${esc(u.t)}${it.note ? ' · ' + esc(it.note) : ''} <button class="cs-del" data-del="${it.id}" type="button">حذف</button></div>
        <details><summary>كيف حُسبت؟ (اضغط الأرقام الخضراء لمعرفة مراجعها)</summary><ol class="cs-steps">${r.steps.map((st, i) => `<li><div class="st-t">${i + 1}) ${st.title}</div>${st.eqs.join('')}${st.note ? `<div class="st-n">${st.note}</div>` : ''}</li>`).join('')}</ol></details></div>`;
    }).join('') : '<div class="cs-empty">لا توجد استهلاكات مسجلة بعد.</div>';
  }

  /* ---------- التطور الشهري ---------- */
  function monthlyData(rows) {
    const by = {};
    rows.forEach(x => { const m = /^\d{4}-\d{2}$/.test(x.it.month || '') ? x.it.month : 'none'; (by[m] = by[m] || { s1: 0, s2: 0 })[x.r.scope === 1 ? 's1' : 's2'] += x.r.t; });
    const keys = Object.keys(by).filter(k => k !== 'none').sort();
    const list = [];
    if (keys.length) { let m = keys[0], guard = 0; while (m <= keys[keys.length - 1] && guard++ < 36) { list.push([m, by[m] || { s1: 0, s2: 0 }]); m = nextMonth(m); } }
    if (by.none) list.push(['none', by.none]);
    return list;
  }
  function renderMonthly(rows) {
    const list = monthlyData(rows || state.items.map(it => ({ it, r: compute(it) })));
    if (!list.length) { $('csMonthly').innerHTML = '<div class="cs-empty">سجّل استهلاكات بتواريخ مختلفة لترى تطور بصمتك شهرًا بشهر.</div>'; return; }
    const max = Math.max.apply(null, list.map(x => x[1].s1 + x[1].s2)) || 1;
    const cols = list.map(([m, v]) => { const t = v.s1 + v.s2;
      return `<div class="cs-col${t ? '' : ' gap'}" title="${monthLabel(m)}"><span class="cv" dir="ltr">${t ? fmtT(t) : '—'}</span><div class="stack"><i class="s2" style="height:${v.s2 / max * 100}%"></i><i class="s1" style="height:${v.s1 / max * 100}%"></i></div><span class="cl">${monthLabel(m).replace(' ', '<br>')}</span></div>`; }).join('');
    const hasGap = list.some(x => x[0] !== 'none' && !(x[1].s1 + x[1].s2));
    $('csMonthly').innerHTML = `<div class="cs-legend"><span><i class="s1"></i> وقود وتبريد (مباشرة)</span><span><i class="s2"></i> كهرباء مشتراة</span></div><div class="cs-chart">${cols}</div>${hasGap ? '<p class="cs-hint" style="margin-top:12px">أشهر بلا بيانات (—) تعني أنه لا يوجد استهلاك مسجل فيها، وليس أن بصمتها صفر؛ أضف بياناتها لتكتمل الصورة.</p>' : ''}`;
  }

  /* ---------- نسخة احتياطية ---------- */
  function exportBackup() {
    const data = { app: 'athar-carbon-simple', version: 1, exportedAt: new Date().toISOString(), items: state.items, gridValue: state.gridValue, gridSource: state.gridSource };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    a.download = 'athar-carbon-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function importBackup(file) {
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(rd.result);
        if (!d || d.app !== 'athar-carbon-simple' || !Array.isArray(d.items)) throw new Error('bad');
        const ok = d.items.filter(i => TYPES[i.type] && Number(i.qty) > 0 && TYPES[i.type].units.some(u => u.u === i.unit) && (i.type !== 'refrigerant' || F.refrigerants.some(r => r.id === i.gas)))
          .map(i => ({ id: String(i.id || Date.now() + Math.random()), type: i.type, qty: Number(i.qty), unit: i.unit, note: String(i.note || '').slice(0, 120), month: /^\d{4}-\d{2}$/.test(i.month || '') ? i.month : '', use: i.use === 'mob' ? 'mob' : 'stat', gas: i.gas }));
        if (!ok.length) throw new Error('empty');
        if (!confirm('سيتم دمج ' + ok.length + ' سجل مع سجلاتك الحالية (يتم تجاهل المكرر). متابعة؟')) return;
        const have = new Set(state.items.map(x => x.id));
        ok.forEach(i => { if (!have.has(i.id)) state.items.push(i); });
        if (d.gridValue > 0 && !state.gridValue) { state.gridValue = Number(d.gridValue); state.gridSource = String(d.gridSource || ''); $('csGrid').value = state.gridValue; $('csGridSrc').value = state.gridSource; }
        save(); renderResults();
      } catch (e) { alert('الملف غير صالح: اختر ملف نسخة احتياطية صادرًا من هذه الحاسبة.'); }
    };
    rd.readAsText(file);
  }

  /* ---------- تقرير للطباعة / PDF ---------- */
  function buildReport() {
    const rows = state.items.map(it => ({ it, r: compute(it) })).sort((a, b) => String(a.it.month || '').localeCompare(String(b.it.month || '')));
    const total = rows.reduce((a, x) => a + x.r.t, 0), s1 = rows.filter(x => x.r.scope === 1).reduce((a, x) => a + x.r.t, 0);
    const refs = []; rows.forEach(x => (x.r.steps.map(st => st.eqs.join(' ')).join(' ').match(/data-ref="([^"]+)"/g) || []).forEach(m => { const k = m.slice(10, -1).replace(/&amp;/g, '&'); if (refs.indexOf(k) < 0) refs.push(k); }));
    const byType = {}; rows.forEach(x => { byType[x.it.type] = (byType[x.it.type] || 0) + x.r.t; });
    const months = monthlyData(rows).filter(x => x[0] !== 'none' && x[1].s1 + x[1].s2);
    $('csReport').innerHTML = `<h1>تقرير البصمة الكربونية</h1><p>أثر أخضر · أُعد في ${new Date().toLocaleDateString('ar-EG')} · الوحدة: طن مكافئ ثاني أكسيد الكربون (tCO₂e)</p>
      <h2>الملخص</h2><table><tr><th>الإجمالي</th><th>مباشرة (وقود وتبريد)</th><th>كهرباء مشتراة</th><th>عدد السجلات</th></tr><tr><td>${fmtT(total)}</td><td>${fmtT(s1)}</td><td>${fmtT(total - s1)}</td><td>${rows.length}</td></tr></table>
      <h2>التوزيع حسب المصدر</h2><table><tr><th>المصدر</th><th>tCO₂e</th><th>النسبة</th></tr>${Object.entries(byType).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<tr><td>${TYPES[k].label}</td><td>${fmtT(v)}</td><td>${fmt(total ? v / total * 100 : 0, 1)}%</td></tr>`).join('')}</table>
      ${months.length > 1 ? `<h2>التطور الشهري</h2><table><tr><th>الشهر</th><th>مباشرة</th><th>كهرباء</th><th>الإجمالي</th></tr>${months.map(([m, v]) => `<tr><td>${monthLabel(m)}</td><td>${fmtT(v.s1)}</td><td>${fmtT(v.s2)}</td><td>${fmtT(v.s1 + v.s2)}</td></tr>`).join('')}</table>` : ''}
      <h2>سجل الاستهلاكات</h2><table><tr><th>الشهر</th><th>النوع</th><th>الكمية</th><th>tCO₂e</th><th>ملاحظة</th></tr>${rows.map(({ it, r }) => `<tr><td>${monthLabel(it.month)}</td><td>${TYPES[it.type].label}${it.use === 'mob' ? ' (مركبات)' : ''}</td><td>${fmt(it.qty)} ${esc(TYPES[it.type].units.find(u => u.u === it.unit).t)}</td><td>${fmtT(r.t)}</td><td>${esc(it.note || '')}</td></tr>`).join('')}</table>
      <h2>المعاملات المستخدمة ومراجعها</h2><table><tr><th>المعامل</th><th>القيمة</th><th>المصدر</th><th>الجدول / القسم</th><th>الحالة</th></tr>${refs.map(k => { const r = refFor(k); return `<tr><td>${esc(r.title)}</td><td dir="ltr">${esc(r.value)}</td><td>${esc(r.source)}${r.url ? '<br><small dir="ltr">' + esc(r.url) + '</small>' : ''}</td><td>${esc(r.table)}</td><td>${r.status === 'pub' ? 'منشورة' : 'افتراض / إدخال مستخدم'}</td></tr>`; }).join('')}</table>
      <p class="rn">المنهج: GHG Protocol Corporate Standard؛ معاملات IPCC 2006 (Tier 1)؛ GWP100 وفق IPCC AR6. حساب تقديري تعليمي، ويجب التحقق من معاملات الكهرباء والوقود قبل اعتماده في تقرير رسمي.</p>`;
  }
  function printReport() {
    if (!state.items.length) { alert('أضف استهلاكًا واحدًا على الأقل قبل إنشاء التقرير.'); return; }
    buildReport(); document.body.classList.add('cs-printing');
    window.print();
  }
  window.addEventListener('afterprint', () => document.body.classList.remove('cs-printing'));

  function renderLibrary() {
    const fuels = F.stationary.concat(F.mobile);
    const g = F.electricity.egyptAfex2023;
    let h = '<table><thead><tr><th>البند</th><th>CO₂ (kg/TJ)</th><th>CH₄ (kg/TJ)</th><th>N₂O (kg/TJ)</th><th>القيمة الحرارية NCV (MJ/كجم)</th></tr></thead><tbody>';
    fuels.forEach(f => {
      const key = Object.keys(TYPES).find(k => TYPES[k].stat === f.id || TYPES[k].mob === f.id);
      h += `<tr><td>${esc(f.label)}</td><td>${fx('ef|' + f.id + '|co2', fmt(f.co2, 1))}</td><td>${fx('ef|' + f.id + '|ch4', fmt(f.ch4, 1))}</td><td>${fx('ef|' + f.id + '|n2o', fmt(f.n2o, 1))}</td><td>${key ? fx('ncv|' + key, fmt(TYPES[key].ncv, 1)) : '—'}</td></tr>`;
    });
    h += '</tbody></table><table style="margin-top:18px"><thead><tr><th>بند آخر</th><th>القيمة</th></tr></thead><tbody>';
    h += `<tr><td>كهرباء مصر (kg CO₂/kWh)</td><td>${fx('grid', fmt(g.value, 4))}</td></tr>`;
    h += `<tr><td>GWP100 – CH₄ / N₂O</td><td>${fx('gwp|CH4', '27')} / ${fx('gwp|N2O', '273')}</td></tr>`;
    F.refrigerants.forEach(r => { h += `<tr><td>GWP100 – ${esc(r.label)}</td><td>${fx('gwp|' + r.id, fmt(r.gwp))}</td></tr>`; });
    h += `<tr><td>كثافة البنزين / السولار (كجم/لتر)</td><td>${fx('den|gasoline', '0.7407')} / ${fx('den|diesel', '0.8439')}</td></tr>`;
    h += `<tr><td>كثافة الغاز الطبيعي (كجم/م³) – افتراض</td><td>${fx('den|gas', '0.72')}</td></tr>`;
    h += `<tr><td>وزن أسطوانة البوتاجاز (كجم) – افتراض</td><td>${fx('den|cyl', '12.5')}</td></tr></tbody></table>`;
    $('csLib').innerHTML = h;
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener('click', e => {
    const f = e.target.closest('.fx'); if (f) return openRef(f.dataset.ref);
    const c = e.target.closest('.cs-chip'); if (c) { selected = c.dataset.type; renderChips(); renderForm(); return; }
    const d = e.target.closest('[data-del]'); if (d) { state.items = state.items.filter(x => x.id !== d.dataset.del); save(); renderResults(); }
  });
  $('csRef').addEventListener('click', e => { if (e.target === $('csRef')) $('csRef').close(); });
  $('csClear').onclick = () => { if (state.items.length && confirm('مسح كل الاستهلاكات المسجلة؟')) { state.items = []; save(); renderResults(); } };
  $('csPrint').onclick = printReport;
  $('csExport').onclick = exportBackup;
  $('csImportBtn').onclick = () => $('csImport').click();
  $('csImport').onchange = e => { if (e.target.files[0]) importBackup(e.target.files[0]); e.target.value = ''; };
  $('csGrid').value = state.gridValue || '';
  $('csGridSrc').value = state.gridSource || '';
  const saveGrid = () => { const v = parseFloat($('csGrid').value); state.gridValue = v > 0 ? v : null; state.gridSource = $('csGridSrc').value.trim(); save(); renderResults(); };
  $('csGrid').addEventListener('change', saveGrid);
  $('csGridSrc').addEventListener('change', saveGrid);
  $('csGridReset').onclick = () => { state.gridValue = null; state.gridSource = ''; $('csGrid').value = ''; $('csGridSrc').value = ''; save(); renderResults(); };

  renderChips(); renderForm(); renderResults(); renderLibrary();
})();
