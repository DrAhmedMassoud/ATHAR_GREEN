/* أثر أخضر — البصمة الكربونية المتقدمة: وحدة «inventory» (مقتطعة دون تغيير في المنطق). */
window.AtharCarbon.define('inventory', function (ctx) {
  'use strict';
  const { state, els } = ctx;
  // دوال من وحدات أخرى (ربط متأخر وقت الاستدعاء)
  const makeId = (...args) => ctx.fn.makeId(...args);
  const currentInstitution = (...args) => ctx.fn.currentInstitution(...args);
  const saveSavedInventoryId = (...args) => ctx.fn.saveSavedInventoryId(...args);
  const toast = (...args) => ctx.fn.toast(...args);
  const getAllFrom = (...args) => ctx.fn.getAllFrom(...args);
  const putInto = (...args) => ctx.fn.putInto(...args);
  const setEntryFormsEnabled = (...args) => ctx.fn.setEntryFormsEnabled(...args);
  const showInventoryStatus = (...args) => ctx.fn.showInventoryStatus(...args);
  const renderAll = (...args) => ctx.fn.renderAll(...args);
  const setMonthDefaults = (...args) => ctx.fn.setMonthDefaults(...args);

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


  return { matchInventoryForContext, loadActivitiesForInventory, saveInventory };
});
