/* أثر أخضر — صفحة سجل تغييرات القوانين والمراجع.
   مصادر البيانات: المصفوفة (assets/environmental-matrix.js) وسجل التشريعات (assets/law-changes-data.js المولَّد من data/laws-catalog.json).
   لا قيم قانونية جديدة هنا؛ الصفحة تعرض ما هو مسجّل في المنصة فقط. */
(() => {
  'use strict';
  const M = window.ENVIRONMENTAL_MATRIX;
  const LAWS = window.ATHAR_LAW_CHANGES || [];
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = u => (/^https?:\/\//i.test(u) || /^[\w./-]+(\?[\w=&.-]*)?(#[\w-]*)?$/.test(u)) ? u : '';
  // يلزم مطابقة: حالة التحقق أو الإصدار المسجّل ينصّان على ذلك صراحة
  const needsMatch = r => /يلزم|يجب مطابقة/.test(`${r.verification || ''} ${r.edition || ''}`);
  const fmt = n => Number(n).toLocaleString('en');

  function renderSources() {
    const groups = new Map();
    for (const r of M.references) {
      const key = `${r.source}||${r.edition}`;
      const g = groups.get(key) || { source: r.source, edition: r.edition, url: r.url, count: 0, need: 0 };
      g.count++; if (needsMatch(r)) g.need++;
      groups.set(key, g);
    }
    const rows = [...groups.values()].sort((a, b) => b.need - a.need || b.count - a.count);
    $('lcSources').innerHTML = rows.map(g => {
      const url = safeUrl(g.url);
      return `<tr class="${g.need ? 'need' : ''}"><td>${esc(g.source)}</td><td>${esc(g.edition)}</td><td dir="ltr">${g.count}</td><td dir="ltr">${g.need ? `<b>${g.need}</b>` : '—'}</td><td>${url ? `<a href="${esc(url)}" rel="noopener" target="_blank">فتح ↗</a>` : '—'}</td></tr>`;
    }).join('');
  }

  const searchKey = s => String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  function renderChanges() {
    const q = searchKey($('lcSearch').value.trim());
    const onlyRel = $('lcOnlyRel').checked;
    const rows = LAWS.filter(l => (!onlyRel || l.relations.length) && (!q || searchKey(`${l.title} ${l.issuer} ${l.relations.map(r => r[1]).join(' ')}`).includes(q)));
    $('lcCount').textContent = `${fmt(rows.length)} من ${fmt(LAWS.length)}`;
    $('lcList').innerHTML = rows.length ? rows.map(l => {
      const dates = [['الإصدار', l.issued], ['النشر', l.published], ['السريان', l.effective]].filter(d => d[1]).map(d => `<span><b>${esc(d[0])}:</b> ${esc(d[1])}</span>`).join('');
      const rel = l.relations.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join('');
      const url = safeUrl(l.href);
      return `<article class="lc-item"><header><span class="lc-kind">${esc(l.kind)}</span><h3>${url ? `<a href="${esc(url)}" rel="noopener" target="_blank">${esc(l.title)}</a>` : esc(l.title)}</h3></header>${l.issuer ? `<p class="lc-issuer">${esc(l.issuer)}</p>` : ''}${dates ? `<p class="lc-dates">${dates}</p>` : ''}${l.status ? `<p class="lc-status">${esc(l.status)}</p>` : ''}${rel ? `<ul class="lc-rel">${rel}</ul>` : '<p class="lc-none">لا تعديلات أو ارتباطات مسجّلة.</p>'}</article>`;
    }).join('') : '<p class="lc-none">لا نتائج مطابقة.</p>';
  }

  function renderChecklist() {
    const rows = M.references.filter(r => /يلزم/.test(r.verification || '') && /ملحق 1/.test(r.source || r.type || ''));
    $('lcChecklist').innerHTML = rows.map(r => {
      const lim = [r.minimum != null ? `≥ ${r.minimum}` : '', r.maximum != null ? `≤ ${r.maximum}` : ''].filter(Boolean).join(' و ');
      return `<tr><td dir="ltr">${esc(r.id)}</td><td dir="ltr">${esc(r.indicator)}</td><td dir="ltr">${esc(lim || '—')}</td><td dir="ltr">${esc(r.unit)}</td><td class="lc-box"></td><td class="lc-box"></td></tr>`;
    }).join('');
    $('lcChecklistCount').textContent = fmt(rows.length);
    const src = rows[0] && safeUrl(rows[0].url);
    $('lcChecklistLink').innerHTML = src ? `<a href="${esc(src)}" rel="noopener" target="_blank">فتح نسخة الجريدة المرجعية ↗</a>` : '';
  }

  function renderDecision() {
    const d = M.internationalReferenceDecision || {};
    $('lcDecision').textContent = d.summary || '';
    $('lcPrinciples').innerHTML = (d.principles || []).map(p => `<li dir="auto">${esc(p)}</li>`).join('');
  }

  function renderPlatform() {
    const d = M.internationalReferenceDecision || {};
    const items = [
      [M.asOf, `المصفوفة ${M.version}`, 'إضافة نموذج المرجع لكل مؤشر (مرجع منشور، هدف مؤسسة، خط أساس، وصفي، يحتاج تحديد المادة أو مصدر الحد)، وزر «مرجع المؤسسة» للمؤشرات التي لا حد عامًا لها.'],
      [d.asOf, 'المصفوفة 1.2.2', `اعتماد مراجع دولية محددة النطاق (${(d.activeNewReferenceIds || []).length} قيدًا فعّالًا للمقارنة، و${(d.contextOnlyNewReferenceIds || []).length} للسياق فقط) مع بقاء المراجع الدولية غير حكم امتثال مصري.`]
    ].filter(i => i[0]);
    $('lcPlatform').innerHTML = items.map(([date, title, text]) => `<li><time dir="ltr">${esc(date)}</time><div><b>${esc(title)}</b><p>${esc(text)}</p></div></li>`).join('');
  }

  if (M && LAWS.length) {
     renderSources(); renderChanges(); renderDecision(); renderPlatform(); renderChecklist();
    $('lcSearch').addEventListener('input', renderChanges);
    $('lcOnlyRel').addEventListener('change', renderChanges);
    const aud = $('lcAuditor'), openAud = () => { if (aud) aud.open = true; };
    $('lcPrint').addEventListener('click', () => { openAud(); window.print(); });
    window.addEventListener('beforeprint', openAud);
  } else {
    $('lcList').innerHTML = '<p class="lc-none">تعذر تحميل بيانات المصفوفة أو سجل التشريعات.</p>';
  }
})();
