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
    planDialog: $('#planDialog'), planForm: $('#planForm'), clearPlanBtn: $('#clearPlanBtn'),
    instRefDialog: $('#institutionRefDialog'), instRefForm: $('#instRefForm'), clearInstRefBtn: $('#clearInstRefBtn')
  };

  const visualByGroup = {
    1:{image:'assets/photos/air-meter.webp',accent:'#138DB6',short:'جودة الهواء الخارجي'},
    2:{image:'assets/group-emissions.jpg',accent:'#C8792C',short:'مصادر الاحتراق والانبعاث'},
    3:{image:'assets/group-industrial-water.jpg',accent:'#168A9A',short:'خصائص مياه الصرف الصناعي'},
    4:{image:'assets/group-wastewater.jpg',accent:'#347FC4',short:'مياه الصرف والمعالجة'},
    5:{image:'assets/photos/lake-turquoise.webp',accent:'#298DBB',short:'مصادر المياه وجودتها'},
    6:{image:'assets/card-marine-coastal-20261124.jpg',accent:'#237AA9',short:'المياه البحرية والساحلية'},
    7:{image:'assets/card-environmental-noise-20261124.jpg',accent:'#7B62B9',short:'مستويات الصوت والضوضاء'},
    8:{image:'assets/card-work-environment-20261124.jpg',accent:'#B67A28',short:'ظروف التعرض داخل العمل'},
    9:{image:'assets/waste.jpg',accent:'#31966B',short:'الجمع والفرز والتدوير'},
    10:{image:'assets/card-hazardous-waste-20261124.jpg',accent:'#B64E43',short:'خصائص المخلفات الخطرة'},
    11:{image:'assets/photos/sampling-contaminated-land.webp',accent:'#8B713B',short:'حالة التربة والتلوث الأرضي'},
    12:{image:'assets/solar.jpg',accent:'#B28B25',short:'الطاقة والانبعاثات المناخية'}
  };

  if (!window.AtharGroup) {
    document.body.innerHTML = '<main class="container" style="padding:50px 20px;text-align:center"><h1>تعذر تحميل وحدات الصفحة</h1><p>تحقق من وجود مجلد assets/group ثم أعد تحميل الصفحة.</p></main>';
    return;
  }
  // الوحدات (assets/group/*.js) تشارك الحالة والعناصر عبر ctx، وتصدّر دوالها في ctx.fn
  const ctx = { DATA, $, $$, STORAGE_KEY, state, group, els };
  const {
    iconSvg, currentInstitution, safeStorageGet, safeStorageSet,
    showToast, closeDialog, renderInstitutionSelect, recordsForIndicator,
    handleDeepLink, renderIndicators, openDatabase, getAll,
    setReferenceTab, openReferenceDialog, openUnmappedReferenceDialog, openIndicatorInfoDialog,
    openReadingDialog, openPlanDialog, savePlan, clearPlan,
    openInstitutionRefDialog, saveInstitutionRef, clearInstitutionRef,
    prepareInstitutionForm, saveInstitution, saveReading, archiveReading,
    restoreReading, renderGroupAnalytics, renderGroupAlerts
  } = window.AtharGroup.boot(ctx);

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
      const instRefButton = event.target.closest('[data-set-inst-ref]');
      if (instRefButton) return openInstitutionRefDialog(instRefButton.dataset.setInstRef);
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
    els.instRefForm.addEventListener('submit',async event => {
      event.preventDefault();
      const status = $('#instRefStatus'); status.textContent = 'جارٍ حفظ مرجع المؤسسة…';
      try { await saveInstitutionRef(new FormData(els.instRefForm)); closeDialog(els.instRefDialog); }
      catch(error) { status.textContent = error.message || 'تعذر حفظ المرجع.'; }
    });
    els.clearInstRefBtn.addEventListener('click',async () => { try { await clearInstitutionRef(); } catch(error) { $('#instRefStatus').textContent = error.message || 'تعذر حذف المرجع.'; } });
    els.readingForm.addEventListener('submit',async event => {
      event.preventDefault();
      const status = $('#readingFormStatus'); status.textContent = 'جارٍ حفظ القراءة…';
      try { await saveReading(new FormData(els.readingForm)); closeDialog(els.readingDialog); }
      catch(error) { status.textContent = error.message || 'تعذر حفظ القراءة.'; }
    });
    $$('[data-close-dialog]').forEach(button => button.addEventListener('click',() => closeDialog(document.getElementById(button.dataset.closeDialog))));
    [els.infoDialog,els.referenceDialog,els.readingDialog,els.institutionDialog,els.planDialog,els.instRefDialog].forEach(dialog => dialog.addEventListener('click',event => {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog(dialog);
    }));
  }

  function initializeHeader() {
    const visual = visualByGroup[group.id] || visualByGroup[1];
    document.title = `${group.label} | خريطة القراءات البيئية – أثر أخضر`;
    els.hero.style.setProperty('--group-hero-image',`url('${visual.image}')`);
    els.heroPhoto.style.backgroundImage = `url('${visual.image}')`;
    els.heroPhoto.style.backgroundPosition = ({1:'center 38%',5:'center 62%',7:'center 36%',11:'center 66%'})[group.id] || 'center';
    els.hero.style.setProperty('--group-accent',visual.accent);
    els.heroIcon.innerHTML = iconSvg(group.icon);
    const heroBadge = ({2:'carbon',9:'recycle',11:'tree',12:'co2-emission'})[group.id];
    if (heroBadge) { const b = $('#groupHeroBadge'); b.src = `assets/icons/${heroBadge}.png`; b.hidden = false; }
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
