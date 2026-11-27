(() => {
  'use strict';

  const DATA = window.ENVIRONMENTAL_MATRIX;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const STORAGE_KEY = 'athar-green-active-institution';
  const params = new URLSearchParams(window.location.search);
  const requestedGroupId = Number(params.get('group'));
  const state = { db: null, group: null, institutions: [], readings: [], activeInstitutionId: '', referenceIndicatorId: null, referenceTab: 'value', chartIndicatorId: '', chartBasis: '', chartLocation: '', planIndicatorId: null, editingReadingId: null, toastTimer: null };

  if (!DATA || !Array.isArray(DATA.groups) || !Array.isArray(DATA.indicators) || !Array.isArray(DATA.references)) {
    document.body.innerHTML = '<main class="container" style="padding:50px 20px;text-align:center"><h1>تعذر تحميل المصفوفة الفنية</h1><p>تحقق من وجود ملف assets/environmental-matrix.js ثم أعد تحميل الصفحة.</p><a href="readings.html">العودة إلى خريطة القراءات</a></main>';
    return;
  }

  const group = DATA.groups.find(item => Number(item.id) === requestedGroupId);
  if (!group) {
    window.location.replace('readings.html');
    return;
  }
  state.group = group;

  const els = {
    hero: $('#groupHero'), heroPhoto: $('#groupHeroPhoto'), heroIcon: $('#groupHeroIcon'), heroNumber: $('#groupHeroNumber'),
    breadcrumb: $('#groupBreadcrumb'), title: $('#groupTitle'), description: $('#groupDescription'), indicatorCount: $('#groupIndicatorCount'),
    referenceCount: $('#groupReferenceCount'), institutionSelect: $('#institutionSelect'), institutionHint: $('#institutionHint'),
    addInstitutionBtn: $('#addInstitutionBtn'), editInstitutionBtn: $('#editInstitutionBtn'), institutionDialog: $('#institutionDialog'), institutionForm: $('#institutionForm'),
    indicatorSummary: $('#indicatorSummary'), indicatorList: $('#indicatorList'),
    referenceDialog: $('#referenceDialog'), referenceTitle: $('#referenceDialogTitle'), referenceSubtitle: $('#referenceDialogSubtitle'),
    referenceContent: $('#referenceDialogContent'), referenceTabs: $$('.reference-tab'),
    infoDialog: $('#indicatorInfoDialog'), infoTitle: $('#indicatorInfoTitle'), infoSubtitle: $('#indicatorInfoSubtitle'), infoContent: $('#indicatorInfoContent'), unmappedSection: $('#unmappedReferenceSection'), unmappedCount: $('#unmappedReferenceCount'), unmappedList: $('#unmappedReferenceList'),
    readingDialog: $('#readingDialog'), readingForm: $('#readingForm'), readingTitle: $('#readingDialogTitle'), readingContext: $('#readingDialogContext'), readingReferenceSelect: $('#readingReferenceSelect'),
    chartIndicatorSelect: $('#chartIndicatorSelect'), chartBasisSelect: $('#chartBasisSelect'), chartLocationSelect: $('#chartLocationSelect'), groupChart: $('#groupChart'), groupChartSummary: $('#groupChartSummary'), groupAlerts: $('#groupAlerts'),
    planDialog: $('#planDialog'), planForm: $('#planForm'), clearPlanBtn: $('#clearPlanBtn')
  };

  const visualByGroup = {
    1:{image:'assets/group-air.jpg',accent:'#138DB6',short:'جودة الهواء الخارجي'},
    2:{image:'assets/group-emissions.jpg',accent:'#C8792C',short:'مصادر الاحتراق والانبعاث'},
    3:{image:'assets/group-industrial-water.jpg',accent:'#168A9A',short:'خصائص مياه الصرف الصناعي'},
    4:{image:'assets/group-wastewater.jpg',accent:'#347FC4',short:'مياه الصرف والمعالجة'},
    5:{image:'assets/water.jpg',accent:'#298DBB',short:'مصادر المياه وجودتها'},
    6:{image:'assets/card-marine-coastal-20261124.jpg',accent:'#237AA9',short:'المياه البحرية والساحلية'},
    7:{image:'assets/card-environmental-noise-20261124.jpg',accent:'#7B62B9',short:'مستويات الصوت والضوضاء'},
    8:{image:'assets/card-work-environment-20261124.jpg',accent:'#B67A28',short:'ظروف التعرض داخل العمل'},
    9:{image:'assets/waste.jpg',accent:'#31966B',short:'الجمع والفرز والتدوير'},
    10:{image:'assets/card-hazardous-waste-20261124.jpg',accent:'#B64E43',short:'خصائص المخلفات الخطرة'},
    11:{image:'assets/campus.jpg',accent:'#8B713B',short:'حالة التربة والتلوث الأرضي'},
    12:{image:'assets/solar.jpg',accent:'#B28B25',short:'الطاقة والانبعاثات المناخية'}
  };
  const iconPaths = {
    wind:'<path d="M3 8h13a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h7"/>',
    factory:'<path d="M3 21V9l6 3V8l6 4V4h4v17H3ZM7 17h2m3 0h2m3 0h1"/>',
    droplets:'<path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11Z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    waves:'<path d="M2 8c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 13c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 18c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0"/>',
    water:'<path d="M12 3s-7 8-7 12a7 7 0 0 0 14 0c0-4-7-12-7-12Z"/><path d="M8 16c.5 1.8 1.8 2.7 4 3"/>',
    'volume-2':'<path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M17 9a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12"/>',
    'hard-hat':'<path d="M3 16a9 9 0 0 1 18 0H3Z"/><path d="M12 7v9m-6-6-2-2m14 2 2-2M2 18h20"/>',
    recycle:'<path d="m7 7 3-4 3 4M10 3v5m7 2 4 1-2 5m2-5-5 1M7 17l-3 3-2-5m2 5 3-4"/><path d="m8 8 4 0 3 5-2 3H8l-3-5 3-3Z"/>',
    'flask-conical':'<path d="M9 3h6m-5 0v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3"/><path d="M7 16h10m-8-4h6"/>',
    sprout:'<path d="M12 21v-9m0 4c-5 0-8-3-8-8 5 0 8 3 8 8Zm0-4c0-5 3-8 8-8 0 5-3 8-8 8Z"/>',
    zap:'<path d="m13 2-9 12h7l-1 8 10-13h-7l0-7Z"/>'
  };
  const iconSvg = name => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name] || iconPaths.sprout}</g></svg>`;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const renderBidiText = value => esc(value).replace(/(\d{1,2}:\d{2}\s*[–-]\s*\d{1,2}:\d{2})/g, '<bdi class="ltr-fragment" dir="ltr">$1</bdi>');
  const groupNumber = value => {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    const match = String(value ?? '').match(/^\s*(\d+)/);
    return match ? Number(match[1]) : 0;
  };
  const belongsToCurrentGroup = item => {
    const explicitId = Number(item.groupId ?? item.group_id ?? 0);
    if (explicitId) return explicitId === Number(group.id);
    const rawGroup = item.group ?? item.groupName ?? item.group_name ?? '';
    const numericGroup = groupNumber(rawGroup);
    if (numericGroup) return numericGroup === Number(group.id);
    const normalized = String(rawGroup).replace(/^\s*\d+\s*[.٫-]?\s*/, '').trim();
    return normalized && normalized === String(group.label || group.name || '').replace(/^\s*\d+\s*[.٫-]?\s*/, '').trim();
  };
  const groupIndicators = () => DATA.indicators.filter(belongsToCurrentGroup);
  const groupReferences = () => DATA.references.filter(belongsToCurrentGroup);
  const currentInstitution = () => state.institutions.find(item => item.id === state.activeInstitutionId) || null;
  const planKey = indicatorId => `${group.id}:${Number(indicatorId)}`;
  const getPlan = indicatorId => currentInstitution()?.monitoringPlan?.[planKey(indicatorId)] || null;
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
  const safeStorageGet = key => { try { return localStorage.getItem(key) || ''; } catch { return ''; } };
  const safeStorageSet = (key,value) => { try { localStorage.setItem(key,value); } catch { /* local storage may be disabled */ } };

  function showToast(message, type='success') {
    const node = document.createElement('div');
    node.className = `toast-message${type === 'error' ? ' error' : type === 'warning' ? ' warning' : ''}`;
    node.textContent = message;
    $('#toastRegion').append(node);
    window.setTimeout(() => node.remove(), 3800);
  }

  function openDatabase() {
    return new Promise((resolve,reject) => {
      if (!('indexedDB' in window)) return reject(new Error('المتصفح لا يدعم التخزين المحلي IndexedDB.'));
      const request = indexedDB.open('athar-green-monitoring',1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('institutions')) db.createObjectStore('institutions',{keyPath:'id'});
        if (!db.objectStoreNames.contains('readings')) {
          const store = db.createObjectStore('readings',{keyPath:'id'});
          store.createIndex('institutionId','institutionId',{unique:false});
          store.createIndex('indicatorId','indicatorId',{unique:false});
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('تعذر فتح قاعدة البيانات المحلية.'));
    });
  }
  function storeRequest(storeName,mode,action) {
    return new Promise((resolve,reject) => {
      const tx = state.db.transaction(storeName,mode);
      const request = action(tx.objectStore(storeName));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('فشلت عملية التخزين.'));
      tx.onabort = () => reject(tx.error || new Error('تم إلغاء عملية التخزين.'));
    });
  }
  const getAll = storeName => storeRequest(storeName,'readonly',store => store.getAll());
  const putItem = (storeName,item) => storeRequest(storeName,'readwrite',store => store.put(item));
  const makeId = prefix => `${prefix}-${window.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;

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

  function renderUnmappedReferences(items) {
    const linkedIds = new Set(items.flatMap(indicator => refsForIndicator(indicator).map(item => item.ref.id)));
    const unmapped = groupReferences().filter(ref => !linkedIds.has(ref.id));
    els.referenceCount.textContent = `${groupReferences().length} قيدًا مرجعيًا مدرجًا`;
    els.unmappedSection.hidden = !unmapped.length;
    els.unmappedCount.textContent = unmapped.length ? `${unmapped.length} قيدًا` : '';
    els.unmappedList.innerHTML = unmapped.map(ref => `<article class="unmapped-reference-card"><div><b>${esc(ref.indicator)}</b><small>${esc(ref.id)} · ${esc(ref.source || 'مصدر مسجل بالمصفوفة')}</small><p>${esc(ref.scope || 'نطاق التطبيق يحتاج مراجعة.')}</p></div><button type="button" class="unmapped-reference-button" data-open-unmapped-reference="${esc(ref.id)}">عرض القيمة المرجعية والمصدر</button></article>`).join('');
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
      const refBlock = topRef
        ? `<div class="ind-cell ind-refcell"><span class="ind-cap">أقرب قيمة مرجعية</span><b class="ind-big" dir="ltr">${valueText(topRef)} <small>${esc(topRef.unit || '')}</small></b><span class="ind-sub">${esc(topRef.type || '')}${refs.length > 1 ? ` · +${refs.length - 1} قيود أخرى` : ''}</span></div>`
        : `<div class="ind-cell ind-refcell empty"><span class="ind-cap">القيمة المرجعية</span><b class="ind-big muted">غير مرتبطة</b><span class="ind-sub">لا يعني إسقاط متطلبات القياس</span></div>`;
      const refList = refs.slice(0, 4).map(({ref}) => `<li><span class="ref-tag ${referenceTypeClass(ref.type)}">${esc(ref.type || 'قيد مرجعي')}</span><b dir="ltr">${valueText(ref)}</b><small>${esc(ref.unit || '')}${ref.period ? ' · ' + esc(ref.period) : ''}</small><small class="ref-src">${esc(ref.source || '')}</small></li>`).join('');
      return `<article class="group-indicator-card ind-card ${status}" id="ind-${indicator.id}" data-ind-name="${esc(indicator.name + ' ' + (indicator.meaning || ''))}">
        <header class="ind-head"><span class="indicator-number">${String(index+1).padStart(2,'0')}</span><div class="ind-titles"><h3 class="ind-name ${tt.mode}" dir="auto">${esc(tt.main)}</h3>${tt.sub ? `<p class="ind-fullname" dir="auto">${esc(tt.sub)}</p>` : ''}${indicator.meaning ? `<p class="indicator-meaning">${esc(indicator.meaning)}</p>` : ''}</div><span class="indicator-unit" dir="auto">${esc(indicator.unit || 'الوحدة تحتاج تحديدًا')}</span></header>
        <div class="ind-snapshot">${lastBlock}<div class="ind-cell ind-sparkcell"><span class="ind-cap">اتجاه القراءات</span>${sparkline(rows)}</div>${refBlock}</div>
        <p class="ind-context"><b>سياق القياس:</b> ${renderBidiText(indicator.context || 'يحتاج إلى تحديد قبل المقارنة.')}</p>
        ${planMarkup}
        <div class="indicator-actions">
          <button class="indicator-record-btn" type="button" data-add-reading="${indicator.id}" ${!active ? 'disabled title="اختر مؤسسة أولًا لتسجيل القراءة"' : ''}>＋ تسجيل قراءة</button>
          <button class="indicator-reference-btn" type="button" data-open-reference="${indicator.id}">§ القيمة المرجعية (${refs.length})</button>
          ${infoAvailable ? `<button class="indicator-info-btn" type="button" data-open-indicator-info="${indicator.id}" aria-label="معلومات عامة عن ${esc(indicator.name)}"><span aria-hidden="true">ⓘ</span> معلومات عامة</button>` : ''}
          <button class="indicator-history-btn" type="button" data-show-history="${indicator.id}">سجل القراءات (${count})</button>
          <button class="indicator-plan-btn" type="button" data-set-plan="${indicator.id}" ${!active ? 'disabled title="اختر مؤسسة أولًا"' : ''}>◷ موعد متابعة</button>
        </div>
        <div class="indicator-history" id="history-${indicator.id}" hidden><h4>سجل القراءات – ${esc(indicator.name)}</h4>${renderHistory(indicator)}</div>
      </article>`;
    }).join('') : '<div class="chart-empty matrix-empty-warning">لم يتم العثور على مؤشرات مرتبطة بهذه المجموعة في ملف المصفوفة. لم تُحذف المؤشرات؛ تحقق من تحديث ملف المصفوفة ثم أعد تحميل الصفحة.</div>';
    ensureIndicatorFilter(); document.getElementById('indFilterBar')?._apply?.();
    renderUnmappedReferences(items);
    renderGroupAnalytics();
    renderGroupAlerts();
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

  function openDialog(dialog) { if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open',''); }
  function closeDialog(dialog) { if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open'); }

  function openReadingDialog(indicatorId, readingId = null) {
    const indicator = DATA.indicators.find(item => Number(item.id) === Number(indicatorId));
    const active = currentInstitution();
    if (!indicator) return;
    if (!active) return showToast('اختر مؤسسة أو أضف ملف مؤسسة أولًا قبل تسجيل القراءة.','error');
    els.readingForm.reset();
    const editing = readingId ? state.readings.find(row => row.id === readingId && row.institutionId === active.id && !row.archivedAt) : null;
    if (readingId && !editing) return showToast('القراءة غير متاحة للتعديل.', 'error');
    state.editingReadingId = editing?.id || null;
    els.readingForm.elements.readingId.value = editing?.id || '';
    const editReasonWrap = $('#readingEditReasonWrap');
    if (editReasonWrap) editReasonWrap.hidden = !editing;
    els.readingForm.elements.editReason.required = Boolean(editing);
    els.readingForm.elements.editReason.value = '';
    els.readingForm.elements.indicatorId.value = indicator.id;
    els.readingForm.elements.unit.value = indicator.unit || '';
    els.readingForm.elements.measurementBasis.placeholder = 'مثال: 24 ساعة، متوسط سنوي، شهري، عينة لحظية';
    const refs = refsForIndicator(indicator);
    els.readingReferenceSelect.innerHTML = '<option value="">لا تربط القراءة بمرجع الآن</option>' + refs.map(({ref,association}) => `<option value="${esc(ref.id)}">${esc(ref.id)} · ${esc(ref.indicator)} · ${esc(ref.period || 'الفترة غير مذكورة')} · ${ref.comparisonEligible === false ? 'مرجع معلوماتي – لا مقارنة آلية' : 'مقارنة مشروطة'} · ${esc(ref.type || 'مرجع')}</option>`).join('');
    if (editing) {
      ['value','unit','date','measurementBasis','referenceId','location','lab','sampleId','samplingMethod','testMethod','device','calibrationDate','labAccreditation','labScope','evidence','notes'].forEach(name => { if (els.readingForm.elements[name]) els.readingForm.elements[name].value = editing[name] || ''; });
      els.readingForm.elements.referenceScopeConfirmed.checked = editing.referenceScopeConfirmed === true;
      els.readingForm.elements.measurementMethodConfirmed.checked = editing.measurementMethodConfirmed === true;
    }
    const today = new Date();
    if (!editing) els.readingForm.elements.date.value = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
    els.readingTitle.textContent = editing ? `تعديل قراءة: ${indicator.name}` : `تسجيل قراءة: ${indicator.name}`;
    els.readingContext.textContent = `${active.name} · ${group.label} · ${indicator.context || 'حدد سياق القياس قبل المقارنة.'}`;
    $('#readingFormStatus').textContent = '';
    openDialog(els.readingDialog);
  }

  function openPlanDialog(indicatorId) {
    const indicator = DATA.indicators.find(item => Number(item.id) === Number(indicatorId));
    const active = currentInstitution();
    if (!active || !indicator) return showToast('اختر مؤسسة ومؤشرًا قبل تحديد موعد المتابعة.','error');
    state.planIndicatorId = Number(indicatorId);
    const plan = getPlan(indicatorId);
    els.planForm.reset();
    els.planForm.elements.indicatorId.value = indicator.id;
    els.planForm.elements.dueDate.value = plan?.dueDate || '';
    els.planForm.elements.responsible.value = plan?.responsible || '';
    els.planForm.elements.note.value = plan?.note || '';
    $('#planDialogTitle').textContent = plan ? `تعديل موعد متابعة: ${indicator.name}` : `تحديد موعد متابعة: ${indicator.name}`;
    $('#planDialogContext').textContent = `${active.name} · ${group.label} · موعد يدخله مسؤول المؤسسة ولا يستنتجه النظام.`;
    $('#planFormStatus').textContent = '';
    els.clearPlanBtn.hidden = !plan;
    openDialog(els.planDialog);
  }

  async function savePlan(formData) {
    const active = currentInstitution();
    if (!active) throw new Error('لا توجد مؤسسة محددة.');
    const indicatorId = Number(formData.get('indicatorId'));
    const indicator = DATA.indicators.find(item => Number(item.id) === indicatorId);
    const dueDate = String(formData.get('dueDate') || '').trim();
    if (!indicator || !dueDate) throw new Error('حدد المؤشر وموعد المتابعة.');
    active.monitoringPlan = active.monitoringPlan || {};
    active.monitoringPlan[planKey(indicatorId)] = {
      groupId:Number(group.id), group:group.label, indicatorId, indicator:indicator.name,
      dueDate, responsible:String(formData.get('responsible') || '').trim(), note:String(formData.get('note') || '').trim(), updatedAt:new Date().toISOString()
    };
    await putItem('institutions',active);
    renderIndicators();
    showToast('تم حفظ موعد المتابعة في ملف المؤسسة.');
  }

  async function clearPlan() {
    const active = currentInstitution();
    if (!active || !state.planIndicatorId) return;
    if (active.monitoringPlan) delete active.monitoringPlan[planKey(state.planIndicatorId)];
    await putItem('institutions',active);
    closeDialog(els.planDialog);
    renderIndicators();
    showToast('تم إلغاء موعد المتابعة المحفوظ.');
  }

  const PROFILE_FIELDS = ['laboratories','workshops','kitchens','clinic','generators','boilers','fuelStorage','chemicalStorage','wastewaterPlant','wells','pool','refrigeration','fleet','greenAreas','coastal','wasteStorage'];
  function institutionProfileFromForm(formData) {
    const activities = {};
    PROFILE_FIELDS.forEach(key => activities[key] = String(formData.get(`activity_${key}`) || 'unknown'));
    return {activities, activityDetails:String(formData.get('activityDetails') || '').trim()};
  }
  function prepareInstitutionForm(institution = null) {
    els.institutionForm.reset();
    els.institutionForm.elements.institutionId.value = institution?.id || '';
    els.institutionForm.elements.name.value = institution?.name || '';
    els.institutionForm.elements.type.value = institution?.type || 'منشأة أخرى';
    els.institutionForm.elements.location.value = institution?.location || '';
    els.institutionForm.elements.notes.value = institution?.notes || '';
    PROFILE_FIELDS.forEach(key => { els.institutionForm.elements[`activity_${key}`].value = institution?.environmentalProfile?.activities?.[key] || 'unknown'; });
    els.institutionForm.elements.activityDetails.value = institution?.environmentalProfile?.activityDetails || '';
    $('#institutionDialogTitle').textContent = institution ? 'تعديل بيانات المؤسسة' : 'إضافة مؤسسة';
    $('#institutionFormStatus').textContent = state.db
      ? ''
      : 'التخزين المحلي غير متاح حاليًا. لن يتم حفظ البيانات حتى تشغيل الموقع من OPEN_ATHAR_GREEN.bat.';
    openDialog(els.institutionDialog);
  }

  async function saveInstitution(formData) {
    if (!state.db) throw new Error('لم يتم الاتصال بقاعدة البيانات المحلية؛ لم تُحفظ أي بيانات. شغّل OPEN_ATHAR_GREEN.bat من مجلد المشروع ثم أعد فتح الصفحة.');
    const name = String(formData.get('name') || '').trim();
    if (!name) throw new Error('اكتب الاسم الرسمي للمؤسسة.');
    const editingId = String(formData.get('institutionId') || '').trim();
    const existing = editingId ? state.institutions.find(item => item.id === editingId) : null;
    if (editingId && !existing) throw new Error('ملف المؤسسة المطلوب تعديله غير موجود.');
    const institution = {
      ...(existing || {}),
      id:existing?.id || makeId('inst'), name,
      type:String(formData.get('type') || 'منشأة أخرى'),
      location:String(formData.get('location') || '').trim(),
      notes:String(formData.get('notes') || '').trim(),
      environmentalProfile:institutionProfileFromForm(formData),
      monitoringPlan:existing?.monitoringPlan || {},
      createdAt:existing?.createdAt || new Date().toISOString(),
      updatedAt:new Date().toISOString()
    };
    await putItem('institutions',institution);
    if (existing) state.institutions = state.institutions.map(item => item.id === institution.id ? institution : item);
    else state.institutions.push(institution);
    state.activeInstitutionId = institution.id;
    safeStorageSet(STORAGE_KEY,institution.id);
    renderInstitutionSelect();
    renderIndicators();
    showToast(existing ? 'تم تحديث ملف المؤسسة دون تغيير سجل قراءاتها.' : 'تم إنشاء المؤسسة وحفظ ملف الأنشطة والمرافق.');
  }

  async function saveReading(formData) {
    const active = currentInstitution();
    if (!active) throw new Error('لا يوجد ملف مؤسسة محدد.');
    const indicatorId = Number(formData.get('indicatorId'));
    const indicator = DATA.indicators.find(item => Number(item.id) === indicatorId);
    if (!indicator) throw new Error('تعذر تحديد المؤشر.');
    const value = String(formData.get('value') || '').trim();
    const date = String(formData.get('date') || '').trim();
    const unit = String(formData.get('unit') || '').trim();
    const location = String(formData.get('location') || '').trim();
    const measurementBasis = String(formData.get('measurementBasis') || '').trim();
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !unit || !location || !measurementBasis) throw new Error('استكمل القيمة والوحدة والتاريخ الصحيح وفترة القياس وموقع القياس.');
    const readingId = String(formData.get('readingId') || '').trim();
    const existing = readingId ? state.readings.find(row => row.id === readingId && row.institutionId === active.id) : null;
    if (readingId && !existing) throw new Error('القراءة المطلوب تعديلها غير موجودة في ملف المؤسسة الحالي.');
    if (existing?.archivedAt) throw new Error('لا يمكن تعديل قراءة مؤرشفة؛ استعدها أولًا من سجل القراءات.');
    const editReason = String(formData.get('editReason') || '').trim();
    if (existing && !editReason) throw new Error('اكتب سبب تعديل القراءة حتى يُحفظ سجل التغييرات.');
    const referenceId = String(formData.get('referenceId') || '').trim();
    const selectedRef = referenceId ? DATA.references.find(ref => ref.id === referenceId) : null;
    if (referenceId && !selectedRef) throw new Error('المرجع المختار غير موجود في المصفوفة الحالية.');
    const association = selectedRef ? refsForIndicator(indicator).find(item => item.ref.id === referenceId)?.association : null;
    if (selectedRef && !association) throw new Error('هذا المرجع غير مربوط بالمؤشر المحدد في المصفوفة؛ لا يمكن استخدامه لهذا المؤشر.');
    const referenceScopeConfirmed = formData.get('referenceScopeConfirmed') === 'yes';
    const measurementMethodConfirmed = formData.get('measurementMethodConfirmed') === 'yes';
    const referenceSnapshot = selectedRef ? {
      id:selectedRef.id, indicator:selectedRef.indicator, indicatorId, targetIndicatorId:selectedRef.targetIndicatorId ?? indicatorId, groupId:Number(group.id), associationKind:association.kind,
      requiredScopeConfirmation:indicator.requiredScopeConfirmation || null,
      minimum:selectedRef.minimum, maximum:selectedRef.maximum, unit:selectedRef.unit, period:selectedRef.period,
      type:selectedRef.type, scope:selectedRef.scope, source:selectedRef.source, edition:selectedRef.edition,
      verification:selectedRef.verification, url:selectedRef.url, note:selectedRef.note, automationEligible:selectedRef.automationEligible === true,
      comparisonEligible:selectedRef.comparisonEligible !== false, displayValue:selectedRef.displayValue || null,
      minimumInclusive:selectedRef.minimumInclusive === true, maximumInclusive:selectedRef.maximumInclusive === true,
      alertMode:selectedRef.alertMode || null
    } : null;
    const record = {
      ...(existing || {}),
      id:existing?.id || makeId('reading'), institutionId:active.id, indicatorId, groupId:Number(group.id),
      group:indicator.group, indicator:indicator.name, value, unit, date, measurementBasis, location,
      lab:String(formData.get('lab') || '').trim(), sampleId:String(formData.get('sampleId') || '').trim(),
      samplingMethod:String(formData.get('samplingMethod') || '').trim(), testMethod:String(formData.get('testMethod') || '').trim(),
      device:String(formData.get('device') || '').trim(), calibrationDate:String(formData.get('calibrationDate') || '').trim(),
      labAccreditation:String(formData.get('labAccreditation') || '').trim(), labScope:String(formData.get('labScope') || '').trim(),
      evidence:String(formData.get('evidence') || '').trim(), notes:String(formData.get('notes') || '').trim(),
      referenceId:referenceId || null, referenceSnapshot, referenceScopeConfirmed, measurementMethodConfirmed,
      revisionHistory: existing ? [...(existing.revisionHistory || []), {revisedAt:new Date().toISOString(), reason:editReason, priorRecord:(() => { const prior={...existing}; delete prior.revisionHistory; return prior; })()}] : (existing?.revisionHistory || []),
      recordedAt:existing?.recordedAt || new Date().toISOString(), updatedAt:new Date().toISOString()
    };
    record.referenceAssessment = selectedRef
      ? (window.AtharMonitoring?.validateReferenceComparison(record,active) || {eligible:false,reasons:['أداة التحقق المرجعي غير متاحة.']})
      : {eligible:false,reasons:['لم يتم اختيار مرجع للمقارنة.'],checkedAt:new Date().toISOString()};
    await putItem('readings',record);
    if (existing) state.readings = state.readings.map(row => row.id === record.id ? record : row);
    else state.readings.push(record);
    renderIndicators();
    const msg = record.referenceAssessment.eligible
      ? 'تم حفظ القراءة، وأصبحت مؤهلة لمقارنة مرجعية أولية وفق الشروط المسجلة.'
      : (selectedRef ? `تم حفظ القراءة دون تفعيل المقارنة الآلية: ${record.referenceAssessment.reasons.join('؛ ')}` : 'تم حفظ القراءة دون ربطها بمرجع.');
    showToast(msg,record.referenceAssessment.eligible ? 'success' : 'warning');
  }

  async function archiveReading(readingId) {
    const active = currentInstitution();
    const row = state.readings.find(item => item.id === readingId && item.institutionId === active?.id);
    if (!row || row.archivedAt) return;
    if (!window.confirm('سيتم أرشفة القراءة وإخفاؤها من الرسوم والتنبيهات والتقارير النشطة، مع الاحتفاظ بها وإمكانية استعادتها. هل تريد المتابعة؟')) return;
    row.archivedAt = new Date().toISOString();
    row.archiveReason = 'أرشفة يدوية من سجل المؤشر';
    await putItem('readings',row);
    renderIndicators();
    showToast('تمت أرشفة القراءة مع الاحتفاظ بسجلها.');
  }

  async function restoreReading(readingId) {
    const active = currentInstitution();
    const row = state.readings.find(item => item.id === readingId && item.institutionId === active?.id);
    if (!row || !row.archivedAt) return;
    delete row.archivedAt; delete row.archiveReason;
    row.updatedAt = new Date().toISOString();
    await putItem('readings',row);
    renderIndicators();
    showToast('تمت استعادة القراءة إلى السجل النشط.');
  }

  function renderGroupAnalytics() {
    if (!els.chartIndicatorSelect || !els.chartBasisSelect || !els.groupChart) return;
    const indicators = groupIndicators();
    if (!state.chartIndicatorId || !indicators.some(item => String(item.id) === String(state.chartIndicatorId))) {
      const firstWithReadings = indicators.find(item => recordsForIndicator(item.id).length);
      state.chartIndicatorId = String(firstWithReadings?.id || indicators[0]?.id || '');
    }
    els.chartIndicatorSelect.innerHTML = indicators.map(item => `<option value="${item.id}">${esc(item.name)}</option>`).join('');
    els.chartIndicatorSelect.value = state.chartIndicatorId;
    const rows = recordsForIndicator(state.chartIndicatorId);
    const bases = [...new Set(rows.map(row => String(row.measurementBasis || '').trim()).filter(Boolean))];
    if (!state.chartBasis || !bases.includes(state.chartBasis)) state.chartBasis = bases[0] || '';
    els.chartBasisSelect.innerHTML = bases.length ? bases.map(basis => `<option value="${esc(basis)}">${esc(basis)}</option>`).join('') : '<option value="">لا توجد فترات مسجلة</option>';
    els.chartBasisSelect.value = state.chartBasis;
    const basisRows = rows.filter(row => String(row.measurementBasis || '').trim() === state.chartBasis);
    const locations = [...new Set(basisRows.map(row => String(row.location || '').trim()).filter(Boolean))];
    if (!state.chartLocation || !locations.includes(state.chartLocation)) state.chartLocation = locations[0] || '';
    els.chartLocationSelect.innerHTML = locations.length ? locations.map(location => `<option value="${esc(location)}">${esc(location)}</option>`).join('') : '<option value="">لا توجد نقاط قياس</option>';
    els.chartLocationSelect.value = state.chartLocation;
    const filtered = basisRows.filter(row => String(row.location || '').trim() === state.chartLocation);
    const chart = window.AtharMonitoring?.svgLineChart(filtered) || {svg:'',reason:'تعذر تحميل أدوات الرسم البياني.'};
    if (!currentInstitution()) {
      els.groupChart.innerHTML = '<div class="chart-empty">اختر المؤسسة لعرض الرسوم البيانية.</div>';
      els.groupChartSummary.innerHTML = '';
    } else if (!filtered.length) {
      els.groupChart.innerHTML = `<div class="chart-empty">لا توجد قراءات مسجلة لهذا المؤشر بهذه الفترة. ${esc(chart.reason || '')}</div>`;
      els.groupChartSummary.innerHTML = '';
    } else if (chart.reason) {
      els.groupChart.innerHTML = `<div class="chart-empty">${esc(chart.reason)}</div>`;
      els.groupChartSummary.innerHTML = '';
    } else {
      els.groupChart.innerHTML = chart.svg;
      els.groupChartSummary.innerHTML = `<span>عدد القراءات: <b>${chart.count}</b></span><span>أقل قراءة: <b>${chart.min.toLocaleString('en',{maximumFractionDigits:3})} ${esc(chart.unit)}</b></span><span>أعلى قراءة: <b>${chart.max.toLocaleString('en',{maximumFractionDigits:3})} ${esc(chart.unit)}</b></span><span>أحدث قراءة: <b>${chart.latest.toLocaleString('en',{maximumFractionDigits:3})} ${esc(chart.unit)}</b></span><span>نقطة القياس: <b>${esc(chart.location)}</b></span>`;
    }
  }

  function renderGroupAlerts() {
    if (!els.groupAlerts) return;
    const active = currentInstitution();
    if (!active) { els.groupAlerts.innerHTML = '<div class="chart-empty">اختر مؤسسة لعرض مواعيد القياس والتنبيهات المسجلة.</div>'; return; }
    const alerts = window.AtharMonitoring?.buildAlerts(active,state.readings,group.id) || [];
    if (!alerts.length) { els.groupAlerts.innerHTML = '<div class="chart-empty">لا توجد تنبيهات أو مواعيد متابعة مسجلة لهذه المجموعة حاليًا. يمكنك تحديد موعد يدويًا من بطاقة المؤشر.</div>'; return; }
    const labels = {overdue:'متأخر',today:'اليوم',upcoming:'قادم',done:'تمت القراءة',legal:'مراجعة حد قانوني',guidance:'مراجعة إرشادية',review:'مراجعة مرجعية'};
    els.groupAlerts.innerHTML = alerts.map(alert => `<article class="group-alert-card ${esc(alert.level)}"><div class="group-alert-main"><span class="group-alert-badge">${esc(labels[alert.level] || 'تنبيه')}</span><b>${esc(alert.title)}</b><small>${esc(alert.group || group.label)} · ${esc(alert.indicator || '')} · <bdi dir="ltr">${esc(alert.dueDate || alert.date || '')}</bdi></small><p>${esc(alert.description || '')}</p>${alert.source ? `<small>المصدر: ${esc(alert.source)}</small>` : ''}</div>${alert.url ? `<a href="${esc(alert.url)}" target="_blank" rel="noopener">فتح المصدر ↗</a>` : ''}</article>`).join('');
  }


  function attachEvents() {
    els.institutionSelect.addEventListener('change',() => {
      state.activeInstitutionId = els.institutionSelect.value;
      safeStorageSet(STORAGE_KEY,state.activeInstitutionId);
      renderInstitutionSelect();
      renderIndicators();
      renderGroupAnalytics();
      renderGroupAlerts();
    });
    els.addInstitutionBtn.addEventListener('click',() => prepareInstitutionForm(null));
    els.editInstitutionBtn?.addEventListener('click',() => { const active=currentInstitution(); if (active) prepareInstitutionForm(active); });
    els.institutionForm.addEventListener('submit',async event => {
      event.preventDefault();
      const status = $('#institutionFormStatus'); status.textContent = 'جارٍ حفظ ملف المؤسسة…';
      try { await saveInstitution(new FormData(els.institutionForm)); closeDialog(els.institutionDialog); }
      catch(error) { status.textContent = error.message || 'تعذر حفظ المؤسسة.'; }
    });
    els.indicatorList.addEventListener('click',event => {
      const infoButton = event.target.closest('[data-open-indicator-info]');
      if (infoButton) return openIndicatorInfoDialog(infoButton.dataset.openIndicatorInfo);
      const unmappedButton = event.target.closest('[data-open-unmapped-reference]');
      if (unmappedButton) return openUnmappedReferenceDialog(unmappedButton.dataset.openUnmappedReference);
      const refButton = event.target.closest('[data-open-reference]');
      if (refButton) return openReferenceDialog(refButton.dataset.openReference);
      const addButton = event.target.closest('[data-add-reading]');
      if (addButton) return openReadingDialog(addButton.dataset.addReading);
      const planButton = event.target.closest('[data-set-plan]');
      if (planButton) return openPlanDialog(planButton.dataset.setPlan);
      const editReadingButton = event.target.closest('[data-edit-reading]');
      if (editReadingButton) return openReadingDialog(Number(editReadingButton.closest('.group-indicator-card')?.querySelector('[data-add-reading]')?.dataset.addReading),editReadingButton.dataset.editReading);
      const archiveReadingButton = event.target.closest('[data-archive-reading]');
      if (archiveReadingButton) return archiveReading(archiveReadingButton.dataset.archiveReading).catch(error=>showToast(error.message || 'تعذرت أرشفة القراءة.','error'));
      const restoreReadingButton = event.target.closest('[data-restore-reading]');
      if (restoreReadingButton) return restoreReading(restoreReadingButton.dataset.restoreReading).catch(error=>showToast(error.message || 'تعذرت استعادة القراءة.','error'));
      const historyButton = event.target.closest('[data-show-history]');
      if (historyButton) {
        const panel = $(`#history-${historyButton.dataset.showHistory}`,els.indicatorList);
        if (panel) { panel.hidden = !panel.hidden; historyButton.textContent = panel.hidden ? `سجل القراءات (${recordsForIndicator(historyButton.dataset.showHistory,true).length})` : 'إخفاء السجل'; }
      }
    });
    els.unmappedList.addEventListener('click',event => {
      const button = event.target.closest('[data-open-unmapped-reference]');
      if (button) openUnmappedReferenceDialog(button.dataset.openUnmappedReference);
    });
    els.referenceTabs.forEach(button => button.addEventListener('click',() => setReferenceTab(button.dataset.referenceTab)));
    els.readingReferenceSelect.addEventListener('change',() => {
      const ref = DATA.references.find(item => item.id === els.readingReferenceSelect.value);
      if (ref) {
        if (ref.unit) els.readingForm.elements.unit.value = ref.unit;
        els.readingForm.elements.measurementBasis.value = ref.period || '';
        els.readingForm.elements.measurementBasis.placeholder = `أدخل فترة القياس كما وردت في التقرير. وصف المرجع: ${ref.period || 'غير مذكور'}`;
        els.readingForm.elements.referenceScopeConfirmed.checked = false;
        els.readingForm.elements.measurementMethodConfirmed.checked = false;
      }
    });
    els.chartIndicatorSelect.addEventListener('change',() => { state.chartIndicatorId = els.chartIndicatorSelect.value; state.chartBasis = ''; renderGroupAnalytics(); });
    els.chartBasisSelect.addEventListener('change',() => { state.chartBasis = els.chartBasisSelect.value; state.chartLocation = ''; renderGroupAnalytics(); });
    els.chartLocationSelect.addEventListener('change',() => { state.chartLocation = els.chartLocationSelect.value; renderGroupAnalytics(); });
    els.planForm.addEventListener('submit',async event => {
      event.preventDefault();
      $('#planFormStatus').textContent = 'جارٍ حفظ موعد المتابعة…';
      try { await savePlan(new FormData(els.planForm)); closeDialog(els.planDialog); }
      catch(error) { $('#planFormStatus').textContent = error.message || 'تعذر حفظ الموعد.'; }
    });
    els.clearPlanBtn.addEventListener('click',async () => { try { await clearPlan(); } catch(error) { $('#planFormStatus').textContent = error.message || 'تعذر إلغاء الموعد.'; } });
    els.readingForm.addEventListener('submit',async event => {
      event.preventDefault();
      const status = $('#readingFormStatus'); status.textContent = 'جارٍ حفظ القراءة…';
      try { await saveReading(new FormData(els.readingForm)); closeDialog(els.readingDialog); }
      catch(error) { status.textContent = error.message || 'تعذر حفظ القراءة.'; }
    });
    $$('[data-close-dialog]').forEach(button => button.addEventListener('click',() => closeDialog(document.getElementById(button.dataset.closeDialog))));
    [els.infoDialog,els.referenceDialog,els.readingDialog,els.institutionDialog,els.planDialog].forEach(dialog => dialog.addEventListener('click',event => {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog(dialog);
    }));
  }

  function initializeHeader() {
    const visual = visualByGroup[group.id] || visualByGroup[1];
    document.title = `${group.label} | خريطة القراءات البيئية – أثر أخضر`;
    els.hero.style.setProperty('--group-hero-image',`url('${visual.image}')`);
    els.heroPhoto.style.backgroundImage = `url('${visual.image}')`;
    els.heroPhoto.style.backgroundPosition = group.id === 7 ? 'center 36%' : 'center';
    els.hero.style.setProperty('--group-accent',visual.accent);
    els.heroIcon.innerHTML = iconSvg(group.icon);
    els.heroNumber.textContent = `المجموعة ${String(group.id).padStart(2,'0')} · ${visual.short}`;
    els.breadcrumb.textContent = group.label;
    els.title.textContent = group.label;
    els.description.textContent = `استعراض ${visual.short}، ومراجعة المؤشرات ووحداتها وسياق القياس والقيم المرجعية ومصادرها كما وردت في المصفوفة الفنية المعتمدة.`;
    $('#currentYear').textContent = new Date().getFullYear();
  }

  async function init() {
    initializeHeader();
    attachEvents();
    renderIndicators();
    try {
      state.db = await openDatabase();
      const [institutions,readings] = await Promise.all([getAll('institutions'),getAll('readings')]);
      state.institutions = institutions || [];
      state.readings = readings || [];
      const preferred = safeStorageGet(STORAGE_KEY);
      state.activeInstitutionId = state.institutions.some(item => item.id === preferred) ? preferred : (state.institutions[0]?.id || '');
      if (state.activeInstitutionId) safeStorageSet(STORAGE_KEY,state.activeInstitutionId);
      renderInstitutionSelect();
      renderIndicators();
      handleDeepLink();
    } catch(error) {
      showToast(error.message || 'تعذر فتح التخزين المحلي. افتح الموقع من OPEN_ATHAR_GREEN.bat.','error');
      // Keep Add Institution available; disable only the selector that requires stored records.
      if (els.addInstitutionBtn) els.addInstitutionBtn.disabled = false;
      if (els.institutionSelect) els.institutionSelect.disabled = true;
      if (els.institutionHint) els.institutionHint.textContent = 'التخزين المحلي غير متصل؛ شغّل OPEN_ATHAR_GREEN.bat قبل حفظ ملف المؤسسة.';
      renderIndicators();
    }
  }

  init();
})();
