/* أثر أخضر — صفحة المجموعة: وحدة «indicators» (مقتطعة من group.js دون تغيير في المنطق). */
window.AtharGroup.define('indicators', function (ctx) {
  'use strict';
  const { DATA, $, state, group, els } = ctx;
  // دوال من وحدات أخرى (ربط متأخر وقت الاستدعاء)
  const esc = (...args) => ctx.fn.esc(...args);
  const renderBidiText = (...args) => ctx.fn.renderBidiText(...args);
  const groupIndicators = (...args) => ctx.fn.groupIndicators(...args);
  const currentInstitution = (...args) => ctx.fn.currentInstitution(...args);
  const getPlan = (...args) => ctx.fn.getPlan(...args);
  const refsForIndicator = (...args) => ctx.fn.refsForIndicator(...args);
  const valueText = (...args) => ctx.fn.valueText(...args);
  const referenceTypeClass = (...args) => ctx.fn.referenceTypeClass(...args);
  const renderUnmappedReferences = (...args) => ctx.fn.renderUnmappedReferences(...args);
  const openReadingDialog = (...args) => ctx.fn.openReadingDialog(...args);
  const renderGroupAnalytics = (...args) => ctx.fn.renderGroupAnalytics(...args);
  const renderGroupAlerts = (...args) => ctx.fn.renderGroupAlerts(...args);

  function planStatus(indicatorId) {
    const plan = getPlan(indicatorId);
    if (!plan?.dueDate) return null;
    const today = window.AtharMonitoring?.todayISO() || new Date().toISOString().slice(0,10);
    const completed = recordsForIndicator(indicatorId).some(row => String(row.date || '') >= String(plan.dueDate));
    if (completed) return {label:'تم تسجيل قراءة بعد الموعد',cls:'done',date:plan.dueDate};
    if (plan.dueDate < today) return {label:'متأخر',cls:'overdue',date:plan.dueDate};
    if (plan.dueDate === today) return {label:'موعد اليوم',cls:'today',date:plan.dueDate};
    return {label:'موعد قادم',cls:'upcoming',date:plan.dueDate};
  }
  function renderInstitutionSelect() {
    const selected = state.activeInstitutionId;
    els.institutionSelect.innerHTML = '<option value="">اختر المؤسسة…</option>' + state.institutions.map(item => `<option value="${esc(item.id)}">${esc(item.name)}${item.location ? ` – ${esc(item.location)}` : ''}</option>`).join('');
    els.institutionSelect.value = state.institutions.some(item => item.id === selected) ? selected : '';
    const active = currentInstitution();
    els.institutionHint.textContent = active ? `${active.type || 'منشأة أخرى'}${active.location ? ` · ${active.location}` : ''}` : 'اختر أو أضف مؤسسة لتسجيل القراءات.';
    if (els.editInstitutionBtn) els.editInstitutionBtn.disabled = !active;
  }

  function recordsForIndicator(indicatorId, includeArchived = false) {
    const active = currentInstitution();
    if (!active) return [];
    return state.readings.filter(row => row.institutionId === active.id && Number(row.indicatorId) === Number(indicatorId) && (includeArchived || !row.archivedAt)).sort((a,b) => String(b.date).localeCompare(String(a.date)));
  }

  function renderHistory(indicator) {
    const rows = recordsForIndicator(indicator.id, true);
    if (!rows.length) return '<div class="history-empty">لا توجد قراءات مسجلة لهذا المؤشر في ملف المؤسسة الحالي.</div>';
    return `<div class="history-table-wrap"><table class="history-table"><thead><tr><th>التاريخ</th><th>القراءة</th><th>فترة / أساس القياس</th><th>الموقع / نقطة القياس</th><th>المعمل / الجهة</th><th>الطريقة والعينة</th><th>التعديلات</th><th>الحالة والإجراء</th></tr></thead><tbody>${rows.map(row => { const assessment = window.AtharMonitoring?.validateReferenceComparison(row,currentInstitution()) || row.referenceAssessment || {}; const assessmentText = assessment.eligible ? 'مؤهل للمقارنة الأولية' : ((assessment.reasons || []).join('؛ ') || 'لم تُجر مقارنة آلية'); return `<tr class="${row.archivedAt ? 'archived-reading-row' : ''}"><td><bdi dir="ltr">${esc(row.date)}</bdi></td><td><bdi dir="ltr">${esc(row.value)} ${esc(row.unit)}</bdi></td><td>${esc(row.measurementBasis || 'غير مسجلة في السجل القديم')}</td><td>${esc(row.location)}</td><td>${esc(row.lab || '—')}</td><td>${esc(row.testMethod || row.samplingMethod || 'غير موثقة')}</td><td>${(row.revisionHistory || []).length ? `${(row.revisionHistory || []).length} تعديل محفوظ` : 'لا توجد تعديلات'}</td><td>${esc(assessmentText)}<br>${row.archivedAt ? `<span class="archived-label">مؤرشفة</span><button type="button" class="history-action restore" data-restore-reading="${esc(row.id)}">استعادة</button>` : `<button type="button" class="history-action edit" data-edit-reading="${esc(row.id)}">تعديل</button><button type="button" class="history-action archive" data-archive-reading="${esc(row.id)}">أرشفة</button>`}</td></tr>`; }).join('')}</tbody></table></div>`;
  }

  // الرموز القصيرة (SO₂, COD, TN…) تأخذ تأثيرًا ثلاثي الأبعاد؛ الأسماء الطويلة تبقى نظيفة وواضحة
  function indTitle(name) {
    const n = String(name || '').trim();
    if (/^[A-Za-z0-9₀-₉.\-\/ +%()²³µ]{1,9}$/.test(n)) return { mode: 'sym', main: n, sub: '' };
    let m = n.match(/^(.*?)\s*\(([A-Za-z0-9₀-₉.\-\/ ]{1,8})\)\s*[–-]?\s*(.*)$/);
    if (m && m[2]) return { mode: 'sym', main: m[2], sub: [m[1], m[3]].filter(Boolean).join(' · ') };
    m = n.match(/^([\u0600-\u06FF][\u0600-\u06FF\s\/]*?)\s+([A-Z][A-Za-z0-9₀-₉]{0,5})$/);
    if (m) return { mode: 'sym', main: m[2], sub: m[1] };
    return { mode: 'name', main: n, sub: '' };
  }

  function sparkline(rows) {
    const pts = rows.slice(0, 8).reverse().map(r => ({ v: window.AtharMonitoring?.toNumber ? window.AtharMonitoring.toNumber(r.value) : Number(r.value), d: r.date })).filter(p => Number.isFinite(p.v));
    if (!pts.length) return '<div class="ind-spark empty">—</div>';
    if (pts.length === 1) return '<div class="ind-spark"><svg viewBox="0 0 120 38" role="img" aria-label="قراءة واحدة"><circle cx="60" cy="19" r="4.5"/></svg><span class="ind-sub">قراءة واحدة</span></div>';
    const min = Math.min(...pts.map(p => p.v)), max = Math.max(...pts.map(p => p.v)), span = max - min || 1;
    const xy = pts.map((p, i) => [6 + i * (108 / (pts.length - 1)), 32 - ((p.v - min) / span) * 26]);
    const line = xy.map(c => c[0].toFixed(1) + ',' + c[1].toFixed(1)).join(' ');
    return `<div class="ind-spark"><svg viewBox="0 0 120 38" role="img" aria-label="اتجاه آخر ${pts.length} قراءات"><polyline points="${line}" fill="none"/>${xy.map((c, i) => `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${i === xy.length - 1 ? 4 : 2.5}"/>`).join('')}</svg><span class="ind-sub">آخر ${pts.length} قراءات</span></div>`;
  }

  function ensureIndicatorFilter() {
    if (document.getElementById('indFilterBar') || !els.indicatorList) return;
    const bar = document.createElement('div');
    bar.id = 'indFilterBar'; bar.className = 'ind-filterbar';
    bar.innerHTML = '<label class="ind-search"><span aria-hidden="true">⌕</span><input id="indSearchInput" type="search" placeholder="ابحث في مؤشرات المجموعة…" aria-label="بحث في المؤشرات"/></label><div class="ind-chips" role="group" aria-label="تصفية المؤشرات"><button type="button" class="on" data-ind-filter="all">الكل</button><button type="button" data-ind-filter="has-data">بقراءات</button><button type="button" data-ind-filter="no-data">بدون قراءات</button><button type="button" data-ind-filter="is-overdue">متأخرة</button></div>';
    els.indicatorList.insertAdjacentElement('beforebegin', bar);
    const apply = () => {
      const f = bar.querySelector('[data-ind-filter].on')?.dataset.indFilter || 'all';
      const q = (document.getElementById('indSearchInput').value || '').trim().toLocaleLowerCase('ar');
      els.indicatorList.querySelectorAll('.ind-card').forEach(card => {
        const okF = f === 'all' || card.classList.contains(f);
        const okQ = !q || (card.dataset.indName || '').toLocaleLowerCase('ar').includes(q);
        card.hidden = !(okF && okQ);
      });
    };
    bar.addEventListener('click', e => { const b = e.target.closest('[data-ind-filter]'); if (!b) return; bar.querySelectorAll('[data-ind-filter]').forEach(x => x.classList.toggle('on', x === b)); apply(); });
    bar.addEventListener('input', apply);
    bar._apply = apply;
  }

  function handleDeepLink() {
    const params = new URLSearchParams(location.search);
    const id = params.get('add') || params.get('ind');
    if (!id) return;
    const card = document.getElementById('ind-' + id);
    if (card) { card.classList.add('ind-flash'); card.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(() => card.classList.remove('ind-flash'), 2600); }
    if (params.get('add') && currentInstitution()) { try { openReadingDialog(id); } catch (e) { /* ignore */ } }
    history.replaceState(null, '', location.pathname + '?group=' + group.id);
  }

  // ===== نموذج المرجع ومرجع المؤسسة (للمؤشرات التي لا حد عامًا لها) =====
  const MODEL_BUTTON = { target: '◎ هدف المؤسسة', baseline: '◎ خط أساس الموقع', 'needs-detail': '◎ حد من تصريح المؤسسة' };
  const KIND_LABEL = { target: 'هدف المؤسسة', baseline: 'خط أساس الموقع', limit: 'حد من تصريح المؤسسة' };

  function instRefValueText(ref, bounds) {
    const u = ref.unit ? ' ' + ref.unit : '';
    if (ref.kind === 'baseline') return `${ref.baselineValue} ± ${ref.tolerance}${u}`;
    if (bounds.min !== null && bounds.max !== null) return `${bounds.min} – ${bounds.max}${u}`;
    if (bounds.max !== null) return `≤ ${bounds.max}${u}`;
    return `≥ ${bounds.min}${u}`;
  }

  function instRefStatusText(result) {
    switch (result.status) {
      case 'within': return { cls: 'within', text: result.kind === 'target' ? 'آخر قراءة ضمن الهدف' : 'آخر قراءة ضمن النطاق' };
      case 'above': return { cls: 'out', text: result.kind === 'target' ? 'آخر قراءة لم تبلغ الهدف (أعلى منه)' : 'آخر قراءة أعلى من النطاق' };
      case 'below': return { cls: 'out', text: result.kind === 'target' ? 'آخر قراءة لم تبلغ الهدف (أقل منه)' : 'آخر قراءة أقل من النطاق' };
      case 'unit-mismatch': return { cls: 'muted', text: 'لا مقارنة: وحدة آخر قراءة تختلف عن وحدة المرجع' };
      case 'basis-mismatch': return { cls: 'muted', text: 'لا مقارنة: أساس قياس آخر قراءة يختلف عن أساس المرجع' };
      case 'not-numeric': return { cls: 'muted', text: 'لا مقارنة: آخر قراءة ليست رقمية' };
      default: return { cls: 'muted', text: 'لا توجد قراءة للمقارنة بعد' };
    }
  }

  function modelMarkup(indicator, active) {
    const model = indicator.referenceModel || 'limit';
    if (model === 'limit') return '';
    const label = DATA.models?.[model] || model;
    const ref = active?.institutionRefs?.[String(indicator.id)];
    const bounds = ref ? window.AtharMonitoring?.institutionRefBounds(ref) : null;
    let refLine = '';
    if (MODEL_BUTTON[model]) {
      if (ref && bounds) {
        const result = window.AtharMonitoring.evaluateInstitutionRef(active, indicator.id, state.readings);
        const st = result ? instRefStatusText(result) : { cls: 'muted', text: '' };
        refLine = `<div class="inst-ref-line ${st.cls}"><b>${esc(KIND_LABEL[ref.kind] || 'مرجع المؤسسة')}:</b> <bdi dir="ltr">${esc(instRefValueText(ref, bounds))}</bdi>${ref.source ? ` · ${esc(ref.source)}` : ''}<span>${esc(st.text)}</span></div>`;
      } else {
        refLine = `<div class="inst-ref-line muted">${active ? 'لم تحدد المؤسسة مرجعًا لهذا المؤشر بعد.' : 'اختر مؤسسة لتحديد مرجعها الخاص.'}</div>`;
      }
    }
    return `<div class="indicator-model model-${esc(model)}"><span class="model-tag">${esc(label)}</span><p>${esc(indicator.modelNote || '')}</p>${refLine}</div>`;
  }

  function renderIndicators() {
    const items = groupIndicators();
    els.indicatorCount.textContent = `${items.length} مؤشرًا`;
    els.indicatorSummary.textContent = `${items.length} مؤشرًا في المصفوفة`;
    const active = currentInstitution();
    els.indicatorList.innerHTML = items.length ? items.map((indicator,index) => {
      const refs = refsForIndicator(indicator);
      const count = recordsForIndicator(indicator.id).length;
      const refStatus = refs.length
        ? `<div class="indicator-reference-status has-reference">${refs.length} قيد مرجعي مرتبط بالمؤشر — افتح زر القيمة المرجعية لمراجعة النطاق والمصدر.</div>`
        : '<div class="indicator-reference-status no-reference">لا يوجد قيد مرجعي مرتبط بهذا المؤشر في الإصدار الحالي؛ لا يعني ذلك إسقاط متطلبات القياس.</div>';
      const plan = planStatus(indicator.id);
      const planMarkup = plan
        ? `<div class="indicator-plan-status ${plan.cls}"><b>موعد المتابعة:</b> <bdi dir="ltr">${esc(plan.date)}</bdi> · ${esc(plan.label)}</div>`
        : '<div class="indicator-plan-status unset">لم يحدد مسؤول المؤسسة موعد متابعة لهذا المؤشر بعد.</div>';
      const infoAvailable = Boolean(window.ATHAR_INDICATOR_INFO?.indicators?.[String(indicator.id)]);
      const tt = indTitle(indicator.name);
      const rows = recordsForIndicator(indicator.id);
      const last = rows[0] || null;
      const status = plan && plan.cls === 'overdue' ? 'is-overdue' : (last ? 'has-data' : 'no-data');
      const info = window.ATHAR_INDICATOR_INFO?.indicators?.[String(indicator.id)];
      const topRef = refs[0]?.ref || null;
      const lastBlock = last
        ? `<div class="ind-cell ind-last"><span class="ind-cap">آخر قراءة</span><b class="ind-big" dir="ltr">${esc(last.value)} <small>${esc(last.unit || indicator.unit || '')}</small></b><span class="ind-sub">${esc(last.date)}${rows.length > 1 ? ` · ${rows.length} قراءات` : ''}</span></div>`
        : `<div class="ind-cell ind-last empty"><span class="ind-cap">آخر قراءة</span><b class="ind-big muted">لا قراءات بعد</b><span class="ind-sub">${active ? 'سجّل أول قراءة لهذا المؤشر' : 'اختر مؤسسة أولًا'}</span></div>`;
      const refModel = indicator.referenceModel || 'limit';
      const instRef = active?.institutionRefs?.[String(indicator.id)];
      const instBounds = instRef ? window.AtharMonitoring?.institutionRefBounds(instRef) : null;
      const instBlock = refModel !== 'limit'
        ? (instRef && instBounds
          ? `<div class="ind-cell ind-refcell"><span class="ind-cap">${esc(KIND_LABEL[instRef.kind] || 'مرجع المؤسسة')}</span><b class="ind-big" dir="ltr">${esc(instRefValueText(instRef, instBounds))}</b><span class="ind-sub">مرجع داخلي أدخلته المؤسسة</span></div>`
          : `<div class="ind-cell ind-refcell empty"><span class="ind-cap">مرجع المؤسسة</span><b class="ind-big muted">غير محدد</b><span class="ind-sub">${esc(DATA.models?.[refModel] || '')}</span></div>`)
        : '';
      const refBlock = instBlock ? instBlock : topRef
        ? `<div class="ind-cell ind-refcell"><span class="ind-cap">أقرب قيمة مرجعية</span><b class="ind-big" dir="ltr">${valueText(topRef)} <small>${esc(topRef.unit || '')}</small></b><span class="ind-sub">${esc(topRef.type || '')}${refs.length > 1 ? ` · +${refs.length - 1} قيود أخرى` : ''}</span></div>`
        : `<div class="ind-cell ind-refcell empty"><span class="ind-cap">القيمة المرجعية</span><b class="ind-big muted">غير مرتبطة</b><span class="ind-sub">لا يعني إسقاط متطلبات القياس</span></div>`;
      const refList = refs.slice(0, 4).map(({ref}) => `<li><span class="ref-tag ${referenceTypeClass(ref.type)}">${esc(ref.type || 'قيد مرجعي')}</span><b dir="ltr">${valueText(ref)}</b><small>${esc(ref.unit || '')}${ref.period ? ' · ' + esc(ref.period) : ''}</small><small class="ref-src">${esc(ref.source || '')}</small></li>`).join('');
      return `<article class="group-indicator-card ind-card ${status}" id="ind-${indicator.id}" data-ind-name="${esc(indicator.name + ' ' + (indicator.meaning || ''))}">
        <header class="ind-head"><span class="indicator-number">${String(index+1).padStart(2,'0')}</span><div class="ind-titles"><h3 class="ind-name ${tt.mode}" dir="auto">${esc(tt.main)}</h3>${tt.sub ? `<p class="ind-fullname" dir="auto">${esc(tt.sub)}</p>` : ''}${indicator.meaning ? `<p class="indicator-meaning">${esc(indicator.meaning)}</p>` : ''}</div><span class="indicator-unit" dir="auto">${esc(indicator.unit || 'الوحدة تحتاج تحديدًا')}</span></header>
        <div class="ind-snapshot">${lastBlock}<div class="ind-cell ind-sparkcell"><span class="ind-cap">اتجاه القراءات</span>${sparkline(rows)}</div>${refBlock}</div>
        <p class="ind-context"><b>سياق القياس:</b> ${renderBidiText(indicator.context || 'يحتاج إلى تحديد قبل المقارنة.')}</p>
        ${modelMarkup(indicator, active)}${planMarkup}
        <div class="indicator-actions">
          <button class="indicator-record-btn" type="button" data-add-reading="${indicator.id}" ${!active ? 'disabled title="اختر مؤسسة أولًا لتسجيل القراءة"' : ''}>＋ تسجيل قراءة</button>
          <button class="indicator-reference-btn" type="button" data-open-reference="${indicator.id}">§ القيمة المرجعية (${refs.length})</button>
          ${infoAvailable ? `<button class="indicator-info-btn" type="button" data-open-indicator-info="${indicator.id}" aria-label="معلومات عامة عن ${esc(indicator.name)}"><span aria-hidden="true">ⓘ</span> معلومات عامة</button>` : ''}
          <button class="indicator-history-btn" type="button" data-show-history="${indicator.id}">سجل القراءات (${count})</button>
          ${MODEL_BUTTON[refModel] ? `<button class="indicator-instref-btn" type="button" data-set-inst-ref="${indicator.id}" ${!active ? 'disabled title="اختر مؤسسة أولًا"' : ''}>${MODEL_BUTTON[refModel]}</button>` : ''}<button class="indicator-plan-btn" type="button" data-set-plan="${indicator.id}" ${!active ? 'disabled title="اختر مؤسسة أولًا"' : ''}>◷ موعد متابعة</button>
        </div>
        <div class="indicator-history" id="history-${indicator.id}" hidden><h4>سجل القراءات – ${esc(indicator.name)}</h4>${renderHistory(indicator)}</div>
      </article>`;
    }).join('') : '<div class="chart-empty matrix-empty-warning">لم يتم العثور على مؤشرات مرتبطة بهذه المجموعة في ملف المصفوفة. لم تُحذف المؤشرات؛ تحقق من تحديث ملف المصفوفة ثم أعد تحميل الصفحة.</div>';
    ensureIndicatorFilter(); document.getElementById('indFilterBar')?._apply?.();
    renderUnmappedReferences(items);
    renderGroupAnalytics();
    renderGroupAlerts();
  }


  return { planStatus, renderInstitutionSelect, recordsForIndicator, renderHistory, indTitle, sparkline, ensureIndicatorFilter, handleDeepLink, renderIndicators };
});
