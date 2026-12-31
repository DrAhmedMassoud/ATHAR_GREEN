/* أثر أخضر 1.19.0 — محرك سجلات مساعد ISO 14001 (الأهداف 6.2، الإجراءات التصحيحية 10.2، مراجعة الإدارة 9.3، التدقيق الداخلي 9.2).
   قاعدة IndexedDB مستقلة athar-green-iso (لا تلمس athar-green-monitoring ولا athar-green-compliance). كل ما يُسجَّل يخص المستخدم؛
   المنصة لا تحكم بالمطابقة ولا بتحقق الأهداف: الحالات يختارها المسؤول. */
(() => {
  'use strict';
  const DB_NAME = 'athar-green-iso', DB_VERSION = 1, STORES = ['objectives', 'ncs', 'reviews', 'audits'], MAX_FILE = 10 * 1024 * 1024;
  const isEn = () => { try { return localStorage.getItem('athar_lang') === 'en'; } catch (e) { return false; } };
  const T = (ar, en) => (isEn() ? en : ar);
  const L = pair => (Array.isArray(pair) ? T(pair[0], pair[1]) : pair);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

  /* ───── تواريخ ───── */
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  const parseDate = s => { if (!DATE_RE.test(s || '')) return null; const [y, m, d] = s.split('-').map(Number), dt = new Date(Date.UTC(y, m - 1, d)); return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? dt : null; };
  const todayStr = () => { const n = new Date(); return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`; };
  const diffDays = (a, b) => Math.round((parseDate(b) - parseDate(a)) / 86400000);
  const dateLabel = s => { const d = parseDate(s); return d ? d.toLocaleDateString(isEn() ? 'en-GB' : 'ar-EG', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : '—'; };
  const uid = p => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  /* ───── قاعدة البيانات ───── */
  const openDb = () => new Promise((res, rej) => {
    if (!('indexedDB' in window)) return rej(new Error(T('المتصفح لا يدعم التخزين المحلي.', 'This browser does not support local storage.')));
    const q = indexedDB.open(DB_NAME, DB_VERSION);
    q.onupgradeneeded = () => STORES.forEach(s => { if (!q.result.objectStoreNames.contains(s)) q.result.createObjectStore(s, { keyPath: 'id' }); });
    q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error || new Error(T('تعذر فتح قاعدة البيانات.', 'Could not open the database.')));
  });
  let dbp = null; const db = () => (dbp = dbp || openDb());
  const run = (store, mode, fn) => db().then(d => new Promise((res, rej) => { const t = d.transaction(store, mode), out = fn(t.objectStore(store)); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error); }));
  const api = {
    all: s => run(s, 'readonly', st => st.getAll()), put: (s, r) => run(s, 'readwrite', st => st.put(r)), putMany: (s, rs) => run(s, 'readwrite', st => { rs.forEach(r => st.put(r)); }),
    del: (s, id) => run(s, 'readwrite', st => st.delete(id)), get: (s, id) => run(s, 'readonly', st => st.get(id)),
  };

  /* ───── تصدير/استيراد عام ───── */
  const FORMAT = 1, APP = 'athar-green';
  const exportPayload = (kind, recs) => ({ app: APP, kind, format: FORMAT, exportedAt: new Date().toISOString(), records: recs });
  function parseImport(kind, text) {
    let d; try { d = JSON.parse(text); } catch (e) { return { ok: false, error: T('الملف ليس JSON صالحًا.', 'The file is not valid JSON.') }; }
    if (!d || d.app !== APP || d.kind !== kind || !Array.isArray(d.records)) return { ok: false, error: T('هذا الملف ليس نسخة من هذا السجل.', 'This file is not a backup of this register.') };
    if (d.records.some(x => !x || typeof x !== 'object' || typeof x.id !== 'string' || !x.id)) return { ok: false, error: T('الملف يحتوي سجلات ناقصة أو تالفة؛ لم يُستورد شيء.', 'The file has incomplete or damaged records; nothing was imported.') };
    return { ok: true, items: d.records };
  }
  function mergeImport(existing, incoming) {
    const map = new Map(existing.map(r => [r.id, r])); let added = 0, updated = 0, kept = 0; const write = [];
    incoming.forEach(r => { const cur = map.get(r.id); if (!cur) { map.set(r.id, r); write.push(r); added++; } else if ((r.updatedAt || '') > (cur.updatedAt || '')) { map.set(r.id, r); write.push(r); updated++; } else kept++; });
    return { merged: [...map.values()], write, added, updated, kept };
  }
  const csvCell = v => { let s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const toCSV = (head, rows) => '\ufeff' + [head, ...rows].map(r => r.map(csvCell).join(',')).join('\r\n');
  const download = (name, text, type) => { const a = document.createElement('a'), url = URL.createObjectURL(new Blob([text], { type })); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500); };

  window.AtharIso = { T, L, el, parseDate, todayStr, diffDays, dateLabel, uid, api, openDb, exportPayload, parseImport, mergeImport, toCSV, csvCell, STORES };

  /* ───── محرك صفحة سجل عام يُدار بإعدادات ───── */
  function mount(cfg) {
    const root = document.getElementById('isoApp'); if (!root) return;
    let records = [], status = null, timer = 0; const filters = { q: '' };
    const say = (m, bad) => { if (!status) return; status.textContent = m; status.className = 'cr-status' + (bad ? ' bad' : ''); clearTimeout(timer); timer = setTimeout(() => { status.textContent = ''; }, 7000); };
    const fail = e => say((e && e.message) || T('حدث خطأ غير متوقع.', 'Unexpected error.'), true);
    const btn = (label, cls, fn, type) => { const b = el('button', cls, label); b.type = type || 'button'; if (fn) b.addEventListener('click', fn); return b; };
    const derive = r => cfg.derive(r, todayStr());

    /* —— نموذج الإضافة/التعديل —— */
    function control(f, value, name) {
      let c;
      if (f.type === 'textarea') { c = el('textarea'); c.rows = f.rows || 3; c.value = value || ''; }
      else if (f.type === 'select') { c = el('select', 'control-select'); (f.options || []).forEach(([v, l]) => { const o = el('option', null, L(l)); o.value = v; c.append(o); }); c.value = value == null ? (f.options[0] || [''])[0] : value; }
      else if (f.type === 'checkbox') { c = el('input'); c.type = 'checkbox'; c.checked = !!value; }
      else { c = el('input'); c.type = f.type || 'text'; c.value = value == null ? '' : value; if (f.step) c.step = f.step; c.autocomplete = 'off'; }
      c.dataset.f = name; return c;
    }
    function readControl(c) { return c.type === 'checkbox' ? c.checked : c.value; }
    function listField(f, rows) {
      const wrap = el('div', 'iso-list'), body = el('div', 'iso-list-body'); wrap.append(body);
      const addRow = (vals = {}) => {
        const row = el('div', 'iso-list-row'); f.cols.forEach(cf => { const w = el('label', 'cr-field' + (cf.wide ? ' wide' : '')); w.append(el('span', null, L(cf.label))); const c = control(cf, vals[cf.name] != null ? vals[cf.name] : cf.def, cf.name); c.dataset.col = cf.name; w.append(c); row.append(w); });
        const rm = btn('×', 'iso-row-remove', () => row.remove()); rm.setAttribute('aria-label', T('حذف الصف', 'Remove row')); row.append(rm); body.append(row);
      };
      (rows && rows.length ? rows : []).forEach(addRow);
      wrap.append(btn('+ ' + L(f.addLabel || ['إضافة صف', 'Add row']), 'cr-link strong', () => addRow({})));
      wrap.getRows = () => [...body.children].map(row => { const o = {}; row.querySelectorAll('[data-col]').forEach(c => { o[c.dataset.col] = readControl(c); }); return o; });
      return wrap;
    }
    function openForm(rec, preset) {
      const d = document.getElementById('isoDialog'); d.textContent = '';
      const base = rec || Object.assign({}, cfg.defaults(), preset || {}); const form = el('form', 'cr-form'); form.noValidate = true;
      const head = el('header'); head.append(el('h2', null, rec ? L(cfg.editTitle) : L(cfg.addTitle)), el('p', null, L(cfg.formHint)));
      const err = el('div', 'cr-errors'); err.setAttribute('role', 'alert'); const grid = el('div', 'cr-form-grid'); const lists = {};
      cfg.fields.forEach(f => {
        if (f.section) { const s = el('h3', 'iso-section wide', L(f.section)); grid.append(s); return; }
        if (f.type === 'note') { const n = f.render({ grid, base, say, fail }); n.classList.add('wide'); grid.append(n); return; }
        const w = el(f.type === 'list' ? 'div' : 'label', 'cr-field' + (f.wide || f.type === 'list' ? ' wide' : '')); w.append(el('span', null, L(f.label) + (f.required ? ' *' : '')));
        if (f.type === 'list') { const lf = listField(f, base[f.name]); lists[f.name] = lf; w.removeAttribute('for'); w.append(lf); }
        else { w.append(control(f, base[f.name], f.name)); }
        if (f.hint) w.append(el('small', null, L(f.hint))); grid.append(w);
      });
      const foot = el('footer'); foot.append(btn(T('حفظ', 'Save'), 'action-button', null, 'submit'), btn(T('إلغاء', 'Cancel'), 'action-button action-light', () => d.close()));
      form.append(head, err, grid, foot);
      form.addEventListener('submit', async ev => {
        ev.preventDefault(); const data = Object.assign({}, base);
        grid.querySelectorAll('[data-f]').forEach(c => { if (!c.closest('.iso-list')) data[c.dataset.f] = readControl(c); });
        Object.keys(lists).forEach(k => { data[k] = lists[k].getRows(); });
        const n = cfg.normalize(data); if (rec) { n.createdAt = rec.createdAt; n.id = rec.id; } n.updatedAt = new Date().toISOString(); if (cfg.beforeSave) cfg.beforeSave(n, records);
        const errs = cfg.validate(n); err.textContent = ''; errs.forEach(m => err.append(el('p', null, m))); if (errs.length) return;
        try { await api.put(cfg.store, n); const i = records.findIndex(x => x.id === n.id); if (i < 0) records.push(n); else records[i] = n; d.close(); render(); say(T('تم الحفظ.', 'Saved.')); if (cfg.afterSave) cfg.afterSave(n, records); } catch (e) { fail(e); }
      });
      d.append(form); d.showModal();
    }
    async function remove(r) {
      if (!window.confirm(T('حذف هذا السجل نهائيًا من هذا المتصفح؟ لا يمكن استعادته إلا من نسخة JSON احتياطية.', 'Delete this record permanently from this browser? It can only be restored from a JSON backup.'))) return;
      try { await api.del(cfg.store, r.id); records = records.filter(x => x.id !== r.id); render(); say(T('تم الحذف.', 'Deleted.')); } catch (e) { fail(e); }
    }

    /* —— عرض —— */
    function matches(r) {
      const dv = derive(r);
      for (const f of (cfg.filters || [])) { const v = filters[f.name]; if (v && !f.test(r, dv, v)) return false; }
      if (filters.q && !(cfg.searchText(r)).toLocaleLowerCase().includes(filters.q)) return false; return true;
    }
    const badge = (text, cls) => el('span', 'cr-badge ' + cls, text);
    function card(r) {
      const dv = derive(r), c = el('article', 'cr-card iso-card ' + (dv.cls || ''));
      const top = el('div', 'cr-card-top'); dv.badges.forEach(b => top.append(badge(b.text, b.cls)));
      const h = el('h3', null, cfg.titleOf ? cfg.titleOf(r) : (r.title || r.ref || '—')); c.append(top, h);
      if (dv.progress != null) { const pr = el('div', 'iso-progress'); pr.setAttribute('role', 'img'); pr.setAttribute('aria-label', `${dv.progress}%`); const bar = el('i'); bar.style.width = dv.progress + '%'; pr.append(bar, el('b', null, dv.progress + '%')); c.append(pr); }
      const dl = el('dl', 'cr-meta'); (cfg.meta(r, dv) || []).filter(x => x && x[1] != null && x[1] !== '').forEach(([k, v]) => { const dd = el('div'); dd.append(el('dt', null, k)); const ddd = el('dd'); if (v instanceof Node) ddd.append(v); else ddd.textContent = v; dd.append(ddd); dl.append(dd); });
      c.append(dl); if (cfg.extra) { const x = cfg.extra(r, dv); if (x) c.append(x); }
      const act = el('div', 'cr-card-actions'); (cfg.extraActions ? cfg.extraActions(r, { reload, say, fail, openForm }) : []).forEach(a => act.append(btn(a.label, 'cr-link strong', a.fn)));
      act.append(btn(T('طباعة', 'Print'), 'cr-link', () => printOne(c)), btn(T('تعديل', 'Edit'), 'cr-link', () => openForm(r)), btn(T('حذف', 'Delete'), 'cr-link danger', () => remove(r))); c.append(act); return c;
    }
    function printOne(c) { document.body.classList.add('iso-one'); c.classList.add('iso-print-me'); const done = () => { document.body.classList.remove('iso-one'); c.classList.remove('iso-print-me'); window.removeEventListener('afterprint', done); }; window.addEventListener('afterprint', done); window.print(); }
    function render() {
      const sb = document.getElementById('isoStats'); if (!sb) return; sb.textContent = ''; cfg.stats(records, todayStr()).forEach(([n, l, k]) => { const t = el('div', 'cr-stat ' + (k || '')); t.append(el('strong', null, String(n)), el('span', null, l)); sb.append(t); });
      const list = document.getElementById('isoList'), empty = document.getElementById('isoEmpty'); list.textContent = '';
      const shown = cfg.sort(records.filter(matches), todayStr()); shown.forEach(r => list.append(card(r))); empty.hidden = shown.length > 0;
      empty.textContent = records.length ? T('لا توجد سجلات تطابق الفلاتر الحالية.', 'No records match the current filters.') : L(cfg.emptyText);
    }
    async function reload() { records = (await api.all(cfg.store)).map(cfg.normalize); render(); }
    function toolbar() {
      const bar = el('div', 'cr-toolbar'); const s = el('input'); s.type = 'search'; s.placeholder = T('ابحث…', 'Search…'); s.setAttribute('aria-label', T('بحث', 'Search')); s.addEventListener('input', () => { filters.q = s.value.trim().toLocaleLowerCase(); render(); });
      bar.append(s);
      (cfg.filters || []).forEach(f => { const sel = el('select', 'control-select'); [['', f.all], ...f.options].forEach(([v, l]) => { const o = el('option', null, L(l)); o.value = v; sel.append(o); }); sel.setAttribute('aria-label', L(f.all)); sel.addEventListener('change', () => { filters[f.name] = sel.value; render(); }); bar.append(sel); });
      const imp = el('input'); imp.type = 'file'; imp.accept = 'application/json,.json'; imp.hidden = true; imp.addEventListener('change', () => { const f = imp.files && imp.files[0]; imp.value = ''; importFile(f).catch(fail); });
      const act = el('div', 'cr-actions'); act.append(btn(L(cfg.addLabel), 'action-button', () => openForm()));
      (cfg.toolbarExtras || []).forEach(x => act.append(btn(L(x.label), 'action-button action-light', () => x.fn({ records, say, fail, reload, openForm }))));
      act.append(btn(T('حفظ نسخة JSON', 'Save JSON backup'), 'action-button action-light', exportJson), btn(T('تصدير Excel (CSV)', 'Export Excel (CSV)'), 'action-button action-light', exportCsv), btn(T('استيراد نسخة', 'Import backup'), 'action-button action-light', () => imp.click()), btn(T('طباعة', 'Print'), 'action-button action-light', () => window.print()), imp);
      bar.append(act); return bar;
    }
    function exportJson() { if (!records.length) return say(T('لا يوجد ما يُصدَّر.', 'Nothing to export.'), true); download(`athar-${cfg.kind}-${todayStr()}.json`, JSON.stringify(exportPayload(cfg.kind, records), null, 2), 'application/json'); say(T(`تم حفظ نسخة تضم ${records.length} سجلًا. احتفظ بها خارج GitHub.`, `Backup saved with ${records.length} records. Keep it outside GitHub.`)); }
    function exportCsv() { if (!records.length) return say(T('لا يوجد ما يُصدَّر.', 'Nothing to export.'), true); const c = cfg.csv; download(`athar-${cfg.kind}-${todayStr()}.csv`, toCSV(c.head.map(L), cfg.sort(records, todayStr()).map(r => c.row(r, derive(r)))), 'text/csv;charset=utf-8'); say(T('تم تصدير ملف CSV يفتح في Excel.', 'CSV exported; it opens in Excel.')); }
    async function importFile(file) {
      if (!file) return; if (file.size > MAX_FILE) return say(T('الملف أكبر من 10 ميجا.', 'The file is larger than 10 MB.'), true);
      const res = parseImport(cfg.kind, await file.text()); if (!res.ok) return say(res.error, true);
      const m = mergeImport(records, res.items.map(cfg.normalize)); if (!window.confirm(T(`سيُدمج الملف: ${m.added} جديد و${m.updated} محدَّث، ويبقى ${m.kept} كما هو. لن يُحذف شيء. المتابعة؟`, `The file will be merged: ${m.added} new, ${m.updated} updated, ${m.kept} unchanged. Nothing is deleted. Continue?`))) return;
      await api.putMany(cfg.store, m.write); records = m.merged; render(); say(T('تم الاستيراد.', 'Import complete.'));
    }
    function build() {
      root.textContent = ''; const st = el('p', 'cr-status'); st.setAttribute('role', 'status'); status = st;
      const stats = el('div', 'cr-stats'); stats.id = 'isoStats'; const list = el('div', 'cr-list'); list.id = 'isoList'; const empty = el('p', 'cr-empty'); empty.id = 'isoEmpty'; empty.hidden = true;
      const note = el('p', 'cr-note', L(cfg.note)); [stats, list, empty, note].forEach(n => n.setAttribute('data-noi18n', ''));
      root.append(toolbar(), st, stats, list, empty, note); document.getElementById('isoDialog').setAttribute('data-noi18n', ''); render();
    }
    reload().then(() => { build(); reload(); if (cfg.prefill) { const p = cfg.prefill(new URLSearchParams(location.search)); if (p) { history.replaceState(null, '', location.pathname); openForm(null, p); } } }).catch(e => { root.textContent = ''; root.append(el('p', 'cr-empty', (e && e.message) || T('تعذر فتح التخزين المحلي.', 'Could not open local storage.'))); });
    window.addEventListener('athar-lang', () => { if (!document.getElementById('isoDialog').open) build(); });
    window.AtharIsoPage = { reload, openForm, get records() { return records; } };
  }
  window.AtharIso.mount = mount;
})();
