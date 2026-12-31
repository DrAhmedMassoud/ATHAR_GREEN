/* أثر أخضر — صفحة المجموعة: وحدة «forms» (مقتطعة من group.js دون تغيير في المنطق). */
window.AtharGroup.define('forms', function (ctx) {
  'use strict';
  const { DATA, $, STORAGE_KEY, state, group, els } = ctx;
  // دوال من وحدات أخرى (ربط متأخر وقت الاستدعاء)
  const esc = (...args) => ctx.fn.esc(...args);
  const currentInstitution = (...args) => ctx.fn.currentInstitution(...args);
  const planKey = (...args) => ctx.fn.planKey(...args);
  const getPlan = (...args) => ctx.fn.getPlan(...args);
  const safeStorageSet = (...args) => ctx.fn.safeStorageSet(...args);
  const showToast = (...args) => ctx.fn.showToast(...args);
  const makeId = (...args) => ctx.fn.makeId(...args);
  const openDialog = (...args) => ctx.fn.openDialog(...args);
  const closeDialog = (...args) => ctx.fn.closeDialog(...args);
  const renderInstitutionSelect = (...args) => ctx.fn.renderInstitutionSelect(...args);
  const renderIndicators = (...args) => ctx.fn.renderIndicators(...args);
  const putItem = (...args) => ctx.fn.putItem(...args);
  const refsForIndicator = (...args) => ctx.fn.refsForIndicator(...args);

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


  // ===== مرجع المؤسسة: هدف / خط أساس / حد من تصريح (مرجع داخلي يدخله المستخدم) =====
  const INST_REF_KIND = { target: 'target', baseline: 'baseline', 'needs-detail': 'limit' };
  const INST_REF_TITLES = { target: 'هدف المؤسسة', baseline: 'خط أساس الموقع', limit: 'حد من تصريح المؤسسة' };

  function openInstitutionRefDialog(indicatorId) {
    const indicator = DATA.indicators.find(item => Number(item.id) === Number(indicatorId));
    const active = currentInstitution();
    if (!active || !indicator) return showToast('اختر مؤسسة ومؤشرًا قبل تحديد مرجع المؤسسة.','error');
    const kind = INST_REF_KIND[indicator.referenceModel];
    if (!kind) return;
    state.instRefIndicatorId = Number(indicatorId);
    const ref = active.institutionRefs?.[String(indicatorId)];
    const form = els.instRefForm;
    form.reset();
    form.elements.indicatorId.value = indicator.id;
    form.elements.kind.value = kind;
    form.querySelectorAll('fieldset[data-kind]').forEach(box => { const on = box.dataset.kind === kind; box.hidden = !on; box.disabled = !on; });
    const single = indicator.unit && !/\s(أو|بحسب)\s|\//.test(indicator.unit) ? indicator.unit : '';
    const set = (name, value) => { const el = form.querySelector(`fieldset:not([disabled]) [name="${name}"], :scope > label [name="${name}"]`); if (el && value !== undefined && value !== null) el.value = value; };
    set('unit', ref?.unit ?? single);
    set('basis', ref?.basis ?? '');
    set('source', ref?.source ?? '');
    set('note', ref?.note ?? '');
    if (kind === 'target') { set('direction', ref?.direction || 'lower'); set('targetValue', ref?.targetValue ?? ''); set('baselineValue', ref?.baselineValue ?? ''); set('targetDate', ref?.targetDate ?? ''); }
    if (kind === 'baseline') { set('baselineValue', ref?.baselineValue ?? ''); set('tolerance', ref?.tolerance ?? ''); }
    if (kind === 'limit') { set('minimum', ref?.minimum ?? ''); set('maximum', ref?.maximum ?? ''); }
    form.elements.source.required = kind === 'limit';
    $('#instRefTitle').textContent = `${INST_REF_TITLES[kind]}: ${indicator.name}`;
    $('#instRefContext').textContent = `${group.label} · ${indicator.modelNote || 'مرجع داخلي تدخله المؤسسة.'}`;
    $('#instRefStatus').textContent = '';
    els.clearInstRefBtn.hidden = !ref;
    openDialog(els.instRefDialog);
  }

  async function saveInstitutionRef(formData) {
    const active = currentInstitution();
    if (!active) throw new Error('لا توجد مؤسسة محددة.');
    const indicatorId = Number(formData.get('indicatorId'));
    const indicator = DATA.indicators.find(item => Number(item.id) === indicatorId);
    const kind = String(formData.get('kind') || '');
    if (!indicator || INST_REF_KIND[indicator.referenceModel] !== kind) throw new Error('نوع المرجع لا يناسب هذا المؤشر.');
    const M = window.AtharMonitoring;
    const num = name => { const raw = String(formData.get(name) ?? '').trim(); if (!raw) return null; const v = M.toNumber(raw); if (v === null) throw new Error('أدخل أرقامًا صحيحة في حقول القيم.'); return v; };
    const unit = String(formData.get('unit') || '').trim();
    if (!unit) throw new Error('أدخل وحدة القياس.');
    const entry = {
      kind, groupId: Number(group.id), group: group.label, indicatorId, indicator: indicator.name, unit,
      basis: String(formData.get('basis') || '').trim(), source: String(formData.get('source') || '').trim(),
      note: String(formData.get('note') || '').trim(), updatedAt: new Date().toISOString()
    };
    if (kind === 'target') {
      Object.assign(entry, { direction: formData.get('direction') === 'higher' ? 'higher' : 'lower', targetValue: num('targetValue'), baselineValue: num('baselineValue'), targetDate: String(formData.get('targetDate') || '').trim() });
      if (entry.targetValue === null) throw new Error('أدخل قيمة الهدف.');
    } else if (kind === 'baseline') {
      Object.assign(entry, { baselineValue: num('baselineValue'), tolerance: num('tolerance') });
      if (entry.baselineValue === null || entry.tolerance === null) throw new Error('أدخل خط الأساس والانحراف المقبول.');
      if (entry.tolerance < 0) throw new Error('الانحراف المقبول لا يكون سالبًا.');
    } else {
      Object.assign(entry, { minimum: num('minimum'), maximum: num('maximum') });
      if (entry.minimum === null && entry.maximum === null) throw new Error('أدخل حدًا أدنى أو أقصى.');
      if (entry.minimum !== null && entry.maximum !== null && entry.minimum > entry.maximum) throw new Error('الحد الأدنى أكبر من الحد الأقصى.');
      if (!entry.source) throw new Error('اذكر مصدر الحد (رقم التصريح أو الوثيقة).');
    }
    active.institutionRefs = active.institutionRefs || {};
    active.institutionRefs[String(indicatorId)] = entry;
    await putItem('institutions', active);
    renderIndicators();
    showToast('تم حفظ مرجع المؤسسة في ملف المؤسسة.');
  }

  async function clearInstitutionRef() {
    const active = currentInstitution();
    if (!active || !state.instRefIndicatorId) return;
    if (active.institutionRefs) delete active.institutionRefs[String(state.instRefIndicatorId)];
    await putItem('institutions', active);
    closeDialog(els.instRefDialog);
    renderIndicators();
    showToast('تم حذف مرجع المؤسسة.');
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


  return { openReadingDialog, openPlanDialog, savePlan, clearPlan, openInstitutionRefDialog, saveInstitutionRef, clearInstitutionRef, PROFILE_FIELDS, institutionProfileFromForm, prepareInstitutionForm, saveInstitution, saveReading, archiveReading, restoreReading };
});
