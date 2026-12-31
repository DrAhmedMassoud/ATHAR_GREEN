/* أثر أخضر — صفحة المجموعة: وحدة «references» (مقتطعة من group.js دون تغيير في المنطق). */
window.AtharGroup.define('references', function (ctx) {
  'use strict';
  const { DATA, $, $$, state, group, els } = ctx;
  // دوال من وحدات أخرى (ربط متأخر وقت الاستدعاء)
  const esc = (...args) => ctx.fn.esc(...args);
  const renderBidiText = (...args) => ctx.fn.renderBidiText(...args);
  const groupReferences = (...args) => ctx.fn.groupReferences(...args);
  const showToast = (...args) => ctx.fn.showToast(...args);
  const openDialog = (...args) => ctx.fn.openDialog(...args);

  function normalizeToken(value) {
    return String(value || '').toLocaleLowerCase('en')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g,'')
      .replace(/[₀₁₂₃₄₅₆₇₈₉]/g,d => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(d)))
      .replace(/[^a-z0-9\u0600-\u06ff]+/g,'');
  }

  // Explicit reference-to-indicator mapping is the source of truth for new matrix rows.
  // Legacy rows retain the conservative matching rules below until reviewed and mapped.
  function referenceAssociation(ref,indicator) {
    if (ref.targetIndicatorId !== undefined && ref.targetIndicatorId !== null) {
      if (Number(ref.targetIndicatorId) !== Number(indicator.id)) return null;
      return {kind:ref.associationKind || 'exact',note:String(ref.associationNote || '')};
    }
    const refName = normalizeToken(ref.indicator);
    const indicatorName = normalizeToken(indicator.name);
    if (refName && refName === indicatorName) return {kind:'exact',note:''};
    const gid = Number(group.id), iid = Number(indicator.id);
    if (gid === 1 && iid === 4 && /^so2(?:urban|industrial)?$/.test(refName)) return {kind:'context',note:'يفصل المصدر بين المنطقة الحضرية والصناعية؛ يجب تحديد تصنيف موقع الرصد قبل اختيار القيمة.'};
    if (gid === 1 && iid === 5 && /^no2(?:urban|industrial)?$/.test(refName)) return {kind:'context',note:'يفصل المصدر بين المنطقة الحضرية والصناعية؛ يجب تحديد تصنيف موقع الرصد قبل اختيار القيمة.'};
    if (gid === 3 && iid === 18 && refName === 'bod') return {kind:'related',note:'اسم المؤشر في المصفوفة هو BOD₅ بينما سجل المرجع يذكر BOD. راجع تعريف الاختبار وفترة الحضانة في المصدر قبل المقارنة.'};
    if (gid === 3 && iid === 19 && refName === 'coddichromate') return {kind:'method',note:'المرجع يحدد طريقة ثنائي الكرومات؛ تأكد من توافق طريقة التحليل المستخدمة مع طريقة المرجع.'};
    if (gid === 3 && iid === 22 && refName === 'oilgrease') return {kind:'alias',note:'الاسم الإنجليزي في المرجع Oil & Grease ويقابل اسم الزيوت والشحوم في المصفوفة.'};
    if (gid === 3 && iid === 23 && ['lead','copper','cadmium','arsenic','chromium','nickel','manganese','zinc','silver','vanadium','selenium','mercury'].includes(refName)) return {kind:'subparameter',note:`هذا القيد يخص ${ref.indicator} تحديدًا، وهو عنصر فرعي ضمن تحليل المعادن. لا يمثل حدًا موحدًا لكل المعادن الثقيلة.`};
    if (gid === 3 && iid === 24 && refName === 'ammoniaasn') return {kind:'context',note:'القيمة معبّر عنها كنيتروجين (as N). تأكد من أن نتيجة المختبر تستخدم أساس التعبير نفسه.'};
    if (gid === 3 && iid === 25 && refName === 'totalphosphorus') return {kind:'related',note:'القيمة تخص الفوسفور الكلي، ولا تُعامل تلقائيًا كقيمة للفوسفات دون توحيد أساس التعبير الكيميائي.'};
    if (gid === 3 && iid === 26 && refName === 'hydrogensulfide') return {kind:'related',note:'المرجع يخص كبريتيد الهيدروجين تحديدًا، وليس بالضرورة مجموع الكبريتيدات بأشكالها المختلفة.'};
    if (gid === 5 && iid === 37 && refName === 'العكاره') return {kind:'alias',note:'المرجع يخص العكارة في مياه الشرب فقط؛ لا يعمم على المياه الجوفية أو السطحية البيئية.'};
    if (gid === 5 && iid === 38 && refName === 'النتراتno3') return {kind:'context',note:'تأكد من أساس التعبير في النتيجة: NO₃ أم N؛ لا تقارن قيمتين قبل توحيد الأساس والوحدة.'};
    if (gid === 5 && iid === 39 && refName === 'الامونياnh3') return {kind:'context',note:'المرجع يذكر NH₃؛ راجع أساس التعبير الكيميائي في نتيجة التحليل قبل المقارنة.'};
    if (gid === 5 && iid === 40 && ['الرصاصpb','الزيبقhg','الزرنيخas','الكادميومcd','السيلينيومse','الكروم'].includes(refName)) return {kind:'subparameter',note:`هذا المرجع يخص ${ref.indicator} ضمن تحاليل المعادن، ونطاقه مياه الشرب فقط؛ لا يعمم على المياه الجوفية أو السطحية البيئية.`};
    return null;
  }

  function refsForIndicator(indicator) {
    return groupReferences().map(ref => ({ref,association:referenceAssociation(ref,indicator)})).filter(item => item.association);
  }

  function valueText(ref) {
    if (ref.displayValue) return esc(ref.displayValue);
    const hasMin = ref.minimum !== null && ref.minimum !== undefined && ref.minimum !== '';
    const hasMax = ref.maximum !== null && ref.maximum !== undefined && ref.maximum !== '';
    if (hasMin && hasMax) return `${esc(ref.minimum)} – ${esc(ref.maximum)}`;
    if (hasMax) return `≤ ${esc(ref.maximum)}`;
    if (hasMin) return `≥ ${esc(ref.minimum)}`;
    if (String(ref.unit || '').includes('نسبة مقارنة') || String(ref.period || '').includes('فرق نسبي')) return 'شرط مرجعي نسبي – ليس تركيزًا ثابتًا';
    return 'لا يتضمن هذا القيد قيمة رقمية مباشرة';
  }

  function referenceTypeClass(type) {
    const v = String(type || '');
    if (v.includes('حد قانوني مصري')) return 'legal';
    if (v.includes('WHO') || v.includes('إرشاد صحي') || v.includes('إرشاد دولي')) return 'guidance';
    if (v.includes('مواصفة مصرية')) return 'standard';
    return '';
  }

  function renderReferenceRecords(items) {
    if (!items.length) return '<div class="reference-empty-state"><strong>لا توجد قيمة مرجعية موثقة لهذا المؤشر في الإصدار الحالي.</strong> هذا لا يعني أن القياس غير مطلوب أو أن المؤشر بلا متطلبات؛ يعني فقط أن المصفوفة الحالية لا تتضمن قيدًا مرجعيًا مرتبطًا به. لا تستخدم رقمًا بديلًا ولا تصدر حكم مطابقة. راجع نقاط الاستكمال لاستكمال المصدر المناسب.</div>';
    return items.map(({ref,association},index) => {
      const url = /^https?:\/\//i.test(ref.url || '') ? ref.url : '';
      const badge = ref.comparisonEligible === false ? 'مرجع معلوماتي – المقارنة الآلية معطلة' : association.kind === 'unmapped' ? 'غير مربوط بمؤشر' : association.kind === 'exact' ? 'مطابقة مباشرة – مقارنة مشروطة' : association.kind === 'subparameter' ? 'معامل فرعي' : association.kind === 'context' ? 'يتطلب تحديد السياق' : association.kind === 'method' ? 'مرتبط بطريقة التحليل' : 'اسم مرتبط';
      return `<article class="reference-record">
        <div class="reference-record-head"><h3>${esc(ref.indicator)} <small>· ${esc(ref.id)}</small></h3><span class="reference-type ${referenceTypeClass(ref.type)}">${esc(ref.type || 'مرجع مسجل')}</span></div>
        <section class="reference-value-panel" data-reference-panel="value">
          ${association.note ? `<p class="reference-association-note">${esc(association.note)}</p>` : ''}
          <span class="reference-type">${badge}</span>
          <div class="reference-big-value">${valueText(ref)} <small>${esc(ref.unit || '')}</small></div>
          <div class="reference-field-grid">
            <div class="reference-field"><b>الفترة أو شرط القياس</b><span dir="auto">${renderBidiText(ref.period || 'غير مذكور في القيد')}</span></div>
            <div class="reference-field"><b>نطاق التطبيق</b>${esc(ref.scope || 'لم يرد نطاق تفصيلي في القيد')}</div>
          </div>
          ${ref.note ? `<div class="reference-note-box">${esc(ref.note)}</div>` : ''}
        </section>
        <section class="reference-source-panel" data-reference-panel="source" hidden>
          <h4 class="reference-source-title">المصدر والتوثيق</h4>
          <p class="reference-source-name">${esc(ref.source || 'اسم المصدر غير مدون في هذا القيد.')}</p>
          <div class="reference-field-grid">
            <div class="reference-field"><b>الإصدار / التاريخ</b>${esc(ref.edition || 'غير موثق في القيد')}</div>
            <div class="reference-field"><b>حالة التحقق</b>${esc(ref.verification || 'حالة التحقق غير مسجلة')}</div>
          </div>
          ${url ? `<a class="reference-open-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">فتح المصدر الأصلي ↗</a>` : '<p class="reference-no-link">لا يوجد رابط مباشر محفوظ لهذا القيد. لا يُعامل كرابط متحقق.</p>'}
        </section>
      </article>`;
    }).join('');
  }

  function setReferenceTab(tab) {
    state.referenceTab = tab;
    els.referenceTabs.forEach(btn => {
      const active = btn.dataset.referenceTab === tab;
      btn.classList.toggle('active',active);
      btn.setAttribute('aria-selected',String(active));
    });
    $$('#referenceDialogContent [data-reference-panel]').forEach(panel => { panel.hidden = panel.dataset.referencePanel !== tab; });
  }

  function openReferenceDialog(indicatorId) {
    const indicator = DATA.indicators.find(item => Number(item.id) === Number(indicatorId));
    if (!indicator) return;
    state.referenceIndicatorId = indicator.id;
    const refs = refsForIndicator(indicator);
    els.referenceTitle.textContent = `القيمة المرجعية: ${indicator.name}`;
    els.referenceSubtitle.textContent = `${group.label} · ${refs.length} قيد مرجعي مرتبط وفق المصفوفة الحالية`;
    els.referenceContent.innerHTML = renderReferenceRecords(refs);
    setReferenceTab('value');
    if (typeof els.referenceDialog.showModal === 'function') els.referenceDialog.showModal(); else els.referenceDialog.setAttribute('open','');
  }

  function openUnmappedReferenceDialog(referenceId) {
    const ref = groupReferences().find(item => item.id === referenceId);
    if (!ref) return;
    const association = {kind:'unmapped',note:'هذا القيد محفوظ ضمن مراجع المجموعة في المصفوفة المعتمدة، لكن لم يتم ربطه تلقائيًا بمؤشر محدد. لا تستخدمه للمقارنة مع مؤشر آخر قبل مراجعة فنية صريحة.'};
    els.referenceTitle.textContent = `قيد مرجعي إضافي: ${ref.indicator}`;
    els.referenceSubtitle.textContent = `${group.label} · ${ref.id} · يحتاج إلى مراجعة الربط بالمؤشر`;
    els.referenceContent.innerHTML = renderReferenceRecords([{ref,association}]);
    setReferenceTab('value');
    if (typeof els.referenceDialog.showModal === 'function') els.referenceDialog.showModal(); else els.referenceDialog.setAttribute('open','');
  }

  function renderUnmappedReferences(items) {
    const linkedIds = new Set(items.flatMap(indicator => refsForIndicator(indicator).map(item => item.ref.id)));
    const unmapped = groupReferences().filter(ref => !linkedIds.has(ref.id));
    els.referenceCount.textContent = `${groupReferences().length} قيدًا مرجعيًا مدرجًا`;
    els.unmappedSection.hidden = !unmapped.length;
    els.unmappedCount.textContent = unmapped.length ? `${unmapped.length} قيدًا` : '';
    els.unmappedList.innerHTML = unmapped.map(ref => `<article class="unmapped-reference-card"><div><b>${esc(ref.indicator)}</b><small>${esc(ref.id)} · ${esc(ref.source || 'مصدر مسجل بالمصفوفة')}</small><p>${esc(ref.scope || 'نطاق التطبيق يحتاج مراجعة.')}</p></div><button type="button" class="unmapped-reference-button" data-open-unmapped-reference="${esc(ref.id)}">عرض القيمة المرجعية والمصدر</button></article>`).join('');
  }

  function openIndicatorInfoDialog(indicatorId) {
    const indicator = DATA.indicators.find(item => Number(item.id) === Number(indicatorId));
    const infoData = window.ATHAR_INDICATOR_INFO;
    const info = infoData?.indicators?.[String(indicatorId)];
    if (!indicator || !info || !els.infoDialog) {
      showToast('المعلومات التعريفية لهذا المؤشر غير متاحة في ملف المعلومات.', 'warning');
      return;
    }
    els.infoTitle.textContent = `معلومات عامة: ${indicator.name}`;
    els.infoSubtitle.textContent = `${group.label} · ${indicator.unit || 'الوحدة حسب طريقة القياس'}`;
    const sourceMarkup = (info.sources || []).map(sourceId => {
      const source = infoData.sources?.[sourceId];
      if (!source) return '';
      return `<a class="indicator-info-source" href="${esc(source.url)}" target="_blank" rel="noopener noreferrer"><span><b>${esc(source.title)}</b><small>${esc(source.type)}</small></span><span class="indicator-info-external" aria-hidden="true">↗</span></a>`;
    }).filter(Boolean).join('');
    els.infoContent.innerHTML = `
      <section class="indicator-info-intro"><span class="indicator-info-unit">${esc(indicator.unit || 'الوحدة حسب الطريقة')}</span><p>${esc(info.what)}</p></section>
      <div class="indicator-info-grid">
        <article class="indicator-info-section"><h3><span>01</span> الأثر أو الدلالة المحتملة</h3><p>${esc(info.effects)}</p></article>
        <article class="indicator-info-section"><h3><span>02</span> لماذا نقيسه؟</h3><p>${esc(info.why)}</p></article>
        <article class="indicator-info-section"><h3><span>03</span> من المفروض يقيسه؟</h3><p>${esc(info.who)}</p></article>
      </div>
      <section class="indicator-info-sources"><h3>مصادر للمعلومات الفنية</h3><div class="indicator-info-source-list">${sourceMarkup || '<p>لم يتم ربط مصدر تعريفي بهذا المؤشر بعد.</p>'}</div></section>
      <p class="indicator-info-note">${esc(infoData.notice || 'المعلومات تعريفية ولا تمثل حدًا قانونيًا أو بديلًا عن القياس المختص.')}</p>`;
    openDialog(els.infoDialog);
  }


  return { normalizeToken, referenceAssociation, refsForIndicator, valueText, referenceTypeClass, renderReferenceRecords, setReferenceTab, openReferenceDialog, openUnmappedReferenceDialog, renderUnmappedReferences, openIndicatorInfoDialog };
});
