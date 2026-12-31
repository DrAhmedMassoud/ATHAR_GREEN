/* أثر أخضر — البصمة الكربونية المتقدمة: وحدة «records» (مقتطعة دون تغيير في المنطق). */
window.AtharCarbon.define('records', function (ctx) {
  'use strict';
  const { FACTORS, $, state, els } = ctx;
  // دوال من وحدات أخرى (ربط متأخر وقت الاستدعاء)
  const esc = (...args) => ctx.fn.esc(...args);
  const makeId = (...args) => ctx.fn.makeId(...args);
  const fmtArabic = (...args) => ctx.fn.fmtArabic(...args);
  const monthLabel = (...args) => ctx.fn.monthLabel(...args);
  const toast = (...args) => ctx.fn.toast(...args);
  const validateActivityMonth = (...args) => ctx.fn.validateActivityMonth(...args);
  const getGwp = (...args) => ctx.fn.getGwp(...args);
  const putInto = (...args) => ctx.fn.putInto(...args);
  const deleteFrom = (...args) => ctx.fn.deleteFrom(...args);
  const renderFuelOptions = (...args) => ctx.fn.renderFuelOptions(...args);
  const findFuelFactor = (...args) => ctx.fn.findFuelFactor(...args);
  const renderFuelFactorHint = (...args) => ctx.fn.renderFuelFactorHint(...args);
  const renderRefrigerantHint = (...args) => ctx.fn.renderRefrigerantHint(...args);
  const renderElectricityFactorHint = (...args) => ctx.fn.renderElectricityFactorHint(...args);
  const switchTab = (...args) => ctx.fn.switchTab(...args);
  const renderFactorSnapshotDetails = (...args) => ctx.fn.renderFactorSnapshotDetails(...args);
  const loadActivitiesForInventory = (...args) => ctx.fn.loadActivitiesForInventory(...args);

  function calculateFuelEmissions(factor, quantityGJ) {
    const co2Kg = quantityGJ * factor.co2 / 1000;
    const ch4Kg = quantityGJ * factor.ch4 / 1000;
    const n2oKg = quantityGJ * factor.n2o / 1000;
    const ch4Co2eKg = ch4Kg * getGwp('CH4');
    const n2oCo2eKg = n2oKg * getGwp('N2O');
    const totalKg = co2Kg + ch4Co2eKg + n2oCo2eKg;
    return {
      gasBreakdown: { co2Kg, ch4Kg, n2oKg, ch4Co2eKg, n2oCo2eKg },
      emissionsKgCO2e: totalKg,
      emissionsTCO2e: totalKg / 1000,
      combinedFactorKgPerGJ: totalKg / quantityGJ
    };
  }

  async function saveFuelRecord(formData) {
    const type = String(formData.get('combustionType'));
    const factor = findFuelFactor(String(formData.get('fuelFactor')));
    if (!factor || (type === 'stationary' && !factor.id.startsWith('stationary-')) || (type === 'mobile' && !factor.id.startsWith('mobile-'))) throw new Error('اختيار معامل الوقود غير صالح.');
    const quantity = Number(formData.get('quantity'));
    if (!Number.isFinite(quantity) || quantity <= 0) throw new Error('أدخل كمية طاقة صحيحة أكبر من صفر بوحدة GJ.');
    const activityMonth = String(formData.get('activityMonth') || '');
    validateActivityMonth(activityMonth);
    const calculated = calculateFuelEmissions(factor, quantity);
    const existingId = String(formData.get('recordId') || '');
    const existing = existingId ? state.activities.find(row => row.id === existingId) : null;
    const record = {
      ...(existing || {}),
      id: existing?.id || makeId('carbon-activity'),
      institutionId: state.currentInstitutionId,
      inventoryId: state.currentInventory.id,
      scope: 'scope1',
      category: type === 'mobile' ? 'mobile-combustion' : 'stationary-combustion',
      categoryLabel: type === 'mobile' ? 'احتراق متحرك' : 'احتراق ثابت',
      activityMonth,
      sourceKey: factor.id,
      sourceLabel: factor.label,
      quantity,
      unit: 'GJ',
      factorSnapshot: { id: factor.id, source: factor.source, category: factor.category || factor.fuel, limitation: factor.limitation, unit: 'kg gas/TJ', co2: factor.co2, ch4: factor.ch4, n2o: factor.n2o, gwp: { CH4: getGwp('CH4'), N2O: getGwp('N2O') }, combinedFactorKgPerGJ: calculated.combinedFactorKgPerGJ },
      gasBreakdown: calculated.gasBreakdown,
      emissionsKgCO2e: calculated.emissionsKgCO2e,
      emissionsTCO2e: calculated.emissionsTCO2e,
      sourceName: String(formData.get('sourceName') || '').trim(),
      evidence: String(formData.get('evidence') || '').trim(),
      notes: String(formData.get('notes') || '').trim(),
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    await putInto(state.db, 'activities', record);
    await loadActivitiesForInventory(state.currentInventory.id);
    els.fuelForm.reset();
    $('#fuelFormStatus').textContent = 'تم حفظ السجل وحساب الانبعاثات باستخدام المعامل الموثق.';
    renderFuelOptions();
    toast(existing ? 'تم تحديث سجل احتراق الوقود.' : 'تم حفظ سجل احتراق الوقود.');
  }

  async function saveRefrigerantRecord(formData) {
    const refrigerant = FACTORS.refrigerants.find(row => row.id === String(formData.get('refrigerant')));
    if (!refrigerant) throw new Error('اختر نوع غاز تبريد مدعومًا.');
    const quantity = Number(formData.get('quantity'));
    if (!Number.isFinite(quantity) || quantity <= 0) throw new Error('أدخل كتلة غاز متسرب أكبر من صفر بالكيلوجرام.');
    const activityMonth = String(formData.get('activityMonth') || '');
    validateActivityMonth(activityMonth);
    const emissionsKgCO2e = quantity * refrigerant.gwp;
    const existingId = String(formData.get('recordId') || '');
    const existing = existingId ? state.activities.find(row => row.id === existingId) : null;
    const record = {
      ...(existing || {}),
      id: existing?.id || makeId('carbon-activity'),
      institutionId: state.currentInstitutionId,
      inventoryId: state.currentInventory.id,
      scope: 'scope1',
      category: 'fugitive-refrigerant',
      categoryLabel: 'تسرب وسيط تبريد',
      activityMonth,
      sourceKey: refrigerant.id,
      sourceLabel: refrigerant.label,
      quantity,
      unit: 'kg',
      factorSnapshot: { id: refrigerant.id, source: 'IPCC AR6 GWP100', gwp100: refrigerant.gwp, unit: 'kg CO2e/kg' },
      gasBreakdown: { [refrigerant.id]: quantity },
      emissionsKgCO2e,
      emissionsTCO2e: emissionsKgCO2e / 1000,
      leakageMethod: String(formData.get('leakageMethod') || 'measured'),
      sourceName: String(formData.get('sourceName') || '').trim(),
      evidence: String(formData.get('evidence') || '').trim(),
      notes: String(formData.get('notes') || '').trim(),
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    await putInto(state.db, 'activities', record);
    await loadActivitiesForInventory(state.currentInventory.id);
    els.refrigerantForm.reset();
    $('#refrigerantFormStatus').textContent = 'تم حفظ كتلة التسرب وتحويلها إلى مكافئ CO₂ باستخدام GWP100.';
    renderRefrigerantHint();
    toast(existing ? 'تم تحديث سجل تسرب وسيط التبريد.' : 'تم حفظ سجل تسرب وسيط التبريد.');
  }

  function getScope2Factor(formData, energyType) {
    const mode = String(formData.get('factorMode') || 'custom');
    if (energyType === 'electricity' && mode === 'regional-reference') {
      const row = FACTORS.electricity.egyptAfex2023;
      return { value: row.value, unit: 'kg CO2/kWh', id: row.id, source: row.source, sourceUrl: row.url, sourceYear: row.year, method: row.method, limitation: row.limitation, status: 'regional-reference' };
    }
    const value = Number(formData.get('customFactor'));
    const source = String(formData.get('customFactorSource') || '').trim();
    const year = Number(formData.get('customFactorYear'));
    const method = String(formData.get('customFactorMethod') || '').trim();
    if (!Number.isFinite(value) || value <= 0) throw new Error('أدخل معامل انبعاث أكبر من صفر وبالوحدة الموضحة بجانب الحقل.');
    if (!source || !Number.isInteger(year) || year < 1990 || year > 2100) throw new Error('وثّق مصدر معامل الانبعاث وسنته قبل استخدامه.');
    const unit = energyType === 'electricity' ? 'kg CO2e/kWh' : 'kg CO2e/GJ';
    return { value, unit, id: 'CUSTOM-PURCHASED-ENERGY', source, sourceYear: year, method: method || 'غير موضح؛ راجع المرجع الأصلي', limitation: 'معامل أدخله المستخدم؛ يجب مراجعة وحدة المعامل ومنهجه ونطاقه وسنة سريانه قبل اعتماده.', status: 'user-supplied' };
  }

  async function saveScope2Record(formData) {
    const energyType = String(formData.get('energyType') || 'electricity');
    const typeConfig = {
      electricity: { category: 'purchased-electricity', label: 'كهرباء مشتراة', unit: 'kWh' },
      steam: { category: 'purchased-steam', label: 'بخار مشتَرى', unit: 'GJ' },
      heat: { category: 'purchased-heat', label: 'تدفئة / حرارة مشتراة', unit: 'GJ' },
      cooling: { category: 'purchased-cooling', label: 'تبريد مشتَرى', unit: 'GJ' }
    }[energyType];
    if (!typeConfig) throw new Error('اختر نوعًا صحيحًا من الطاقة المشتراة.');
    const quantity = Number(formData.get('quantity'));
    if (!Number.isFinite(quantity) || quantity <= 0) throw new Error(`أدخل كمية أكبر من صفر بوحدة ${typeConfig.unit}.`);
    const activityMonth = String(formData.get('activityMonth') || '');
    validateActivityMonth(activityMonth);
    const factor = getScope2Factor(formData, energyType);
    const emissionsKgCO2e = quantity * factor.value;
    const existingId = String(formData.get('recordId') || '');
    const existing = existingId ? state.activities.find(row => row.id === existingId) : null;
    const record = {
      ...(existing || {}),
      id: existing?.id || makeId('carbon-activity'),
      institutionId: state.currentInstitutionId,
      inventoryId: state.currentInventory.id,
      scope: 'scope2',
      category: typeConfig.category,
      categoryLabel: typeConfig.label,
      activityMonth,
      sourceKey: factor.id,
      sourceLabel: typeConfig.label,
      quantity,
      unit: typeConfig.unit,
      factorSnapshot: { ...factor, activityUnit: typeConfig.unit },
      gasBreakdown: { CO2eKg: emissionsKgCO2e },
      emissionsKgCO2e,
      emissionsTCO2e: emissionsKgCO2e / 1000,
      sourceName: typeConfig.label,
      evidence: String(formData.get('evidence') || '').trim(),
      notes: String(formData.get('notes') || '').trim(),
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    await putInto(state.db, 'activities', record);
    await loadActivitiesForInventory(state.currentInventory.id);
    els.scope2Form.reset();
    renderElectricityFactorHint();
    $('#scope2FormStatus').textContent = `تم حفظ بيانات ${typeConfig.label} وحساب انبعاثات النطاق الثاني.`;
    toast(existing ? `تم تحديث سجل ${typeConfig.label}.` : `تم حفظ سجل ${typeConfig.label}.`);
  }


  function renderRecords() {
    if (!state.currentInventory) {
      els.records.innerHTML = '<div class="carbon-empty">اختر مؤسسة وحدد فترة التقرير ثم احفظ حدود الجرد لعرض السجلات.</div>';
      $('#recordCountLabel').textContent = '0 سجل';
      return;
    }
    if (!state.activities.length) {
      els.records.innerHTML = '<div class="carbon-empty">لم تُسجل بيانات نشاط لهذه الفترة بعد. ابدأ من النطاق الأول أو الثاني.</div>';
      $('#recordCountLabel').textContent = '0 سجل';
      return;
    }
    const rows = state.activities.slice().sort((a, b) => String(b.activityMonth).localeCompare(String(a.activityMonth)));
    els.records.innerHTML = rows.map(row => `
      <article class="carbon-record-row">
        <div class="carbon-record-main">
          <span class="carbon-record-scope ${row.scope === 'scope1' ? 's1' : 's2'}">${row.scope === 'scope1' ? 'Scope 1' : 'Scope 2'}</span>
          <div><b>${esc(row.sourceLabel || row.categoryLabel)}</b><small>${esc(monthLabel(row.activityMonth))}${row.sourceName ? ` · ${esc(row.sourceName)}` : ''}</small></div>
        </div>
        <div class="carbon-record-activity"><strong>${fmtArabic(row.quantity, 3)}</strong><small>${esc(row.unit)}</small></div>
        <div class="carbon-record-result"><strong>${fmtArabic(row.emissionsTCO2e, 5)}</strong><small>طن CO₂e</small></div>
        <div class="carbon-record-actions"><button type="button" data-edit-record="${esc(row.id)}" aria-label="تعديل السجل">تعديل</button><button type="button" class="danger" data-delete-record="${esc(row.id)}" aria-label="حذف السجل">حذف</button></div>
        <details class="carbon-record-detail"><summary>المعامل ومصدره</summary>${renderFactorSnapshotDetails(row)}${row.evidence ? `<small>المستند: ${esc(row.evidence)}</small>` : ''}${row.notes ? `<small>ملاحظات: ${esc(row.notes)}</small>` : ''}</details>
      </article>`).join('');
    $('#recordCountLabel').textContent = `${rows.length} سجل`;
  }

  function renderTotals() {
    const scope1 = state.activities.filter(row => row.scope === 'scope1').reduce((sum, row) => sum + Number(row.emissionsTCO2e || 0), 0);
    const scope2 = state.activities.filter(row => row.scope === 'scope2').reduce((sum, row) => sum + Number(row.emissionsTCO2e || 0), 0);
    const total = scope1 + scope2;
    const hasInventory = !!state.currentInventory;
    $('#totalEmissions').textContent = hasInventory ? fmtArabic(total, 4) : '—';
    $('#scope1Total').textContent = hasInventory ? fmtArabic(scope1, 4) : '—';
    $('#scope2Total').textContent = hasInventory ? fmtArabic(scope2, 4) : '—';
    $('#activityCount').textContent = hasInventory ? fmtArabic(state.activities.length, 0) : '0';
    $('#overviewScope1').textContent = hasInventory ? `${fmtArabic(scope1, 4)} طن` : '—';
    $('#overviewScope2').textContent = hasInventory ? `${fmtArabic(scope2, 4)} طن` : '—';
    const max = Math.max(scope1, scope2, 0.0000001);
    $('#scope1Meter').style.width = hasInventory ? `${Math.max(scope1 / max * 100, scope1 ? 3 : 0)}%` : '0%';
    $('#scope2Meter').style.width = hasInventory ? `${Math.max(scope2 / max * 100, scope2 ? 3 : 0)}%` : '0%';
  }

  function renderAll() {
    renderTotals();
    renderRecords();
  }

  function clearFormEditState(form) {
    form.reset();
    const hidden = form.querySelector('[name="recordId"]');
    if (hidden) hidden.value = '';
  }

  function setMonthDefaults() {
    const start = (state.currentInventory?.startDate || els.periodStart.value || '2026-01-01').slice(0, 7);
    [els.fuelForm, els.refrigerantForm, els.scope2Form].forEach(form => {
      const monthInput = form?.elements.activityMonth;
      if (monthInput) monthInput.value = start;
    });
  }

  function editRecord(id) {
    const row = state.activities.find(item => item.id === id);
    if (!row) return;
    if (row.category === 'stationary-combustion' || row.category === 'mobile-combustion') {
      switchTab('scope1');
      const form = els.fuelForm;
      form.elements.recordId.value = row.id;
      form.elements.combustionType.value = row.category === 'mobile-combustion' ? 'mobile' : 'stationary';
      renderFuelOptions();
      form.elements.fuelFactor.value = row.sourceKey;
      form.elements.activityMonth.value = row.activityMonth;
      form.elements.quantity.value = row.quantity;
      form.elements.sourceName.value = row.sourceName || '';
      form.elements.evidence.value = row.evidence || '';
      form.elements.notes.value = row.notes || '';
      renderFuelFactorHint();
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      $('#fuelFormStatus').textContent = 'تعديل سجل محفوظ؛ عند الحفظ سيُعاد الحساب بالمعامل المختار الآن.';
    } else if (row.category === 'fugitive-refrigerant') {
      switchTab('scope1');
      const form = els.refrigerantForm;
      form.elements.recordId.value = row.id;
      form.elements.refrigerant.value = row.sourceKey;
      form.elements.activityMonth.value = row.activityMonth;
      form.elements.quantity.value = row.quantity;
      form.elements.sourceName.value = row.sourceName || '';
      form.elements.leakageMethod.value = row.leakageMethod || 'measured';
      form.elements.evidence.value = row.evidence || '';
      form.elements.notes.value = row.notes || '';
      renderRefrigerantHint();
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      $('#refrigerantFormStatus').textContent = 'تعديل سجل محفوظ؛ عند الحفظ سيُعاد الحساب بمعامل GWP المحدد.';
    } else if (row.scope === 'scope2') {
      switchTab('scope2');
      const form = els.scope2Form;
      form.elements.recordId.value = row.id;
      form.elements.energyType.value = ({ 'purchased-electricity': 'electricity', 'purchased-steam': 'steam', 'purchased-heat': 'heat', 'purchased-cooling': 'cooling' })[row.category] || 'electricity';
      form.elements.activityMonth.value = row.activityMonth;
      form.elements.quantity.value = row.quantity;
      const isCustom = row.factorSnapshot?.status !== 'regional-reference';
      els.electricityFactorMode.value = isCustom ? 'custom' : 'regional-reference';
      renderElectricityFactorHint();
      if (isCustom) {
        form.elements.customFactor.value = row.factorSnapshot.value;
        form.elements.customFactorSource.value = row.factorSnapshot.source;
        form.elements.customFactorYear.value = row.factorSnapshot.sourceYear;
        form.elements.customFactorMethod.value = row.factorSnapshot.method && row.factorSnapshot.method !== 'غير موضح؛ راجع المرجع الأصلي' ? row.factorSnapshot.method : '';
      }
      form.elements.evidence.value = row.evidence || '';
      form.elements.notes.value = row.notes || '';
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      $('#scope2FormStatus').textContent = 'تعديل سجل طاقة مشتراة؛ راجع الكمية والمعامل ومصدره قبل إعادة الحفظ.';
    }
  }

  async function removeRecord(id) {
    const row = state.activities.find(item => item.id === id);
    if (!row) return;
    if (!window.confirm(`حذف سجل النشاط «${row.sourceLabel || row.categoryLabel}» من جرد المؤسسة؟`)) return;
    await deleteFrom(state.db, 'activities', id);
    await loadActivitiesForInventory(state.currentInventory.id);
    toast('تم حذف سجل النشاط من قاعدة البصمة الكربونية.');
  }


  return { calculateFuelEmissions, saveFuelRecord, saveRefrigerantRecord, getScope2Factor, saveScope2Record, renderRecords, renderTotals, renderAll, clearFormEditState, setMonthDefaults, editRecord, removeRecord };
});
