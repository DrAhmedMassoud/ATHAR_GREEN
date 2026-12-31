/* أثر أخضر 1.15.0 — سجل الالتزامات القانونية (ISO 14001:2026 البند 6.1.3، ويخدم 4.2 و9.1.2).
   التخزين: قاعدة IndexedDB مستقلة باسم athar-green-compliance (لا تلمس قاعدة المراقبة athar-green-monitoring).
   المنصة لا تحكم بالامتثال: «نتيجة التقييم» يسجّلها المسؤول بنفسه بعد مراجعة الأدلة. */
(() => {
  'use strict';
  const DB_NAME = 'athar-green-compliance', DB_VERSION = 1, STORE = 'obligations';
  const APP = 'athar-green', KIND = 'compliance-register', FORMAT = 1, MAX_FILE = 10 * 1024 * 1024;
  const isEn = () => { try { return localStorage.getItem('athar_lang') === 'en'; } catch (e) { return false; } };
  const T = (ar, en) => (isEn() ? en : ar);

  /* ───────── التعريفات ───────── */
  const KINDS = [
    { id: 'law', group: 'mandatory', ar: 'قانون أو لائحة', en: 'Law or regulation' },
    { id: 'decision', group: 'mandatory', ar: 'قرار أو تعليمات جهة رقابية', en: 'Regulatory decision or guidance' },
    { id: 'permit', group: 'mandatory', ar: 'ترخيص أو تصريح', en: 'Permit or licence' },
    { id: 'judgment', group: 'mandatory', ar: 'حكم أو أمر قضائي أو إداري', en: 'Court or administrative order' },
    { id: 'agreement', group: 'voluntary', ar: 'اتفاق مع جهة عامة أو مجتمع محلي', en: 'Agreement with authority or community' },
    { id: 'contract', group: 'voluntary', ar: 'التزام تعاقدي مع عميل أو مورّد', en: 'Contractual obligation' },
    { id: 'standard', group: 'voluntary', ar: 'معيار أو كود ممارسة طوعي', en: 'Voluntary standard or code' },
    { id: 'internal', group: 'voluntary', ar: 'متطلب داخلي للمنظمة', en: 'Internal organizational requirement' },
  ];
  const FREQ = { monthly: 1, quarterly: 3, semiannual: 6, annual: 12 };
  const FREQ_LABEL = { monthly: ['شهريًا', 'Monthly'], quarterly: ['كل 3 أشهر', 'Every 3 months'], semiannual: ['كل 6 أشهر', 'Every 6 months'], annual: ['سنويًا', 'Annually'] };
  const EVALS = {
    'not-evaluated': ['لم يُقيَّم بعد', 'Not evaluated yet'],
    meets: ['مستوفى (حسب تقييم المسؤول)', 'Met (per owner’s evaluation)'],
    partial: ['مستوفى جزئيًا', 'Partly met'],
    'not-meets': ['غير مستوفى', 'Not met'],
  };
  const TEXT_FIELDS = ['title', 'reference', 'issuer', 'aspects', 'applicability', 'requirement', 'owner', 'evidence', 'site'];
  const kindOf = id => KINDS.find(k => k.id === id);

  /* ───────── منطق نقي (يُختبر بدون واجهة) ───────── */
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  const parseDate = s => {
    if (!DATE_RE.test(s || '')) return null;
    const [y, m, d] = s.split('-').map(Number), dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? dt : null;
  };
  const fmt = dt => dt.toISOString().slice(0, 10);
  const todayStr = () => { const n = new Date(); return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`; };
  function addMonths(s, n) {
    const dt = parseDate(s); if (!dt) return null;
    const y = dt.getUTCFullYear(), m = dt.getUTCMonth() + n, d = dt.getUTCDate();
    const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return fmt(new Date(Date.UTC(y, m, Math.min(d, last))));
  }
  const diffDays = (a, b) => Math.round((parseDate(b) - parseDate(a)) / 86400000);

  /* حالة موعد التقييم: none | unevaluated | overdue | soon | ok */
  function dueInfo(rec, today) {
    const months = FREQ[rec.frequency];
    if (!months) return { state: 'none', next: null, days: null };
    if (!parseDate(rec.lastEvaluated)) return { state: 'unevaluated', next: null, days: null };
    const next = addMonths(rec.lastEvaluated, months), days = diffDays(today || todayStr(), next);
    return { state: days < 0 ? 'overdue' : days <= 30 ? 'soon' : 'ok', next, days };
  }

  function normalize(raw, now) {
    const r = Object.assign({}, raw), stamp = now || new Date().toISOString();
    TEXT_FIELDS.forEach(k => { r[k] = String(r[k] == null ? '' : r[k]).trim(); });
    r.kind = kindOf(r.kind) ? r.kind : 'law';
    r.group = kindOf(r.kind).group;
    r.frequency = FREQ[r.frequency] ? r.frequency : '';
    r.lastEvaluated = parseDate(r.lastEvaluated) ? r.lastEvaluated : '';
    r.evaluation = EVALS[r.evaluation] ? r.evaluation : 'not-evaluated';
    r.id = typeof r.id === 'string' && r.id ? r.id : 'cr-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    r.createdAt = r.createdAt || stamp; r.updatedAt = stamp;
    return r;
  }

  /* أخطاء التحقق كنصوص جاهزة للعرض */
  function validate(r) {
    const e = [];
    if (!String(r.title || '').trim()) e.push(T('اكتب عنوان الالتزام.', 'Enter the obligation title.'));
    if (String(r.title || '').length > 250) e.push(T('العنوان أطول من 250 حرفًا.', 'The title is longer than 250 characters.'));
    if (r.lastEvaluated && !parseDate(r.lastEvaluated)) e.push(T('تاريخ آخر تقييم غير صالح.', 'Last evaluation date is not valid.'));
    if (r.evaluation && r.evaluation !== 'not-evaluated' && !parseDate(r.lastEvaluated)) e.push(T('سجّل تاريخ آخر تقييم مع نتيجة التقييم.', 'Enter the last evaluation date together with a result.'));
    return e;
  }

  const URGENCY = { overdue: 0, unevaluated: 1, soon: 2, ok: 3, none: 4 };
  const sortRecords = (list, today) => list.slice().sort((a, b) =>
    (URGENCY[dueInfo(a, today).state] - URGENCY[dueInfo(b, today).state]) || a.title.localeCompare(b.title, 'ar'));

  function stats(list, today) {
    const s = { total: list.length, mandatory: 0, due: 0, soon: 0, action: 0 };
    list.forEach(r => {
      if (r.group === 'mandatory') s.mandatory++;
      const st = dueInfo(r, today).state;
      if (st === 'overdue' || st === 'unevaluated') s.due++; else if (st === 'soon') s.soon++;
      if (r.evaluation === 'partial' || r.evaluation === 'not-meets') s.action++;
    });
    return s;
  }

  /* CSV يفتح في Excel بالعربية (BOM) ويمنع حقن الصيغ */
  function toCSV(list, today) {
    const head = ['العنوان', 'النوع', 'المجموعة', 'المرجع', 'الجهة المصدرة', 'الجوانب البيئية المرتبطة', 'كيف ينطبق', 'ملخص المتطلب', 'المسؤول', 'تكرار التقييم', 'آخر تقييم', 'التقييم القادم', 'نتيجة التقييم', 'الدليل والملاحظات'];
    const cell = v => { let s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    const rows = list.map(r => [r.title, kindOf(r.kind).ar, r.group === 'mandatory' ? 'إلزامي' : 'طوعي', r.reference, r.issuer, r.aspects, r.applicability, r.requirement, r.owner,
      r.frequency ? FREQ_LABEL[r.frequency][0] : '', r.lastEvaluated, dueInfo(r, today).next || '', EVALS[r.evaluation][0], r.evidence]);
    return '\ufeff' + [head, ...rows].map(row => row.map(cell).join(',')).join('\r\n');
  }

  const exportPayload = list => ({ app: APP, kind: KIND, format: FORMAT, exportedAt: new Date().toISOString(), obligations: list });
  function parseImport(text) {
    let d; try { d = JSON.parse(text); } catch (e) { return { ok: false, error: T('الملف ليس JSON صالحًا.', 'The file is not valid JSON.') }; }
    if (!d || d.app !== APP || d.kind !== KIND || !Array.isArray(d.obligations)) return { ok: false, error: T('هذا الملف ليس نسخة من سجل الالتزامات.', 'This file is not a compliance register backup.') };
    if (d.obligations.some(x => !x || typeof x !== 'object' || typeof x.id !== 'string' || !x.id || typeof x.title !== 'string')) return { ok: false, error: T('الملف يحتوي سجلات ناقصة أو تالفة؛ لم يُستورد شيء.', 'The file has incomplete or damaged records; nothing was imported.') };
    return { ok: true, items: d.obligations };
  }
  /* دمج: يضيف الجديد ويحدّث المطابق بالمعرّف إذا كان الوارد أحدث؛ لا يحذف شيئًا */
  function mergeImport(existing, incoming) {
    const map = new Map(existing.map(r => [r.id, r])); let added = 0, updated = 0, kept = 0; const write = [];
    incoming.forEach(raw => {
      const cur = map.get(raw.id);
      if (!cur) { const n = normalize(raw, raw.updatedAt); n.updatedAt = raw.updatedAt || n.updatedAt; map.set(n.id, n); write.push(n); added++; }
      else if ((raw.updatedAt || '') > (cur.updatedAt || '')) { const n = normalize(raw, raw.updatedAt); n.createdAt = cur.createdAt; map.set(n.id, n); write.push(n); updated++; }
      else kept++;
    });
    return { merged: [...map.values()], write, added, updated, kept };
  }

  window.AtharCompliance = { KINDS, FREQ, EVALS, parseDate, addMonths, dueInfo, normalize, validate, sortRecords, stats, toCSV, exportPayload, parseImport, mergeImport, todayStr };

  /* ───────── قاعدة البيانات ───────── */
  const openDb = () => new Promise((res, rej) => {
    if (!('indexedDB' in window)) return rej(new Error(T('المتصفح لا يدعم التخزين المحلي.', 'This browser does not support local storage.')));
    const q = indexedDB.open(DB_NAME, DB_VERSION);
    q.onupgradeneeded = () => { if (!q.result.objectStoreNames.contains(STORE)) q.result.createObjectStore(STORE, { keyPath: 'id' }); };
    q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error || new Error(T('تعذر فتح قاعدة البيانات.', 'Could not open the database.')));
  });
  const run = (db, mode, fn) => new Promise((res, rej) => {
    const t = db.transaction(STORE, mode), out = fn(t.objectStore(STORE));
    t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
  });
  const dbAll = db => run(db, 'readonly', s => s.getAll());
  const dbPut = (db, rec) => run(db, 'readwrite', s => s.put(rec));
  const dbPutMany = (db, recs) => run(db, 'readwrite', s => { recs.forEach(r => s.put(r)); });
  const dbDel = (db, id) => run(db, 'readwrite', s => s.delete(id));

  /* ───────── الواجهة ───────── */
  const root = document.getElementById('crApp');
  if (!root) return;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  let db = null, records = [];
  const filters = { q: '', group: '', evaluation: '', due: '' };
  let statusTimer = 0;
  const status = (msg, bad) => { const s = document.getElementById('crStatus'); if (!s) return; s.textContent = msg; s.className = 'cr-status' + (bad ? ' bad' : ''); clearTimeout(statusTimer); statusTimer = setTimeout(() => { s.textContent = ''; }, 7000); };
  const fail = e => status((e && e.message) || T('حدث خطأ غير متوقع.', 'Unexpected error.'), true);
  const dateLabel = s => { const d = parseDate(s); return d ? d.toLocaleDateString(isEn() ? 'en-GB' : 'ar-EG', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : '—'; };

  function btn(label, cls, onClick, type) { const b = el('button', cls, label); b.type = type || 'button'; if (onClick) b.addEventListener('click', onClick); return b; }
  function select(id, options, value) { const s = el('select', 'control-select'); s.id = id; options.forEach(([v, l]) => { const o = el('option', null, l); o.value = v; s.append(o); }); s.value = value || ''; return s; }
  function field(id, label, control, hint) { const w = el('label', 'cr-field'); w.setAttribute('for', id); w.append(el('span', null, label), control); if (hint) w.append(el('small', null, hint)); return w; }
  const input = (id, type, value) => { const i = el('input'); i.id = id; i.type = type || 'text'; i.value = value || ''; i.autocomplete = 'off'; return i; };
  const area = (id, value, rows) => { const a = el('textarea'); a.id = id; a.rows = rows || 3; a.value = value || ''; return a; };

  function buildToolbar() {
    const bar = el('div', 'cr-toolbar');
    const search = input('crSearch', 'search'); search.placeholder = T('ابحث بالعنوان أو المرجع أو الجهة…', 'Search title, reference or issuer…');
    search.setAttribute('aria-label', T('بحث في السجل', 'Search the register'));
    search.addEventListener('input', () => { filters.q = search.value.trim().toLocaleLowerCase(); renderList(); });
    const g = select('crFGroup', [['', T('كل الأنواع', 'All kinds')], ['mandatory', T('إلزامية', 'Mandatory')], ['voluntary', T('طوعية', 'Voluntary')]], filters.group);
    const e = select('crFEval', [['', T('كل نتائج التقييم', 'All results')], ...Object.keys(EVALS).map(k => [k, T(...EVALS[k])])], filters.evaluation);
    const d = select('crFDue', [['', T('كل المواعيد', 'All due dates')], ['attention', T('متأخر أو لم يُقيَّم', 'Overdue or not evaluated')], ['soon', T('يستحق خلال 30 يومًا', 'Due within 30 days')], ['ok', T('في الموعد', 'On schedule')]], filters.due);
    [[g, 'group'], [e, 'evaluation'], [d, 'due']].forEach(([s, k]) => { s.setAttribute('aria-label', s.options[0].textContent); s.addEventListener('change', () => { filters[k] = s.value; renderList(); }); });
    const actions = el('div', 'cr-actions');
    const imp = input('crImport', 'file'); imp.accept = 'application/json,.json'; imp.hidden = true;
    imp.addEventListener('change', () => { const f = imp.files && imp.files[0]; imp.value = ''; importFile(f).catch(fail); });
    actions.append(
      btn(T('إضافة التزام', 'Add obligation'), 'action-button', () => openForm()),
      btn(T('حفظ نسخة JSON', 'Save JSON backup'), 'action-button action-light', exportJson),
      btn(T('تصدير Excel (CSV)', 'Export Excel (CSV)'), 'action-button action-light', exportCsv),
      btn(T('استيراد نسخة', 'Import backup'), 'action-button action-light', () => imp.click()),
      btn(T('طباعة للمدقق', 'Print for auditor'), 'action-button action-light', () => window.print()), imp);
    bar.append(search, g, e, d, actions); return bar;
  }

  function matches(r, today) {
    if (filters.group && r.group !== filters.group) return false;
    if (filters.evaluation && r.evaluation !== filters.evaluation) return false;
    const st = dueInfo(r, today).state;
    if (filters.due === 'attention' && st !== 'overdue' && st !== 'unevaluated') return false;
    if (filters.due === 'soon' && st !== 'soon') return false;
    if (filters.due === 'ok' && st !== 'ok') return false;
    if (filters.q && !(`${r.title} ${r.reference} ${r.issuer} ${r.aspects} ${r.owner}`.toLocaleLowerCase().includes(filters.q))) return false;
    return true;
  }

  function badge(text, cls) { return el('span', 'cr-badge ' + cls, text); }
  function dueBadge(r, today) {
    const i = dueInfo(r, today);
    if (i.state === 'none') return badge(T('بدون جدول تقييم', 'No evaluation schedule'), 'b-muted');
    if (i.state === 'unevaluated') return badge(T('بانتظار أول تقييم', 'Awaiting first evaluation'), 'b-warn');
    if (i.state === 'overdue') return badge(T(`متأخر ${Math.abs(i.days)} يومًا`, `Overdue by ${Math.abs(i.days)} days`), 'b-bad');
    if (i.state === 'soon') return badge(T(`يستحق بعد ${i.days} يومًا`, `Due in ${i.days} days`), 'b-warn');
    return badge(T('التقييم القادم: ', 'Next evaluation: ') + dateLabel(i.next), 'b-ok');
  }
  const meta = (label, value) => { if (!value) return null; const d = el('div'); d.append(el('dt', null, label), el('dd', null, value)); return d; };

  function card(r, today) {
    const c = el('article', 'cr-card g-' + r.group);
    const top = el('div', 'cr-card-top');
    top.append(badge(T(kindOf(r.kind).ar, kindOf(r.kind).en), 'b-kind'), badge(r.group === 'mandatory' ? T('إلزامي', 'Mandatory') : T('طوعي', 'Voluntary'), 'b-group'),
      badge(T(...EVALS[r.evaluation]), 'b-eval-' + r.evaluation), dueBadge(r, today));
    const h = el('h3', null, r.title);
    const dl = el('dl', 'cr-meta');
    [meta(T('المرجع', 'Reference'), r.reference), meta(T('الجهة المصدرة', 'Issuer'), r.issuer), meta(T('الموقع أو النشاط', 'Site or activity'), r.site),
      meta(T('الجوانب البيئية المرتبطة', 'Related environmental aspects'), r.aspects), meta(T('كيف ينطبق على المنظمة', 'How it applies'), r.applicability),
      meta(T('ملخص المتطلب', 'Requirement summary'), r.requirement), meta(T('المسؤول', 'Owner'), r.owner),
      meta(T('تكرار التقييم', 'Evaluation frequency'), r.frequency ? T(...FREQ_LABEL[r.frequency]) : ''),
      meta(T('آخر تقييم', 'Last evaluated'), r.lastEvaluated ? dateLabel(r.lastEvaluated) : ''), meta(T('الدليل والملاحظات', 'Evidence and notes'), r.evidence)]
      .filter(Boolean).forEach(x => dl.append(x));
    const act = el('div', 'cr-card-actions');
    act.append(btn(T('تسجيل تقييم', 'Record evaluation'), 'cr-link strong', () => openEval(r)), btn(T('تعديل', 'Edit'), 'cr-link', () => openForm(r)), btn(T('حذف', 'Delete'), 'cr-link danger', () => remove(r)));
    c.append(top, h, dl, act); return c;
  }

  function renderStats() {
    const box = document.getElementById('crStats'); box.textContent = '';
    const s = stats(records, todayStr());
    [[s.total, T('إجمالي الالتزامات', 'Total obligations'), ''], [s.mandatory, T('إلزامية', 'Mandatory'), ''], [s.due, T('متأخر أو لم يُقيَّم', 'Overdue or not evaluated'), s.due ? 'bad' : ''],
      [s.soon, T('يستحق خلال 30 يومًا', 'Due within 30 days'), s.soon ? 'warn' : ''], [s.action, T('مستوفى جزئيًا أو غير مستوفى', 'Partly met or not met'), s.action ? 'warn' : '']]
      .forEach(([n, l, k]) => { const t = el('div', 'cr-stat ' + k); t.append(el('strong', null, String(n)), el('span', null, l)); box.append(t); });
  }
  function renderList() {
    const list = document.getElementById('crList'), empty = document.getElementById('crEmpty'); list.textContent = '';
    const today = todayStr(), shown = sortRecords(records.filter(r => matches(r, today)), today);
    shown.forEach(r => list.append(card(r, today)));
    empty.hidden = shown.length > 0;
    empty.textContent = records.length ? T('لا توجد التزامات تطابق الفلاتر الحالية.', 'No obligations match the current filters.')
      : T('السجل فارغ. أضف أول التزام: قانونًا أو ترخيصًا أو اتفاقًا يخص جوانبك البيئية.', 'The register is empty. Add your first obligation: a law, permit or agreement that relates to your environmental aspects.');
  }
  function render() { renderStats(); renderList(); }

  /* ───────── نموذج الإضافة والتعديل ───────── */
  function catalogOptions() {
    const cat = window.ATHAR_LAW_CHANGES || [];
    return [['', T('— اختر من سجل التشريعات (اختياري) —', '— Pick from the legislation library (optional) —')], ...cat.map((x, i) => [String(i), x.title])];
  }
  function openForm(rec) {
    const r = rec || {}, d = document.getElementById('crDialog'); d.textContent = '';
    const form = el('form', 'cr-form'); form.noValidate = true;
    const head = el('header'); head.append(el('h2', null, rec ? T('تعديل التزام', 'Edit obligation') : T('إضافة التزام', 'Add obligation')),
      el('p', null, T('البند 6.1.3: حدّد الالتزامات المرتبطة بجوانبك البيئية، وكيف تنطبق عليك.', 'Clause 6.1.3: determine the obligations tied to your environmental aspects and how they apply to you.')));
    const err = el('div', 'cr-errors'); err.setAttribute('role', 'alert');
    const body = el('div', 'cr-form-grid');
    const pick = select('crPick', catalogOptions(), '');
    pick.addEventListener('change', () => {
      const x = (window.ATHAR_LAW_CHANGES || [])[Number(pick.value)]; if (!x || pick.value === '') return;
      form.elements.title.value = x.title; form.elements.issuer.value = x.issuer || ''; form.elements.reference.value = x.title;
      form.elements.kind.value = /^egypt-(law|reg)/.test(x.category) ? 'law' : x.category === 'egypt-decision' ? 'decision' : 'standard';
    });
    const named = (id, ctl) => { ctl.name = id; return ctl; };
    const kind = named('kind', select('crKind', KINDS.map(k => [k.id, T(k.ar, k.en)]), r.kind || 'law'));
    const freq = named('frequency', select('crFreq', [['', T('بدون جدول', 'No schedule')], ...Object.keys(FREQ).map(k => [k, T(...FREQ_LABEL[k])])], r.frequency || ''));
    const ev = named('evaluation', select('crEval', Object.keys(EVALS).map(k => [k, T(...EVALS[k])]), r.evaluation || 'not-evaluated'));
    const f = (k, label, ctl, hint, wide) => { const w = field('cr_' + k, label, named(k, Object.assign(ctl, { id: 'cr_' + k })), hint); if (wide) w.classList.add('wide'); return w; };
    body.append(
      field('crPick', T('اختيار سريع من سجل التشريعات', 'Quick pick from the legislation library'), pick, T('يملأ العنوان والجهة والنوع، وتستطيع تعديلها.', 'Fills title, issuer and kind; you can edit them.')),
      f('title', T('عنوان الالتزام *', 'Obligation title *'), input('', 'text', r.title), '', true),
      f('kind', T('النوع', 'Kind'), kind), f('reference', T('المرجع أو الرقم', 'Reference or number'), input('', 'text', r.reference)),
      f('issuer', T('الجهة المصدرة', 'Issuer'), input('', 'text', r.issuer)), f('site', T('الموقع أو النشاط', 'Site or activity'), input('', 'text', r.site)),
      f('aspects', T('الجوانب البيئية المرتبطة', 'Related environmental aspects'), area('', r.aspects, 2), T('مثل: انبعاثات المداخن، الصرف الصناعي.', 'For example: stack emissions, industrial effluent.'), true),
      f('applicability', T('كيف ينطبق على المنظمة', 'How it applies to the organization'), area('', r.applicability, 2), T('البند 6.1.3 (ب): أي أنشطة ومرافق يشملها.', 'Clause 6.1.3 (b): which activities and facilities it covers.'), true),
      f('requirement', T('ملخص المتطلب بصياغتك', 'Requirement summary in your words'), area('', r.requirement, 2), '', true),
      f('owner', T('المسؤول عن المتابعة', 'Owner'), input('', 'text', r.owner)), f('frequency', T('تكرار تقييم الامتثال', 'Compliance evaluation frequency'), freq, T('البند 9.1.2 (أ).', 'Clause 9.1.2 (a).')),
      f('lastEvaluated', T('تاريخ آخر تقييم', 'Last evaluation date'), input('', 'date', r.lastEvaluated)), f('evaluation', T('نتيجة آخر تقييم', 'Result of last evaluation'), ev, T('يسجّلها المسؤول؛ المنصة لا تحكم بالامتثال.', 'Recorded by the owner; the platform does not judge compliance.')),
      f('evidence', T('الدليل والملاحظات', 'Evidence and notes'), area('', r.evidence, 3), T('البند 9.1.2: معلومات موثقة كدليل على نتيجة التقييم.', 'Clause 9.1.2: documented information as evidence of the result.'), true));
    const foot = el('footer'); foot.append(btn(T('حفظ', 'Save'), 'action-button', null, 'submit'), btn(T('إلغاء', 'Cancel'), 'action-button action-light', () => d.close()));
    form.append(head, err, body, foot);
    form.addEventListener('submit', async ev => {
      ev.preventDefault();
      const data = Object.assign({}, r); [...form.elements].forEach(x => { if (x.name) data[x.name] = x.value; });
      const n = normalize(data, undefined); if (rec) n.createdAt = rec.createdAt;
      const errs = validate(n); err.textContent = ''; errs.forEach(m => err.append(el('p', null, m)));
      if (errs.length) return;
      try { await dbPut(db, n); const i = records.findIndex(x => x.id === n.id); if (i < 0) records.push(n); else records[i] = n; d.close(); render(); status(T('تم حفظ الالتزام.', 'Obligation saved.')); } catch (e) { fail(e); }
    });
    d.append(form); d.showModal();
  }

  function openEval(r) {
    const d = document.getElementById('crDialog'); d.textContent = '';
    const form = el('form', 'cr-form cr-form-small'); form.noValidate = true;
    const head = el('header'); head.append(el('h2', null, T('تسجيل تقييم امتثال', 'Record compliance evaluation')), el('p', null, r.title));
    const ev = select('crEvalRes', Object.keys(EVALS).filter(k => k !== 'not-evaluated').map(k => [k, T(...EVALS[k])]), r.evaluation === 'not-evaluated' ? 'meets' : r.evaluation);
    const dt = input('crEvalDate', 'date', todayStr()), notes = area('crEvalNotes', r.evidence, 4);
    const err = el('div', 'cr-errors'); err.setAttribute('role', 'alert');
    const foot = el('footer'); foot.append(btn(T('حفظ التقييم', 'Save evaluation'), 'action-button', null, 'submit'), btn(T('إلغاء', 'Cancel'), 'action-button action-light', () => d.close()));
    form.append(head, err, field('crEvalRes', T('النتيجة بعد مراجعتك للأدلة', 'Result after reviewing the evidence'), ev), field('crEvalDate', T('تاريخ التقييم', 'Evaluation date'), dt),
      field('crEvalNotes', T('الدليل والملاحظات', 'Evidence and notes'), notes), foot);
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const n = normalize(Object.assign({}, r, { evaluation: ev.value, lastEvaluated: dt.value, evidence: notes.value }));
      n.createdAt = r.createdAt; const errs = validate(n); err.textContent = ''; errs.forEach(m => err.append(el('p', null, m))); if (errs.length) return;
      try { await dbPut(db, n); records[records.findIndex(x => x.id === n.id)] = n; d.close(); render(); status(T('تم تسجيل التقييم.', 'Evaluation recorded.')); } catch (x) { fail(x); }
    });
    d.append(form); d.showModal();
  }

  async function remove(r) {
    if (!window.confirm(T(`حذف الالتزام «${r.title}» نهائيًا من هذا المتصفح؟ يمكنك استعادته فقط من نسخة JSON احتياطية.`, `Delete “${r.title}” permanently from this browser? You can restore it only from a JSON backup.`))) return;
    try { await dbDel(db, r.id); records = records.filter(x => x.id !== r.id); render(); status(T('تم الحذف.', 'Deleted.')); } catch (e) { fail(e); }
  }

  /* ───────── تصدير واستيراد ───────── */
  function download(name, text, type) {
    const a = document.createElement('a'), url = URL.createObjectURL(new Blob([text], { type }));
    a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function exportJson() {
    if (!records.length) return status(T('لا يوجد ما يُصدَّر؛ السجل فارغ.', 'Nothing to export; the register is empty.'), true);
    download(`athar-compliance-register-${todayStr()}.json`, JSON.stringify(exportPayload(records), null, 2), 'application/json');
    status(T(`تم حفظ نسخة تضم ${records.length} التزامًا. احتفظ بها خارج GitHub.`, `Backup saved with ${records.length} obligations. Keep it outside GitHub.`));
  }
  function exportCsv() {
    if (!records.length) return status(T('لا يوجد ما يُصدَّر؛ السجل فارغ.', 'Nothing to export; the register is empty.'), true);
    download(`athar-compliance-register-${todayStr()}.csv`, toCSV(sortRecords(records, todayStr()), todayStr()), 'text/csv;charset=utf-8');
    status(T('تم تصدير ملف CSV يفتح في Excel.', 'CSV exported; it opens in Excel.'));
  }
  async function importFile(file) {
    if (!file) return;
    if (file.size > MAX_FILE) return status(T('الملف أكبر من 10 ميجا.', 'The file is larger than 10 MB.'), true);
    const res = parseImport(await file.text()); if (!res.ok) return status(res.error, true);
    const m = mergeImport(records, res.items);
    if (!window.confirm(T(`سيُدمج الملف في هذا المتصفح: ${m.added} جديد و${m.updated} محدَّث، ويبقى ${m.kept} كما هو. لن يُحذف شيء. المتابعة؟`, `The file will be merged: ${m.added} new, ${m.updated} updated, ${m.kept} unchanged. Nothing is deleted. Continue?`))) return;
    await dbPutMany(db, m.write); records = m.merged; render(); status(T('تم الاستيراد.', 'Import complete.'));
  }

  /* ───────── التشغيل ───────── */
  function mount() {
    root.textContent = '';
    const stat = el('div', 'cr-stats'); stat.id = 'crStats';
    const list = el('div', 'cr-list'); list.id = 'crList';
    const empty = el('p', 'cr-empty'); empty.id = 'crEmpty'; empty.hidden = true;
    const st = el('p', 'cr-status'); st.id = 'crStatus'; st.setAttribute('role', 'status');
    const note = el('p', 'cr-note', T('المنصة لا تحكم بالامتثال: نتيجة التقييم يسجّلها المسؤول بعد مراجعة الأدلة، والقيم والنصوص القانونية يراجعها متخصص قبل الاعتماد. بياناتك تُحفظ في هذا المتصفح فقط، وهذا السجل غير مشمول بنسخة «خريطة القراءات» الاحتياطية.',
      'The platform does not judge compliance: the owner records the result after reviewing evidence, and legal texts and values should be reviewed by a specialist before being relied on. Your data stays in this browser only, and this register is not part of the readings-map backup.'));
    [stat, list, empty, note].forEach(n => n.setAttribute('data-noi18n', ''));
    root.append(buildToolbar(), st, stat, list, empty, note);
    const dlg = document.getElementById('crDialog'); dlg.setAttribute('data-noi18n', '');
    render();
  }
  openDb().then(async d => { db = d; records = (await dbAll(db)).map(r => normalize(r, r.updatedAt)); mount(); })
    .catch(e => { root.textContent = ''; const p = el('p', 'cr-empty', (e && e.message) || T('تعذر فتح التخزين المحلي.', 'Could not open local storage.')); root.append(p); });
  window.addEventListener('athar-lang', () => { if (db) { const open = document.getElementById('crDialog').open; if (!open) mount(); } });
})();
