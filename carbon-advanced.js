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


  if (!window.AtharCarbon) {
    document.body.innerHTML = '<main class="container" style="padding:50px 20px;text-align:center"><h1>تعذر تحميل وحدات الصفحة</h1><p>تحقق من وجود مجلد assets/carbon ثم أعد تحميل الصفحة.</p></main>';
    return;
  }
  // الوحدات تشارك الحالة والعناصر عبر ctx، وتصدّر دوالها في ctx.fn
  const ctx = { FACTORS, $, $$, ACTIVE_INSTITUTION_KEY, ACTIVE_CARBON_INSTITUTION_KEY, ACTIVE_INVENTORY_KEY, INSTITUTION_DB, CARBON_DB, state, els };
  const {
    esc, getSavedInstitutionId, getSavedCarbonInstitutionId, saveCarbonInstitutionId,
    getSavedInventoryId, toast, openInstitutionDatabase, openCarbonDatabase,
    runStore, getAllFrom, renderInstitutionOptions, setEntryFormsEnabled,
    showInventoryStatus, renderFuelOptions, renderFuelFactorHint, renderRefrigerantOptions,
    renderRefrigerantHint, renderElectricityFactorHint, switchTab, renderDemoFactorOptions,
    renderFactorLibrary, matchInventoryForContext, saveInventory, saveFuelRecord,
    saveRefrigerantRecord, saveScope2Record, setMonthDefaults, editRecord,
    removeRecord, calculateDemo
  } = window.AtharCarbon.boot(ctx);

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
