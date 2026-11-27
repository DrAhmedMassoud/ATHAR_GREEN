(() => {
  'use strict';

  const FACTORS = window.ATHAR_CARBON_FACTORS;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const ACTIVE_INSTITUTION_KEY = 'athar-green-active-institution';
  const ACTIVE_CARBON_INSTITUTION_KEY = 'athar-green-carbon-active-institution';
  const ACTIVE_INVENTORY_KEY = 'athar-green-active-carbon-inventory';
  const INSTITUTION_DB = 'athar-green-monitoring';
  const CARBON_DB = 'athar-green-carbon';
  const state = {
    institutionDb: null,
    db: null,
    institutions: [],
    inventories: [],
    activities: [],
    currentInstitutionId: '',
    currentInventory: null,
    editingRecordId: '',
    toastTimer: null,
    activityLoadToken: 0
  };

  const els = {
    institution: $('#carbonInstitution'),
    periodStart: $('#periodStart'),
    periodEnd: $('#periodEnd'),
    boundaryApproach: $('#boundaryApproach'),
    boundaryNotes: $('#boundaryNotes'),
    saveInventory: $('#saveInventoryBtn'),
    inventoryStatus: $('#inventoryStatus'),
    tabs: $$('.carbon-tab'),
    panels: $$('[data-carbon-panel]'),
    fuelForm: $('#scope1FuelForm'),
    refrigerantForm: $('#refrigerantForm'),
    scope2Form: $('#scope2Form'),
    combustionType: $('#combustionType'),
    fuelFactor: $('#fuelFactor'),
    refrigerant: $('#refrigerantSelect'),
    electricityFactorMode: $('#electricityFactorMode'),
    scope2EnergyType: $('#scope2EnergyType'),
    scope2FactorModeWrap: $('#scope2FactorModeWrap'),
    customElectricity: $('#customElectricityFactorFields'),
    records: $('#activityRecords'),
    toast: $('#carbonToastRegion')
  };

  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const makeId = prefix => `${prefix}-${window.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;
  const fmt = (value, digits = 3) => Number(value || 0).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: digits });
  const fmtArabic = (value, digits = 3) => Number(value || 0).toLocaleString('ar-EG', { minimumFractionDigits: 0, maximumFractionDigits: digits });
  const currentInstitution = () => state.institutions.find(item => item.id === state.currentInstitutionId) || null;
  const monthLabel = value => {
    if (!value) return '—';
    const [year, month] = value.split('-').map(Number);
    return new Intl.DateTimeFormat('ar-EG', { month: 'long', year: 'numeric' }).format(new Date(year, month - 1, 1));
  };
  const getSavedInstitutionId = () => { try { return localStorage.getItem(ACTIVE_INSTITUTION_KEY) || ''; } catch { return ''; } };
  const getSavedCarbonInstitutionId = () => { try { return localStorage.getItem(ACTIVE_CARBON_INSTITUTION_KEY) || ''; } catch { return ''; } };
  const saveCarbonInstitutionId = id => { try { localStorage.setItem(ACTIVE_CARBON_INSTITUTION_KEY, id || ''); } catch { /* storage may be restricted */ } };
  const getSavedInventoryId = () => { try { return localStorage.getItem(ACTIVE_INVENTORY_KEY) || ''; } catch { return ''; } };
  const saveSavedInventoryId = id => { try { localStorage.setItem(ACTIVE_INVENTORY_KEY, id || ''); } catch { /* storage may be restricted */ } };

  function toast(message, kind = 'success') {
    if (!els.toast) return;
    clearTimeout(state.toastTimer);
    els.toast.innerHTML = `<div class="carbon-toast ${kind === 'error' ? 'is-error' : ''}">${esc(message)}</div>`;
    state.toastTimer = setTimeout(() => { els.toast.innerHTML = ''; }, 4200);
  }

  function openInstitutionDatabase() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('المتصفح لا يدعم التخزين المحلي IndexedDB.'));
      const openExisting = () => {
        const request = indexedDB.open(INSTITUTION_DB, 1);
        request.onupgradeneeded = () => {
          // Do not create or upgrade the environmental database from this module.
          try { request.transaction.abort(); } catch { /* no-op */ }
          reject(new Error('قاعدة المؤسسات غير موجودة. افتح خريطة القراءات أولًا حتى تُحمّل ملفات المؤسسات.'));
        };
        request.onsuccess = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains('institutions')) {
            db.close();
            reject(new Error('لم يتم العثور على مخزن المؤسسات في قاعدة القراءات.'));
            return;
          }
          resolve(db);
        };
        request.onerror = () => reject(request.error || new Error('تعذر قراءة ملفات المؤسسات.'));
        request.onblocked = () => reject(new Error('قاعدة المؤسسات مشغولة في تبويب آخر. أغلق تبويبات أثر أخضر القديمة ثم أعد المحاولة.'));
      };
      if (typeof indexedDB.databases === 'function') {
        indexedDB.databases().then(list => {
          if (!list.some(item => item.name === INSTITUTION_DB)) reject(new Error('لا توجد قاعدة مؤسسات بعد. افتح خريطة القراءات وأنشئ المؤسسة أولًا.'));
          else openExisting();
        }).catch(() => openExisting());
      } else {
        openExisting();
      }
    });
  }

  function openCarbonDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(CARBON_DB, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('inventories')) {
          const store = db.createObjectStore('inventories', { keyPath: 'id' });
          store.createIndex('institutionId', 'institutionId', { unique: false });
        }
        if (!db.objectStoreNames.contains('activities')) {
          const store = db.createObjectStore('activities', { keyPath: 'id' });
          store.createIndex('inventoryId', 'inventoryId', { unique: false });
          store.createIndex('institutionId', 'institutionId', { unique: false });
          store.createIndex('scope', 'scope', { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('تعذر فتح مساحة تخزين البصمة الكربونية.'));
      request.onblocked = () => reject(new Error('تحديث قاعدة البصمة الكربونية محجوب بسبب تبويب آخر مفتوح.'));
    });
  }

  function runStore(db, storeName, mode, action) {
    return new Promise((resolve, reject) => {
      let request;
      const tx = db.transaction(storeName, mode);
      try { request = action(tx.objectStore(storeName)); }
      catch (error) { reject(error); return; }
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('فشلت عملية التخزين.'));
      tx.onabort = () => reject(tx.error || new Error('تم إلغاء عملية التخزين.'));
    });
  }
  const getAllFrom = (db, store) => runStore(db, store, 'readonly', objectStore => objectStore.getAll());
  const putInto = (db, store, row) => runStore(db, store, 'readwrite', objectStore => objectStore.put(row));
  const deleteFrom = (db, store, id) => runStore(db, store, 'readwrite', objectStore => objectStore.delete(id));

  function renderInstitutionOptions() {
    const current = state.currentInstitutionId;
    els.institution.innerHTML = '<option value="">اختر المؤسسة…</option>' + state.institutions
      .slice().sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar'))
      .map(item => `<option value="${esc(item.id)}">${esc(item.name)}${item.location ? ` – ${esc(item.location)}` : ''}</option>`).join('');
    els.institution.value = state.institutions.some(item => item.id === current) ? current : '';
  }

  function setEntryFormsEnabled(enabled) {
    [els.fuelForm, els.refrigerantForm, els.scope2Form].forEach(form => {
      if (!form) return;
      $$('input,select,textarea,button', form).forEach(control => { control.disabled = !enabled; });
    });
  }

  function showInventoryStatus(message, type = 'info') {
    els.inventoryStatus.textContent = message;
    els.inventoryStatus.className = `carbon-status ${type}`;
  }

  function renderFuelOptions() {
    const type = els.combustionType.value;
    const items = type === 'mobile' ? FACTORS.mobile : FACTORS.stationary;
    const current = els.fuelFactor.value;
    els.fuelFactor.innerHTML = items.map(item => `<option value="${esc(item.id)}">${esc(item.label)}</option>`).join('');
    if (items.some(item => item.id === current)) els.fuelFactor.value = current;
    renderFuelFactorHint();
  }

  function findFuelFactor(id) {
    return [...FACTORS.stationary, ...FACTORS.mobile].find(item => item.id === id) || null;
  }

  function renderFuelFactorHint() {
    const factor = findFuelFactor(els.fuelFactor.value);
    const type = els.combustionType.value;
    $('#fuelFactorHint').innerHTML = factor ? `<b>${type === 'mobile' ? 'مرجع احتراق المركبات' : 'مرجع الاحتراق الثابت'}:</b> ${esc(factor.source)}.<br><span>${esc(factor.limitation)}</span><br><small>المعاملات بوحدة kg gas/TJ على أساس القيمة الحرارية الصافية، وقيم GWP100 من IPCC AR6.</small>` : '';
  }

  function renderRefrigerantOptions() {
    els.refrigerant.innerHTML = FACTORS.refrigerants.map(item => `<option value="${esc(item.id)}">${esc(item.label)} — GWP100: ${fmt(item.gwp, 0)}</option>`).join('');
    renderRefrigerantHint();
  }

  function renderRefrigerantHint() {
    const item = FACTORS.refrigerants.find(row => row.id === els.refrigerant.value);
    $('#refrigerantFactorHint').innerHTML = item ? `<b>معامل الاحترار العالمي GWP100:</b> ${fmt(item.gwp, 0)} kg CO₂e/kg.<br><small>المصدر: IPCC AR6. أدخل كتلة الغاز التي تسربت فعليًا، وليس الشحنة الاسمية الكاملة للجهاز.</small>` : '';
  }

  function renderElectricityFactorHint() {
    const energyType = els.scope2EnergyType.value;
    const isElectricity = energyType === 'electricity';
    if (!isElectricity) els.electricityFactorMode.value = 'custom';
    const isCustom = !isElectricity || els.electricityFactorMode.value !== 'regional-reference';
    const unitLabel = isElectricity ? 'kg CO₂e/kWh' : 'kg CO₂e/GJ';
    const quantityLabel = {
      electricity: 'استهلاك الكهرباء (kWh)',
      steam: 'كمية البخار المشتَرى (GJ)',
      heat: 'كمية التدفئة / الحرارة المشتراة (GJ)',
      cooling: 'كمية التبريد المشتَرى (GJ)'
    }[energyType] || 'كمية الطاقة المشتراة';
    $('#scope2QuantityLabel').textContent = quantityLabel;
    els.scope2FactorModeWrap.hidden = !isElectricity;
    els.customElectricity.hidden = !isCustom;
    $('#customFactorLabel').textContent = `المعامل (${unitLabel})`;
    $('#scope2Form [name="quantity"]').placeholder = isElectricity ? 'من فاتورة الكهرباء أو قراءة العداد' : 'من فاتورة المورد أو سجل الطاقة';
    const factor = FACTORS.electricity.egyptAfex2023;
    if (!isElectricity) {
      const energyNames = { steam: 'البخار المشتَرى', heat: 'التدفئة / الحرارة المشتراة', cooling: 'التبريد المشتَرى' };
      $('#electricityFactorHint').innerHTML = `<b>لا يوجد معامل افتراضي مُدرج لـ${esc(energyNames[energyType])}.</b> أدخل معاملًا موثقًا من المورد أو مرجع مناسب بوحدة kg CO₂e/GJ، مع اسم المصدر وسنته. لن يحسب النظام قيمة افتراضية لهذه الطاقة.`;
      return;
    }
    $('#electricityFactorHint').innerHTML = isCustom
      ? '<b>معامل كهرباء بديل:</b> أدخل القيمة ومصدرها وسنتها. راجع وحدة المعامل ومنهجه ونطاقه قبل استخدامه في جرد مؤسسي.'
      : `<b>المعامل الحالي:</b> ${factor.value.toFixed(4)} kg CO₂/kWh · ${esc(factor.source)}.<br><span class="factor-caution">${esc(factor.limitation)}</span><br><small>تصنيف المصدر: Combined Margin كما ورد في AFEX؛ لا يصنفه النظام تلقائيًا كمتوسط Location-based.</small>`;
  }

  function switchTab(name) {
    const validNames = new Set(['overview', 'scope1', 'scope2', 'factors']);
    if (!validNames.has(name)) return false;
    els.tabs.forEach(tab => {
      const active = tab.dataset.carbonTab === name;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    els.panels.forEach(panel => {
      const active = panel.dataset.carbonPanel === name;
      panel.hidden = false;
      panel.classList.toggle('active', active);
    });
    const activePanel = els.panels.find(panel => panel.dataset.carbonPanel === name);
    if (activePanel && window.history?.replaceState) {
      window.history.replaceState(null, '', `#${activePanel.id}`);
    }
    return true;
  }
  // Public click target keeps tab switching independent from asynchronous database initialization.
  window.atharCarbonSwitchTab = switchTab;

  function matchInventoryForContext() {
    const institutionId = state.currentInstitutionId;
    const startDate = els.periodStart.value;
    const endDate = els.periodEnd.value;
    if (!institutionId || !startDate || !endDate || endDate < startDate) {
      state.currentInventory = null;
      state.activityLoadToken++;
      state.activities = [];
      setEntryFormsEnabled(false);
      renderAll();
      return;
    }
    const existing = state.inventories.find(item => item.institutionId === institutionId && item.startDate === startDate && item.endDate === endDate) || null;
    if (existing) {
      state.currentInventory = existing;
      state.activities = [];
      els.boundaryApproach.value = existing.boundaryApproach || 'operational-control';
      els.boundaryNotes.value = existing.boundaryNotes || '';
      saveSavedInventoryId(existing.id);
      loadActivitiesForInventory(existing.id).catch(error => toast(error.message, 'error'));
      setMonthDefaults();
      showInventoryStatus('تم تحميل حدود الجرد والسجلات المحفوظة لهذه الفترة.', 'success');
      setEntryFormsEnabled(true);
    } else {
      state.currentInventory = null;
      state.activityLoadToken++;
      state.activities = [];
      els.boundaryNotes.value = '';
      els.boundaryApproach.value = 'operational-control';
      saveSavedInventoryId('');
      setEntryFormsEnabled(false);
      showInventoryStatus('احفظ حدود الجرد أولًا لفتح تسجيل بيانات النشاط.', 'warning');
      renderAll();
    }
  }

  async function loadActivitiesForInventory(inventoryId) {
    const token = ++state.activityLoadToken;
    const all = await getAllFrom(state.db, 'activities');
    if (token !== state.activityLoadToken || state.currentInventory?.id !== inventoryId) return;
    state.activities = all.filter(row => row.inventoryId === inventoryId).sort((a, b) => String(a.activityMonth).localeCompare(String(b.activityMonth)) || String(a.createdAt).localeCompare(String(b.createdAt)));
    renderAll();
  }

  async function saveInventory() {
    const institution = currentInstitution();
    if (!institution) throw new Error('اختر مؤسسة مسجلة أولًا من القائمة.');
    const startDate = els.periodStart.value;
    const endDate = els.periodEnd.value;
    if (!startDate || !endDate) throw new Error('حدد بداية ونهاية فترة التقرير.');
    if (endDate < startDate) throw new Error('تاريخ نهاية التقرير يجب أن يكون بعد تاريخ البداية.');
    const existing = state.inventories.find(item => item.institutionId === institution.id && item.startDate === startDate && item.endDate === endDate);
    const now = new Date().toISOString();
    const inventory = {
      ...(existing || {}),
      id: existing?.id || makeId('carbon-inventory'),
      institutionId: institution.id,
      institutionName: institution.name,
      startDate,
      endDate,
      boundaryApproach: els.boundaryApproach.value,
      boundaryNotes: els.boundaryNotes.value.trim(),
      methodology: 'GHG Protocol Corporate Standard',
      gwpBasis: 'IPCC AR6 GWP100',
      status: 'open',
      createdAt: existing?.createdAt || now,
      updatedAt: now
    };
    await putInto(state.db, 'inventories', inventory);
    state.inventories = state.inventories.filter(item => item.id !== inventory.id).concat(inventory);
    state.currentInventory = inventory;
    saveSavedInventoryId(inventory.id);
    setEntryFormsEnabled(true);
    await loadActivitiesForInventory(inventory.id);
    setMonthDefaults();
    showInventoryStatus(existing ? 'تم تحديث حدود الجرد مع الاحتفاظ بسجلات النشاط.' : 'تم إنشاء جرد جديد وحفظ حدوده. يمكنك الآن تسجيل النشاط.', 'success');
    toast(existing ? 'تم تحديث إعدادات الجرد دون حذف السجلات.' : 'تم حفظ حدود الجرد بنجاح.');
  }

  function validateActivityMonth(month) {
    if (!state.currentInventory) throw new Error('احفظ حدود الجرد أولًا.');
    if (!month) throw new Error('حدد شهر النشاط.');
    const monthStart = `${month}-01`;
    const [year, monthNum] = month.split('-').map(Number);
    const monthEndDate = new Date(year, monthNum, 0);
    const monthEnd = `${year}-${String(monthNum).padStart(2, '0')}-${String(monthEndDate.getDate()).padStart(2, '0')}`;
    if (monthEnd < state.currentInventory.startDate || monthStart > state.currentInventory.endDate) {
      throw new Error('شهر النشاط خارج فترة الجرد المحددة.');
    }
  }

  function getGwp(gas) { return Number(FACTORS.gwp100[gas]?.value || 0); }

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


  function renderFactorSnapshotDetails(row) {
    const factor = row.factorSnapshot || {};
    const lines = [];
    if (factor.value !== undefined && factor.value !== null) lines.push(`معامل الانبعاث: ${fmt(factor.value, 6)} ${factor.unit || ''}`.trim());
    if (factor.sourceYear) lines.push(`سنة المعامل: ${factor.sourceYear}`);
    if (factor.method) lines.push(`المنهج / الأساس: ${factor.method}`);
    if (factor.gwp100 !== undefined) lines.push(`GWP100: ${fmt(factor.gwp100, 0)} kg CO₂e/kg`);
    if (factor.gwp) lines.push(`قيم GWP100 المستخدمة: CH₄ ${fmt(factor.gwp.CH4, 2)} · N₂O ${fmt(factor.gwp.N2O, 2)}`);
    if (factor.co2 !== undefined) lines.push(`معاملات IPCC: CO₂ ${fmt(factor.co2, 2)} · CH₄ ${fmt(factor.ch4, 2)} · N₂O ${fmt(factor.n2o, 2)} kg/TJ`);
    if (factor.combinedFactorKgPerGJ !== undefined) lines.push(`المعامل المجمع المحسوب: ${fmt(factor.combinedFactorKgPerGJ, 6)} kg CO₂e/GJ`);
    const source = factor.source || factor.sourceUrl || 'غير متاح';
    const sourceLine = `<p>${esc(source)}</p>`;
    const sourceLink = factor.sourceUrl ? `<p><a href="${esc(factor.sourceUrl)}" target="_blank" rel="noopener noreferrer">فتح المرجع ↗</a></p>` : '';
    return `${lines.map(line => `<p>${esc(line)}</p>`).join('')}${sourceLine}${sourceLink}${factor.limitation ? `<p>${esc(factor.limitation)}</p>` : ''}`;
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

  function demoNumber(value, digits = 6) {
    return Number(value || 0).toLocaleString('en-US', { maximumFractionDigits: digits });
  }

  function renderDemoFactorOptions() {
    const type = $('#demoCalculationType').value;
    const select = $('#demoFactorSelect');
    const factorWrap = $('#demoFactorWrap');
    const electricityWrap = $('#demoElectricityFactorWrap');
    const quantityLabel = $('#demoQuantityLabel');
    const quantity = $('#demoQuantity');
    const groups = {
      stationary: FACTORS.stationary,
      mobile: FACTORS.mobile,
      refrigerant: FACTORS.refrigerants
    };
    const isElectricity = type === 'electricity';
    factorWrap.hidden = isElectricity;
    electricityWrap.hidden = !isElectricity;
    select.innerHTML = '';
    if (!isElectricity) {
      const items = groups[type] || [];
      select.innerHTML = items.map(item => `<option value="${esc(item.id)}">${esc(item.label)}</option>`).join('');
    }
    if (type === 'refrigerant') {
      quantityLabel.textContent = 'كتلة الغاز المتسرب (kg)';
      quantity.value = '1';
    } else if (type === 'electricity') {
      quantityLabel.textContent = 'استهلاك الكهرباء (kWh)';
      quantity.value = '1000';
    } else {
      quantityLabel.textContent = 'كمية الطاقة الحرارية الصافية (GJ)';
      quantity.value = type === 'stationary' ? '2' : '1';
    }
    calculateDemo();
  }

  function calculateDemo() {
    const type = $('#demoCalculationType').value;
    const quantity = Number($('#demoQuantity').value);
    const result = $('#demoCalculatorResult');
    if (!Number.isFinite(quantity) || quantity <= 0) {
      result.innerHTML = '<p class="carbon-calculator-error">أدخل كمية أكبر من صفر لعرض المثال.</p>';
      return;
    }
    if (type === 'stationary' || type === 'mobile') {
      const factor = (type === 'stationary' ? FACTORS.stationary : FACTORS.mobile).find(item => item.id === $('#demoFactorSelect').value);
      if (!factor) return;
      const co2 = quantity * factor.co2 / 1000;
      const ch4 = quantity * factor.ch4 / 1000;
      const n2o = quantity * factor.n2o / 1000;
      const ch4Co2e = ch4 * getGwp('CH4');
      const n2oCo2e = n2o * getGwp('N2O');
      const totalKg = co2 + ch4Co2e + n2oCo2e;
      const totalTonnes = totalKg / 1000;
      const mobileNote = type === 'mobile' ? 'CO₂ من جدول IPCC 3.2.1، وCH₄/N₂O من الفئة التمثيلية في جدول 3.2.2.' : 'قيم Tier 1 لفئة Commercial / Institutional من جدول IPCC 2.4.';
      result.innerHTML = `
        <div class="carbon-calculator-result-top"><div><span>النتيجة المحسوبة في المثال</span><strong>${demoNumber(totalTonnes, 8)} <small>tCO₂e</small></strong></div><b>${type === 'stationary' ? 'وقود ثابت' : 'وقود مركبات'}</b></div>
        <div class="carbon-calculator-math">${demoNumber(quantity, 4)} GJ × معامل الغاز (kg/TJ) ÷ 1,000 = كتلة الغاز (kg)</div>
        <div class="carbon-factor-values">
          <div><span>معامل CO₂</span><strong>${demoNumber(factor.co2, 2)}</strong><small>kg/TJ</small></div>
          <div><span>معامل CH₄</span><strong>${demoNumber(factor.ch4, 3)}</strong><small>kg/TJ</small></div>
          <div><span>معامل N₂O</span><strong>${demoNumber(factor.n2o, 4)}</strong><small>kg/TJ</small></div>
        </div>
        <div class="carbon-calculator-breakdown">
          <div><span>CO₂ الناتج</span><b>${demoNumber(co2, 6)} kg CO₂e</b></div>
          <div><span>CH₄ الناتج</span><b>${demoNumber(ch4, 8)} kg × 27 = ${demoNumber(ch4Co2e, 6)} kg CO₂e</b></div>
          <div><span>N₂O الناتج</span><b>${demoNumber(n2o, 8)} kg × 273 = ${demoNumber(n2oCo2e, 6)} kg CO₂e</b></div>
          <div class="is-total"><span>الإجمالي</span><b>${demoNumber(totalKg, 6)} kg CO₂e = ${demoNumber(totalTonnes, 8)} tCO₂e</b></div>
        </div>
        <p class="carbon-calculator-source">${esc(factor.source)}. ${esc(factor.limitation)} ${esc(mobileNote)}</p>`;
      return;
    }
    if (type === 'refrigerant') {
      const gas = FACTORS.refrigerants.find(item => item.id === $('#demoFactorSelect').value);
      if (!gas) return;
      const kgCo2e = quantity * gas.gwp;
      result.innerHTML = `
        <div class="carbon-calculator-result-top"><div><span>النتيجة المحسوبة في المثال</span><strong>${demoNumber(kgCo2e / 1000, 8)} <small>tCO₂e</small></strong></div><b>غاز تبريد</b></div>
        <div class="carbon-calculator-math">${demoNumber(quantity, 4)} kg × GWP100 (${demoNumber(gas.gwp, 0)}) = ${demoNumber(kgCo2e, 6)} kg CO₂e</div>
        <div class="carbon-calculator-breakdown"><div><span>الغاز</span><b>${esc(gas.label)}</b></div><div><span>GWP100</span><b>${demoNumber(gas.gwp, 0)} kg CO₂e/kg</b></div><div class="is-total"><span>الإجمالي</span><b>${demoNumber(kgCo2e, 6)} kg CO₂e = ${demoNumber(kgCo2e / 1000, 8)} tCO₂e</b></div></div>
        <p class="carbon-calculator-source">المصدر: IPCC AR6 WGIII Annex II, Table 9. أدخل كتلة التسرب الفعلية، وليس شحنة الجهاز الاسمية.</p>`;
      return;
    }
    const factor = Number($('#demoElectricityFactor').value);
    if (!Number.isFinite(factor) || factor <= 0) {
      result.innerHTML = '<p class="carbon-calculator-error">أدخل معامل كهرباء أكبر من صفر.</p>';
      return;
    }
    const kgCo2e = quantity * factor;
    result.innerHTML = `
      <div class="carbon-calculator-result-top"><div><span>النتيجة المحسوبة في المثال</span><strong>${demoNumber(kgCo2e / 1000, 8)} <small>tCO₂e</small></strong></div><b>كهرباء مشتراة</b></div>
      <div class="carbon-calculator-math">${demoNumber(quantity, 4)} kWh × ${demoNumber(factor, 6)} kg CO₂e/kWh = ${demoNumber(kgCo2e, 6)} kg CO₂e</div>
      <div class="carbon-calculator-breakdown"><div><span>كمية النشاط</span><b>${demoNumber(quantity, 4)} kWh</b></div><div><span>معامل المثال</span><b>${demoNumber(factor, 6)} kg CO₂e/kWh</b></div><div class="is-total"><span>الإجمالي</span><b>${demoNumber(kgCo2e, 6)} kg CO₂e = ${demoNumber(kgCo2e / 1000, 8)} tCO₂e</b></div></div>
      <p class="carbon-calculator-source">معامل ${demoNumber(factor, 4)} المعروض افتراضيًا مأخوذ من AFEX 2023 (Combined Margin) كمثال تعليمي فقط. لا يملأ أو يعتمد تلقائيًا في سجلات المؤسسة.</p>`;
  }

  function renderFactorLibrary() {
    const fuelCards = (items, group, mobile = false) => items.map(item => {
      const source = mobile
        ? 'CO₂: IPCC 2006 Vol. 2, Ch. 3, Table 3.2.1؛ CH₄/N₂O: Table 3.2.2.'
        : item.source;
      return `<article class="carbon-factor-card">
        <span>${esc(group)}</span><h3>${esc(item.label)}</h3>
        <strong>معاملات الانبعاث · kg gas/TJ</strong>
        <div class="carbon-factor-values compact-values">
          <div><span>CO₂</span><b>${demoNumber(item.co2, 2)}</b><small>kg/TJ</small></div>
          <div><span>CH₄</span><b>${demoNumber(item.ch4, 3)}</b><small>kg/TJ</small></div>
          <div><span>N₂O</span><b>${demoNumber(item.n2o, 4)}</b><small>kg/TJ</small></div>
        </div>
        <p>${esc(source)}</p><small>${esc(item.limitation)}</small>
      </article>`;
    });
    const rows = [
      ...fuelCards(FACTORS.stationary, 'وقود ثابت · Table 2.4'),
      ...fuelCards(FACTORS.mobile, 'وقود مركبات · Tables 3.2.1–3.2.2', true),
      ...FACTORS.refrigerants.map(item => `<article class="carbon-factor-card"><span>غازات تبريد · IPCC AR6</span><h3>${esc(item.label)}</h3><strong>GWP100 = ${demoNumber(item.gwp, 0)} kg CO₂e/kg</strong><p>IPCC AR6 WGIII Annex II, Table 9.</p><small>الانبعاثات المكافئة = كتلة الغاز المتسربة بالكيلوجرام × GWP100.</small></article>`),
      `<article class="carbon-factor-card"><span>كهرباء مشتراة · مرجع استرشادي</span><h3>شبكة الكهرباء المصرية – AFEX 2023</h3><strong>${demoNumber(FACTORS.electricity.egyptAfex2023.value, 4)} kg CO₂/kWh</strong><p>${esc(FACTORS.electricity.egyptAfex2023.source)}</p><small>${esc(FACTORS.electricity.egyptAfex2023.limitation)}</small></article>`,
      `<article class="carbon-factor-card"><span>بخار / تدفئة / تبريد مشتراة</span><h3>لا يوجد معامل افتراضي في هذه النسخة</h3><strong>يلزم معامل موثق من المورد أو مرجع مناسب</strong><p>وحدة المعامل المطلوبة: kg CO₂e/GJ.</p><small>أدخل قيمة المعامل ومصدره وسنته. لا يفترض النظام قيمة تقديرية لهذه الأنواع.</small></article>`
    ];
    $('#carbonFactorLibrary').innerHTML = rows.join('');
    $('#carbonSourcesList').innerHTML = FACTORS.sources.map(source => `<article class="carbon-source-row"><div><b>${esc(source.name)}</b><small>${esc(source.organization)} · ${esc(source.version)}</small><p>${esc(source.role)}</p></div><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">فتح المصدر ↗</a></article>`).join('');
    renderDemoFactorOptions();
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

  function attachEvents() {
    els.tabs.forEach(tab => tab.addEventListener('click', () => switchTab(tab.dataset.carbonTab)));
    document.body.classList.add('carbon-tabs-ready');
    $('#demoCalculationType').addEventListener('change', renderDemoFactorOptions);
    $('#demoFactorSelect').addEventListener('change', calculateDemo);
    $('#demoQuantity').addEventListener('input', calculateDemo);
    $('#demoElectricityFactor').addEventListener('input', calculateDemo);
    els.institution.addEventListener('change', () => {
      state.currentInstitutionId = els.institution.value;
      saveCarbonInstitutionId(state.currentInstitutionId);
      matchInventoryForContext();
    });
    [els.periodStart, els.periodEnd].forEach(input => input.addEventListener('change', matchInventoryForContext));
    els.saveInventory.addEventListener('click', async () => {
      els.saveInventory.disabled = true;
      try { await saveInventory(); }
      catch (error) { showInventoryStatus(error.message, 'error'); toast(error.message, 'error'); }
      finally { els.saveInventory.disabled = false; }
    });
    els.combustionType.addEventListener('change', renderFuelOptions);
    els.fuelFactor.addEventListener('change', renderFuelFactorHint);
    els.refrigerant.addEventListener('change', renderRefrigerantHint);
    els.electricityFactorMode.addEventListener('change', renderElectricityFactorHint);
    els.scope2EnergyType.addEventListener('change', renderElectricityFactorHint);
    els.fuelForm.addEventListener('submit', async event => {
      event.preventDefault();
      const status = $('#fuelFormStatus'); status.textContent = 'جارٍ التحقق والحساب والحفظ…';
      try { await saveFuelRecord(new FormData(els.fuelForm)); }
      catch (error) { status.textContent = error.message; toast(error.message, 'error'); }
    });
    els.refrigerantForm.addEventListener('submit', async event => {
      event.preventDefault();
      const status = $('#refrigerantFormStatus'); status.textContent = 'جارٍ التحقق والحساب والحفظ…';
      try { await saveRefrigerantRecord(new FormData(els.refrigerantForm)); }
      catch (error) { status.textContent = error.message; toast(error.message, 'error'); }
    });
    els.scope2Form.addEventListener('submit', async event => {
      event.preventDefault();
      const status = $('#scope2FormStatus'); status.textContent = 'جارٍ التحقق والحساب والحفظ…';
      try { await saveScope2Record(new FormData(els.scope2Form)); }
      catch (error) { status.textContent = error.message; toast(error.message, 'error'); }
    });
    [els.fuelForm, els.refrigerantForm, els.scope2Form].forEach(form => form.addEventListener('reset', () => setTimeout(() => {
      const hidden = form.querySelector('[name="recordId"]'); if (hidden) hidden.value = '';
      if (form === els.fuelForm) renderFuelOptions();
      if (form === els.refrigerantForm) renderRefrigerantHint();
      if (form === els.scope2Form) renderElectricityFactorHint();
      setMonthDefaults();
    }, 0)));
    els.records.addEventListener('click', event => {
      const edit = event.target.closest('[data-edit-record]');
      const remove = event.target.closest('[data-delete-record]');
      if (edit) editRecord(edit.dataset.editRecord);
      if (remove) removeRecord(remove.dataset.deleteRecord).catch(error => toast(error.message, 'error'));
    });
  }

  async function init() {
    renderFuelOptions();
    renderRefrigerantOptions();
    renderElectricityFactorHint();
    renderFactorLibrary();
    attachEvents();
    const initialPanel = location.hash.match(/^#carbon(Overview|Scope1|Scope2|Factors)Panel$/);
    if (initialPanel) {
      const hashTabs = { Overview: 'overview', Scope1: 'scope1', Scope2: 'scope2', Factors: 'factors' };
      switchTab(hashTabs[initialPanel[1]]);
    }
    setEntryFormsEnabled(false);
    try {
      state.db = await openCarbonDatabase();
      state.inventories = await getAllFrom(state.db, 'inventories');
      state.institutionDb = await openInstitutionDatabase();
      state.institutions = await runStore(state.institutionDb, 'institutions', 'readonly', store => store.getAll());
      renderInstitutionOptions();
      const carbonPreferred = getSavedCarbonInstitutionId();
      const preferred = state.institutions.some(item => item.id === carbonPreferred) ? carbonPreferred : getSavedInstitutionId();
      state.currentInstitutionId = state.institutions.some(item => item.id === preferred) ? preferred : (state.institutions[0]?.id || '');
      saveCarbonInstitutionId(state.currentInstitutionId);
      els.institution.value = state.currentInstitutionId;
      if (state.currentInstitutionId) {
        const savedInventoryId = getSavedInventoryId();
        const savedInventory = state.inventories.find(item => item.id === savedInventoryId && item.institutionId === state.currentInstitutionId);
        if (savedInventory) {
          els.periodStart.value = savedInventory.startDate;
          els.periodEnd.value = savedInventory.endDate;
        }
        matchInventoryForContext();
      } else {
        showInventoryStatus('لا توجد مؤسسة مسجلة بعد. أنشئ المؤسسة من خريطة القراءات ثم ارجع إلى هذا التبويب.', 'warning');
      }
      setMonthDefaults();
    } catch (error) {
      showInventoryStatus(error.message || 'تعذر تحميل بيانات المؤسسة.', 'error');
      $('#activityRecords').innerHTML = `<div class="carbon-empty">${esc(error.message || 'تعذر الاتصال بملفات المؤسسات.') }<br><a href="readings.html">الانتقال إلى خريطة القراءات</a></div>`;
      toast(error.message || 'تعذر تهيئة البصمة الكربونية.', 'error');
    }
  }

  window.addEventListener('pagehide', () => {
    try { state.institutionDb?.close(); } catch { /* no-op */ }
    try { state.db?.close(); } catch { /* no-op */ }
  });

  init();
})();
